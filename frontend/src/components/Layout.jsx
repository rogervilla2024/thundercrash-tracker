import { Outlet, Link } from 'react-router-dom';
import { Footer } from '../../../../shared-core/components/footer/Footer'
import { Zap, Cloud, Menu, X, AlertTriangle, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { GAME_CONFIG, DISCLAIMERS, RESPONSIBLE_GAMBLING } from '../config/gameConfig';
import { SchemaMarkup } from '../../../../shared-core/components/SchemaMarkup'

const Layout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(true);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Schema.org SEO Markup */}
      <SchemaMarkup game={GAME_SEO} />

      {/* Storm Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="storm-cloud w-96 h-96 -top-48 -left-48 opacity-30" />
        <div className="storm-cloud w-80 h-80 top-1/4 -right-40 opacity-20" style={{ animationDelay: '-10s' }} />
        <div className="storm-cloud w-64 h-64 bottom-1/4 -left-32 opacity-25" style={{ animationDelay: '-20s' }} />
        <div className="absolute inset-0 bg-thunder-radial opacity-20" />
      </div>

      {/* Disclaimer Banner */}
      {showDisclaimer && (
        <div className="relative z-50 bg-gradient-to-r from-storm-900 via-storm-800 to-storm-900 border-b border-storm-700/50">
          <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-storm-200">
              <AlertTriangle className="w-4 h-4 text-thunder flex-shrink-0" />
              <span className="hidden sm:inline">{DISCLAIMERS.affiliation}</span>
              <span className="sm:hidden">NOT affiliated with Thunderkick</span>
            </div>
            <button
              onClick={() => setShowDisclaimer(false)}
              className="text-storm-400 hover:text-white transition-colors"
              aria-label="Close disclaimer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="relative z-40 bg-storm-950/80 backdrop-blur-md border-b border-storm-700/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-storm-600 to-storm-800 rounded-lg flex items-center justify-center shadow-storm group-hover:shadow-lightning transition-shadow duration-300">
                  <Zap className="w-6 h-6 text-thunder" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-thunder rounded-full animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl text-gradient-storm">
                  Thundercrash
                </span>
                <span className="text-xs text-storm-400 -mt-1">Tracker</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link
                to="/"
                className="text-storm-200 hover:text-thunder transition-colors font-medium"
              >
                Live Stats
              </Link>
              <a
                href="#history"
                className="text-storm-200 hover:text-thunder transition-colors font-medium"
              >
                History
              </a>
              <a
                href="#thunder-bonus"
                className="text-storm-200 hover:text-thunder transition-colors font-medium"
              >
                Thunder Bonus
              </a>
              <a
                href="#about"
                className="text-storm-200 hover:text-thunder transition-colors font-medium"
              >
                About
              </a>
            </nav>

            {/* Game Info Badge */}
            <div className="hidden lg:flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-storm-900/60 rounded-lg border border-storm-700/30">
                <Cloud className="w-4 h-4 text-storm-400" />
                <span className="text-sm text-storm-300">
                  by <span className="text-storm-100 font-medium">{GAME_CONFIG.provider}</span>
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-storm-900/60 rounded-lg border border-storm-700/30">
                <span className="text-sm text-storm-300">RTP</span>
                <span className="text-sm text-thunder font-bold font-display">{GAME_CONFIG.rtp}%</span>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-storm-300 hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden py-4 border-t border-storm-700/30">
              <div className="flex flex-col gap-2">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-storm-200 hover:bg-storm-800/50 rounded-lg transition-colors"
                >
                  Live Stats
                </Link>
                <a
                  href="#history"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-storm-200 hover:bg-storm-800/50 rounded-lg transition-colors"
                >
                  History
                </a>
                <a
                  href="#thunder-bonus"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-storm-200 hover:bg-storm-800/50 rounded-lg transition-colors"
                >
                  Thunder Bonus
                </a>
                <a
                  href="#about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-storm-200 hover:bg-storm-800/50 rounded-lg transition-colors"
                >
                  About
                </a>
                <div className="flex items-center gap-3 px-4 py-2 mt-2 border-t border-storm-700/30">
                  <span className="text-sm text-storm-400">Provider: {GAME_CONFIG.provider}</span>
                  <span className="text-sm text-thunder font-bold">RTP: {GAME_CONFIG.rtp}%</span>
                </div>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer
        gameName="Thundercrash"
        gameEmoji="⚡"
        domain="thundercrashtracker.com"
        primaryColor="#4c1d95"
        botUsername="ThundercrashBot"
        rtp={95}
        provider="Thunderkick"
      />
    </div>
  );
};

export default Layout;
