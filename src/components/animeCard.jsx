import { Star } from "lucide-react";

const AnimeCard = ({
  anime: { coverImage, title, averageScore, startDate, format },
}) => {
  const score = averageScore ? averageScore / 20 : 0;
  const fullStars = Math.floor(score);
  const halfStar = score - fullStars >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStar;

  return (
    <li className="w-full max-w-[220px] bg-gray-900 text-white shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="relative">
        <img
          src={coverImage.large}
          alt={title.english || title.romaji}
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent"></div>
      </div>

      <div className="p-4">
        <p className="font-bold text-center text-lg sm:text-xl truncate">
          {title.english || title.romaji}
        </p>

        <div className="flex justify-center items-center mt-3 space-x-3 text-sm sm:text-base">
          <div className="flex items-center bg-yellow-600/20 px-2 py-1 rounded-full space-x-1">
            {Array(fullStars)
              .fill(0)
              .map((_, i) => (
                <Star key={`full-${i}`} size={16} color="#facc15" />
              ))}
            {halfStar ? (
              <Star
                key="half"
                size={16}
                color="#facc15"
                className="opacity-50"
              />
            ) : null}
            {Array(emptyStars)
              .fill(0)
              .map((_, i) => (
                <Star
                  key={`empty-${i}`}
                  size={16}
                  color="#facc15"
                  className="opacity-20"
                />
              ))}
          </div>

          <div className="bg-blue-600/20 px-2 py-1 rounded-full">
            {startDate?.year || "N/A"}
          </div>

          <div className="bg-green-600/20 px-2 py-1 rounded-full">
            {format || "N/A"}
          </div>
        </div>
      </div>
    </li>
  );
};

export default AnimeCard;
