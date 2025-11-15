import { useState, useEffect } from "react";
import Search from "./components/search";
import Spinner from "./components/spinner";
import AnimeCard from "./components/animeCard";
import { updateAnimeList } from "./appwrite";
import { getTrendingAnime } from "./appwrite";
import TrendingAnimeCard from "./components/trendingAnime";

const API_BASE_URL = "https://graphql.anilist.co";

const defaultQuery = `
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
        averageScore
        startDate {
          year
          month
          day
        }
        format
      }
    }
  }
`;

const searchQuery = `
  query ($page: Int, $perPage: Int, $search: String) {
    Page(page: $page, perPage: $perPage) {
      media(search: $search, type: ANIME) {
        id
        title {
          romaji
          english
        }
        coverImage {
          large
        }
        averageScore
        startDate {
          year
          month
          day
        }
        format
      }
    }
  }
`;

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [animeList, setAnimeList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [trendingAnimes, setTrendingAnimes] = useState([]);

  const [debouncedSearch, setDebouncedSearch] = useState(searchTerm);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const fetchAnimeList = async (search = "") => {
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
          query: search ? searchQuery : defaultQuery,
          variables: search
            ? { page: 1, perPage: 10, search }
            : { page: 1, perPage: 40 },
        }),
      });

      const data = await response.json();

      if (data.errors) {
        setErrorMessage("Failed to fetch anime.");
        setAnimeList([]);
        return;
      }

      const animeListResult = data.data.Page.media;

      setAnimeList(animeListResult);

      if (animeListResult.length > 0) {
        await updateAnimeList(search, animeListResult[0]);
      }
    } catch (error) {
      console.error("Error fetching AniList data:", error);
      setErrorMessage("Failed to fetch anime.");
    } finally {
      setIsLoading(false);
    }
  };

  const loadTrendingAnimes = async () => {
    try {
      const animes = await getTrendingAnime();
      setTrendingAnimes(animes);
    } catch (error) {
      console.error(`error fetching trending Animes: ${error}`);
    }
  };

  useEffect(() => {
    fetchAnimeList(debouncedSearch);
  }, [debouncedSearch]);

  useEffect(() => {
    loadTrendingAnimes();
  }, []);

  return (
    <main>
      <div className="relative z-10 flex justify-center pt-10"></div>
      <div className="pattern" />

      <div className="classWrapper mb-4">
        <header>
          <h1>
            Find <span>Anime</span> you'll enjoy!
          </h1>
        </header>

        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <br />
        {trendingAnimes.length > 0 && (
          <ul className="flex space-x-4 overflow-x-auto py-2">
            {animeList.slice(0, 5).map((anime, index) => (
              <TrendingAnimeCard
                key={anime.id}
                anime={anime}
                index={index}
                className="w-36 md:w-40 lg:w-44"
              />
            ))}
          </ul>
        )}
        <br />
        <section className="all-movies">
          <h2 class="text-[2.5rem] font-bold flex justify-start space-x-2">
            <span>Popular-</span>
            <span class="text-yellow-500">Anime</span>
            <span>-list</span>
          </h2>
          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-white">{errorMessage}</p>
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 justify-center">
              {animeList.slice(0, 20).map((anime) => (
                <AnimeCard key={anime.id} anime={anime} />
              ))}
            </ul>
          )}
        </section>
      </div>
      <div className="h-10"></div>
    </main>
  );
};

export default App;
