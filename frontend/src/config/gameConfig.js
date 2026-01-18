/**
 * Thundercrash Game Configuration
 * Game by Thunderkick
 */

export const GAME_CONFIG = {
  // Stats Page Config
  gameId: 'thundercrash',
  apiBaseUrl: import.meta.env.VITE_API_URL || 'http://localhost:8017',

  name: 'Thundercrash',
  provider: 'Thunderkick',
  rtp: 95.0,
  houseEdge: 5.0,
  maxMultiplier: 50000,
  domain: 'thundercrashtracker.com',

  // API Configuration
  api: {
    baseUrl: '/api',
    wsUrl: '/ws',
    endpoints: {
      stats: '/stats',
      history: '/history',
      live: '/live',
      thunderBonus: '/thunder-bonus'
    }
  }
};

/**
 * Storm Level Configuration
 * Defines the storm intensity levels based on multiplier ranges
 */
export const STORM_LEVELS = {
  DRIZZLE: {
    id: 'drizzle',
    name: 'Drizzle',
    icon: '🌧️',
    minMultiplier: 1.0,
    maxMultiplier: 1.49,
    color: 'gray',
    bgClass: 'multiplier-drizzle',
    levelClass: 'storm-level-drizzle',
    description: 'Light drizzle - calm start'
  },
  RAIN: {
    id: 'rain',
    name: 'Rain',
    icon: '🌧️',
    minMultiplier: 1.5,
    maxMultiplier: 1.99,
    color: 'blue',
    bgClass: 'multiplier-rain',
    levelClass: 'storm-level-rain',
    description: 'Steady rain - building momentum'
  },
  STORM: {
    id: 'storm',
    name: 'Storm',
    icon: '⛈️',
    minMultiplier: 2.0,
    maxMultiplier: 4.99,
    color: 'purple',
    bgClass: 'multiplier-storm',
    levelClass: 'storm-level-storm',
    description: 'Storm brewing - intensity rising'
  },
  LIGHTNING: {
    id: 'lightning',
    name: 'Lightning',
    icon: '⚡',
    minMultiplier: 5.0,
    maxMultiplier: 9.99,
    color: 'yellow',
    bgClass: 'multiplier-lightning',
    levelClass: 'storm-level-lightning',
    description: 'Lightning strikes - electric energy'
  },
  THUNDER: {
    id: 'thunder',
    name: 'Thunder',
    icon: '🌩️',
    minMultiplier: 10.0,
    maxMultiplier: 49.99,
    color: 'gold',
    bgClass: 'multiplier-thunder',
    levelClass: 'storm-level-thunder',
    description: 'Thunder roars - powerful forces'
  },
  SUPERCELL: {
    id: 'supercell',
    name: 'Supercell',
    icon: '🌪️',
    minMultiplier: 50.0,
    maxMultiplier: 99.99,
    color: 'orange',
    bgClass: 'multiplier-supercell',
    levelClass: 'storm-level-supercell',
    description: 'Supercell formation - extreme conditions'
  },
  THUNDERSTRIKE: {
    id: 'thunderstrike',
    name: 'THUNDERSTRIKE!',
    icon: '⚡⚡',
    minMultiplier: 100.0,
    maxMultiplier: Infinity,
    color: 'white',
    bgClass: 'multiplier-thunderstrike',
    levelClass: 'storm-level-thunderstrike',
    description: 'THUNDERSTRIKE - legendary storm event!'
  }
};

/**
 * Get storm level for a given multiplier
 * @param {number} multiplier - The game multiplier
 * @returns {object} Storm level configuration
 */
export const getStormLevel = (multiplier) => {
  if (multiplier >= 100) return STORM_LEVELS.THUNDERSTRIKE;
  if (multiplier >= 50) return STORM_LEVELS.SUPERCELL;
  if (multiplier >= 10) return STORM_LEVELS.THUNDER;
  if (multiplier >= 5) return STORM_LEVELS.LIGHTNING;
  if (multiplier >= 2) return STORM_LEVELS.STORM;
  if (multiplier >= 1.5) return STORM_LEVELS.RAIN;
  return STORM_LEVELS.DRIZZLE;
};

