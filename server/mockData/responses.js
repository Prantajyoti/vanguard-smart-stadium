// Mock responses for Vanguard Decision Engine when Gemini API key is missing or offline
// Simulating high-fidelity operational reasoning for Estadio Azteca, World Cup 2026

export const getMockDecision = (query, context) => {
  const q = query.toLowerCase();
  const isAccessible = context.userProfile?.accessibilityRequired || false;

  // Base structured response skeleton
  const baseResponse = {
    decision: "",
    targetLocationId: "",
    estimatedTimeSaved: 0,
    confidenceScore: 0.95,
    reasoning: "",
    tradeOffs: "",
    alternativeOption: "",
    routeSteps: [],
    personalTimeline: {
      bestArrivalTime: "17:30 (Kickoff at 19:00)",
      bestEntryGate: isAccessible ? "Gate D (Elevator Access)" : "Gate D",
      bestFoodTime: "18:15 (Avoid Halftime rush)",
      bestRestroomTime: "18:40 (10 minutes before kickoff)",
      bestDepartureTime: "21:05 (85th min to beat transit queues) or 21:45 (post-crowd)",
      bestTransitOption: "Metro Line 2 (Direct connection from East Gate)"
    },
    activeDesignRules: "Style: Glassmorphism | Palette: Dark Mode OLED | Checklist: Verify WCAG compliance",
    sustainabilityTip: "Refill reusable World Cup cups at Section 105 water station (refill-105) to reduce single-use plastic waste.",
    weatherAlertFactor: "Clear skies (22°C). Optimal conditions for outdoor concourse pathways.",
    predictedCongestionTrend: "Queue times at Gate D are stable. Gate A density forecasted to rise by 15 mins."
  };

  // Scenario 1: Entry / Gate / Seat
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

  // Scenario 2: Food / Concession / Hungry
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

  // Scenario 3: Restroom / Toilet / Washroom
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

  // Scenario 4: Emergencies / Lost Child / Security / Medical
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

  // Scenario 5: Leaving / Exit / Transport / Metro / Taxi
  if (q.includes('leave') || q.includes('exit') || q.includes('transport') || q.includes('metro') || q.includes('taxi') || q.includes('bus')) {
    return {
      ...baseResponse,
      decision: "Exit through East Gates towards Metro Line 2 instead of taking a taxi at West Plaza.",
      targetLocationId: "transit-metro",
      estimatedTimeSaved: 25,
      confidenceScore: 0.96,
      reasoning: "Halftime crowds and post-match vehicle blockades have closed taxi pick-up lanes on the West side. Metro Line 2 is running extra tournament trains every 3 minutes with dedicated crowd flow lanes.",
      tradeOffs: "Public transit requires walking, but bypasses the 45-minute gridlock in stadium parking lots.",
      alternativeOption: "Use the tournament shuttle buses at South Concourse (Gate F) if Metro is too crowded.",
      routeSteps: [
        "Exit Section 105 through Gate D gates.",
        "Follow the lit pathway signs reading 'Metro / Tren Ligero'.",
        "Enter the dedicated tournament boarding lanes at Station Azteca."
      ]
    };
  }

  // General fallback (Operational advice)
  return {
    ...baseResponse,
    decision: "Stay at your seat for 10 more minutes before heading out.",
    targetLocationId: "current-seat",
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
