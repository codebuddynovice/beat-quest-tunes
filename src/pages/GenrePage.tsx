
import React from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const genres = [
  { id: "pop", name: "Pop", description: "Current pop hits ✨", icon: "🎵" },
  { id: "hiphop", name: "Hip Hop", description: "Rap and hip hop tracks 🔥", icon: "🎤" },
  { id: "tamil", name: "Tamil", description: "Top Tamil hits ⚡", icon: "🐅" },
  { id: "bollywood", name: "Bollywood", description: "Trending Bollywood Beats 💃", icon: "🇮🇳" },
  { id: "kpop", name: "K-Pop", description: "Korean pop sensations 🫰", icon: "🇰🇷" },
  { id: "jpop", name: "J-Pop", description: "Japanese pop & anime 🌸", icon: "🇯🇵" },
  { id: "tpop", name: "T-Pop", description: "Thai pop favorites 🐘", icon: "🇹🇭" },
];

const GenrePage: React.FC = () => {
  const navigate = useNavigate();

  const handleSelectGenre = (genreId: string) => {
    // In a real implementation, we would store the selected genre
    // For now, we'll just navigate to the game page
    navigate(`/play?genre=${genreId}`);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Choose a Genre</h1>
        <p className="text-muted-foreground">
          Select a music genre for your quiz questions
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl">
        {genres.map((genre) => (
          <Card
            key={genre.id}
            className="group overflow-hidden border border-muted hover:border-beatquest-purple transition-all duration-300 cursor-pointer"
            onClick={() => handleSelectGenre(genre.id)}
          >
            <div className="p-6 flex flex-col items-center text-center gap-2">
              <div className="text-4xl mb-2 transform group-hover:scale-110 transition-transform">
                {genre.icon}
              </div>
              <h3 className="text-xl font-semibold">{genre.name}</h3>
              <p className="text-sm text-muted-foreground">{genre.description}</p>
              <Button
                variant="ghost"
                className="mt-2 group-hover:bg-beatquest-purple group-hover:text-white transition-all"
              >
                Play Now 🎧
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Button
        variant="outline"
        className="mt-4 border-beatquest-neon text-beatquest-neon hover:bg-beatquest-neon/10"
        onClick={() => handleSelectGenre("random")}
      >
        Surprise Me (Random Mix)
      </Button>
    </div>
  );
};

export default GenrePage;
