/**
 * Formatting utilities for Thundercrash Tracker
 */

/**
 * Format multiplier with appropriate decimal places
 * @param {number} multiplier - The multiplier value
 * @param {number} decimals - Number of decimal places (default: 2)
 * @returns {string} Formatted multiplier string
 */
export const formatMultiplier = (multiplier, decimals = 2) => {
  if (typeof multiplier !== 'number' || isNaN(multiplier)) {
    return '0.00x';
  }
  return `${multiplier.toFixed(decimals)}x`;
};

/**
 * Format large numbers with thousand separators
 * @param {number} num - The number to format
 * @returns {string} Formatted number string
 */
export const formatNumber = (num) => {
  if (typeof num !== 'number' || isNaN(num)) {
    return '0';
  }
  return num.toLocaleString('en-US');
};

/**
 * Format percentage value
 * @param {number} value - The percentage value
 * @param {number} decimals - Number of decimal places (default: 2)
 * @returns {string} Formatted percentage string
 */
export const formatPercentage = (value, decimals = 2) => {
  if (typeof value !== 'number' || isNaN(value)) {
    return '0.00%';
  }
  return `${value.toFixed(decimals)}%`;
};

/**
 * Format timestamp to readable date/time
 * @param {string|Date} timestamp - The timestamp to format
 * @param {object} options - Intl.DateTimeFormat options
 * @returns {string} Formatted date/time string
 */
export const formatTimestamp = (timestamp, options = {}) => {
  try {
    const date = timestamp instanceof Date ? timestamp : new Date(timestamp);

    const defaultOptions = {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      ...options
    };

    return date.toLocaleTimeString('en-US', defaultOptions);
  } catch (e) {
    return '--:--:--';
  }
};

/**
 * Format timestamp to date only
 * @param {string|Date} timestamp - The timestamp to format
 * @returns {string} Formatted date string
 */
export const formatDate = (timestamp) => {
  try {
    const date = timestamp instanceof Date ? timestamp : new Date(timestamp);

    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch (e) {
    return '--';
  }
};

/**
 * Format relative time (e.g., "2 minutes ago")
 * @param {string|Date} timestamp - The timestamp to format
 * @returns {string} Relative time string
 */
export const formatRelativeTime = (timestamp) => {
  try {
    const date = timestamp instanceof Date ? timestamp : new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;

    const seconds = Math.floor(diffMs / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) {
      return 'Just now';
    } else if (minutes < 60) {
      return `${minutes}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else if (days < 7) {
      return `${days}d ago`;
    } else {
      return formatDate(date);
    }
  } catch (e) {
    return '--';
  }
};

/**
 * Format duration in hours and minutes
 * @param {number} hours - Hours component
 * @param {number} minutes - Minutes component
 * @returns {string} Formatted duration string
 */
export const formatDuration = (hours, minutes) => {
  if (hours === 0 && minutes === 0) {
    return 'Just now';
  }

  const parts = [];
  if (hours > 0) {
    parts.push(`${hours}h`);
  }
  if (minutes > 0 || hours === 0) {
    parts.push(`${minutes}m`);
  }

  return parts.join(' ');
};

/**
 * Get storm level color class based on multiplier
 * @param {number} multiplier - The multiplier value
 * @returns {string} Tailwind color class
 */
export const getMultiplierColorClass = (multiplier) => {
  if (multiplier >= 100) return 'text-white glow-lightning';
  if (multiplier >= 50) return 'text-orange-400';
  if (multiplier >= 10) return 'text-thunder glow-thunder';
  if (multiplier >= 5) return 'text-yellow-400';
  if (multiplier >= 2) return 'text-storm-400';
  if (multiplier >= 1.5) return 'text-blue-400';
  return 'text-gray-400';
};

/**
 * Get storm level background class based on multiplier
 * @param {number} multiplier - The multiplier value
 * @returns {string} CSS class for background
 */
export const getMultiplierBgClass = (multiplier) => {
  if (multiplier >= 100) return 'multiplier-thunderstrike';
  if (multiplier >= 50) return 'multiplier-supercell';
  if (multiplier >= 10) return 'multiplier-thunder';
  if (multiplier >= 5) return 'multiplier-lightning';
  if (multiplier >= 2) return 'multiplier-storm';
  if (multiplier >= 1.5) return 'multiplier-rain';
  return 'multiplier-drizzle';
};

/**
 * Truncate text with ellipsis
 * @param {string} text - The text to truncate
 * @param {number} maxLength - Maximum length before truncation
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) {
    return text || '';
  }
  return `${text.substring(0, maxLength)}...`;
};

/**
 * Format game ID for display
 * @param {string} gameId - The full game ID
 * @returns {string} Shortened game ID
 */
export const formatGameId = (gameId) => {
  if (!gameId) return '--';
  if (gameId.length <= 8) return gameId;
  return `${gameId.substring(0, 4)}...${gameId.substring(gameId.length - 4)}`;
};

/**
 * Calculate and format RTP deviation
 * @param {number} observed - Observed RTP percentage
 * @param {number} expected - Expected RTP percentage (default: 95%)
 * @returns {object} Deviation info with value and direction
 */
export const formatRtpDeviation = (observed, expected = 95) => {
  const deviation = observed - expected;
  const direction = deviation > 0 ? 'above' : deviation < 0 ? 'below' : 'at';

  return {
    value: Math.abs(deviation).toFixed(2),
    direction,
    formatted: `${Math.abs(deviation).toFixed(2)}% ${direction} expected`
  };
};

export default {
  formatMultiplier,
  formatNumber,
  formatPercentage,
  formatTimestamp,
  formatDate,
  formatRelativeTime,
  formatDuration,
  getMultiplierColorClass,
  getMultiplierBgClass,
  truncateText,
  formatGameId,
  formatRtpDeviation
};
