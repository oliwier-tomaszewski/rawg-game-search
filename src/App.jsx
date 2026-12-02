import { useEffect, useState } from "react";
import GameCard from "./components/GameCard"

function App() {
  const [games, setGames] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://api.rawg.io/api/games?key=${import.meta.env.VITE_RAWG_KEY}`)
    .then(response => response.json())
    .then((data) => {
      setGames(data.results)
      setLoading(false)
    })
    .catch((error) => {
      console.error('błąd pobierania', error);
      setError("Nieudało się pobrać gier")
      setLoading(false)

      
    })
  }, [])
  
  const filteredGames = games.filter((game) =>
    game.name.toLocaleLowerCase().includes(text.toLocaleLowerCase()));
  return (
    <div>
      <h1>Game Search</h1>
      <input type="text" 
      value={text} 
      onChange={(event) => setText(event.target.value)}
      placeholder="wyszukaj gry"
      />
      {error && error}
      {loading && "ładowanie..."}

      {filteredGames.map((game) => (
        <GameCard
        key={game.id}
        name={game.name}
        rating={game.rating}
        genre={game.genres.map(genres => genres.name).join(", ")}
        />
      ))}
    </div>
  )
}

export default App