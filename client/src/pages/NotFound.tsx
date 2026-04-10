import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary">
      <div className="container text-center max-w-md">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-primary/10 rounded-lg">
            <AlertCircle className="h-12 w-12 text-primary" />
          </div>
        </div>

        <h1 className="text-5xl font-bold text-foreground mb-2">404</h1>

        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Page Not Found
        </h2>

        <p className="text-muted-foreground mb-8 leading-relaxed">
          Sorry, the page you're looking for doesn't exist. Let's get you back to JD Landscaping.
        </p>

        <Button 
          onClick={() => setLocation("/")} 
          size="lg"
          className="w-full sm:w-auto"
        >
          Go Back Home
        </Button>
      </div>
    </div>
  );
}
