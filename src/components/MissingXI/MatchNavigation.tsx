import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MatchNavigationProps {
  currentIndex: number;
  totalMatches: number;
  onPrev: () => void;
  onNext: () => void;
}

export const MatchNavigation = ({
  currentIndex,
  totalMatches,
  onPrev,
  onNext,
}: MatchNavigationProps) => {
  // Normalize the display index (handle negative indices)
  const displayIndex =
    ((currentIndex % totalMatches) + totalMatches) % totalMatches;

  return (
    <div className="flex items-center justify-between w-full">
      <Button
        variant="ghost"
        size="sm"
        onClick={onPrev}
        className="flex items-center gap-1"
      >
        <ChevronLeft className="w-4 h-4" />
        <span className="hidden sm:inline">Prev</span>
      </Button>

      <div className="text-sm text-muted-foreground font-medium">
        Match #{displayIndex + 1}
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={onNext}
        className="flex items-center gap-1"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="w-4 h-4" />
      </Button>
    </div>
  );
};
