const ROLE_DESCRIPTIONS = {
  AWPer: "High sniper impact and strong long-range pick potential.",
  "Entry Fragger": "Aggressive opener creating space in early-round duels.",
  "Star Rifler": "High firepower, crisp aim, and consistent fragging output.",
  Clutcher: "Composed under pressure in late-round 1v1 situations.",
  "Utility Support": "High grenade damage and team-oriented utility usage.",
  "All-Rounder": "Balanced, adaptable impact across all core metrics.",
};

export default function PlayerCard({ playerData, isLoading = false }) {
  const { player, role, stats, recentMatches = [] } = playerData || {};
  const hasData = Boolean(player);

  const nickname = player?.nickname || player?.nickName;
  const avatarUrl = player?.avatar;
  const roleScore = role?.attribute ?? 0;

  const statTiles = [
    {
      label: "K/D Ratio",
      value: stats?.kdRatio,
      color: "text-amber-500",
    },
    {
      label: "Win Rate",
      value:
        stats?.winRatePercentage != null ? `${stats.winRatePercentage}%` : null,
      color: "text-zinc-100",
    },
    {
      label: "ADR",
      value: stats?.adr,
      color: "text-zinc-100",
    },
    {
      label: "HS%",
      value:
        stats?.averageHeadshotsPercentage != null
          ? `${stats.averageHeadshotsPercentage}%`
          : null,
      color: "text-orange-500",
    },
    {
      label: "Matches",
      value: stats?.matches,
      color: "text-zinc-100",
    },
    {
      label: "Entry Rate",
      value:
        stats?.entryRate != null
          ? `${(Number(stats.entryRate) * 100).toFixed(1)}%`
          : null,
      color: "text-zinc-100",
    },
    {
      label: "1v1 Win Rate",
      value:
        stats?.winRate1v1 != null
          ? `${(Number(stats.winRate1v1) * 100).toFixed(1)}%`
          : null,
      color: "text-zinc-100",
    },
    {
      label: "Utility DMG / R",
      value: stats?.utilityDamagePerRound,
      color: "text-zinc-100",
    },
    {
      label: "Longest Streak",
      value: stats?.longestWinStreak,
      color: "text-emerald-400",
    },
  ];

  const emptyMatches = Array.from({ length: 10 });

  return (
    <section
      className={`w-full max-w-7xl mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 transition-opacity ${
        isLoading ? "animate-pulse opacity-80" : ""
      }`}
    >
      {/* 1. LEFT COLUMN: Last 10 Matches */}
      <div className="lg:col-span-3 bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
            Last 10 Matches
          </h3>
          {hasData && recentMatches.length > 0 && (
            <span className="text-[11px] text-zinc-500">K / D / A</span>
          )}
        </div>

        <div className="flex flex-col gap-2 max-h-[540px] overflow-y-auto pr-2 custom-scrollbar">
          {recentMatches.length > 0
            ? recentMatches.slice(0, 10).map((match, idx) => {
                const isWin =
                  match.isWin ?? (match.result === "1" || match.result === 1);
                const mapName = match.map
                  ? match.map.replace(/^de_/i, "")
                  : "Unknown";

                return (
                  <div
                    key={match.matchId || idx}
                    className={`bg-zinc-950 border border-zinc-800/80 border-l-4 rounded-lg px-3 py-2.5 flex items-center justify-between gap-2 ${
                      isWin ? "border-l-emerald-500" : "border-l-red-500"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-zinc-100 capitalize truncate">
                          {mapName}
                        </span>
                        <span
                          className={`text-xs font-bold ${
                            isWin ? "text-emerald-400" : "text-red-400"
                          }`}
                        >
                          {match.score || (isWin ? "WIN" : "LOSS")}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        K/D:{" "}
                        <span className="text-zinc-200 font-medium">
                          {match.kdRatio ?? "—"}
                        </span>
                        {match.adr != null && (
                          <>
                            {" "}
                            • ADR:{" "}
                            <span className="text-zinc-200 font-medium">
                              {match.adr}
                            </span>
                          </>
                        )}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-xs font-mono font-semibold text-zinc-200">
                        {match.kills ?? 0}/{match.deaths ?? 0}/
                        {match.assists ?? 0}
                      </span>
                    </div>
                  </div>
                );
              })
            : emptyMatches.map((_, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-950/60 border border-zinc-800/60 border-l-4 border-l-zinc-700 rounded-lg px-3 py-2.5 flex items-center justify-between"
                >
                  <div>
                    <div className="h-3.5 w-16 bg-zinc-800/80 rounded" />
                    <div className="h-2.5 w-24 bg-zinc-800/50 rounded mt-1.5" />
                  </div>
                  <span className="text-xs font-mono text-zinc-600">—/—/—</span>
                </div>
              ))}
        </div>
      </div>

      {/* 2. MIDDLE COLUMN: Player Profile, ELO, Form & Expanded Role Card */}
      <div className="lg:col-span-3 bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-col gap-4">
        {/* Avatar + Nickname */}
        <div className="flex flex-col items-center text-center">
          <div className="relative">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={nickname || "Player avatar"}
                className="w-28 h-28 rounded-2xl object-cover border-2 border-zinc-700 shadow-lg bg-zinc-950"
              />
            ) : (
              <div className="w-28 h-28 rounded-2xl bg-zinc-950 border-2 border-dashed border-zinc-800 flex items-center justify-center text-zinc-600">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                  />
                </svg>
              </div>
            )}

            {player?.country && (
              <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-zinc-900 border border-zinc-700 text-zinc-200 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow">
                {player.country.toUpperCase()}
              </span>
            )}
          </div>

          <h2
            className={`mt-5 text-xl font-extrabold uppercase tracking-wide max-w-full truncate ${
              hasData ? "text-zinc-100" : "text-zinc-500"
            }`}
            title={nickname || ""}
          >
            {nickname || "Search a player"}
          </h2>
        </div>

        {/* ELO & Level */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3">
            <p className="text-xs text-zinc-400 uppercase">ELO</p>
            <p
              className={`text-xl font-bold mt-0.5 ${
                hasData ? "text-amber-500" : "text-zinc-600"
              }`}
            >
              {player?.elo ?? "—"}
            </p>
          </div>
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3">
            <p className="text-xs text-zinc-400 uppercase">Level</p>
            <p
              className={`text-xl font-bold mt-0.5 ${
                hasData ? "text-zinc-100" : "text-zinc-600"
              }`}
            >
              {player?.level ?? "—"}
            </p>
          </div>
        </div>

        {/* Recent Form (full-width 5-slot grid) */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <p className="text-xs text-zinc-400 uppercase">Recent Form</p>
            <span className="text-xs text-zinc-400">
              Streak:{" "}
              <strong className="text-zinc-200">
                {stats?.currentWinStreak ?? "—"}
              </strong>
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-5 gap-1.5">
            {stats?.recentResults?.length > 0
              ? stats.recentResults.slice(0, 5).map((result, idx) => {
                  const isWin = result === "1";
                  return (
                    <span
                      key={idx}
                      className={`h-8 rounded flex items-center justify-center text-xs font-bold border ${
                        isWin
                          ? "bg-emerald-950/70 border-emerald-700 text-emerald-400"
                          : "bg-red-950/70 border-red-800 text-red-400"
                      }`}
                    >
                      {isWin ? "W" : "L"}
                    </span>
                  );
                })
              : Array.from({ length: 5 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="h-8 rounded flex items-center justify-center text-xs font-bold border bg-zinc-900 border-zinc-800 text-zinc-600"
                  >
                    —
                  </span>
                ))}
          </div>
        </div>

        {/* Assigned Role (fills remaining space cleanly) */}
        <div
          className={`flex-1 bg-zinc-950 border rounded-lg p-4 flex flex-col justify-between gap-4 ${
            role ? "border-orange-500/40" : "border-zinc-800"
          }`}
        >
          <div>
            <p className="text-xs text-zinc-400 uppercase tracking-wider">
              Assigned Role
            </p>
            <p
              className={`text-xl font-extrabold mt-1 ${
                role ? "text-orange-500" : "text-zinc-600"
              }`}
            >
              {role?.role || "—"}
            </p>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              {role?.role
                ? ROLE_DESCRIPTIONS[role.role] ||
                  "Calculated via Z-Score & Sigmoid statistical model."
                : "Enter a FACEIT nickname to analyze stats and detect tactical role."}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-zinc-400 uppercase tracking-wider">
                Role Fit
              </span>
              <span className="text-zinc-200 font-semibold">
                {role?.attribute != null ? `${roleScore}/100` : "—"}
              </span>
            </div>
            <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-500"
                style={{
                  width: role
                    ? `${Math.min(100, Math.max(0, roleScore))}%`
                    : "0%",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. RIGHT COLUMN: 3x3 Stats Grid */}
      <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
        {statTiles.map((tile) => (
          <div
            key={tile.label}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between min-h-[120px]"
          >
            <span className="text-xs text-zinc-400 uppercase tracking-wider">
              {tile.label}
            </span>
            <span
              className={`text-3xl font-extrabold mt-2 ${
                tile.value != null ? tile.color : "text-zinc-700"
              }`}
            >
              {tile.value ?? "—"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
