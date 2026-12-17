const FEATURED_PLAYERS = [
  {
    name: "FalleN",
    faceitNick: "flnJESUS",
    image: "/players/fallen.png",
  },
  {
    name: "KSCERATO",
    faceitNick: "KSCERATO",
    image: "/players/kscerato.png",
  },
  {
    name: "yuurih",
    faceitNick: "yuurih",
    image: "/players/yuurih.png",
  },
  {
    name: "YEKINDAR",
    faceitNick: "YEKINDAR",
    image: "/players/yekindar.png",
  },
  {
    name: "molodoy",
    faceitNick: "molodoy-",
    image: "/players/molodoy.png",
  },
];

export default function SearchBar({
  nickname,
  activeNickname,
  onNicknameChange,
  onSearch,
  onReset,
  isLoading,
}) {
  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col xl:flex-row items-center justify-between gap-4">
      {/* LEWA STRONA: Logo + Wyszukiwarka */}
      <form
        className="w-full xl:flex-1 xl:max-w-xl flex flex-col sm:flex-row items-center gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          onSearch();
        }}
      >
        <h1
          onClick={onReset}
          title="Reset view"
          className="text-3xl sm:text-4xl font-bold tracking-tight mb-0 shrink-0 flex items-baseline justify-center sm:justify-start group cursor-pointer select-none"
        >
          CS2
          <span className="text-blue-500 group-hover:text-orange-500 transition-colors">
            SCOUT
          </span>
          GG
        </h1>

        <div className="flex items-center gap-2 w-full">
          <input
            className="flex-1 min-w-0 bg-zinc-950 border border-zinc-700 focus:border-amber-500 focus:outline-none rounded-lg px-4 py-2 text-zinc-100 placeholder-zinc-500 text-base sm:text-sm transition disabled:opacity-50"
            type="text"
            placeholder="Enter FACEIT nickname"
            disabled={isLoading}
            value={nickname}
            onChange={(e) => onNicknameChange(e.target.value)}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="bg-amber-500 hover:bg-amber-400 disabled:bg-amber-500/50 text-zinc-950 font-bold px-5 py-2 rounded-lg text-base sm:text-sm transition cursor-pointer disabled:cursor-not-allowed shrink-0"
          >
            {isLoading ? "Searching..." : "Search"}
          </button>
        </div>
      </form>

      {/* PRAWA STRONA: Szybki wybór pro graczy (FURIA) */}
      <div className="w-full xl:w-auto flex flex-col sm:flex-row items-center justify-center xl:justify-end gap-2.5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 shrink-0">
          Try Pros
        </span>

        <div className="flex flex-wrap items-center justify-center xl:justify-end gap-2">
          {FEATURED_PLAYERS.map((pro) => {
            const isActive =
              activeNickname?.toLowerCase() === pro.faceitNick.toLowerCase();

            return (
              <button
                key={pro.faceitNick}
                type="button"
                disabled={isLoading}
                onClick={() => onSearch(pro.faceitNick)}
                title={`Search ${pro.name} (${pro.faceitNick})`}
                className={`flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-lg border text-xs font-semibold transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  isActive
                    ? "bg-amber-500/15 border-amber-500 text-amber-400"
                    : "bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600 hover:text-zinc-100 hover:bg-zinc-800/70"
                }`}
              >
                <img
                  src={pro.image}
                  alt={pro.name}
                  className="w-7 h-7 rounded-md object-cover object-top bg-zinc-800 border border-zinc-700/80 shrink-0"
                />
                <span>{pro.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
