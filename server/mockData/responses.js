// Mock responses for Vanguard Decision Engine when Gemini API key is missing or offline
// Simulating degraded operational reasoning to enforce GenAI dependency

export const getMockDecision = (query, context) => {
  return {
    decision: "Live AI Operational Reasoning Offline. Please consult physical concourse signposts or stadium stewards.",
    targetLocationId: "section-105",
    estimatedTimeSaved: 0,
    confidenceScore: 0.0,
    reasoning: "DEGRADED MODE: Live operational reasoning requires Google Gemini 2.5 Flash to dynamically evaluate weather, accessibility profile, transit statuses, and predicted bottlenecks. The local rules fallback is restricted to static default directions.",
    tradeOffs: "None (live operational calculations are offline).",
    alternativeOption: "Wait for connection to the AI Decision Engine or check stadium video boards.",
    routeSteps: [
      "No dynamic AI route steps computed.",
      "Check visual monitors in the concourse corridor.",
      "Ask nearest usher wearing bright green safety vest."
    ],
    routeNodes: [],
    personalTimeline: {
      bestArrivalTime: "Unavailable (AI Offline)",
      bestEntryGate: "Unavailable (AI Offline)",
      bestFoodTime: "Unavailable (AI Offline)",
      bestRestroomTime: "Unavailable (AI Offline)",
      bestDepartureTime: "Unavailable (AI Offline)",
      bestTransitOption: "Unavailable (AI Offline)"
    },
    activeDesignRules: "Style: Degraded UI Mode | Palette: Warning alerts active | WCAG: Screen readers notify fallback state",
    sustainabilityTip: "Water refill stations and eco-recycling tip calculations are offline.",
    weatherAlertFactor: "Weather integration is offline (cannot compute weather-based path routing).",
    predictedCongestionTrend: "Predictive bottleneck forecasting is offline (cannot process live queues).",
    isDegraded: true
  };
};
