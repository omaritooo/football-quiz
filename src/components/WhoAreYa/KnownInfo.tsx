import type { FeedbackItem } from "@/types/who-are-ya";
import { getClubLogo } from "@/constants/logos";
import { getLeagueLogo } from "@/constants/leagues";
import { cx } from "class-variance-authority";
import playerIcon from "@/assets/images/player-icon.png";

interface KnownInfoProps {
  items: FeedbackItem[];
}

const labelMap: Record<string, string> = {
  Nationality: "NAT",
  League: "LGE",
  Clubs: "TEAM",
  Position: "POS",
  Age: "AGE",
};

const displayOrder = ["Nationality", "League", "Clubs", "Position", "Age"];

export const KnownInfo = ({ items }: KnownInfoProps) => {
  const itemsByLabel = new Map(items.map((item) => [item.label, item]));

  return (
    <div className="flex gap-4 justify-center flex-col items-center">
      <img
        src={playerIcon}
        alt="Unknown"
        className="w-16 h-16 object-contain opacity-50"
      />
      <div className="flex gap-x-2">
        {displayOrder.map((label) => {
          const item = itemsByLabel.get(label);
          return (
            <KnownInfoItem
              key={label}
              label={labelMap[label]}
              item={item}
              type={label}
            />
          );
        })}
      </div>
    </div>
  );
};

interface KnownInfoItemProps {
  label: string;
  item?: FeedbackItem;
  type: string;
}

const KnownInfoItem = ({ label, item, type }: KnownInfoItemProps) => {
  const isKnown = item?.state === "correct" || item?.state === "partial";

  const bgColor =
    item?.state === "correct"
      ? "bg-green-600"
      : item?.state === "partial"
        ? "bg-yellow-600"
        : "bg-gray-700";

  const renderContent = () => {
    if (!isKnown) {
      return null;
    }

    switch (type) {
      case "Nationality":
        return (
          <img
            src={`https://flagsapi.com/${item.value}/flat/32.png`}
            alt="Flag"
            className="w-8 h-8 object-contain"
          />
        );
      case "League":
        return (
          <img
            src={getLeagueLogo(item.value as string)}
            alt="League"
            className="w-8 h-8 object-contain"
          />
        );
      case "Clubs":
        return (
          <img
            src={getClubLogo((item.value as string).split(",")[0])}
            alt="Club"
            className="w-8 h-8 object-contain"
          />
        );
      case "Position":
        return (
          <span className="text-white font-bold text-sm">{item.value}</span>
        );
      case "Age": {
        const arrow =
          item.state === "higher" ? "↑" : item.state === "lower" ? "↓" : "";
        return (
          <span className="text-white font-bold text-sm">
            {item.value}
            {arrow}
          </span>
        );
      }
      default:
        return <span className="text-white text-sm">{item.value}</span>;
    }
  };

  if (!isKnown) return null;

  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={cx(
          "w-12 h-12 rounded-full flex items-center justify-center",
          bgColor,
        )}
      >
        {renderContent()}
      </div>
      <span className="text-white/70 text-xs font-medium">{label}</span>
    </div>
  );
};
