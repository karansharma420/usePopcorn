import { useState, useEffect } from "react";

const KEY = "adcd22f2";

export function useMovies(query, callback) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(
    function () {
      //   callback?.(); //optional chaining

      const controller = new AbortController();
      async function fetchMovies() {
        try {
          setIsLoading(true);
          setError("");

          const res = await fetch(
            `http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,
            { signal: controller.signal }
          );

          if (!res.ok)
            throw new Error("Something went wrong with fetching movies");
          const data = await res.json();

          if (data.Response === "False") throw new Error("Movie not found");

          setMovies(data.Search);
          setError("");
          // console.log(data.Search);
          setIsLoading(false);
        } catch (err) {
          console.log(err.message);

          if (err.name !== "AbortError") {
            setError(err.message);
          }
        } finally {
          setIsLoading(false);
        }
        // .then((res) => res.json())
        // .then((data) => setMovies(data.Search));
      }

      if (query.length < 3) {
        setMovies([]);
        setError("");
        return;
      }
      //   handleCloseMovie();
      fetchMovies();

      return function () {
        controller.abort(); // aborting multiple request of searching a movie
        // Eg if MOVIE NAME IS HELLO THAN WHEN WE SEARCH FOR THE MOVIE WHEN WE TYPE "H" IT GENERATE A REQUEST THEN 2ND FOR "HE" THIRD FOR "HEL" AND SO ON
      };
    },
    [query]
  ); //useEffect avoids infinite request for fetching api
  return { movies, isLoading, error };
}
