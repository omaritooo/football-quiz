import type { Player, FeedbackItem } from "@/types/who-are-ya";
import { GuessCell } from "./GuessCell";

interface GuessRowProps {
  player: Player;
  feedback: FeedbackItem[];
}

const DISPLAY_ORDER = ["Nationality", "League", "Clubs", "Position", "Age"];

export const GuessRow = ({ player, feedback }: GuessRowProps) => {
  const feedbackByLabel = new Map(feedback.map((item) => [item.label, item]));

  return (
    <div className="flex items-center gap-2 px-1">
      <div className="w-10 h-10 rounded-full bg-card overflow-hidden shrink-0 border border-border">
        <img
          src={
            player.image ||
            `https://ui-avatars.com/api/?name=${encodeURIComponent(player.name)}&background=random`
          }
          alt={player.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              `https://ui-avatars.com/api/?name=${encodeURIComponent(player.name)}&background=374151&color=fff`;
          }}
        />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {player.name}
        </p>
      </div>

      {DISPLAY_ORDER.map((label) => {
        const item = feedbackByLabel.get(label);
        return <GuessCell key={label} label={label} item={item} />;
      })}
    </div>
  );
};
