
import React from "react";
import { Link, Outlet } from "react-router-dom";

const AppLayout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-beatquest-dark">
      <header className="border-b border-muted py-4 px-6">
        <div className="container max-w-5xl mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex items-center space-x-1">
              <span className="w-3 h-6 bg-spotify rounded-sm animate-pulse-glow"></span>
              <span className="w-3 h-8 bg-beatquest-purple rounded-sm animate-pulse-glow" style={{ animationDelay: "0.1s" }}></span>
              <span className="w-3 h-4 bg-beatquest-neon rounded-sm animate-pulse-glow" style={{ animationDelay: "0.2s" }}></span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-spotify to-beatquest-neon bg-clip-text text-transparent">
              BeatQuest
            </h1>
          </Link>
        </div>
      </header>

      <main className="flex-grow">
        <div className="container max-w-5xl mx-auto p-6">
          <Outlet />
        </div>
      </main>

      <footer className="border-t border-muted py-4 px-6 text-center text-sm text-muted-foreground">
        <div className="container max-w-5xl mx-auto">
          <p>
            BeatQuest - Powered by Spotify.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AppLayout;
