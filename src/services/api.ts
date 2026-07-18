import type { UserProfile, StadiumState, AIDecisionResponse } from '../types';

/**
 * Client-side fallback Mock Engine (used only when the backend server is offline or fails).
 * Returns a clearly degraded operational response indicating reduced capability due to API absence/failure.
 * This guarantees that the system is not functional as a useful operational engine without Gemini reasoning.
 * 
 * @param {string} query - Fan operational query.
 * @param {Object} context - Stadium context parameters.
 * @returns {AIDecisionResponse} Standard degraded response.
 */
const getClientMockDecision = (_query: string, _context: { userProfile: UserProfile; stadiumState: StadiumState }): AIDecisionResponse => {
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

/**
 * Dynamic fetch wrapper that applies a network request timeout (AbortController)
 * and retries transient failures (e.g. 5xx statuses or network drops) up to 2 times
 * using exponential backoff.
 */
async function fetchWithTimeoutAndRetry(
  url: string,
  options: RequestInit,
  timeoutMs = 8000,
  maxRetries = 2,
  backoffMs = 500
): Promise<Response> {
  let attempt = 0;

  while (true) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      // Never retry client side validation errors (4xx)
      if (response.status >= 400 && response.status < 500) {
        return response; 
      }

      // Retry server errors (5xx)
      if (response.status >= 500) {
        if (attempt < maxRetries) {
          attempt++;
          const delay = backoffMs * Math.pow(2, attempt);
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }
      }

      return response;
    } catch (error: any) {
      clearTimeout(timeoutId);

      // Identify network or abort exceptions
      const isAbort = error.name === 'AbortError';
      const isTransient = !isAbort;

      if ((isTransient || isAbort) && attempt < maxRetries) {
        attempt++;
        const delay = backoffMs * Math.pow(2, attempt);
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }

      throw error;
    }
  }
}

/**
 * Connects the React client state to the Express backend proxy endpoint.
 * Dispatches the fan query, user seat configuration, and stadium telemetry state.
 * Falls back to the client-side degraded engine if the backend is offline.
 * 
 * @param {string} query - The query or request prompt from the fan/simulator.
 * @param {UserProfile} userProfile - The active user ticket and accessibility properties.
 * @param {StadiumState} stadiumState - The current stadium metrics and weather indicators.
 * @param {string} [previousInteraction] - Log of the previous user query and AI recommendation.
 * @returns {Promise<AIDecisionResponse>} The parsed operational decision recommendation.
 */
export async function fetchOperationalDecision(
  query: string,
  userProfile: UserProfile,
  stadiumState: StadiumState,
  previousInteraction?: string
): Promise<AIDecisionResponse> {
  const context = { userProfile, stadiumState, previousInteraction };

  try {
    const response = await fetchWithTimeoutAndRetry('/api/decision', {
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
