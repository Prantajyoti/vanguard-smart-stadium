import React, { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { UserProfile, StadiumState, AIDecisionResponse, StadiumAlert } from '../types';
import { fetchOperationalDecision } from '../services/api';

export interface StadiumContextType {
  userProfile: UserProfile;
  stadiumState: StadiumState;
  activeDecision: AIDecisionResponse | null;
  isLoading: boolean;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  updateMatchPhase: (phase: StadiumState['matchPhase']) => void;
  updateWeather: (weather: StadiumState['weather']) => void;
  triggerEmergency: () => void;
  clearEmergency: () => void;
  askAdvisor: (query: string) => Promise<void>;
}

export const StadiumContext = createContext<StadiumContextType | undefined>(undefined);

const initialProfile: UserProfile = {
  seatSection: "105",
  seatRow: "M",
  seatNumber: "12",
  ticketGate: "Gate A",
  accessibilityRequired: false,
  language: "en"
};

const initialStadiumState: StadiumState = {
  matchPhase: "Arrival",
  liveAnnouncements: "Estadio Azteca gates are now open. Welcome fans to FIFA World Cup 2026!",
  activeAlerts: [
    {
      id: "alert-1",
      type: "info",
      title: "Opening Announcement",
      message: "Expect high traffic near North car park. Gate A has active queues.",
      timestamp: "17:00"
    }
  ],
  gateDensities: {
    'gate-a': 82, // congested
    'gate-b': 45,
    'gate-c': 30,
    'gate-d': 25, // low queue
    'gate-e': 40
  },
  concessionQueues: {
    'concession-106': 18, // Sec 106 Tacos (congested)
    'concession-112': 3,  // Sec 112 Tacos (clear)
    'concession-109': 0   // Sec 109 Stadium Grill (clear)
  },
  restroomQueues: {
    'restroom-level2': 12,
    'restroom-304': 2,
    'restroom-109': 4
  },
  weather: "Clear",
  predictedState: {
    crowdGrowthTrend: "stable",
    gateABottleneckForecast: "Gate A queue expected to reach 35 mins before Pre-match phase",
    concession106QueueForecast: "Halftime concession surge expected to push wait times past 22 mins"
  }
};

export const StadiumProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [userProfile, setUserProfile] = useState<UserProfile>(initialProfile);
  const [stadiumState, setStadiumState] = useState<StadiumState>(initialStadiumState);
  const [activeDecision, setActiveDecision] = useState<AIDecisionResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [previousInteraction, setPreviousInteraction] = useState<string>("");

  // Core function to feed query and current states into the AI Decision Pipeline
  const askAdvisor = async (query: string) => {
    setIsLoading(true);
    try {
      const decision = await fetchOperationalDecision(query, userProfile, stadiumState, previousInteraction);
      setActiveDecision(decision);
      if (decision && !decision.isDegraded) {
        setPreviousInteraction(`User asked: "${query}" -> AI recommended: "${decision.decision}"`);
      }
    } catch (error) {
      console.error("Operational pipeline error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Update profile attributes (e.g. toggling accessibility, changing language)
  const updateUserProfile = (newAttributes: Partial<UserProfile>) => {
    setUserProfile(prev => {
      const updated = { ...prev, ...newAttributes };
      return updated;
    });
  };

  // Update weather status (triggers AI pipeline re-evaluation)
  const updateWeather = (weather: StadiumState['weather']) => {
    setStadiumState(prev => {
      // Modify predicted bottlenecks based on weather
      let crowdTrend: StadiumState['predictedState']['crowdGrowthTrend'] = 'stable';
      let gateForecast = "Gate A queue expected to reach 35 mins before Pre-match phase";
      
      if (weather === 'Rain') {
        crowdTrend = 'rising';
        gateForecast = "Heavy rain expected to cause bottleneck (45 min queue) at open security checkpoints.";
      } else if (weather === 'Extreme Heat') {
        crowdTrend = 'stable';
        gateForecast = "Heat levels will slow manual bag inspections, expect moderate gate queue rises.";
      }

      return {
        ...prev,
        weather,
        predictedState: {
          ...prev.predictedState,
          crowdGrowthTrend: crowdTrend,
          gateABottleneckForecast: gateForecast
        }
      };
    });
  };

  // Whenever userProfile or weather changes, re-trigger active decision
  useEffect(() => {
    if (activeDecision) {
      // Re-evaluate current decision with new constraints
      askAdvisor(activeDecision.decision);
    } else {
      // Run default arrival recommendations
      askAdvisor("Where should I enter and get to my seat?");
    }
  }, [userProfile.accessibilityRequired, userProfile.language, stadiumState.weather]);

  // Update match phases, which triggers proactive Operational Notifications
  const updateMatchPhase = (phase: StadiumState['matchPhase']) => {
    let queryPrompt = "Where should I enter?";
    let announcementText = "";
    let densities = { ...stadiumState.gateDensities };
    let concessions = { ...stadiumState.concessionQueues };
    let restrooms = { ...stadiumState.restroomQueues };

    let crowdTrend: StadiumState['predictedState']['crowdGrowthTrend'] = 'stable';

    if (phase === 'Arrival') {
      queryPrompt = "Where should I enter and get to my seat?";
      announcementText = "Gates are open. General queues forming at main plazas.";
      densities = { 'gate-a': 85, 'gate-b': 45, 'gate-c': 35, 'gate-d': 25, 'gate-e': 40 };
      crowdTrend = 'rising';
    } else if (phase === 'Pre-match') {
      queryPrompt = "Kickoff is in 10 minutes, what should I do?";
      announcementText = "Match starting soon. Section portals are experiencing moderate flows.";
      densities = { 'gate-a': 95, 'gate-b': 70, 'gate-c': 55, 'gate-d': 40, 'gate-e': 60 };
      restrooms = { 'restroom-level2': 14, 'restroom-304': 3, 'restroom-109': 5 };
      crowdTrend = 'rising';
    } else if (phase === '1st Half') {
      queryPrompt = "I am at my seat, give me operational updates.";
      announcementText = "USA vs. Mexico match is live! All gates now clear.";
      densities = { 'gate-a': 10, 'gate-b': 10, 'gate-c': 10, 'gate-d': 10, 'gate-e': 10 };
      concessions = { 'concession-106': 4, 'concession-112': 1, 'concession-109': 0 };
      crowdTrend = 'stable';
    } else if (phase === 'Halftime') {
      queryPrompt = "Halftime started. Recommend best food and restrooms near Section 105.";
      announcementText = "Halftime. Expect high queues at concourse concessions and restrooms.";
      concessions = { 'concession-106': 22, 'concession-112': 4, 'concession-109': 2 };
      restrooms = { 'restroom-level2': 16, 'restroom-304': 2, 'restroom-109': 4 };
      crowdTrend = 'rising';
    } else if (phase === '2nd Half') {
      queryPrompt = "Second half live updates.";
      announcementText = "Match resumed. Concourse lines dispersing.";
      concessions = { 'concession-106': 3, 'concession-112': 0, 'concession-109': 0 };
      crowdTrend = 'stable';
    } else if (phase === 'Post-match') {
      queryPrompt = "Match ended. Direct me to the safest and fastest exit and transport options.";
      announcementText = "Match finished! USA 2 - 1 Mexico. Please follow exit directions.";
      densities = { 'gate-a': 90, 'gate-b': 85, 'gate-c': 75, 'gate-d': 45, 'gate-e': 80 };
      crowdTrend = 'dispersing';
    }

    setStadiumState(prev => {
      let alerts = prev.activeAlerts.filter(a => a.id !== 'transit-delay');
      if (phase === 'Post-match') {
        alerts = [
          {
            id: "transit-delay",
            type: "warning",
            title: "METRO SIGNAL FAILURE DELAY",
            message: "Metro Line 2 is experiencing severe signal failure delays. Avoid Metro Station Azteca. Re-routing recommended via South Shuttle Buses.",
            timestamp: "21:40"
          },
          ...alerts
        ];
      }
      return {
        ...prev,
        matchPhase: phase,
        liveAnnouncements: announcementText,
        gateDensities: densities,
        concessionQueues: concessions,
        restroomQueues: restrooms,
        activeAlerts: alerts,
        predictedState: {
          ...prev.predictedState,
          crowdGrowthTrend: crowdTrend
        }
      };
    });

    askAdvisor(queryPrompt);
  };

  // Trigger simulated emergency evacuations (highest priority decision support override)
  const triggerEmergency = () => {
    const emergencyAlert: StadiumAlert = {
      id: "emergency-alert",
      type: "danger",
      title: "EMERGENCY SAFETY EVACUATION",
      message: "Incident at North plaza. Gate A and adjacent concourses are temporarily closed. Evacuate immediately via South/East exits.",
      timestamp: "19:42"
    };

    setStadiumState(prev => ({
      ...prev,
      activeAlerts: [emergencyAlert, ...prev.activeAlerts],
      liveAnnouncements: "EMERGENCY ALERT: Gate A closed. Move immediately to nearest East or South Gate."
    }));

    // Trigger high-priority emergency search query
    askAdvisor("EMERGENCY SAFETY EVACUATION: Gate A closed, how do I exit section 105 safely?");
  };

  const clearEmergency = () => {
    setStadiumState(prev => ({
      ...prev,
      activeAlerts: prev.activeAlerts.filter(a => a.id !== "emergency-alert"),
      liveAnnouncements: "Emergency cleared. Welcome fans."
    }));
    askAdvisor("Where should I enter and get to my seat?");
  };

  // Run initial arrival recommendation when app boots
  useEffect(() => {
    askAdvisor("Where should I enter and get to my seat?");
  }, []);

  return (
    <StadiumContext.Provider
      value={{
        userProfile,
        stadiumState,
        activeDecision,
        isLoading,
        updateUserProfile,
        updateMatchPhase,
        updateWeather,
        triggerEmergency,
        clearEmergency,
        askAdvisor
      }}
    >
      {children}
    </StadiumContext.Provider>
  );
};
