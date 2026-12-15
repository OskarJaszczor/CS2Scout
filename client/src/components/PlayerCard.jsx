export default function PlayerCard(props) {
  const { player, role, stats } = props.playerData;

  return (
    <section className="w-full max-w-5xl mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* LEWA KOLUMNA: Profil gracza, ELO, Level, Forma i Rola */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-2xl font-bold text-zinc-100 truncate">
              {player.nickName}
            </h2>
            {player.country && (
              <span className="bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold px-2.5 py-1 rounded">
                {player.country.toUpperCase()}
              </span>
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3">
              <p className="text-xs text-zinc-400 uppercase">ELO</p>
              <p className="text-xl font-bold text-amber-500">{player.elo}</p>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3">
              <p className="text-xs text-zinc-400 uppercase">Level</p>
              <p className="text-xl font-bold text-zinc-100">{player.level}</p>
            </div>
          </div>

          {stats?.recentResults?.length > 0 && (
            <div className="mt-4 bg-zinc-950 border border-zinc-800 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <p className="text-xs text-zinc-400 uppercase">
                  Ostatnie mecze
                </p>
                <span className="text-xs text-zinc-400">
                  Seria:{" "}
                  <strong className="text-zinc-200">
                    {stats.currentWinStreak}
                  </strong>
                </span>
              </div>
              <div className="mt-2 flex gap-1.5">
                {stats.recentResults.map((result, idx) => {
                  const isWin = result === "1";
                  return (
                    <span
                      key={idx}
                      className={`w-7 h-7 rounded flex items-center justify-center text-xs font-bold border ${
                        isWin
                          ? "bg-emerald-950/70 border-emerald-700 text-emerald-400"
                          : "bg-red-950/70 border-red-800 text-red-400"
                      }`}
                    >
                      {isWin ? "W" : "L"}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {role && (
          <div className="bg-zinc-950 border border-orange-500/40 rounded-lg p-4">
            <p className="text-xs text-zinc-400 uppercase">Wyznaczona rola</p>
            <p className="text-lg font-bold text-orange-500 mt-1">
              {role.role}
            </p>
            <p className="text-xs text-zinc-400 mt-1">
              Dopasowanie:{" "}
              <span className="text-zinc-200 font-semibold">
                {role.attribute}/100
              </span>
            </p>
          </div>
        )}
      </div>

      {/* PRAWA KOLUMNA: Siatka 3x3 kafelków ze statystykami */}
      {stats && (
        <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
            <span className="text-xs text-zinc-400 uppercase tracking-wider">
              K/D Ratio
            </span>
            <span className="text-3xl font-extrabold text-amber-500 mt-2">
              {stats.kdRatio}
            </span>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
            <span className="text-xs text-zinc-400 uppercase tracking-wider">
              Win Rate
            </span>
            <span className="text-3xl font-extrabold text-zinc-100 mt-2">
              {stats.winRatePercentage}%
            </span>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
            <span className="text-xs text-zinc-400 uppercase tracking-wider">
              ADR
            </span>
            <span className="text-3xl font-extrabold text-zinc-100 mt-2">
              {stats.adr}
            </span>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
            <span className="text-xs text-zinc-400 uppercase tracking-wider">
              HS%
            </span>
            <span className="text-3xl font-extrabold text-orange-500 mt-2">
              {stats.averageHeadshotsPercentage}%
            </span>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
            <span className="text-xs text-zinc-400 uppercase tracking-wider">
              Mecze
            </span>
            <span className="text-3xl font-extrabold text-zinc-100 mt-2">
              {stats.matches}
            </span>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
            <span className="text-xs text-zinc-400 uppercase tracking-wider">
              Entry Rate
            </span>
            <span className="text-3xl font-extrabold text-zinc-100 mt-2">
              {Math.round(Number(stats.entryRate) * 100).toFixed(1)}%
            </span>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
            <span className="text-xs text-zinc-400 uppercase tracking-wider">
              1v1 Win Rate
            </span>
            <span className="text-3xl font-extrabold text-zinc-100 mt-2">
              {Math.round(Number(stats.winRate1v1) * 100).toFixed(1)}%
            </span>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
            <span className="text-xs text-zinc-400 uppercase tracking-wider">
              Utility DMG / R
            </span>
            <span className="text-3xl font-extrabold text-zinc-100 mt-2">
              {stats.utilityDamagePerRound}
            </span>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
            <span className="text-xs text-zinc-400 uppercase tracking-wider">
              Najdłuższa seria
            </span>
            <span className="text-3xl font-extrabold text-emerald-400 mt-2">
              {stats.longestWinStreak}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
