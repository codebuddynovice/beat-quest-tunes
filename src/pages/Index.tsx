
import React from "react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";

const Index: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center gap-8 py-10">
      <div className="flex items-center justify-center w-full">
        <div className="flex items-center space-x-2 animate-pulse-glow">
          <span className="w-4 h-12 bg-beatquest-purple rounded-sm"></span>
          <span className="w-4 h-16 bg-beatquest-purple rounded-sm" style={{ animationDelay: "0.1s" }}></span>
          <span className="w-4 h-10 bg-beatquest-neon rounded-sm" style={{ animationDelay: "0.2s" }}></span>
          <span className="w-4 h-14 bg-beatquest-purple rounded-sm" style={{ animationDelay: "0.3s" }}></span>
          <span className="w-4 h-8 bg-beatquest-neon rounded-sm" style={{ animationDelay: "0.4s" }}></span>
        </div>
      </div>

      <div className="text-center space-y-4 max-w-2xl">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
          Test Your Music Knowledge with{" "}
          <span className="bg-gradient-to-r from-beatquest-purple to-beatquest-neon bg-clip-text text-transparent">
            BeatQuest
          </span>
        </h1>

        <p className="text-lg text-muted-foreground">
          Challenge yourself to guess songs from short previews and prove you're the ultimate music fan!
        </p>
      </div>

      <div className="flex justify-center w-full max-w-md">
        <Link to="/genres" className="w-full sm:w-auto">
          <Button className="w-full sm:w-64 bg-beatquest-purple hover:bg-beatquest-purple/90 text-white font-medium py-6 text-lg tracking-wide shadow-lg shadow-beatquest-purple/20 transition-all hover:scale-105">
            Start Playing
          </Button>
        </Link>
      </div>

      <div className="mt-12 bg-card rounded-xl p-6 w-full max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4 text-center">How to Play</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 rounded-full bg-beatquest-purple flex items-center justify-center mb-3">
              <span className="text-xl font-bold">1</span>
            </div>
            <h3 className="font-medium mb-1">Choose</h3>
            <p className="text-sm text-muted-foreground">Select a music genre to play</p>
          </div>

          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 rounded-full bg-beatquest-purple flex items-center justify-center mb-3">
              <span className="text-xl font-bold">2</span>
            </div>
            <h3 className="font-medium mb-1">Listen</h3>
            <p className="text-sm text-muted-foreground">Hear short song previews</p>
          </div>

          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 rounded-full bg-beatquest-purple flex items-center justify-center mb-3">
              <span className="text-xl font-bold">3</span>
            </div>
            <h3 className="font-medium mb-1">Guess</h3>
            <p className="text-sm text-muted-foreground">Select the correct song from the options</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
