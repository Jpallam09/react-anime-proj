import React from "react";
import { Star } from "lucide-react";

const AnimeCard = ({
  anime: { coverImage, title, vote_average, original_language, release_date },
}) => {
  return (
    <li className="bg-gray-900 text-white rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl hover:border-2 hover:border-blue-500">
      <img
        src={coverImage.large}
        alt={title.english || title.romaji}
        className="w-full h-64 object-cover"
      />
      <div className="p-4">
        <p className="font-semibold text-center text-lg">
          {title.english || title.romaji}
        </p>

        <div className="content flex justify-center mt-2">
          <div className="anime-rating flex items-center space-x-1">
            <Star size={20} color="#facc15" />
            <div>{vote_average ? vote_average.toFixed(1) : "N/A"}</div>
            <span>⸰</span>
            <p className="lang"> {original_language} </p>
            <span>⸰</span>
            <p className="year">
              {release_date ? release_date.split("-")[0] : "N/A"}
            </p>
          </div>
        </div>
      </div>
    </li>
  );
};

export default AnimeCard;
