import test from 'node:test';
import assert from 'node:assert';
import { generateDecision } from '../services/gemini.js';

test('AI Decision Engine - Weather-Aware Rerouting', async () => {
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
  assert.match(result.weatherAlertFactor, /rain/i, 'Weather alert factor should note rain');
});

test('AI Decision Engine - Accessibility Paths', async () => {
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

test('AI Decision Engine - Halftime Concessions', async () => {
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

test('AI Decision Engine - Post-Match Transit Evacuations', async () => {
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
