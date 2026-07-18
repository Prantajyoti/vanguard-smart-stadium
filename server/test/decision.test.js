import test from 'node:test';
import assert from 'node:assert';
import { generateDecision } from '../services/gemini.js';

// Setup environment and mock fetch to simulate the live Gemini API responses
process.env.GEMINI_API_KEY = 'test-api-key';

globalThis.fetch = async (url, options) => {
  const body = JSON.parse(options.body);
  const promptText = body.contents[0].parts[0].text;
  
  let mockResponse = {
    decision: "Mock Decision",
    targetLocationId: "section-105",
    estimatedTimeSaved: 10,
    confidenceScore: 0.95,
    reasoning: "Mock reasoning",
    tradeOffs: "Mock trade-offs",
    alternativeOption: "Mock alternative option",
    routeSteps: ["Step 1", "Step 2"],
    routeNodes: ["gate-d", "section-105"],
    personalTimeline: {
      bestArrivalTime: "17:30",
      bestEntryGate: "Gate D",
      bestFoodTime: "18:15",
      bestRestroomTime: "18:40",
      bestDepartureTime: "21:45",
      bestTransitOption: "Metro"
    },
    activeDesignRules: "Mock design rules",
    sustainabilityTip: "Mock sustainability tip",
    weatherAlertFactor: "Clear skies",
    predictedCongestionTrend: "Stable"
  };

  // Adjust mock returns based on prompt contents to test dynamic context fuzing
  if (promptText.includes('Weather Condition: Rain')) {
    mockResponse.weatherAlertFactor = "Rain detected; covered paths recommended.";
  }
  
  if (promptText.includes('Accessibility Constraints Active: YES')) {
    mockResponse.targetLocationId = "gate-d";
    mockResponse.reasoning = "Elevator/Lift routing active.";
    mockResponse.routeNodes = ["gate-d", "refill-105", "section-105"];
  } else if (promptText.includes('METRO SIGNAL FAILURE DELAY')) {
    mockResponse.targetLocationId = "transit-shuttle";
    mockResponse.routeNodes = ["section-105", "transit-shuttle"];
  } else if (promptText.includes('User Query: "I want tacos"')) {
    mockResponse.targetLocationId = "concession-112";
    mockResponse.routeNodes = ["gate-d", "concession-112", "section-105"];
  }

  return {
    ok: true,
    json: async () => ({
      candidates: [
        {
          content: {
            parts: [
              { text: JSON.stringify(mockResponse) }
            ]
          }
        }
      ]
    })
  };
};

test('AI Decision Engine - Weather-Aware Rerouting (Live Parser)', async () => {
  const context = {
    userProfile: { seatSection: '105', seatRow: 'M', seatNumber: '12', ticketGate: 'Gate A', accessibilityRequired: false, language: 'en' },
    stadiumState: {
      matchPhase: 'Arrival',
      liveAnnouncements: '',
      activeAlerts: [],
      gateDensities: { 'gate-a': 80, 'gate-b': 40, 'gate-c': 30, 'gate-d': 20, 'gate-e': 40 },
      concessionQueues: {},
      restroomQueues: {},
      weather: 'Rain',
      predictedState: { crowdGrowthTrend: 'stable', gateABottleneckForecast: '', concession106QueueForecast: '' }
    }
  };

  const result = await generateDecision('Where should I enter?', context);
  assert.equal(result.isDegraded, false, 'Should be running in live (not degraded) mode');
  assert.match(result.weatherAlertFactor, /rain/i, 'Weather alert factor should note rain');
});

test('AI Decision Engine - Accessibility Paths (Live Parser)', async () => {
  const context = {
    userProfile: { seatSection: '105', seatRow: 'M', seatNumber: '12', ticketGate: 'Gate A', accessibilityRequired: true, language: 'en' },
    stadiumState: {
      matchPhase: 'Arrival',
      liveAnnouncements: '',
      activeAlerts: [],
      gateDensities: { 'gate-a': 80, 'gate-b': 40, 'gate-c': 30, 'gate-d': 20, 'gate-e': 40 },
      concessionQueues: {},
      restroomQueues: {},
      weather: 'Clear',
      predictedState: { crowdGrowthTrend: 'stable', gateABottleneckForecast: '', concession106QueueForecast: '' }
    }
  };

  const result = await generateDecision('Gate to enter', context);
  assert.equal(result.targetLocationId, 'gate-d', 'Should route to Gate D with lifts');
  assert.match(result.reasoning, /elevator|lift/i, 'Reasoning should mention lifts/elevators');
});

test('AI Decision Engine - Halftime Concessions (Live Parser)', async () => {
  const context = {
    userProfile: { seatSection: '105', seatRow: 'M', seatNumber: '12', ticketGate: 'Gate A', accessibilityRequired: false, language: 'en' },
    stadiumState: {
      matchPhase: 'Halftime',
      liveAnnouncements: '',
      activeAlerts: [],
      gateDensities: {},
      concessionQueues: { 'concession-106': 18, 'concession-112': 3 },
      restroomQueues: {},
      weather: 'Clear',
      predictedState: { crowdGrowthTrend: 'stable', gateABottleneckForecast: '', concession106QueueForecast: '' }
    }
  };

  const result = await generateDecision('I want tacos', context);
  assert.equal(result.targetLocationId, 'concession-112', 'Should recommend concession 112 instead of 106');
});

test('AI Decision Engine - Post-Match Transit Evacuations (Live Parser)', async () => {
  const context = {
    userProfile: { seatSection: '105', seatRow: 'M', seatNumber: '12', ticketGate: 'Gate A', accessibilityRequired: false, language: 'en' },
    stadiumState: {
      matchPhase: 'Post-match',
      liveAnnouncements: '',
      activeAlerts: [
        { id: 'transit-delay', type: 'warning', title: 'METRO SIGNAL FAILURE DELAY', message: 'Metro delay', timestamp: '21:40' }
      ],
      gateDensities: {},
      concessionQueues: {},
      restroomQueues: {},
      weather: 'Clear',
      predictedState: { crowdGrowthTrend: 'stable', gateABottleneckForecast: '', concession106QueueForecast: '' }
    }
  };

  const result = await generateDecision('How do I leave?', context);
  assert.equal(result.targetLocationId, 'transit-shuttle', 'Should reroute to South shuttle buses during metro signal failure');
});

test('AI Decision Engine - Degraded Fallback Mode (Missing API Key)', async () => {
  // Temporarily wipe API key to trigger degraded mode
  const originalKey = process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_API_KEY;

  const context = {
    userProfile: { seatSection: '105', seatRow: 'M', seatNumber: '12', ticketGate: 'Gate A', accessibilityRequired: false, language: 'en' },
    stadiumState: {
      matchPhase: 'Arrival',
      liveAnnouncements: '',
      activeAlerts: [],
      gateDensities: {},
      concessionQueues: {},
      restroomQueues: {},
      weather: 'Clear',
      predictedState: { crowdGrowthTrend: 'stable', gateABottleneckForecast: '', concession106QueueForecast: '' }
    }
  };

  const result = await generateDecision('Where is the restroom?', context);
  assert.equal(result.isDegraded, true, 'isDegraded should be true when API Key is missing');
  assert.match(result.decision, /offline/i, 'Decision should indicate engine is offline');

  // Restore API key
  process.env.GEMINI_API_KEY = originalKey;
});
