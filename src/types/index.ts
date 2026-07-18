export interface UserProfile {
  seatSection: string;       // E.g., "105"
  seatRow: string;           // E.g., "M"
  seatNumber: string;        // E.g., "12"
  ticketGate: string;        // E.g., "Gate A"
  accessibilityRequired: boolean; // Accessible pathing required
  language: 'en' | 'es' | 'fr' | 'de'; // Selected language
}

export interface StadiumAlert {
  id: string;
  type: 'info' | 'warning' | 'danger';
  title: string;
  message: string;
  timestamp: string;
}

export interface StadiumState {
  matchPhase: 'Arrival' | 'Pre-match' | '1st Half' | 'Halftime' | '2nd Half' | 'Post-match';
  liveAnnouncements: string;
  activeAlerts: StadiumAlert[];
  gateDensities: Record<string, number>; // Gate ID -> Density percentage (0 to 100)
  concessionQueues: Record<string, number>; // Concession ID -> Queue wait time in minutes
  restroomQueues: Record<string, number>; // Restroom ID -> Queue wait time in minutes
  weather: 'Clear' | 'Rain' | 'Extreme Heat'; // Current weather signal
  predictedState: {
    crowdGrowthTrend: 'rising' | 'stable' | 'dispersing';
    gateABottleneckForecast: string; // E.g., "Queue expected to reach 45m in 15 mins"
    concession106QueueForecast: string; // E.g., "Wait time expected to rise to 25m"
  };
}

export interface PersonalTimeline {
  bestArrivalTime: string;
  bestEntryGate: string;
  bestFoodTime: string;
  bestRestroomTime: string;
  bestDepartureTime: string;
  bestTransitOption: string;
}

export interface AIDecisionResponse {
  decision: string;
  targetLocationId: string;
  estimatedTimeSaved: number;
  confidenceScore: number;
  reasoning: string;
  tradeOffs: string;
  alternativeOption: string;
  routeSteps: string[];
  routeNodes: string[];            // Sequence of location IDs representing the calculated path
  personalTimeline: PersonalTimeline;
  activeDesignRules?: string;
  sustainabilityTip: string;       // AI-driven sustainability recommendation
  weatherAlertFactor: string;      // How weather influenced the path/decision
  predictedCongestionTrend: string; // The forecasted crowd/queue gradients reasoned over
  isDegraded?: boolean;            // Flag indicating reduced capability mode due to API key absence/failure
}
