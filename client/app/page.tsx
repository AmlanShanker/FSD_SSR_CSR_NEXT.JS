import MovieCard from "@/components/Moviecard";

interface Movie {
  id: number;
  title: string;
  genre: string;
  rating: number;
  price: number;
  poster: string;
}

interface Theatre {
  name: string;
  location: string;
  screens: number;
  type: string;
}

async function getMovies(): Promise<Movie[]> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/movies`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }

  return response.json();
}

const theatres: Theatre[] = [
  {
    name: "PVR Cinemas",
    location: "Koramangala, Bangalore",
    screens: 6,
    type: "Multiplex",
  },
  {
    name: "INOX",
    location: "Forum Mall, Bangalore",
    screens: 5,
    type: "Multiplex",
  },
  {
    name: "Cinepolis",
    location: "Nexus Mall, Bangalore",
    screens: 7,
    type: "Premium Multiplex",
  },
];

export default async function Home() {
  const movies = await getMovies();

  return (
    <main className="min-h-screen bg-black text-white">
      {/* NAVBAR */}

      <nav className="border-b border-white/10 bg-black/80 px-5 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎬</span>

            <span className="text-xl font-bold">
              Cine<span className="text-red-500">Verse</span>
            </span>
          </div>

          <div className="hidden gap-8 text-sm text-zinc-400 sm:flex">
            <span className="text-white">Movies</span>

            <span>Theatres</span>

            <span>Offers</span>
          </div>

          <button className="rounded-lg border border-white/20 px-4 py-2 text-sm hover:bg-white/10">
            Sign In
          </button>
        </div>
      </nav>

      {/* HERO */}

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-red-950/40 via-black to-black" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:py-28">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-red-500">
            Welcome to CineVerse
          </p>

          <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-6xl lg:text-7xl">
            Your next
            <span className="text-red-500"> movie night</span> starts here.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-7 text-zinc-400">
            Discover movies, explore theatres and book your next unforgettable
            cinema experience.
          </p>

          <button className="mt-8 rounded-lg bg-red-600 px-7 py-3 font-bold hover:bg-red-500">
            Explore Movies
          </button>
        </div>
      </section>

      {/* MOVIES */}

      <section className="mx-auto max-w-7xl px-5 py-14">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-red-500">
            Now Showing
          </p>

          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Movies in theatres
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* THEATRES */}

      <section className="border-t border-white/10 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-red-500">
              Find a cinema
            </p>

            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Our Theatres
            </h2>

            <p className="mt-3 max-w-xl text-zinc-500">
              Enjoy the latest movies across premium cinemas and multiplexes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {theatres.map((theatre) => (
              <div
                key={theatre.name}
                className="group rounded-2xl border border-white/10 bg-black p-6 transition hover:-translate-y-2 hover:border-red-500/50"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-red-600/10 text-3xl">
                  🎭
                </div>

                <h3 className="text-xl font-bold">{theatre.name}</h3>

                <p className="mt-2 text-sm text-zinc-500">
                  📍 {theatre.location}
                </p>

                <div className="mt-6 flex justify-between border-t border-white/10 pt-4 text-sm">
                  <span className="text-zinc-500">Screens</span>

                  <span className="font-semibold text-white">
                    {theatre.screens}
                  </span>
                </div>

                <div className="mt-2 flex justify-between text-sm">
                  <span className="text-zinc-500">Experience</span>

                  <span className="text-red-400">{theatre.type}</span>
                </div>

                <button className="mt-6 w-full rounded-lg border border-white/10 py-2 text-sm font-semibold hover:bg-white/10">
                  View Theatre
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-zinc-500">
        © 2026 CineVerse · Movie Ticket Booking System
      </footer>
    </main>
  );
}
