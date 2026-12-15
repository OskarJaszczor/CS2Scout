import { useState } from "react";
import "./App.css";
import "./components/PlayerCard";
import PlayerCard from "./components/PlayerCard";
import SearchBar from "./components/SearchBar";

export default function App() {
  const API_URL = import.meta.env.VITE_API_URL || "https://localhost:7007";
  const [nickname, setNickname] = useState("");
  const [playerData, setPlayerData] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function buttonHandler() {
    const cleanNick = nickname.trim();

    if (!cleanNick) return;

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
            ? "Nie znaleziono gracza na Faceit"
            : `Błąd servera (${response.status})`,
        );
      }
      const data = await response.json();
      setPlayerData(data);
    } catch (err) {
      setError(err.message || "Nie udalo sie polaczyc z API");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center">
      <header className="w-full bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex items-center justify-between gap-6">
        <SearchBar
          nickname={nickname}
          onNicknameChange={setNickname}
          onSearch={buttonHandler}
          isLoading={isLoading}
        ></SearchBar>
      </header>

      {isLoading && (
        <p className="mt-8 text-sm text-zinc-400 animate-pulse">
          Pobieranie danych gracza z Faceit...
        </p>
      )}

      {error && (
        <p className="mt-8 bg-red-950/60 border border-red-800 text-red-300 px-4 py-3 rounded-lg text-sm">
          {error}
        </p>
      )}

      {playerData && <PlayerCard playerData={playerData} />}
    </main>
  );
}
