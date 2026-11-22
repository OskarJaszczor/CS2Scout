export default function PlayerCard(props) {
  const { player, role, stats } = props.playerData;

  return (
    <section className="w-full max-w-5xl mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* LEWA KOLUMNA: Profil gracza, ELO, Level i Rola */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-col justify-between gap-6">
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
        </div>

        {role && (
          <div className="bg-zinc-950 border border-orange-500/40 rounded-lg p-4">
            <p className="text-xs text-zinc-400 uppercase">Wyznaczona rola</p>
            <p className="text-lg font-bold text-orange-500 mt-1">
              {role.role}
            </p>
            <p className="text-xs text-zinc-400 mt-1">
              Wynik:{" "}
              <span className="text-zinc-200 font-semibold">
                {role.attribute}
              </span>
            </p>
          </div>
        )}
      </div>

      {/* PRAWA KOLUMNA: Siatka kafelków ze statystykami */}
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
              {stats.entryRate}%
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
