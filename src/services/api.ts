import type { UserProfile, StadiumState, AIDecisionResponse } from '../types';

// Client-side fallback Mock Engine (in case server is offline or API key is not supplied)
const getClientMockDecision = (query: string, context: { userProfile: UserProfile; stadiumState: StadiumState }): AIDecisionResponse => {
  const q = query.toLowerCase();
  const isAccessible = context.userProfile?.accessibilityRequired || false;
  const weather = context.stadiumState?.weather || 'Clear';
  const isTransitDelay = context.stadiumState?.activeAlerts?.some(a => 
    a.title.toLowerCase().includes('transit') || 
    a.title.toLowerCase().includes('metro') || 
    a.message.toLowerCase().includes('metro')
  ) || false;

  const baseResponse: AIDecisionResponse = {
    decision: "",
    targetLocationId: "",
    estimatedTimeSaved: 0,
    confidenceScore: 0.95,
    reasoning: "",
    tradeOffs: "",
    alternativeOption: "",
    routeSteps: [],
    personalTimeline: {
      bestArrivalTime: weather === 'Rain' ? "17:10 (Arrive early to beat Gate A rain bottlenecks)" : "17:35 (Smooth entry gates)",
      bestEntryGate: isAccessible ? "Gate D (Accessible Lift E1)" : (weather === 'Rain' ? "Gate D (Covered pathways)" : "Gate D (Saves 11m in queue)"),
      bestFoodTime: context.stadiumState?.matchPhase === 'Pre-match' ? "18:20 (Avoid kickoff queues)" : "18:45 (Pre-halftime rush)",
      bestRestroomTime: "18:40 (10 mins before kickoff)",
      bestDepartureTime: isTransitDelay ? "21:05 (Exit early to get a Shuttle seat)" : "21:45 (Wait out post-crowd)",
      bestTransitOption: isTransitDelay ? "Tournament Shuttle (Metro line down)" : "Metro Line 2 (Low-emission carbon saver)"
    },
    activeDesignRules: "Style: Glassmorphism | Palette: Dark Mode OLED | Checklist: Verify WCAG compliance",
    sustainabilityTip: isTransitDelay 
      ? "Boarding the Tournament Shuttle (transit-shuttle) is recommended over fossil-fuel taxis. It reduces per-passenger carbon emissions by 82%."
      : "Refill reusable World Cup cups at Section 105 water station (refill-105) to reduce single-use plastic waste.",
    weatherAlertFactor: weather === 'Rain' 
      ? "Heavy rain warning active. Recommending Gate D concourse pathways which are fully covered and sheltered." 
      : (weather === 'Extreme Heat' ? "Extreme heat alert (38°C). Hydration recommended; seek shaded concourse areas." : "Clear skies (22°C). Optimal conditions for outdoor concourse pathways."),
    predictedCongestionTrend: context.stadiumState?.matchPhase === 'Halftime'
      ? "Halftime surge: Concession 106 wait times are expected to rise to 25 mins in the next 10 mins. Concession 112 is stable."
      : `Congestion trend: ${context.stadiumState?.predictedState?.crowdGrowthTrend || 'stable'}. Gate A queue is forecasted to bottleneck.`
  };

  if (isTransitDelay && (q.includes('leave') || q.includes('exit') || q.includes('transport') || q.includes('metro') || q.includes('taxi'))) {
    return {
      ...baseResponse,
      decision: "Evacuate egress routes via South Gates towards Tournament Shuttle Buses instead of Metro Station Azteca.",
      targetLocationId: "transit-shuttle",
      estimatedTimeSaved: 20,
      confidenceScore: 0.97,
      reasoning: "Metro Line 2 is experiencing severe signal failure delays (approx. 45-minute boarding backlog). South concourse Shuttle Buses are clear and running directly to City Centre routes with zero delays.",
      tradeOffs: "Buses drop off 2km south of the central terminal, but bypasses the Metro queue backlog.",
      alternativeOption: "Wait inside the seating bowl for 30 minutes until the signal failure is resolved.",
      routeSteps: [
        "Exit Section 105 seating bowl towards South Gates concourse.",
        "Pass the Section 109 Eco-Recycling Bin (green waste disposal).",
        "Proceed past Gate E to the Shuttle Bus boarding plaza.",
        "Board the next available Tournament Express shuttle."
      ]
    };
  }

  if (q.includes('gate') || q.includes('enter') || q.includes('seat') || q.includes('arrival') || q.includes('take me')) {
    if (isAccessible) {
      return {
        ...baseResponse,
        decision: "Proceed to Gate D (East Concourse Lift Access) instead of ticketed Gate A.",
        targetLocationId: "gate-d",
        estimatedTimeSaved: 15,
        confidenceScore: 0.97,
        reasoning: "Ticketed Gate A has staircase-only pathing due to construction on Level 1. Gate D has active elevator lifts directly serving your seat section (Section 105).",
        tradeOffs: "Requires 120m longer walk from the North car park, but guarantees zero-stairs pathing.",
        alternativeOption: "Proceed to Gate E (Ramp access) if Gate D lifts experience power cycle delays.",
        routeSteps: [
          "Follow green accessibility arrows towards East plaza.",
          "Check in at Gate D Accessible Assist Lane.",
          "Take Lift E1 directly to Level 2 Concourse.",
          "Proceed along Flat Level 2 ring road to Section 105 Row M."
        ]
      };
    }

    return {
      ...baseResponse,
      decision: "Proceed to Gate D instead of your ticketed Gate A.",
      targetLocationId: "gate-d",
      estimatedTimeSaved: 11,
      confidenceScore: 0.94,
      reasoning: "Security checkpoints at Gate A are heavily congested (current queue: 28 mins). Gate D has cleared its backlog (current queue: 6 mins) and has 8 open lanes active.",
      tradeOffs: "Adds a 150m walk around the exterior plaza, but saves 22 mins in queue wait time.",
      alternativeOption: "Use Gate C if Gate D density spikes in the next 5 minutes.",
      routeSteps: [
        "Turn right at the main plaza signpost.",
        "Follow outer ring road past the sponsor village to Gate D.",
        "Enter via lane 4 or 5 (lowest density queues).",
        "Take Portal 12 directly to Section 105."
      ]
    };
  }

  if (q.includes('hungry') || q.includes('food') || q.includes('beer') || q.includes('concession') || q.includes('taco')) {
    return {
      ...baseResponse,
      decision: "Visit 'Azteca Tacos' at Concourse Section 112 instead of Section 106.",
      targetLocationId: "concession-112",
      estimatedTimeSaved: 9,
      confidenceScore: 0.92,
      reasoning: "The taco stand at Section 106 is experiencing a peak halftime queue (18 mins). The identical vendor at Section 112 has 3 active registers and shorter queue lines (3 mins).",
      tradeOffs: "Requires walking past three seating zones (90m walk) but gets food significantly faster.",
      alternativeOption: "Visit 'Stadium Grill' at Section 109 if you prefer hotdogs with zero wait.",
      routeSteps: [
        "Exit Section 105 seating bowl to Level 2 Concourse.",
        "Walk clockwise (turn left) past sections 107, 109, and 110.",
        "Arrive at Concession Zone 112 on your left."
      ]
    };
  }

  if (q.includes('restroom') || q.includes('toilet') || q.includes('washroom') || q.includes('wc')) {
    if (isAccessible) {
      return {
        ...baseResponse,
        decision: "Use the Accessible Restroom at Section 109 East Concourse.",
        targetLocationId: "restroom-109",
        estimatedTimeSaved: 8,
        confidenceScore: 0.98,
        reasoning: "The nearest accessible restroom at Section 103 is currently undergoing maintenance. The Section 109 restroom is fully operational with powered doors and radar locking.",
        tradeOffs: "Adds 80m of walking distance, but avoids closed facility.",
        alternativeOption: "Use Level 3 Accessible Restroom via Elevator E1.",
        routeSteps: [
          "Exit Section 105 portal.",
          "Head right along concourse corridor past Section 107.",
          "Restroom is located on the inner wall opposite Portal 109."
        ]
      };
    }

    return {
      ...baseResponse,
      decision: "Walk up to Level 3 Restroom (Zone 304) instead of the immediate Level 2 Restroom.",
      targetLocationId: "restroom-304",
      estimatedTimeSaved: 6,
      confidenceScore: 0.91,
      reasoning: "Level 2 concourse restrooms are extremely congested during this match phase (queue: 12 mins). The Level 3 restrooms are typically under-utilized (queue: 2 mins).",
      tradeOffs: "Requires walking up one flight of stairs, but avoids standing in the hot concourse crowd.",
      alternativeOption: "Use the Section 114 restroom if you prefer to stay on the same level.",
      routeSteps: [
        "Exit seat portal 105.",
        "Take Staircase S2 immediately on your right up to Level 3.",
        "Turn left at the top of the stairs; Restroom 304 is 15 meters ahead."
      ]
    };
  }

  if (q.includes('lost') || q.includes('child') || q.includes('emergency') || q.includes('medical') || q.includes('fire') || q.includes('hurt') || q.includes('police')) {
    return {
      ...baseResponse,
      decision: "Report to Estadio Azteca Security Hub 2 at Gate D (East Concourse) immediately.",
      targetLocationId: "security-hub",
      estimatedTimeSaved: 0,
      confidenceScore: 0.99,
      reasoning: "For safety alerts (lost child/medical), direct contact with operations staff at Security Hub 2 is the fastest way to mobilize stadium-wide paging and medical response.",
      tradeOffs: "Requires exiting the immediate seating area, but escalates the response immediately.",
      alternativeOption: "Approach any usher wearing the bright green 'FIFA Safety' vest at Section 105 portal.",
      routeSteps: [
        "Exit portal 105 to main concourse.",
        "Follow red emergency markers on the floor towards Gate D.",
        "The Security Hub is situated next to the main Gate D entrance ticket office."
      ]
    };
  }

  if (q.includes('leave') || q.includes('exit') || q.includes('transport') || q.includes('metro') || q.includes('taxi') || q.includes('bus')) {
    return {
      ...baseResponse,
      decision: "Exit through East Gates towards Metro Line 2 instead of taking a taxi at West Plaza.",
      targetLocationId: "transit-metro",
      estimatedTimeSaved: 25,
      confidenceScore: 0.96,
      reasoning: "Halftime crowds and post-match vehicle gridlock have closed taxi pick-up lanes on the West side. Metro Line 2 is running extra tournament trains every 3 minutes with dedicated crowd flow lanes.",
      tradeOffs: "Public transit requires walking, but bypasses the 45-minute gridlock in stadium parking lots.",
      alternativeOption: "Use the tournament shuttle buses at South Concourse (Gate F) if Metro is too crowded.",
      routeSteps: [
        "Exit Section 105 through Gate D gates.",
        "Follow the lit pathway signs reading 'Metro / Tren Ligero'.",
        "Enter the dedicated tournament boarding lanes at Station Azteca."
      ]
    };
  }

  // Sustainability advice fallback query
  if (q.includes('water') || q.includes('eco') || q.includes('refill') || q.includes('recycle') || q.includes('trash') || q.includes('sustainability')) {
    return {
      ...baseResponse,
      decision: "Use the Water Refill Station at Section 105 or Eco-Recycling Bin at Section 109.",
      targetLocationId: "refill-105",
      estimatedTimeSaved: 0,
      confidenceScore: 0.99,
      reasoning: "Estadio Azteca and FIFA promote sustainable tournament operations. Using your reusable tournament cup at the Section 105 refill station reduces waste. Recycling plastics in the Section 109 bins contributes to the carbon-neutral goal.",
      tradeOffs: "Requires sorting plastic items, but helps meet the stadium's 100% recycling target.",
      alternativeOption: "Use the recycling stations adjacent to Concessions at Section 112.",
      routeSteps: [
        "Exit seat portal 105.",
        "Water Refill station is immediately opposite Portal 105 on Concourse Level 2.",
        "Eco-Recycling bins are color-coded green next to Section 109 Stadium Grill."
      ]
    };
  }

  return {
    ...baseResponse,
    decision: "Stay at your seat for 10 more minutes before heading out.",
    targetLocationId: "section-105",
    estimatedTimeSaved: 12,
    confidenceScore: 0.88,
    reasoning: "We predict a heavy wave of fans leaving early at the 85th minute. By waiting until the 95th minute or exiting via Gate D, you avoid the exit concourse crush.",
    tradeOffs: "Slightly delays your departure, but provides a comfortable, safe, and queue-free exit experience.",
    alternativeOption: "Exit via Gate C if you must leave immediately.",
    routeSteps: [
      "Enjoy the final minutes of the match.",
      "Exit portal 105 when the density heatmap changes from red to amber.",
      "Head to Gate D."
    ]
  };
};

/**
 * Connects the React client state to the Express backend proxy endpoint.
 * Dispatches the fan query, user seat configuration, and stadium telemetry state.
 * Falls back to the client-side dynamic rules engine if the backend is offline.
 * 
 * @param {string} query - The query or request prompt from the fan/simulator.
 * @param {UserProfile} userProfile - The active user ticket and accessibility properties.
 * @param {StadiumState} stadiumState - The current stadium metrics and weather indicators.
 * @returns {Promise<AIDecisionResponse>} The parsed operational decision recommendation.
 */
export async function fetchOperationalDecision(
  query: string,
  userProfile: UserProfile,
  stadiumState: StadiumState
): Promise<AIDecisionResponse> {
  const context = { userProfile, stadiumState };

  try {
    const response = await fetch('/api/decision', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, context })
    });

    if (!response.ok) {
      throw new Error(`API returned status ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.warn("Express API failed, using client-side decision fallback:", error);
    await new Promise(resolve => setTimeout(resolve, 800));
    return getClientMockDecision(query, context);
  }
}
