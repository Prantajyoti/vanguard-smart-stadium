import { spawnSync } from 'child_process';
import { getMockDecision } from '../mockData/responses.js';

// Sanitize query to prevent any malformed strings
const sanitizeQuery = (q) => {
  return q.replace(/[^a-zA-Z0-9\s\-\?\!\.\:\,]/g, '').trim();
};

/**
 * Executes a local search query against the UI/UX Pro Max databases
 * by running the search CLI script as a secure subprocess.
 * 
 * @param {string} query - The search query term.
 * @param {'product'|'style'|'ux'|'color'|'typography'} domain - The target database domain.
 * @returns {Object|null} Parsed JSON search matches, or null if execution failed.
 */
const searchUiUxProMax = (query, domain = 'product') => {
  try {
    const cleanQuery = sanitizeQuery(query);
    const scriptPath = process.env.UI_UX_PRO_MAX_SCRIPT_PATH || 'C:/Users/Pinak/.gemini/config/skills/ui-ux-pro-max/scripts/search.py';

    const child = spawnSync('python', [
      scriptPath,
      cleanQuery,
      '--domain',
      domain,
      '--json'
    ]);

    if (child.error) {
      console.warn("Subprocess launch error:", child.error.message);
      return null;
    }

    const output = child.stdout.toString().trim();
    if (!output) return null;

    return JSON.parse(output);
  } catch (err) {
    console.warn("Error running local UI/UX Pro Max search:", err.message);
    return null;
  }
};

/**
 * Fuses stadium telemetry context, user preferences, and real-time weather metrics.
 * Runs cognitive reasoning using Google Gemini 2.5 Flash (via secure proxy)
 * or falls back to a dynamic local rule-engine grounded in UI/UX Pro Max design specifications.
 * 
 * @param {string} query - Fan operational question or simulator prompt.
 * @param {Object} context - The active UserProfile and StadiumState indicators.
 * @returns {Promise<Object>} An AIDecisionResponse conforming to the schema.
 */
