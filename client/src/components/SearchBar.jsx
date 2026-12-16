export default function SearchBar(props) {
  return (
    <form
      className="flex-1 max-w-2xl w-full flex flex-col sm:flex-row items-center gap-3 sm:gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        props.onSearch();
      }}
    >
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-0 shrink-0 flex items-baseline justify-center sm:justify-start group cursor-pointer">
        CS2
        <span className="text-blue-500 group-hover:text-orange-500 transition-colors">
          SCOUT
        </span>
        GG
      </h1>

      <div className="flex items-center gap-2 w-full">
        <input
          className="flex-1 min-w-0 bg-zinc-950 border border-zinc-700 focus:border-amber-500 focus:outline-none 
          rounded-lg px-4 py-2 text-zinc-100 placeholder-zinc-500 text-base sm:text-sm transition disabled:opacity-50"
          type="text"
          placeholder="Enter FACEIT nickname"
          disabled={props.isLoading}
          value={props.nickname}
          onChange={(e) => {
            props.onNicknameChange(e.target.value);
          }}
        />
        <button
          disabled={props.isLoading}
          className="bg-amber-500 hover:bg-amber-400 disabled:bg-amber-500/50 text-zinc-950 font-bold px-5 py-2 rounded-lg text-base sm:text-sm 
          transition cursor-pointer disabled:cursor-not-allowed shrink-0"
        >
          {props.isLoading ? "Searching..." : "Search"}
        </button>
      </div>
    </form>
  );
}
