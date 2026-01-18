import { useState, useEffect, useRef } from 'react';
import { Zap, Cloud, CloudRain, CloudLightning, Tornado, Activity } from 'lucide-react';
import { getStormLevel, STORM_LEVELS } from '../config/gameConfig';
import { formatMultiplier, formatTimestamp, formatRelativeTime } from '../utils/formatters';

/**
 * Get icon component for storm level
 */
const getStormIcon = (stormLevel) => {
  switch (stormLevel?.id) {
    case 'thunderstrike':
      return <Zap className="w-5 h-5" />;
    case 'supercell':
      return <Tornado className="w-5 h-5" />;
    case 'thunder':
    case 'lightning':
      return <CloudLightning className="w-5 h-5" />;
    case 'storm':
      return <CloudRain className="w-5 h-5" />;
    default:
      return <Cloud className="w-5 h-5" />;
  }
};

/**
 * Individual game result row
 */
const GameRow = ({ game, isNew }) => {
  const stormLevel = game.stormLevel || getStormLevel(game.multiplier);

  return (
    <div
      className={`
        flex items-center justify-between p-3 rounded-lg border transition-all duration-500
        ${isNew ? 'animate-lightning-flash bg-storm-800/60' : 'bg-storm-900/40'}
        ${stormLevel.id === 'thunderstrike' ? 'border-thunder/50 shadow-lightning' : 'border-storm-700/30'}
      `}
    >
      <div className="flex items-center gap-3">
        {/* Storm Level Icon */}
        <div className={`
          p-2 rounded-lg
          ${stormLevel.id === 'thunderstrike' ? 'bg-thunder/20 text-thunder' :
            stormLevel.id === 'supercell' ? 'bg-orange-500/20 text-orange-400' :
              stormLevel.id === 'thunder' ? 'bg-thunder/20 text-thunder' :
                stormLevel.id === 'lightning' ? 'bg-yellow-500/20 text-yellow-400' :
                  stormLevel.id === 'storm' ? 'bg-storm-500/20 text-storm-400' :
                    'bg-storm-700/20 text-storm-400'}
        `}>
          {getStormIcon(stormLevel)}
        </div>

        {/* Storm Level Name */}
        <div className="flex flex-col">
          <span className={`
            text-sm font-medium
            ${stormLevel.id === 'thunderstrike' ? 'text-thunder font-bold' :
              stormLevel.id === 'supercell' ? 'text-orange-400' :
                stormLevel.id === 'thunder' ? 'text-thunder' :
                  stormLevel.id === 'lightning' ? 'text-yellow-400' :
                    'text-storm-300'}
          `}>
            {stormLevel.name}
          </span>
          <span className="text-xs text-storm-500">
            {formatRelativeTime(game.timestamp)}
          </span>
        </div>
      </div>

      {/* Multiplier */}
      <div className={`
        px-3 py-1.5 rounded-lg font-display font-bold text-lg
        ${stormLevel.bgClass}
      `}>
        {formatMultiplier(game.multiplier)}
      </div>
    </div>
  );
};

/**
 * Storm Level Legend
 */
const StormLegend = () => {
  const levels = Object.values(STORM_LEVELS);

  return (
    <div className="p-4 bg-storm-900/40 rounded-lg border border-storm-700/30">
      <h4 className="text-sm font-semibold text-storm-200 mb-3 flex items-center gap-2">
        <CloudLightning className="w-4 h-4 text-thunder" />
        Storm Levels
      </h4>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {levels.map((level) => (
          <div
            key={level.id}
            className="flex flex-col items-center p-2 rounded-lg bg-storm-800/30"
          >
            <div className={`storm-level-indicator ${level.levelClass} mb-1`} />
            <span className="text-xs text-storm-300 text-center">{level.name}</span>
            <span className="text-xs text-storm-500">
              {level.minMultiplier}x{level.maxMultiplier === Infinity ? '+' : `-${level.maxMultiplier}x`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Live Feed Component
 * Displays real-time game results with storm terminology
 */
const LiveFeed = ({ games = [], isConnected = false, maxDisplay = 20 }) => {
  const [newGameIds, setNewGameIds] = useState(new Set());
  const previousGamesRef = useRef([]);

  // Track new games for animation
  useEffect(() => {
    if (games.length > 0 && previousGamesRef.current.length > 0) {
      const previousIds = new Set(previousGamesRef.current.map(g => g.id || g.gameId));
      const newIds = games
        .filter(g => !previousIds.has(g.id || g.gameId))
        .map(g => g.id || g.gameId);

      if (newIds.length > 0) {
        setNewGameIds(new Set(newIds));

        // Clear new status after animation
        setTimeout(() => {
          setNewGameIds(new Set());
        }, 2000);
      }
    }

    previousGamesRef.current = games;
  }, [games]);

  const displayGames = games.slice(0, maxDisplay);

  return (
    <div className="storm-card p-4 sm:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-storm-800/60 rounded-lg">
            <Activity className="w-5 h-5 text-thunder" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-storm-100">Live Storm Feed</h3>
            <p className="text-sm text-storm-400">Real-time game results</p>
          </div>
        </div>

        {/* Connection Status */}
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
          <span className="text-sm text-storm-400">
            {isConnected ? 'Live' : 'Offline'}
          </span>
        </div>
      </div>

      {/* Storm Legend */}
      <div className="mb-4">
        <StormLegend />
      </div>

      {/* Games List */}
      <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
        {displayGames.length > 0 ? (
          displayGames.map((game, index) => (
            <GameRow
              key={game.id || game.gameId || index}
              game={game}
              isNew={newGameIds.has(game.id || game.gameId)}
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Cloud className="w-12 h-12 text-storm-600 mb-3" />
            <p className="text-storm-400">Waiting for storm activity...</p>
            <p className="text-sm text-storm-500 mt-1">
              {isConnected ? 'Connected and monitoring' : 'Connecting to server...'}
            </p>
          </div>
        )}
      </div>

      {/* Footer Stats */}
      {displayGames.length > 0 && (
        <div className="mt-4 pt-4 border-t border-storm-700/30 flex items-center justify-between">
          <span className="text-sm text-storm-400">
            Showing {displayGames.length} recent storms
          </span>
          <span className="text-sm text-storm-500">
            Last update: {formatTimestamp(new Date())}
          </span>
        </div>
      )}
    </div>
  );
};

export default LiveFeed;
