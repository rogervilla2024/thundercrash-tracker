import React, { useState, useMemo } from 'react';

/**
 * Low RTP Warning - Thundercrash
 * Warning dashboard for Thundercrash's 95% RTP (WORST in category!)
 */
export function LowRTPWarning({ rtp = 95 }) {
  const [betAmount, setBetAmount] = useState(10);
  const [betsPerSession, setBetsPerSession] = useState(100);

  // All crash games RTP comparison (Thundercrash is WORST)
  const rtpComparison = [
    { name: 'Plinko', rtp: 99.0, provider: 'BGaming', color: 'bg-green-500' },
    { name: 'Aviator', rtp: 97.0, provider: 'Spribe', color: 'bg-green-400' },
    { name: 'JetX', rtp: 97.0, provider: 'SmartSoft', color: 'bg-green-400' },
    { name: 'Mines', rtp: 97.0, provider: 'Spribe', color: 'bg-green-400' },
    { name: 'Space XY', rtp: 97.0, provider: 'BGaming', color: 'bg-green-400' },
    { name: 'Pilot', rtp: 97.0, provider: 'Gamzix', color: 'bg-green-400' },
    { name: 'Chicken Road', rtp: 96.0, provider: 'Evoplay', color: 'bg-yellow-500' },
    { name: '1000x Busta', rtp: 96.0, provider: 'Gaming Corps', color: 'bg-yellow-500' },
    { name: 'Big Bass Crash', rtp: 95.5, provider: 'Pragmatic', color: 'bg-orange-500' },
    { name: 'Thundercrash', rtp: 95.0, provider: 'Thunderkick', color: 'bg-red-600', current: true }
  ].sort((a, b) => b.rtp - a.rtp);

  const calculations = useMemo(() => {
    const houseEdge = 100 - rtp;
    const totalWagered = betAmount * betsPerSession;
    const expectedLoss = totalWagered * (houseEdge / 100);

    // Compare with best (Plinko 99%)
    const bestRTP = 99.0;
    const lossAtBest = totalWagered * ((100 - bestRTP) / 100);
    const extraLoss = expectedLoss - lossAtBest;

    // Compare with standard (97%)
    const standardRTP = 97.0;
    const lossAtStandard = totalWagered * ((100 - standardRTP) / 100);
    const extraLossVsStandard = expectedLoss - lossAtStandard;

    // Annual cost if playing daily
    const annualCost = expectedLoss * 365;
    const annualDifference = extraLoss * 365;

    return {
      houseEdge,
      totalWagered,
      expectedLoss,
      lossAtBest,
      extraLoss,
      extraLossVsStandard,
      annualCost,
      annualDifference,
      percentageWorse: ((houseEdge / 1) * 100).toFixed(0) // vs 1% best
    };
  }, [betAmount, betsPerSession, rtp]);

  return (
    <div className="bg-gray-800 rounded-xl p-6 border-2 border-red-600">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-2xl">⚡</span>
        Low RTP Warning
        <span className="text-xs bg-red-600 text-white px-2 py-1 rounded ml-2 animate-pulse font-bold">95% RTP - WORST!</span>
      </h3>

      {/* Critical Warning Banner */}
      <div className="bg-red-900/50 border-2 border-red-500 rounded-lg p-4 mb-6">
        <div className="flex items-start gap-3">
          <span className="text-4xl">⚠️</span>
          <div>
            <h4 className="text-red-400 font-bold text-lg">THUNDERCRASH HAS THE WORST RTP!</h4>
            <p className="text-gray-300 mt-1">
              At <strong className="text-red-400">95% RTP</strong>, Thundercrash has the
              <strong className="text-red-400"> highest house edge</strong> of any major crash game.
              You lose <strong className="text-yellow-400">5x more</strong> per bet compared to Plinko!
            </p>
          </div>
        </div>
      </div>

      {/* Cost Calculator */}
      <div className="bg-gray-900 rounded-lg p-4 mb-6">
        <h4 className="text-white font-medium mb-3">Cost Calculator</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-gray-400 text-xs mb-1">Bet per Round ($)</label>
            <input
              type="number"
              value={betAmount}
              onChange={(e) => setBetAmount(parseFloat(e.target.value) || 1)}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-xs mb-1">Bets per Session</label>
            <input
              type="number"
              value={betsPerSession}
              onChange={(e) => setBetsPerSession(parseInt(e.target.value) || 1)}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-xs mb-1">Total Wagered</label>
            <div className="bg-gray-800 rounded px-3 py-2 text-blue-400 font-bold">
              ${calculations.totalWagered.toFixed(2)}
            </div>
          </div>
          <div>
            <label className="block text-gray-400 text-xs mb-1">House Edge</label>
            <div className="bg-gray-800 rounded px-3 py-2 text-red-400 font-bold">
              {calculations.houseEdge}% ⚠️
            </div>
          </div>
        </div>

        {/* Loss Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-red-900/30 border border-red-600 rounded-lg p-4 text-center">
            <div className="text-xs text-gray-400">You Lose at Thundercrash</div>
            <div className="text-3xl font-bold text-red-400">
              -${calculations.expectedLoss.toFixed(2)}
            </div>
            <div className="text-xs text-red-400">per session (5% edge)</div>
          </div>
          <div className="bg-green-900/30 border border-green-600 rounded-lg p-4 text-center">
            <div className="text-xs text-gray-400">Would Lose at Plinko</div>
            <div className="text-3xl font-bold text-green-400">
              -${calculations.lossAtBest.toFixed(2)}
            </div>
            <div className="text-xs text-green-400">per session (1% edge)</div>
          </div>
          <div className="bg-yellow-900/30 border border-yellow-600 rounded-lg p-4 text-center">
            <div className="text-xs text-gray-400">Extra You're Losing</div>
            <div className="text-3xl font-bold text-yellow-400">
              -${calculations.extraLoss.toFixed(2)}
            </div>
            <div className="text-xs text-yellow-400">wasted per session</div>
          </div>
        </div>

        {/* Annual Impact */}
        <div className="mt-4 p-4 bg-red-900/50 border border-red-500 rounded-lg">
          <h5 className="text-red-400 font-bold mb-2">📅 Annual Impact (if playing daily)</h5>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-xs text-gray-400">Annual Loss at Thundercrash</div>
              <div className="text-2xl font-bold text-red-400">
                -${calculations.annualCost.toFixed(0)}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-400">Extra Lost vs Plinko</div>
              <div className="text-2xl font-bold text-yellow-400">
                -${calculations.annualDifference.toFixed(0)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RTP Ranking */}
      <div className="bg-gray-900 rounded-lg p-4 mb-6">
        <h4 className="text-white font-medium mb-3">RTP Ranking (Thundercrash = Last Place)</h4>
        <div className="space-y-2">
          {rtpComparison.map((game, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-3 ${game.current ? 'bg-red-900/50 p-2 rounded-lg' : ''}`}
            >
              <div className="w-6 text-gray-400 text-sm">#{idx + 1}</div>
              <div className="w-32 text-sm truncate">
                <span className={game.current ? 'text-red-400 font-bold' : 'text-gray-300'}>
                  {game.name}
                </span>
              </div>
              <div className="flex-1 h-4 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full ${game.color}`}
                  style={{ width: `${(game.rtp - 90) * 10}%` }}
                />
              </div>
              <div className={`w-16 text-right font-bold ${game.current ? 'text-red-400' : 'text-gray-300'}`}>
                {game.rtp}%
              </div>
              {game.current && (
                <span className="text-red-400 text-xs font-bold animate-pulse">← WORST!</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Why So Low? */}
      <div className="bg-gray-900 rounded-lg p-4 mb-6">
        <h4 className="text-white font-medium mb-2">Why Does Thundercrash Have Low RTP?</h4>
        <ul className="space-y-2 text-sm text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-yellow-400">•</span>
            <span><strong>Brand Licensing:</strong> Thunderkick charges premium for their brand</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-400">•</span>
            <span><strong>Visual Quality:</strong> Higher production costs = lower player returns</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-400">•</span>
            <span><strong>Casino Preference:</strong> Casinos promote games with higher house edge</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-400">•</span>
            <span><strong>Player Awareness:</strong> Most players don't check RTP before playing</span>
          </li>
        </ul>
      </div>

      {/* Better Alternatives */}
      <div className="bg-green-900/30 border border-green-600/50 rounded-lg p-4 mb-4">
        <h4 className="text-green-400 font-bold mb-2">Better Alternatives (Same Fun, Better Odds)</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {rtpComparison.slice(0, 4).map((game, idx) => (
            <div key={idx} className="bg-gray-800 rounded-lg p-3 text-center">
              <div className="text-white font-bold">{game.name}</div>
              <div className="text-green-400 text-lg font-bold">{game.rtp}%</div>
              <div className="text-xs text-gray-500">{game.provider}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Final Warning */}
      <div className="p-4 bg-red-900/50 border-2 border-red-500 rounded-lg text-center">
        <p className="text-red-400 font-bold text-lg">
          ⚡ Don't Pay Extra for Worse Odds!
        </p>
        <p className="text-gray-300 mt-2">
          Thundercrash costs you ${calculations.extraLossVsStandard.toFixed(2)} more per ${calculations.totalWagered} wagered
          compared to standard 97% RTP crash games.
        </p>
      </div>
    </div>
  );
}

export default LowRTPWarning;
