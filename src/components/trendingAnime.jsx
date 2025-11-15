const TrendingAnimeCard = ({ anime, index }) => {
  const { coverImage, title } = anime;

  return (
    <li className="relative bg-gray-900 text-white shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="relative">
        {/* Large overlay number */}
        <span
          className="absolute -left-4 top-1/2 -translate-y-1/2 text-[4rem] font-extrabold pointer-events-none"
          style={{
            color: "transparent",
            WebkitTextStroke: "2px #facc15",
          }}>
          {index + 1}
        </span>

        {/* Anime cover image */}
        <img
          src={coverImage.large}
          alt={title.english || title.romaji}
          className="w-full h-64 object-cover"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent"></div>
      </div>

      <div className="p-4">
        <p className="font-bold text-center text-lg sm:text-xl truncate">
          {title.english || title.romaji}
        </p>

        <div className="flex justify-center items-center mt-3 space-x-3 text-sm sm:text-base">
          {/* Add your stars and badges here */}
        </div>
      </div>
    </li>
  );
};

export default TrendingAnimeCard;
