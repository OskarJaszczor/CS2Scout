import { useState } from "react";
import "./App.css";
import "./components/PlayerCard";
import PlayerCard from "./components/PlayerCard";
import SearchBar from "./components/SearchBar";

export default function App() {
  const [nickname, setNickname] = useState("");
  const [cleanNick, setCleanNick] = useState("");
  const [playerData, setPlayerData] = useState(null);
  const [error, setError] = useState("");

  async function buttonHandler() {
    const cleanNick = nickname.trim();
    console.log("nick " + nickname);
    if (!{ cleanNick }) return;

    setError("");
    setPlayerData(null);

    try {
      const response = await fetch(
        `https://localhost:7007/api/player/${encodeURIComponent(nickname)}`,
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
    }
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center">
      <header className="w-full bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex items-center justify-between gap-6">
        <SearchBar
          nickname={nickname}
          onNicknameChange={setNickname}
          onSearch={buttonHandler}
        ></SearchBar>
      </header>

      {error && <p>{error}</p>}

      {playerData && <PlayerCard playerData={playerData} />}
    </main>
  );
}
