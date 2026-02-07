import { getClubLogo } from "@/constants/logos";
import { getLeagueLogo } from "@/constants/leagues";
import type { FeedbackItem } from "@/types/who-are-ya";
import { cx } from "class-variance-authority";
import { motion } from "motion/react";

const stateStyles: Record<string, string> = {
  correct: "bg-green-500",
  partial: "bg-yellow-500",
  lower: "bg-gray-500",
  higher: "bg-gray-500",
  incorrect: "bg-gray-500",
  wrong: "bg-gray-500",
};

export const Clue = ({ label, state, value }: FeedbackItem) => {
  const stateClass = stateStyles[state] ?? "bg-gray-500";

  const renderContent = () => {
    switch (label) {
      case "Nationality":
        return (
          <div
            className="w-8 h-8"
            style={{
              backgroundImage: `url(https://flagsapi.com/${value}/flat/32.png)`,
            }}
          />
        );
      case "Age":
        return (
          <span>
            {value} {state === "lower" ? "/" : state === "higher" ? "]" : null}
          </span>
        );
      case "Clubs":
        return (
          <img
            className="w-auto h-10 object-contain"
            src={getClubLogo((value as string).split(",")[0])}
            alt="Club logo"
          />
        );
      case "League":
        return (
          <img
            className="w-10 h-10"
            src={getLeagueLogo(value as string)}
            alt="League logo"
          />
        );
      default:
        return value;
    }
  };

  return (
    <motion.div
      initial={{ rotateY: 180 }}
      animate={{ rotateY: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={cx(
        "font-normal rounded-full h-16 w-16 flex items-center justify-center overflow-hidden",
        stateClass,
      )}
      style={{ transformStyle: "preserve-3d" }}
    >
      {renderContent()}
    </motion.div>
  );
};
