
import React, { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { PlayIcon, PauseIcon, Volume2, VolumeX, Loader2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface AudioPlayerProps {
  previewUrl: string;
  isPlaying: boolean;
  setIsPlaying: (isPlaying: boolean) => void;
  revealed: boolean;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({
  previewUrl,
  isPlaying,
  setIsPlaying,
  revealed
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [audioLoaded, setAudioLoaded] = useState(false);
  const { toast } = useToast();

  // Create audio element on component mount
  useEffect(() => {
    audioRef.current = new Audio();

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  // Update audio source when previewUrl changes
  useEffect(() => {
    if (!audioRef.current || !previewUrl) return;

    const audio = audioRef.current;

    // Reset state
    setProgress(0);
    setIsPlaying(false);
    setAudioLoaded(false);

    // Set the source of the audio
    audio.src = previewUrl;

    const handleLoadMetadata = () => {
      console.log("Audio metadata loaded successfully");
      setDuration(audio.duration);
      setAudioLoaded(true);
    };

    const handleCanPlay = () => {
      console.log("Audio can play now");
      setAudioLoaded(true);
    };

    const handleTimeUpdate = () => {
      setProgress(audio.currentTime);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
    };

    const handleError = (e: ErrorEvent) => {
      console.error("Audio error loading:", previewUrl, e);

      // Simple error handling - just notify user
      toast({
        title: "Audio Error",
        description: "Unable to load audio preview. Try using a different browser or device.",
        variant: "destructive",
      });

      setIsPlaying(false);
      setAudioLoaded(false);
    };

    // Add event listeners
    audio.addEventListener("loadedmetadata", handleLoadMetadata);
    audio.addEventListener("canplay", handleCanPlay);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError as EventListener);

    // Preload audio
    audio.load();

    return () => {
      // Remove event listeners
      audio.removeEventListener("loadedmetadata", handleLoadMetadata);
      audio.removeEventListener("canplay", handleCanPlay);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError as EventListener);

      // Pause audio
      audio.pause();
    };
  }, [previewUrl, toast]);

  // Handle play state changes
  useEffect(() => {
    if (!audioRef.current || !audioLoaded) return;

    if (isPlaying) {
      // Add a slight delay to allow the audio to fully initialize
      const playPromise = audioRef.current.play();

      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.error("Error playing audio:", error);
          toast({
            title: "Playback Error",
            description: "Cannot play this preview. Please try again.",
            variant: "destructive",
          });
          setIsPlaying(false);
        });
      }
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, setIsPlaying, audioLoaded, toast]);

  const togglePlayPause = () => {
    if (!audioLoaded) {
      // Don't show toast, let the spinner indicate loading
      return;
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleSliderChange = (value: number[]) => {
    if (!audioRef.current) return;

    const newPosition = value[0];
    audioRef.current.currentTime = newPosition;
    setProgress(newPosition);
  };

  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
    <div className="w-full max-w-md">
      <div className="flex flex-col items-center">
        {revealed ? (
          <div className="mb-4 text-center">
            <p className="text-muted-foreground text-sm">This preview was:</p>
          </div>
        ) : (
          <div className="mb-4">
            <div className="sound-wave">
              {[...Array(7)].map((_, i) => (
                <div
                  key={i}
                  className="sound-wave-bar"
                  style={{
                    height: isPlaying ? `${20 + Math.random() * 20}px` : "20px",
                    opacity: isPlaying ? 1 : 0.5
                  }}
                ></div>
              ))}
            </div>
          </div>
        )}

        <div className="audio-player-controls flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="h-12 w-12 rounded-full border-beatquest-purple hover:bg-beatquest-purple/20"
            onClick={togglePlayPause}
            disabled={revealed}
          >
            {!audioLoaded ? (
              <Loader2 className="h-6 w-6 animate-spin text-beatquest-purple" />
            ) : isPlaying ? (
              <PauseIcon className="h-6 w-6" />
            ) : (
              <PlayIcon className="h-6 w-6" />
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full"
            onClick={toggleMute}
            disabled={revealed}
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </Button>
        </div>

        <div className="w-full mt-4">
          <Slider
            value={[progress]}
            max={duration || 30}
            step={0.1}
            disabled={revealed}
            onValueChange={handleSliderChange}
            className="my-2"
          />

          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{formatTime(progress)}</span>
            <span>{formatTime(duration || 30)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;
