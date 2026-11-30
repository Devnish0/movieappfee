import { useState } from "react";
import "./App.css";

const API_KEY = "7941d6dd";

const App = () => {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function searchMovie(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    let url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(search)}`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      if (data.Response === "False") throw new Error(data.Error);
      setResult(data.Search);
    } catch (e) {
      setResult([]);
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }
  return (
    <>
      <div className="container">
        <h1>Movie Search App</h1>
        <form onSubmit={searchMovie}>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button>search</button>
        </form>
        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}
        <ul>
          {result.map((m) => (
            <li key={m.imdbID}>
              {m.Poster !== "N/A" && (
                <img src={m.Poster} alt={m.Title} width="80" />
              )}
              {m.Title} ({m.Year})
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
export default App;
