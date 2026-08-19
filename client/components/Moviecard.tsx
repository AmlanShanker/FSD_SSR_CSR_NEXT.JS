interface Movie {
  id: number;
  title: string;
  genre: string;
  rating: number;
  price: number;
  poster: string;
}

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl bg-zinc-900 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
      {/* Poster */}
      <div className="relative flex h-105 items-center justify-center overflow-hidden bg-black">
        <img
          src={movie.poster}
          alt={movie.title}
          className="h-full w-full object-contain transition duration-700 group-hover:scale-105"
        />

        {/* Rating */}
        <div className="absolute right-3 top-3 rounded-full bg-black/80 px-3 py-1 text-sm font-bold text-yellow-400 backdrop-blur">
          ⭐ {movie.rating}
        </div>

        {/* Genre */}
        <div className="absolute bottom-3 left-3 rounded-full bg-red-600/90 px-3 py-1 text-xs font-semibold text-white">
          {movie.genre}
        </div>
      </div>

      {/* Movie Details */}
      <div className="p-5">
        <h2 className="truncate text-xl font-bold text-white">{movie.title}</h2>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-zinc-500">TICKET PRICE</p>

            <p className="text-xl font-bold text-white">₹{movie.price}</p>
          </div>

          <button className="rounded-lg bg-red-600 px-5 py-2 font-semibold text-white transition hover:bg-red-500">
            Book
          </button>
        </div>
      </div>
    </div>
  );
}
