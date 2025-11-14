import { useState, useEffect } from "react";
import Search from "./components/search";
import Spinner from "./components/spinner";
import AnimeCard from "./components/animeCard";

const API_BASE_URL = "https://graphql.anilist.co";

const query = `
  query ($page: Int, $perPage: Int) {
    Page(page: $page, perPage: $perPage) {
      media(sort: POPULARITY_DESC, type: ANIME) {
        id
        title {
          romaji
          english
        }
        coverImage {
          large
        }
      }
    }
  }
`;

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [animeList, setAnimeList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAnimeList = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          query,
          variables: { page: 1, perPage: 10 },
        }),
      });

      const data = await response.json();

      if (data.errors) {
        setErrorMessage("Failed to fetch anime.");
        setAnimeList([]);
        return;
      }

      setAnimeList(data.data.Page.media);
    } catch (error) {
      console.error("Error fetching AniList data:", error);
      setErrorMessage("Failed to fetch anime.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnimeList();
  }, []);

  return (
    <main>
      <div className="relative z-10 flex justify-center pt-10"></div>
      <div className="pattern" />

      <div className="classWrapper">
        <header>
          <h1>
            Find <span>Anime</span> you'll enjoy!
          </h1>
        </header>

        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <section className="all-movies">
          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-white">{errorMessage}</p>
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-center">
              {animeList.map((anime) => (
                <AnimeCard key={anime.id} anime={anime} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
};

export default App;
