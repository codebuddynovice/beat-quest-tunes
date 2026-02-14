
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";

const LoginPage: React.FC = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    
    // Simulate authentication process
    setTimeout(() => {
      setIsLoading(false);
      
      toast({
        title: "Login Successful",
        description: "Welcome to BeatQuest!",
      });
      
      // Navigate to genre selection
      navigate("/genres");
    }, 1500);
  };

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-12rem)]">
      <Card className="w-full max-w-md border border-muted bg-card/80 backdrop-blur-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome to BeatQuest</CardTitle>
          <CardDescription>
            Login to start your music quiz adventure
          </CardDescription>
        </CardHeader>
        
        <CardContent className="flex flex-col gap-4">
          <div className="bg-muted/50 p-4 rounded-lg text-sm">
            <p>Get ready to test your music knowledge with BeatQuest!</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-muted-foreground">
              <li>Challenge yourself with song previews</li>
              <li>Guess from multiple choice options</li>
              <li>Compete for the highest score</li>
            </ul>
          </div>
        </CardContent>
        
        <CardFooter>
          <Button 
            className="w-full bg-beatquest-purple hover:bg-beatquest-purple/90 text-white"
            onClick={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Start Playing"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default LoginPage;
