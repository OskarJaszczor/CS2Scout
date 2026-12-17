import { useState } from "react";
import "./App.css";
import PlayerCard from "./components/PlayerCard";
import SearchBar from "./components/SearchBar";

export default function App() {
  const API_URL = import.meta.env.VITE_API_URL || "https://localhost:7007";
  const [nickname, setNickname] = useState("");
  const [playerData, setPlayerData] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSearch(overrideNick) {
    const rawNick = typeof overrideNick === "string" ? overrideNick : nickname;
    const cleanNick = rawNick.trim();

    if (!cleanNick) return;

    if (typeof overrideNick === "string") {
      setNickname(cleanNick);
    }

    setError("");
    setPlayerData(null);
    setIsLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/player/${encodeURIComponent(cleanNick)}`,
      );

      if (!response.ok) {
        throw new Error(
          response.status === 404
            ? "Player not found on FACEIT"
            : `Server error (${response.status})`,
        );
      }
      const data = await response.json();
      setPlayerData(data);
    } catch (err) {
      setError(err.message || "Failed to connect to the API");
    } finally {
      setIsLoading(false);
    }
  }

  function handleReset() {
    if (isLoading) return;
    setNickname("");
    setPlayerData(null);
    setError("");
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center pb-10">
      <header className="w-full bg-zinc-900 border-b border-zinc-800 px-4 sm:px-6 py-4">
        <SearchBar
          nickname={nickname}
          activeNickname={playerData?.player?.nickname}
          onNicknameChange={setNickname}
          onSearch={handleSearch}
          onReset={handleReset}
          isLoading={isLoading}
        />
      </header>

      <div className="w-full flex flex-col items-center px-4 sm:px-6">
        {error && (
          <p className="mt-6 bg-red-950/60 border border-red-800 text-red-300 px-4 py-3 rounded-lg text-sm">
            {error}
          </p>
        )}

        <PlayerCard playerData={playerData} isLoading={isLoading} />
      </div>
    </main>
  );
}
