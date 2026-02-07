import type { FeedbackItem } from "@/types/who-are-ya";
import { getClubLogo } from "@/constants/logos";
import { getLeagueLogo } from "@/constants/leagues";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { User, ChevronUp, ChevronDown } from "lucide-react";

interface GuessCellProps {
  label: string;
  item?: FeedbackItem;
}

const stateStyles: Record<string, string> = {
  correct: "bg-game-correct text-white",
  partial: "bg-game-partial text-white",
  lower: "bg-game-partial text-white",
  higher: "bg-game-partial text-white",
  incorrect: "bg-game-cell text-foreground",
  wrong: "bg-game-cell text-foreground",
};

export const GuessCell = ({ label, item }: GuessCellProps) => {
  if (!item) {
    return (
      <div className="w-14 h-14 rounded-xl border-2 border-dashed border-border" />
    );
  }

  const stateClass = stateStyles[item.state] ?? "bg-game-cell text-foreground";

  const renderContent = () => {
    switch (label) {
      case "Nationality":
        return (
          <img
            src={`https://flagsapi.com/${item.value}/flat/32.png`}
            alt="Flag"
            className="w-7 h-7 object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        );
      case "League":
        return (
          <img
            src={getLeagueLogo(item.value as string)}
            alt="League"
            className="w-8 h-8 object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        );
      case "Clubs":
        return (
          <img
            src={getClubLogo((item.value as string).split(",")[0])}
            alt="Club"
            className="w-8 h-8 object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        );
      case "Position":
        return (
          <div className="flex flex-col items-center">
            <User className="w-5 h-5 mb-0.5" />
            <span className="text-xs font-bold">{item.value}</span>
          </div>
        );
      case "Age":
        return (
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold">{item.value}</span>
            {item.state === "higher" && <ChevronUp className="w-4 h-4 -mt-1" />}
            {item.state === "lower" && (
              <ChevronDown className="w-4 h-4 -mt-1" />
            )}
          </div>
        );
      default:
        return <span className="text-sm font-medium">{item.value}</span>;
    }
  };

  return (
    <motion.div
      initial={{ rotateY: 180, opacity: 0 }}
      animate={{ rotateY: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "w-14 h-14 rounded-xl flex items-center justify-center overflow-hidden",
        stateClass,
      )}
      style={{ transformStyle: "preserve-3d" }}
    >
      {renderContent()}
    </motion.div>
  );
};
