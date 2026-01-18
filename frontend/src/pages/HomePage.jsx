import { useState, useEffect, useMemo } from 'react';
import {
  Zap,
  TrendingUp,
  BarChart3,
  Clock,
  AlertTriangle,
  Cloud,
  CloudRain,
  CloudLightning,
  Tornado,
  Activity,
  Percent,
  Target,
  Award,
  RefreshCw
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import LiveFeed from '../components/LiveFeed';
import useWebSocket from '../hooks/useWebSocket';
import useStats from '../hooks/useStats';
import { GAME_CONFIG, STORM_LEVELS, THUNDER_BONUS, DISCLAIMERS, getStormLevel } from '../config/gameConfig';
import {
  formatMultiplier,
  formatNumber,
  formatPercentage,
  formatDuration,
  formatTimestamp,
  getMultiplierColorClass
} from '../utils/formatters';

/**
 * Statistics Card Component
 */
const StatCard = ({ icon: Icon, title, value, subtitle, trend, className = '' }) => (
  <div className={`storm-card p-4 sm:p-6 ${className}`}>
    <div className="flex items-start justify-between">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-storm-800/60 rounded-lg">
          <Icon className="w-5 h-5 text-thunder" />
        </div>
        <div>
          <p className="text-sm text-storm-400">{title}</p>
          <p className="text-2xl font-display font-bold text-storm-100">{value}</p>
          {subtitle && <p className="text-xs text-storm-500 mt-1">{subtitle}</p>}
        </div>
      </div>
      {trend && (
        <div className={`flex items-center gap-1 text-sm ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
          <TrendingUp className={`w-4 h-4 ${trend < 0 ? 'rotate-180' : ''}`} />
          <span>{Math.abs(trend).toFixed(1)}%</span>
        </div>
      )}
    </div>
  </div>
);

/**
 * Storm Distribution Chart Component
 */
const StormDistributionChart = ({ distribution }) => {
  const data = useMemo(() => {
    return Object.entries(STORM_LEVELS).map(([key, level]) => ({
      name: level.name,
      value: distribution[level.id]?.count || 0,
      percentage: distribution[level.id]?.percentage || 0,
      color: level.id === 'thunderstrike' ? '#facc15' :
        level.id === 'supercell' ? '#f97316' :
          level.id === 'thunder' ? '#eab308' :
            level.id === 'lightning' ? '#fbbf24' :
              level.id === 'storm' ? '#a855f7' :
                level.id === 'rain' ? '#3b82f6' : '#6b7280'
    }));
  }, [distribution]);

  return (
    <div className="storm-card p-4 sm:p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-storm-800/60 rounded-lg">
          <BarChart3 className="w-5 h-5 text-thunder" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-storm-100">Storm Distribution</h3>
          <p className="text-sm text-storm-400">Results by storm level</p>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical">
            <XAxis type="number" stroke="#6b7280" fontSize={12} />
            <YAxis type="category" dataKey="name" stroke="#6b7280" fontSize={12} width={100} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a0a2e',
                border: '1px solid #7c3aed',
                borderRadius: '8px',
                color: '#f3e8ff'
              }}
              formatter={(value, name) => [`${value} games (${data.find(d => d.name === name)?.percentage || 0}%)`, '']}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

/**
 * Multiplier History Chart Component
 */
const MultiplierHistoryChart = ({ history }) => {
  const chartData = useMemo(() => {
    return history.slice(0, 50).reverse().map((game, index) => ({
      index: index + 1,
      multiplier: game.multiplier,
      stormLevel: game.stormLevel?.name || getStormLevel(game.multiplier).name
    }));
  }, [history]);

  return (
    <div className="storm-card p-4 sm:p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-storm-800/60 rounded-lg">
          <TrendingUp className="w-5 h-5 text-thunder" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-storm-100">Multiplier History</h3>
          <p className="text-sm text-storm-400">Last 50 game results</p>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="multiplierGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="index" stroke="#6b7280" fontSize={12} />
            <YAxis stroke="#6b7280" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a0a2e',
                border: '1px solid #7c3aed',
                borderRadius: '8px',
                color: '#f3e8ff'
              }}
              formatter={(value) => [formatMultiplier(value), 'Multiplier']}
              labelFormatter={(label) => `Game #${label}`}
            />
            <Area
              type="monotone"
              dataKey="multiplier"
              stroke="#a855f7"
              strokeWidth={2}
              fill="url(#multiplierGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

/**
 * Thunder Bonus Section Component
 */
const ThunderBonusSection = ({ thunderBonusHistory, timeSinceBonus }) => (
  <div id="thunder-bonus" className="storm-card p-4 sm:p-6 thunder-bonus-active">
    <div className="flex items-center gap-3 mb-6">
      <div className="p-2 bg-thunder/20 rounded-lg">
        <Zap className="w-6 h-6 text-thunder" />
      </div>
      <div>
        <h3 className="text-xl font-semibold text-gradient-thunder font-display">Thunder Bonus</h3>
        <p className="text-sm text-storm-400">{THUNDER_BONUS.description}</p>
      </div>
    </div>

    {/* Bonus Tiers */}
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
      {Object.entries(THUNDER_BONUS.bonusMultipliers).map(([tier, info]) => (
        <div
          key={tier}
          className={`
            p-3 rounded-lg text-center border
            ${tier === 'diamond' ? 'bg-gradient-to-br from-thunder/20 to-thunder/5 border-thunder/30' :
              tier === 'platinum' ? 'bg-gradient-to-br from-storm-400/20 to-storm-400/5 border-storm-400/30' :
                tier === 'gold' ? 'bg-gradient-to-br from-yellow-500/20 to-yellow-500/5 border-yellow-500/30' :
                  tier === 'silver' ? 'bg-gradient-to-br from-gray-400/20 to-gray-400/5 border-gray-400/30' :
                    'bg-gradient-to-br from-orange-700/20 to-orange-700/5 border-orange-700/30'}
          `}
        >
          <p className="text-xs text-storm-400 uppercase tracking-wide">{info.name}</p>
          <p className="text-lg font-display font-bold text-storm-100 mt-1">
            {info.min}x - {info.max}x
          </p>
        </div>
      ))}
    </div>

    {/* Time Since Last Bonus */}
    <div className="flex items-center justify-between p-4 bg-storm-900/40 rounded-lg border border-storm-700/30">
      <div className="flex items-center gap-3">
        <Clock className="w-5 h-5 text-storm-400" />
        <div>
          <p className="text-sm text-storm-400">Time Since Last Thunder Bonus</p>
          {timeSinceBonus ? (
            <p className="text-lg font-display font-bold text-thunder">
              {formatDuration(timeSinceBonus.hours, timeSinceBonus.minutes)}
            </p>
          ) : (
            <p className="text-lg font-display text-storm-500">Calculating...</p>
          )}
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm text-storm-400">Total Recorded</p>
        <p className="text-lg font-display font-bold text-storm-100">
          {thunderBonusHistory.length}
        </p>
      </div>
    </div>

    {/* Disclaimer */}
    <div className="mt-4 p-3 bg-storm-800/30 rounded-lg border border-storm-700/20">
      <p className="text-xs text-storm-500 flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
        {DISCLAIMERS.gamblersFallacy}
      </p>
    </div>
  </div>
);

/**
 * About Section Component
 */
const AboutSection = () => (
  <div id="about" className="storm-card p-4 sm:p-6">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-storm-800/60 rounded-lg">
        <AlertTriangle className="w-5 h-5 text-thunder" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-storm-100">About Thundercrash</h3>
        <p className="text-sm text-storm-400">Game information and disclaimers</p>
      </div>
    </div>

    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-3 bg-storm-900/40 rounded-lg">
          <p className="text-xs text-storm-400">Provider</p>
          <p className="text-lg font-semibold text-storm-100">{GAME_CONFIG.provider}</p>
        </div>
        <div className="p-3 bg-storm-900/40 rounded-lg">
          <p className="text-xs text-storm-400">RTP</p>
          <p className="text-lg font-semibold text-thunder">{GAME_CONFIG.rtp}%</p>
        </div>
        <div className="p-3 bg-storm-900/40 rounded-lg">
          <p className="text-xs text-storm-400">House Edge</p>
          <p className="text-lg font-semibold text-storm-100">{GAME_CONFIG.houseEdge}%</p>
        </div>
        <div className="p-3 bg-storm-900/40 rounded-lg">
          <p className="text-xs text-storm-400">Max Multiplier</p>
          <p className="text-lg font-semibold text-storm-100">{formatNumber(GAME_CONFIG.maxMultiplier)}x</p>
        </div>
      </div>

      <div className="p-4 bg-storm-900/40 rounded-lg border border-storm-700/30">
        <h4 className="font-semibold text-storm-200 mb-2">Important Information</h4>
        <ul className="space-y-2 text-sm text-storm-400">
          <li className="flex items-start gap-2">
            <span className="text-thunder mt-1">1.</span>
            <span>{DISCLAIMERS.affiliation}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-thunder mt-1">2.</span>
            <span>{DISCLAIMERS.educational}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-thunder mt-1">3.</span>
            <span>{DISCLAIMERS.rtp}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
);

/**
 * HomePage Component
 * Main dashboard with live statistics and storm analytics
 */
const HomePage = () => {
  const { isConnected, lastMessage, reconnect } = useWebSocket();
  const {
    stats,
    history,
    thunderBonusHistory,
    isLoading,
    error,
    addGameToHistory,
    getStormDistribution,
    getStormStreak,
    getTimeSinceThunderBonus
  } = useStats();

  // Handle new game results from WebSocket
  useEffect(() => {
    if (lastMessage?.type === 'game_result') {
      addGameToHistory(lastMessage.data);
    }
  }, [lastMessage, addGameToHistory]);

  const stormDistribution = getStormDistribution();
  const stormStreak = getStormStreak();
  const timeSinceBonus = getTimeSinceThunderBonus();

  // Sample data for demo when no real data available
  const demoHistory = useMemo(() => {
    if (history.length > 0) return history;

    // Generate sample data for demonstration
    return Array.from({ length: 30 }, (_, i) => {
      const multiplier = Math.random() < 0.5
        ? 1 + Math.random() * 1.5
        : Math.random() < 0.7
          ? 2 + Math.random() * 8
          : Math.random() < 0.9
            ? 10 + Math.random() * 40
            : 50 + Math.random() * 100;

      return {
        id: `demo-${i}`,
        multiplier: parseFloat(multiplier.toFixed(2)),
        timestamp: new Date(Date.now() - i * 60000).toISOString(),
        stormLevel: getStormLevel(multiplier)
      };
    });
  }, [history]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-gradient-storm mb-4">
          Thundercrash Tracker
        </h1>
        <p className="text-storm-300 max-w-2xl mx-auto">
          Real-time statistics and storm analytics for Thundercrash.
          Track multiplier patterns, Thunder Bonus events, and historical data.
        </p>

        {/* Connection Status */}
        <div className="flex items-center justify-center gap-2 mt-4">
          <div className={`w-2.5 h-2.5 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
          <span className="text-sm text-storm-400">
            {isConnected ? 'Connected to live feed' : 'Connecting...'}
          </span>
          {!isConnected && (
            <button
              onClick={reconnect}
              className="ml-2 p-1 text-storm-400 hover:text-thunder transition-colors"
              aria-label="Reconnect"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={Activity}
          title="Total Games"
          value={formatNumber(stats.totalGames || demoHistory.length)}
          subtitle="All time tracked"
        />
        <StatCard
          icon={TrendingUp}
          title="Average Multiplier"
          value={formatMultiplier(stats.averageMultiplier || 2.45)}
          subtitle={`Expected: ~${(100 / GAME_CONFIG.rtp).toFixed(2)}x`}
        />
        <StatCard
          icon={Target}
          title="Max Multiplier"
          value={formatMultiplier(stats.maxMultiplier || 156.78)}
          subtitle="Highest recorded"
        />
        <StatCard
          icon={Award}
          title="Thunder Bonuses"
          value={formatNumber(stats.thunderBonusCount || thunderBonusHistory.length)}
          subtitle="Total triggered"
        />
      </div>

      {/* Current Storm Streak */}
      {stormStreak.level && stormStreak.count > 1 && (
        <div className="mb-8 p-4 bg-gradient-to-r from-storm-900/80 to-storm-800/60 rounded-xl border border-storm-700/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${stormStreak.level.bgClass}`}>
                <CloudLightning className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-storm-400">Current Streak</p>
                <p className="text-lg font-display font-bold text-storm-100">
                  {stormStreak.count}x {stormStreak.level.name} in a row
                </p>
              </div>
            </div>
            <p className="text-xs text-storm-500 max-w-xs text-right">
              Streaks are random. Each game is independent.
            </p>
          </div>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Live Feed - Takes 1 column */}
        <div className="lg:col-span-1">
          <LiveFeed
            games={demoHistory}
            isConnected={isConnected}
            maxDisplay={15}
          />
        </div>

        {/* Charts - Takes 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          <MultiplierHistoryChart history={demoHistory} />
          <StormDistributionChart distribution={stormDistribution} />
        </div>
      </div>

      {/* Thunder Bonus Section */}
      <div className="mb-8">
        <ThunderBonusSection
          thunderBonusHistory={thunderBonusHistory}
          timeSinceBonus={timeSinceBonus}
        />
      </div>

      {/* About Section */}
      <AboutSection />

      {/* Gambler's Fallacy Warning */}
      <div className="mt-8 p-4 bg-storm-900/50 rounded-xl border border-thunder/30">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-thunder flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-storm-100 mb-1">Understanding the Gambler's Fallacy</h4>
            <p className="text-sm text-storm-300">
              Many players believe that after a series of low multipliers, a high multiplier is "due."
              This is a cognitive bias known as the Gambler's Fallacy. In reality, each game round is
              completely independent. The probability of any outcome remains the same regardless of
              previous results. The statistics shown here are for informational purposes only and
              should never be used to predict future outcomes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