/**
 * Thunder Bonus Configuration
 * Special bonus feature unique to Thundercrash
 */
export const THUNDER_BONUS = {
  name: 'Thunder Bonus',
  description: 'Special bonus round triggered by lightning patterns',
  triggerConditions: [
    'Consecutive Lightning level multipliers',
    'Random storm cell activation',
    'Pattern-based triggers'
  ],
  bonusMultipliers: {
    bronze: { min: 2, max: 5, name: 'Bronze Storm' },
    silver: { min: 5, max: 10, name: 'Silver Storm' },
    gold: { min: 10, max: 25, name: 'Gold Storm' },
    platinum: { min: 25, max: 100, name: 'Platinum Storm' },
    diamond: { min: 100, max: 500, name: 'Diamond Storm' }
  }
};

/**
 * Statistics Configuration
 */
export const STATS_CONFIG = {
  refreshInterval: 5000, // 5 seconds
  historyLimit: 100,
  chartDataPoints: 50,

  // Default statistics structure
  defaultStats: {
    totalGames: 0,
    averageMultiplier: 0,
    maxMultiplier: 0,
    stormDistribution: {
      drizzle: 0,
      rain: 0,
      storm: 0,
      lightning: 0,
      thunder: 0,
      supercell: 0,
      thunderstrike: 0
    },
    thunderBonusCount: 0,
    lastUpdated: null
  }
};

/**
 * Responsible Gambling Configuration
 */
export const RESPONSIBLE_GAMBLING = {
  warnings: [
    'Gambling can be addictive. Play responsibly.',
    'Never gamble more than you can afford to lose.',
    'Set limits on your time and money spent gambling.',
    'Take regular breaks from gambling activities.',
    'Gambling is not a way to make money.',
    'If gambling stops being fun, stop playing.'
  ],
  helplines: [
    {
      name: 'National Problem Gambling Helpline',
      phone: '1-800-522-4700',
      available: '24/7',
      region: 'US'
    },
    {
      name: 'GamCare',
      phone: '0808 8020 133',
      website: 'https://www.gamcare.org.uk',
      region: 'UK'
    },
    {
      name: 'Gambling Help Online',
      phone: '1800 858 858',
      website: 'https://www.gamblinghelponline.org.au',
      region: 'AU'
    }
  ],
  resources: [
    {
      name: 'Gamblers Anonymous',
      url: 'https://www.gamblersanonymous.org'
    },
    {
      name: 'BeGambleAware',
      url: 'https://www.begambleaware.org'
    },
    {
      name: 'National Council on Problem Gambling',
      url: 'https://www.ncpgambling.org'
    }
  ],
  ageRestriction: 18,
  disclaimer: 'This website is for educational and statistical tracking purposes only. We do not encourage gambling. Past results do not predict future outcomes. The house always has an edge.'
};

/**
 * Disclaimer Configuration
 */
export const DISCLAIMERS = {
  affiliation: 'Thundercrash Tracker is NOT affiliated with, endorsed by, or connected to Thunderkick in any way. Thundercrash is a trademark of Thunderkick.',
  educational: 'This website provides statistical information for educational purposes only. We do not facilitate real-money gambling.',
  gamblersFallacy: 'IMPORTANT: Past results do not influence future outcomes. Each game round is independent. Believing that past results affect future outcomes is known as the Gambler\'s Fallacy.',
  rtp: `Thundercrash has an RTP (Return to Player) of ${GAME_CONFIG.rtp}%, meaning the house edge is ${GAME_CONFIG.houseEdge}%. Over time, the house always wins on average.`,
  legal: 'Online gambling laws vary by jurisdiction. It is your responsibility to ensure online gambling is legal in your area before participating.'
};

export default GAME_CONFIG;