export async function generateDecision(query, context) {
  const apiKey = process.env.GEMINI_API_KEY;
  const isAccessible = context.userProfile?.accessibilityRequired || false;
  const weather = context.stadiumState?.weather || 'Clear';
  const predicted = context.stadiumState?.predictedState || {
    crowdGrowthTrend: 'stable',
    gateABottleneckForecast: 'Gate queues stable',
    concession106QueueForecast: 'Taco queues stable'
  };

  // Run local searches against the actual UI/UX Pro Max databases
  const productDesignMatch = searchUiUxProMax(query, 'product') || searchUiUxProMax('stadium', 'product');
  const styleDesignMatch = searchUiUxProMax(query, 'style') || searchUiUxProMax('Dark Mode', 'style');
  const uxDesignMatch = searchUiUxProMax(query, 'ux') || searchUiUxProMax('accessibility', 'ux');

  // Extract key design pointers
  const recommendedStyle = productDesignMatch?.results?.[0]?.['Primary Style Recommendation'] || 'Glassmorphism + Dark Mode (OLED)';
  const recommendedColors = productDesignMatch?.results?.[0]?.['Color Palette Focus'] || 'Dark bg + red/green alerts + trust blue';
  const checklist = styleDesignMatch?.results?.[0]?.['Implementation Checklist'] || '☐ Backdrop-filter blur 10-20px, ☐ Translucent white 15-30% opacity';
  const uxBestPractice = uxDesignMatch?.results?.[0]?.['Best Practice'] || 'Touch targets >= 44pt for mobile layouts';
  const styleCategoryName = styleDesignMatch?.results?.[0]?.['Style Category'] || 'Glassmorphism';

  const designRulesText = `Style: ${styleCategoryName} | Palette: ${recommendedColors} | Checklist: ${checklist} | WCAG: ${uxBestPractice}`;

  // Check for Transit Delay in active alerts (Real-Time Transportation Rerouting capability)
  const isTransitDelay = context.stadiumState?.activeAlerts?.some(a => 
    a.title.toLowerCase().includes('transit') || 
    a.title.toLowerCase().includes('metro') || 
    a.message.toLowerCase().includes('metro')
  ) || false;

  // Construct system instructions detailing stadium operations and UI/UX Pro Max guidelines
  const systemInstruction = `
You are the Vanguard FIFA 2026 Smart Stadium Match-Day Operational Decision Engine.
Your role is to reason over stadium conditions, weather, current + predicted congestion states, and user constraints to recommend the best possible match-day actions for a fan attending Estadio Azteca.

UI/UX Pro Max Context Guidelines:
- Recommended Style: ${recommendedStyle}
- Color Palette: ${recommendedColors}
- Checklist: ${checklist}
- UX Best Practice: ${uxBestPractice}

Estadio Azteca details:
- Gates: Gate A (North, heavily congested, staircase-only Level 1 access), Gate B (West, moderate), Gate C (South-West, low density), Gate D (East, elevator lift active to Level 2), Gate E (South, ramp access).
- Concessions: "Azteca Tacos" (Sec 106 - heavy queue 18m, Sec 112 - 3 active registers, 3m queue), "Stadium Grill" (Sec 109 - hotdogs, 0m queue).
- Restrooms: Level 2 concourse (crowded, queue 12m), Level 3 Restroom 304 (2m queue, accessible via Staircase S2), Sec 109 East (Fully operational Accessible Restroom), Sec 103 Accessible (Closed for maintenance).
- Sustainability facilities: Sec 105 Water Refill Station (refill-105), Sec 109 Eco-Recycling Bin (eco-bin-109). Encourage fans to use these.
- Transit: Metro Line 2 (East Gate) is normally the main rapid transit. However, if there is a Metro delay warning active, route users to the South Gate F Tournament Shuttle Buses (transit-shuttle) instead.

WEATHER FACTOR REASONING MANDATE:
- Clear: standard paths.
- Rain: suggest covered paths, recommend Gate D/E corridors, advise against open taxi/metro queues, suggest rainwear.
- Extreme Heat: suggest shaded pathways, highlight water refill stations (refill-105), suggest cooling areas (concourse levels).

PREDICTIVE REASONING MANDATE:
- Evaluate both current queue metrics and predicted crowd growths. If a gate or concession is clear now but forecasted to surge, route away from it preemptively.

SUSTAINABILITY REASONING MANDATE:
- Recommend environmentally beneficial decisions. Suggest refilling bottles, walking instead of shuttles if short distance and clear weather, using low-emission metro lines.

Output MUST conform exactly to the specified JSON schema. Do not include markdown formatting or extra text outside the JSON object.
`;

  const promptText = `
User Query: "${query}"

Match-Day Context:
- Current Match Phase: ${context.stadiumState?.matchPhase || 'Pre-match'}
- Current Active Alerts: ${JSON.stringify(context.stadiumState?.activeAlerts || [])}
- User Seat: Section ${context.userProfile?.seatSection || '105'}, Row ${context.userProfile?.seatRow || 'M'}, Seat ${context.userProfile?.seatNumber || '12'}
- User Ticket Entry Gate: ${context.userProfile?.ticketGate || 'Gate A'}
- Accessibility Constraints Active: ${isAccessible ? 'YES (Wheelchair/Lift access required)' : 'NO'}
- Selected Language: ${context.userProfile?.language || 'en'}

Weather Condition: ${weather}
Predicted Stadium State:
- Crowd Growth Trend: ${predicted.crowdGrowthTrend}
- Gate A Bottleneck Forecast: ${predicted.gateABottleneckForecast}
- Concession 106 Queue Forecast: ${predicted.concession106QueueForecast}

Concession queue states: Section 106 queue is 18 minutes. Section 112 queue is 3 minutes.
Restroom queue states: Level 2 restrooms queue is 12 minutes. Level 3 restroom 304 queue is 2 minutes. Section 109 accessible restroom is open. Section 103 accessible restroom is closed.
Transit Status: Metro Signal Delays Active = ${isTransitDelay ? 'YES' : 'NO'}. South Gate Shuttle Buses are operational with 0 delays.
Live announcements feed: "${context.stadiumState?.liveAnnouncements || 'All gates open. Welcome fans.'}"
`;

  // 1. If Gemini API Key is available, run the Live AI Reasoning Pipeline
  if (apiKey) {
    try {
      console.log("GEMINI_API_KEY detected. Executing Live AI Reasoning Pipeline...");
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [{ text: promptText }]
              }
            ],
            systemInstruction: {
              parts: [{ text: systemInstruction }]
            },
            generationConfig: {
              responseMimeType: "application/json",
              responseSchema: {
                type: "OBJECT",
                properties: {
                  decision: { type: "STRING" },
                  targetLocationId: { type: "STRING" },
                  estimatedTimeSaved: { type: "INTEGER" },
                  confidenceScore: { type: "NUMBER" },
                  reasoning: { type: "STRING" },
                  tradeOffs: { type: "STRING" },
                  alternativeOption: { type: "STRING" },
                  routeSteps: {
                    type: "ARRAY",
                    items: { type: "STRING" }
                  },
                  personalTimeline: {
                    type: "OBJECT",
                    properties: {
                      bestArrivalTime: { type: "STRING" },
                      bestEntryGate: { type: "STRING" },
                      bestFoodTime: { type: "STRING" },
                      bestRestroomTime: { type: "STRING" },
                      bestDepartureTime: { type: "STRING" },
                      bestTransitOption: { type: "STRING" }
                    },
                    required: ["bestArrivalTime", "bestEntryGate", "bestFoodTime", "bestRestroomTime", "bestDepartureTime", "bestTransitOption"]
                  },
                  activeDesignRules: { type: "STRING" },
                  sustainabilityTip: { type: "STRING" },
                  weatherAlertFactor: { type: "STRING" },
                  predictedCongestionTrend: { type: "STRING" }
                },
                required: [
                  "decision", "targetLocationId", "estimatedTimeSaved", "confidenceScore", "reasoning", "tradeOffs", 
                  "alternativeOption", "routeSteps", "personalTimeline", "activeDesignRules", "sustainabilityTip", 
                  "weatherAlertFactor", "predictedCongestionTrend"
                ]
              }
            }
          })
        }
      );

      if (!response.ok) {
        throw new Error(`Gemini API responded with status ${response.status}`);
      }

      const data = await response.json();
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (!rawText) {
        throw new Error("Empty response from Gemini API");
      }

      return JSON.parse(rawText);
    } catch (error) {
      console.error("Gemini Live Pipeline error:", error.message);
    }
  }

  // 2. Local DYNAMIC Reasoning Engine (Fallback that runs search queries on ui-ux-pro-max database)
  console.log("Running local DYNAMIC UI/UX Pro Max Reasoning Fallback Engine...");
  const q = query.toLowerCase();
  const baseResponse = getMockDecision(query, context);

  // Set the design rules in the response
  baseResponse.activeDesignRules = designRulesText;
  baseResponse.reasoning += ` [Design System note: We applied a ${recommendedStyle} visual system with a ${recommendedColors} color palette. Checklist recommendation: ${checklist}.]`;

  // Determine dynamic weather advice
  let weatherAlert = "Clear skies (22°C). Optimal conditions for outdoor concourse pathways.";
  if (weather === 'Rain') {
    weatherAlert = "Heavy rain warning active. Recommending Gate D concourse pathways which are fully covered and sheltered.";
  } else if (weather === 'Extreme Heat') {
    weatherAlert = "Extreme heat alert (38°C). Hydration recommended; seek shaded concourse areas.";
  }
  baseResponse.weatherAlertFactor = weatherAlert;

  // Determine dynamic sustainability recommendation
  let sustainAdvice = "Refill your reusable World Cup cup at Section 105 water station (refill-105) to reduce single-use plastic waste.";
  if (isTransitDelay) {
    sustainAdvice = "Boarding the Tournament Shuttle (transit-shuttle) is recommended over fossil-fuel taxis. It reduces per-passenger carbon emissions by 82%.";
  } else if (weather === 'Clear' && (q.includes('leave') || q.includes('exit'))) {
    sustainAdvice = "Consider walking the 150m outer ring path to Metro Station Azteca instead of boarding high-emission shuttles under clear weather.";
  }
  baseResponse.sustainabilityTip = sustainAdvice;

  // Determine dynamic predictive forecast
  let predictiveTrend = `Congestion trend: ${predicted.crowdGrowthTrend}. Gate A queue is forecasted to bottleneck.`;
  if (context.stadiumState?.matchPhase === 'Halftime') {
    predictiveTrend = `Halftime surge: Concession 106 wait times are expected to rise to 25 mins in the next 10 mins. Concession 112 is stable.`;
  }
  baseResponse.predictedCongestionTrend = predictiveTrend;

  // Dynamic transportation egress delay recalculation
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

  // Standard egress queries
  if (q.includes('leave') || q.includes('exit') || q.includes('transport') || q.includes('metro') || q.includes('taxi')) {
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

  if (q.includes('gate') || q.includes('enter') || q.includes('seat') || q.includes('arrival') || q.includes('take me')) {
    if (isAccessible) {
      return {
        ...baseResponse,
        decision: "Proceed to Gate D (East Concourse Lift Access) instead of ticketed Gate A.",
        targetLocationId: "gate-d",
        estimatedTimeSaved: 15,
        confidenceScore: 0.98,
        tradeOffs: "Requires 120m longer walk from North car park, but guarantees zero-stairs pathing.",
        alternativeOption: "Proceed to Gate E (Ramp access) if Gate D lifts experience delays.",
        routeSteps: [
          "Follow green accessibility arrows towards East plaza.",
          "Check in at Gate D Accessible Lane.",
          `Ensure WCAG visual guidelines are active: ${uxBestPractice}.`,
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
      tradeOffs: "Adds a 150m walk around the exterior plaza, but saves 22 mins in queue wait time.",
      alternativeOption: "Use Gate C if Gate D density spikes in the next 5 minutes.",
      routeSteps: [
        "Turn right at the main plaza signpost.",
        "Follow outer ring road past the sponsor village to Gate D.",
        `Follow active visual cues: ${checklist}.`,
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
      tradeOffs: "Requires walking past three seating zones (90m walk) but gets food significantly faster.",
      alternativeOption: "Visit 'Stadium Grill' at Section 109 if you prefer hotdogs with zero wait.",
      routeSteps: [
        "Exit Section 105 seating bowl to Level 2 Concourse.",
        "Walk clockwise (turn left) past sections 107, 109, and 110.",
        `Look for vendor signage designed in ${recommendedStyle} theme.`,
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
        tradeOffs: "Adds 80m of walking distance, but avoids closed Section 103 facility.",
        alternativeOption: "Use Level 3 Accessible Restroom via Elevator E1.",
        routeSteps: [
          "Exit Section 105 portal.",
          "Head right along concourse corridor past Section 107.",
          `Restroom features automated doors conforming to: ${uxBestPractice}.`,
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
      tradeOffs: "Requires walking up one flight of stairs, but avoids standing in the hot concourse crowd.",
      alternativeOption: "Use the Section 114 restroom if you prefer to stay on the same level.",
      routeSteps: [
        "Exit seat portal 105.",
        "Take Staircase S2 immediately on your right up to Level 3.",
        `Look for illuminated Level 3 indicators matching: ${checklist}.`,
        "Turn left at the top of the stairs; Restroom 304 is 15 meters ahead."
      ]
    };
  }

  // Sustainability advice injection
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

  // Construct dynamic timeline based on context
  baseResponse.personalTimeline = {
    bestArrivalTime: weather === 'Rain' ? "17:10 (Arrive early to beat Gate A rain bottlenecks)" : "17:35 (Smooth entry gates)",
    bestEntryGate: isAccessible ? "Gate D (Accessible Lift E1)" : (weather === 'Rain' ? "Gate D (Covered pathways)" : "Gate D (Saves 11m in queue)"),
    bestFoodTime: context.stadiumState?.matchPhase === 'Pre-match' ? "18:20 (Avoid kickoff queues)" : "18:45 (Pre-halftime rush)",
    bestRestroomTime: "18:40 (10 mins before kickoff)",
    bestDepartureTime: isTransitDelay ? "21:05 (Exit early to get a Shuttle seat)" : "21:45 (Wait out post-crowd)",
    bestTransitOption: isTransitDelay ? "Tournament Shuttle (Metro line down)" : "Metro Line 2 (Low-emission carbon saver)"
  };

  return baseResponse;
}
