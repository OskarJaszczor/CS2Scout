import { useState } from 'react'
import './App.css'

export default function App() {
  const [nickname, setNickname] = useState("")
  const [cleanNick, setCleanNick] = useState("")
  const [message, setMessage] = useState("Szukaj nick")
  const [elo, setElo] = useState(null)
  const [playerData, setPlayerData] = useState(null)
  const [error, setError] = useState("")


  async function buttonHandler(){
    const cleanNick = nickname.trim();
    if(!{cleanNick})
      return;
    
    setError("")
    setPlayerData(null)
    setMessage("Szukany gracz: " + nickname)

    try{
      const response = await fetch(
        `https://localhost:7007/api/player/${encodeURIComponent(nickname)}`
      )
      
      if(!response.ok){
        throw new Error(
          response.status === 404
          ? "Nie znaleziono gracza na Faceit"
          : `Błąd servera (${response.status})`
        )
      }
      const data = await response.json()
      setPlayerData(data)
      setMessage("")
      console.log(playerData.player.elo)
      setElo(playerData.player.elo)
      //console.log(playerData.player.nickname)

    }catch(err){
      setMessage("")
      setError(err.message || "Nie udalo sie polaczyc z API")
    }


  }

  return(
    <main>
      <h1>CS2Scout</h1>
      <input type="text" value={nickname} onChange={(e)=>{setNickname(e.target.value)}}/>
      <button className='butt1' onClick={()=>{buttonHandler()}}>Szukaj</button>
      <p>{error}</p>
      <p>{nickname} {elo}</p>


{playerData && (
  <section className="player-card">
    <div className="player-header">
      <h2>
        {playerData.player.nickName}{" "}
        <span>({playerData.player.country?.toUpperCase()})</span>
      </h2>
      <p>
        <strong>ELO:</strong> {playerData.player.elo} |{" "}
        <strong>Level:</strong> {playerData.player.level}
      </p>
    </div>

    {playerData.role && (
      <div className="role-box">
        <strong>Wyznaczona rola:</strong> {playerData.role.role}{" "}
        <span>(wynik: {playerData.role.attribute ?? playerData.role.atribute})</span>
      </div>
    )}

    {playerData.stats && (
      <div className="stats-grid">
        <div>Mecze: <strong>{playerData.stats.matches}</strong></div>
        <div>Win rate: <strong>{playerData.stats.winRatePercentage}%</strong></div>
        <div>K/D: <strong>{playerData.stats.kdRatio}</strong></div>
        <div>ADR: <strong>{playerData.stats.adr}</strong></div>
        <div>HS%: <strong>{playerData.stats.averageHeadshotsPercentage}%</strong></div>
      </div>
    )}
  </section>
)}

    </main>  
  )

}


