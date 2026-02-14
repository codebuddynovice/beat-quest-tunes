import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate, useSearchParams } from "react-router-dom";
import AudioPlayer from "@/components/AudioPlayer";
import { Loader2 } from "lucide-react";

// Mapping of internal genre IDs to iTunes genre IDs or search terms with specific country storefronts
const GENRE_MAP: Record<string, { id?: string, term?: string, terms?: string[], country?: string }> = {
  pop: { id: "14", country: "us" },
  hiphop: { id: "18", country: "us" },
  kpop: { term: "K-Pop", country: "kr" },
  bollywood: {
    terms: [
      "Aaj Ki Raat Stree 2",
      "Tauba Tauba Bad Newz",
      "Pehle Bhi Main Animal",
      "O Maahi Dunki",
      "Husn Anuv Jain",
      "Chaleya Jawan",
      "Lutt Putt Gaya Dunki",
      "Heeriye Jasleen Royal",
      "Satranga Animal",
      "Apna Bana Le Bhediya",
      "Kesariya Brahmastra",
      "Jhoome Jo Pathaan",
      "Tere Vast Zara Hatke Zara Bachke",
      "Manike Thank God",
      "Besharam Rang Pathaan",
      "Raatan Lambiyan Shershaah",
      "Raanjhanaa Arijit Singh",
      "Tum Kya Mile Rocky Aur Rani",
      "What Jhumka Rocky Aur Rani",
      "Pyaar Hota Kayi Baar Hai Tu Jhoothi Main Makkaar",
      "Tere Hawaale Laal Singh Chaddha",
      "Deva Deva Brahmastra",
      "Malang Sajna Sachet Tandon",
      "Kahani Suno 2.0 Kaifi Khalil",
      "Maan Meri Jaan King"
    ],
    country: "in"
  },
  jpop: { term: "J-Pop", country: "jp" },
  tamil: {
    terms: [
      "Manasilaayo Anirudh",
      "Katchi Sera Sai Abhyankkar",
      "Aasa Kooda Sai Abhyankkar",
      "Theansudarae Sean Roldan",
      "Hunter Vantaar Anirudh",
      "Chilla Chirukiyae Pradeep Kumar",
      "Miniki Miniki Sinduri Vishal",
      "Hey Minnale G.V. Prakash",
      "Fear Song Anirudh",
      "Kaathu Mela Paal Dabba",
      "Whistle Podu Yuvan Shankar Raja",
      "Hukum Anirudh",
      "Kaavaalaa Anirudh",
      "Naa Ready Anirudh",
      "Jimikki Ponnu Anirudh",
      "Ranjithame Vijay",
      "Arabic Kuthu Anirudh",
      "Dippam Dappam Anirudh",
      "Two Two Two Anirudh",
      "Vaathi Coming Anirudh",
      "Verithanam Vijay",
      "Rowdy Baby Yuvan",
      "Butta Bomma Armaan Malik",
      "Enjoy Enjaami Dhee",
      "Vaathi Raid Anirudh"
    ],
    country: "in"
  },
  tpop: {
    terms: [
      "I Just Wanna Know PUN",
      "รักแรก (First Love) NONT TANONT",
      "พิง NONT TANONT",
      "ถ้าเธอรักฉันจริง Three Man Down",
      "เลือดกรุ๊ปบี Chrrissa",
      "โต๊ะริม NONT TANONT",
      "วาดไว้ BOWKYLION",
      "ฉลามชอบงับคุณ Bonnadol",
      "นะหน้าทอง Joey Phuwasit",
      "ทักครับ Lipta",
      "ทรงอย่างแบด Paper Planes",
      "Fire Boy PP Krit",
      "Mr. Everything Billkin",
      "ชอบตัวเองตอนอยู่กับเธอ Billkin",
      "แค่มีเธอ Ink Waruntorn"
    ],
    country: "th"
  },
};

// Helper to fetch songs for a specific term
const fetchSongsForTerm = async (term: string, country: string, limit: number = 50) => {
  const response = await fetch(
    `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=music&entity=song&limit=${limit}&country=${country}`
  );
  const data = await response.json();
  return data.results || [];
};

interface Song {
  id: string;
  title: string;
  artist: string;
  preview_url: string;
  album_image: string;
}

