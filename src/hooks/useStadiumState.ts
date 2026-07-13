import { useContext } from 'react';
import { StadiumContext } from '../context/StadiumContext';
import type { StadiumContextType } from '../context/StadiumContext';

/**
 * Custom React Hook to consume the Stadium Operations Context.
 * Provides access to user profiles, real-time stadium sensors, active AI decisions,
 * and simulator event trigger functions.
 * 
 * @throws {Error} If called outside of a StadiumProvider.
 * @returns {StadiumContextType} The active stadium state and helper triggers.
 */
export const useStadiumState = (): StadiumContextType => {
  const context = useContext(StadiumContext);
  if (context === undefined) {
    throw new Error('useStadiumState must be used within a StadiumProvider');
  }
  return context;
};
