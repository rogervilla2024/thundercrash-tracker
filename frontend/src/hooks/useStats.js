import { useState, useEffect, useCallback } from 'react';
import { GAME_CONFIG, STATS_CONFIG, getStormLevel } from '../config/gameConfig';

/**
 * Statistics hook for Thundercrash game data
 * Fetches and manages game statistics, history, and analytics
 */
const useStats = () => {
  const [stats, setStats] = useState(STATS_CONFIG.defaultStats);
  const [history, setHistory] = useState([]);
  const [thunderBonusHistory, setThunderBonusHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch statistics from API
  const fetchStats = useCallback(async () => {
    try {
      const response = await fetch(`${GAME_CONFIG.api.baseUrl}${GAME_CONFIG.api.endpoints.stats}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setStats(data);
      setError(null);
    } catch (e) {
      console.error('[useStats] Failed to fetch stats:', e);
      setError('Failed to load statistics');
    }
  }, []);

  // Fetch game history from API
  const fetchHistory = useCallback(async (limit = STATS_CONFIG.historyLimit) => {
    try {
      const response = await fetch(
        `${GAME_CONFIG.api.baseUrl}${GAME_CONFIG.api.endpoints.history}?limit=${limit}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Enhance history with storm level info
      const enhancedHistory = data.map(game => ({
        ...game,
        stormLevel: getStormLevel(game.multiplier)
      }));

      setHistory(enhancedHistory);
      setError(null);
    } catch (e) {
      console.error('[useStats] Failed to fetch history:', e);
      setError('Failed to load game history');
    }
  }, []);

  // Fetch Thunder Bonus history
  const fetchThunderBonusHistory = useCallback(async () => {
    try {
      const response = await fetch(
        `${GAME_CONFIG.api.baseUrl}${GAME_CONFIG.api.endpoints.thunderBonus}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setThunderBonusHistory(data);
      setError(null);
    } catch (e) {
      console.error('[useStats] Failed to fetch Thunder Bonus history:', e);
      // Don't set error for this - it's not critical
    }
  }, []);

  // Add new game to history (called from WebSocket updates)
  const addGameToHistory = useCallback((game) => {
    const enhancedGame = {
      ...game,
      stormLevel: getStormLevel(game.multiplier)
    };

    setHistory(prev => {
      const newHistory = [enhancedGame, ...prev];
      // Keep only the configured limit
      return newHistory.slice(0, STATS_CONFIG.historyLimit);
    });

    // Update stats
    setStats(prev => {
      const newTotal = prev.totalGames + 1;
      const stormLevel = getStormLevel(game.multiplier);

      return {
        ...prev,
        totalGames: newTotal,
        averageMultiplier: ((prev.averageMultiplier * prev.totalGames) + game.multiplier) / newTotal,
        maxMultiplier: Math.max(prev.maxMultiplier, game.multiplier),
        stormDistribution: {
          ...prev.stormDistribution,
          [stormLevel.id]: (prev.stormDistribution[stormLevel.id] || 0) + 1
        },
        lastUpdated: new Date().toISOString()
      };
    });
  }, []);

  // Calculate storm level distribution percentages
  const getStormDistribution = useCallback(() => {
    const total = Object.values(stats.stormDistribution).reduce((a, b) => a + b, 0);

    if (total === 0) return {};

    return Object.entries(stats.stormDistribution).reduce((acc, [level, count]) => {
      acc[level] = {
        count,
        percentage: ((count / total) * 100).toFixed(2)
      };
      return acc;
    }, {});
  }, [stats.stormDistribution]);

  // Get recent streak of same storm level
  const getStormStreak = useCallback(() => {
    if (history.length === 0) return { level: null, count: 0 };

    const firstLevel = history[0]?.stormLevel?.id;
    let count = 0;

    for (const game of history) {
      if (game.stormLevel?.id === firstLevel) {
        count++;
      } else {
        break;
      }
    }

    return {
      level: history[0]?.stormLevel,
      count
    };
  }, [history]);

  // Get time since last Thunder Bonus
  const getTimeSinceThunderBonus = useCallback(() => {
    if (thunderBonusHistory.length === 0) return null;

    const lastBonus = new Date(thunderBonusHistory[0].timestamp);
    const now = new Date();
    const diffMs = now - lastBonus;

    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

    return { hours, minutes, lastBonus };
  }, [thunderBonusHistory]);

  // Initial data fetch
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      await Promise.all([
        fetchStats(),
        fetchHistory(),
        fetchThunderBonusHistory()
      ]);
      setIsLoading(false);
    };

    loadData();
  }, [fetchStats, fetchHistory, fetchThunderBonusHistory]);

  // Refresh stats periodically
  useEffect(() => {
    const interval = setInterval(() => {
      fetchStats();
    }, STATS_CONFIG.refreshInterval);

    return () => clearInterval(interval);
  }, [fetchStats]);

  return {
    stats,
    history,
    thunderBonusHistory,
    isLoading,
    error,
    fetchStats,
    fetchHistory,
    fetchThunderBonusHistory,
    addGameToHistory,
    getStormDistribution,
    getStormStreak,
    getTimeSinceThunderBonus
  };
};

export default useStats;