const GamePage: React.FC = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const genre = searchParams.get("genre") || "pop";

  const [isLoading, setIsLoading] = useState(true);
  const [songs, setSongs] = useState<Song[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [totalQuestions] = useState(5);
  const [options, setOptions] = useState<Song[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [correctOption, setCorrectOption] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);

  useEffect(() => {
    fetchSongs();
  }, [genre]);

  const fetchSongs = async () => {
    setIsLoading(true);
    try {
      const config = GENRE_MAP[genre] || { id: "14", country: "us" };
      const country = config.country || "us";

      let rawResults: any[] = [];

      if (config.terms && config.terms.length > 0) {
        // Fetch specific songs/artists defined in terms array
        // Limit per term to 5 to get a good mix if terms are artists, or 1 if specific songs
        const promises = config.terms.map(term => fetchSongsForTerm(term, country, 5));
        const resultsArrays = await Promise.all(promises);
        rawResults = resultsArrays.flat();
      } else {
        // Original single term/genre fetch
        const term = config.term || "hits";
        let url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=music&entity=song&limit=50&country=${country}`;

        if (config.id) {
          url += `&genreId=${config.id}`;
        }

        const response = await fetch(url);
        const data = await response.json();
        rawResults = data.results || [];
      }

      if (rawResults.length > 0) {
        // Filter valid songs and remove duplicates
        const uniqueSongs = new Map();

        rawResults.forEach((item: any) => {
          if (item.previewUrl && item.trackId && item.trackName) {
            uniqueSongs.set(item.trackId.toString(), {
              id: item.trackId.toString(),
              title: item.trackName,
              artist: item.artistName,
              preview_url: item.previewUrl,
              album_image: item.artworkUrl100 ? item.artworkUrl100.replace("100x100", "400x400") : "",
            });
          }
        });

        const formattedSongs: Song[] = Array.from(uniqueSongs.values());

        if (formattedSongs.length < 4) {
          throw new Error("Not enough songs found for this genre");
        }

        // Shuffle and pick enough songs for the quiz
        const shuffled = formattedSongs.sort(() => 0.5 - Math.random());
        setSongs(shuffled);
        prepareQuestion(shuffled, 0);
      } else {
        throw new Error("No songs found for this genre");
      }
    } catch (error) {
      console.error("Error fetching songs:", error);
      toast({
        title: "Error",
        description: "Failed to load songs. Please try another genre.",
        variant: "destructive",
      });
      navigate("/genres");
    } finally {
      setIsLoading(false);
    }
  };

  const prepareQuestion = (availableSongs: Song[], index: number) => {
    if (availableSongs.length < 4) return;

    const correctSong = availableSongs[index % availableSongs.length];

    // Create wrong options from the rest of the pool
    const otherSongs = availableSongs.filter(s => s.id !== correctSong.id);
    const incorrectOptions = otherSongs
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);

    // Combine and shuffle options
    const allOptions = [correctSong, ...incorrectOptions].sort(() => 0.5 - Math.random());

    setOptions(allOptions);
    setCorrectOption(correctSong.id);
    setSelectedOption(null);
    setRevealed(false);
    setIsPlaying(false);
  };

  const handleOptionSelect = (optionId: string) => {
    if (revealed) return;
    setSelectedOption(optionId);
  };

  const handleRevealAnswer = () => {
    setRevealed(true);
    setIsPlaying(false);

    if (selectedOption === correctOption) {
      setScore(prevScore => prevScore + 1);
      toast({
        title: "Correct!",
        description: "You got it right!",
      });
    } else {
      const correctSong = options.find(opt => opt.id === correctOption);
      toast({
        title: "Incorrect!",
        description: `The correct answer was: ${correctSong?.title} by ${correctSong?.artist}`,
        variant: "destructive",
      });
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 >= totalQuestions) {
      setGameComplete(true);
    } else {
      const nextIndex = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIndex);
      prepareQuestion(songs, nextIndex);
    }
  };

  const handlePlayAgain = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setGameComplete(false);
    // Re-shuffle songs for a fresh game
    const reshuffled = [...songs].sort(() => 0.5 - Math.random());
    setSongs(reshuffled);
    prepareQuestion(reshuffled, 0);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <Loader2 className="w-12 h-12 animate-spin text-beatquest-purple" />
        <p className="text-xl font-medium animate-pulse">Loading amazing tunes...</p>
      </div>
    );
  }

  if (gameComplete) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 py-10 animate-in fade-in zoom-in duration-300">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Game Complete!</h1>
          <p className="text-xl mb-6">
            Your final score: <span className="text-beatquest-neon font-bold">{score}</span> out of {totalQuestions}
          </p>

          {score === totalQuestions ? (
            <div className="mb-8 flex flex-col items-center">
              <div className="text-6xl mb-4">🏆</div>
              <p className="text-xl text-spotify font-medium">Perfect Score! You're a music master!</p>
            </div>
          ) : score >= Math.floor(totalQuestions / 2) ? (
            <div className="mb-8 flex flex-col items-center">
              <div className="text-6xl mb-4">🎵</div>
              <p className="text-xl text-spotify-light font-medium">Great job! You know your music!</p>
            </div>
          ) : (
            <div className="mb-8 flex flex-col items-center">
              <div className="text-6xl mb-4">🎧</div>
              <p className="text-xl text-beatquest-purple font-medium">Keep practicing to improve your score!</p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="bg-spotify hover:bg-spotify-dark text-white"
              onClick={handlePlayAgain}
            >
              Play Again
            </Button>

            <Button
              variant="outline"
              className="border-beatquest-purple text-beatquest-purple hover:bg-beatquest-purple/10"
              onClick={() => navigate("/genres")}
            >
              Choose Another Genre
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const currentCorrectSong = options.find(opt => opt.id === correctOption);

  return (
    <div className="flex flex-col items-center gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="w-full max-w-3xl flex flex-col gap-6">
        <div className="flex justify-between items-center bg-card/50 p-4 rounded-lg border border-muted/50">
          <div>
            <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Genre</span>
            <h2 className="text-lg font-bold capitalize text-beatquest-neon">{genre}</h2>
          </div>

          <div className="text-right">
            <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Score</span>
            <h2 className="text-lg font-bold">{score}/{totalQuestions}</h2>
          </div>
        </div>

        <div className="space-y-2">
          <Progress
            value={(currentQuestionIndex / totalQuestions) * 100}
            className="h-2 bg-muted transition-all"
          />
          <div className="flex justify-between text-xs text-muted-foreground font-medium">
            <span>QUESTION {currentQuestionIndex + 1}</span>
            <span>{totalQuestions} TOTAL</span>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-8 border border-muted shadow-xl backdrop-blur-sm">
          <h3 className="text-2xl font-bold mb-8 text-center bg-gradient-to-r from-white to-white/60 bg-clip-text">
            Guess the song from the preview
          </h3>

          <div className="flex flex-col items-center mb-10">
            {currentCorrectSong && (
              <AudioPlayer
                previewUrl={currentCorrectSong.preview_url}
                isPlaying={isPlaying}
                setIsPlaying={setIsPlaying}
                revealed={revealed}
              />
            )}
          </div>

          <div className="grid grid-cols-1 gap-3">
            {options.map(option => (
              <div
                key={option.id}
                className={`option-card flex items-center p-4 rounded-xl border-2 transition-all cursor-pointer select-none
                  ${selectedOption === option.id ? 'border-beatquest-purple bg-beatquest-purple/5' : 'border-transparent bg-muted/30 hover:bg-muted/50'}
                  ${revealed && option.id === correctOption ? 'border-spotify bg-spotify/10' : ''}
                  ${revealed && selectedOption === option.id && option.id !== correctOption ? 'border-destructive bg-destructive/10' : ''}
                `}
                onClick={() => handleOptionSelect(option.id)}
              >
                <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-colors
                  ${selectedOption === option.id ? 'border-beatquest-purple bg-beatquest-purple' : 'border-muted-foreground'}
                  ${revealed && option.id === correctOption ? 'border-spotify bg-spotify' : ''}
                  ${revealed && selectedOption === option.id && option.id !== correctOption ? 'border-destructive bg-destructive' : ''}
                `}>
                  {revealed && option.id === correctOption && <span className="text-white text-xs">✓</span>}
                  {revealed && selectedOption === option.id && option.id !== correctOption && <span className="text-white text-xs">✗</span>}
                </div>

                <div className="flex-1">
                  <div className="font-bold text-lg leading-tight">{option.title}</div>
                  <div className="text-sm text-muted-foreground font-medium">{option.artist}</div>
                </div>

                {revealed && (
                  <img
                    src={option.album_image}
                    alt={option.title}
                    className="w-14 h-14 rounded-lg ml-4 shadow-lg animate-in zoom-in duration-300"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center pb-10">
          {!revealed ? (
            <Button
              size="lg"
              className="bg-beatquest-purple hover:bg-beatquest-darkpurple text-white px-12 py-6 text-lg font-bold rounded-full shadow-lg shadow-beatquest-purple/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
              disabled={!selectedOption}
              onClick={handleRevealAnswer}
            >
              Check Answer
            </Button>
          ) : (
            <Button
              size="lg"
              className="bg-spotify hover:bg-spotify-dark text-white px-12 py-6 text-lg font-bold rounded-full shadow-lg shadow-spotify/20 transition-all hover:scale-105 active:scale-95"
              onClick={handleNextQuestion}
            >
              {currentQuestionIndex + 1 >= totalQuestions ? "See Results" : "Next Question"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default GamePage;

