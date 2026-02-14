
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const NotFoundPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-12rem)] text-center">
      <div className="mb-6">
        <div className="text-9xl font-bold text-beatquest-neon mb-2">404</div>
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="w-3 h-6 bg-spotify rounded-sm animate-pulse-glow"></span>
          <span className="w-3 h-8 bg-beatquest-purple rounded-sm animate-pulse-glow" style={{ animationDelay: "0.1s" }}></span>
          <span className="w-3 h-4 bg-beatquest-neon rounded-sm animate-pulse-glow" style={{ animationDelay: "0.2s" }}></span>
        </div>
      </div>
      
      <h1 className="text-3xl font-bold mb-2">Page Not Found</h1>
      <p className="text-muted-foreground mb-8">
        Looks like this track doesn't exist in our playlist.
      </p>
      
      <Link to="/">
        <Button className="bg-beatquest-purple hover:bg-beatquest-darkpurple">
          Return to Home
        </Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
