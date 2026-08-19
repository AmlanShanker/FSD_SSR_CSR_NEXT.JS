"use client";

import { useEffect, useState } from "react";
import MovieCard from "@/components/Moviecard";

interface Movie {
  id: number;
  title: string;
  genre: string;
  rating: number;
  price: number;
  poster: string;
}

export default function ClientMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/movies`)
      .then((response) => response.json())
      .then((data: Movie[]) => {
        setMovies(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  async function fetchMovieDetails(id: number) {
    setDetailsLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/movies/${id}`,
      );

      const data: Movie = await response.json();

      setSelectedMovie(data);
    } catch (error) {
      console.error(error);
    } finally {
      setDetailsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white">
      {/* NAVBAR */}

      <nav className="border-b border-white/10 bg-black/90 px-5 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎬</span>

            <span className="text-xl font-bold">
              Cine<span className="text-red-500">Verse</span>
            </span>
          </div>

          <div className="rounded-full bg-red-600/10 px-4 py-2 text-xs font-semibold text-red-400">
            CLIENT MODE
          </div>
        </div>
      </nav>

      {/* HEADER */}

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-red-950/30 via-black to-black" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-500">
            Interactive Movie Explorer
          </p>

          <h1 className="mt-4 text-4xl font-black sm:text-6xl">
            Discover your
            <span className="text-red-500"> next movie.</span>
          </h1>

          <p className="mt-5 max-w-xl text-zinc-400">
            Select a movie to fetch its latest details directly from our movie
            API.
          </p>
        </div>
      </section>

      {/* MOVIES */}

      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-8">
          <p className="text-sm text-zinc-500">AVAILABLE MOVIES</p>

          <h2 className="mt-2 text-3xl font-bold">Choose a movie</h2>
        </div>

        {loading ? (
          <div className="py-20 text-center text-zinc-500">
            Loading movies...
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {movies.map((movie) => (
              <div key={movie.id}>
                <MovieCard movie={movie} />

                <button
                  onClick={() => fetchMovieDetails(movie.id)}
                  className="mt-3 w-full rounded-lg bg-red-600 py-3 font-bold transition hover:bg-red-500"
                >
                  View Movie Details
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* MOVIE DETAILS */}

      {selectedMovie && (
        <section className="border-t border-white/10 bg-zinc-950">
          <div className="mx-auto max-w-5xl px-5 py-16">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-widest text-red-500">
                Movie Details
              </p>

              <h2 className="mt-2 text-3xl font-bold">Selected Movie</h2>
            </div>

            {detailsLoading ? (
              <div className="py-10 text-center">Fetching movie details...</div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
                <div className="grid md:grid-cols-2">
                  {/* POSTER */}

                  <div className="flex h-125 items-center justify-center bg-zinc-900 p-6">
                    <img
                      src={selectedMovie.poster}
                      alt={selectedMovie.title}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* DETAILS */}

                  <div className="flex flex-col justify-center p-8">
                    <span className="w-fit rounded-full bg-red-600/10 px-3 py-1 text-sm text-red-400">
                      {selectedMovie.genre}
                    </span>

                    <h3 className="mt-5 text-3xl font-black">
                      {selectedMovie.title}
                    </h3>

                    <div className="mt-8 grid grid-cols-2 gap-4">
                      <div className="rounded-xl bg-zinc-900 p-4">
                        <p className="text-xs text-zinc-500">RATING</p>

                        <p className="mt-1 text-xl font-bold text-yellow-400">
                          ⭐ {selectedMovie.rating}
                        </p>
                      </div>

                      <div className="rounded-xl bg-zinc-900 p-4">
                        <p className="text-xs text-zinc-500">TICKET</p>

                        <p className="mt-1 text-xl font-bold text-green-400">
                          ₹{selectedMovie.price}
                        </p>
                      </div>
                    </div>

                    <button className="mt-8 rounded-lg bg-red-600 py-3 font-bold hover:bg-red-500">
                      Book Tickets
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* FOOTER */}

      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-zinc-500">
        CineVerse · Client-Side Movie Explorer
      </footer>
    </main>
  );
}
