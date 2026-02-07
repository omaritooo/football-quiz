import { useState, useRef, useEffect } from "react";
import { players } from "@/constants/players";
import type { Player } from "@/types/who-are-ya";
import { cn } from "@/lib/utils";
import { Search, X } from "lucide-react";

interface PlayerSearchInputProps {
  onSelectPlayer: (player: Player) => void;
  selectedPlayer?: Player | null;
  className?: string;
}

export const PlayerSearchInput = ({
  onSelectPlayer,
  selectedPlayer,
  className,
}: PlayerSearchInputProps) => {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredPlayers = search.trim()
    ? players.filter((player) =>
        player.name.toLowerCase().includes(search.toLowerCase()),
      )
    : [];

  const handleSelect = (player: Player) => {
    onSelectPlayer(player);
    setSearch("");
    setOpen(false);
  };

  const handleClear = () => {
    setSearch("");
    onSelectPlayer(null as unknown as Player);
    inputRef.current?.focus();
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setOpen(search.trim().length > 0);
  }, [search]);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />

        {selectedPlayer ? (
          <div className="flex items-center h-14 px-4 pl-12 rounded-xl bg-input border border-border">
            <div className="flex items-center gap-3 flex-1">
              <img
                src={
                  selectedPlayer.image ||
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedPlayer.name)}&background=random`
                }
                alt={selectedPlayer.name}
                className="w-8 h-8 rounded-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedPlayer.name)}&background=374151&color=fff`;
                }}
              />
              <span className="font-medium text-foreground">
                {selectedPlayer.name}
              </span>
              <span className="text-sm text-muted-foreground">
                {selectedPlayer.position}
              </span>
            </div>
            <button
              onClick={handleClear}
              className="p-1.5 rounded-full hover:bg-accent transition-colors"
              aria-label="Clear selection"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        ) : (
          <input
            ref={inputRef}
            type="text"
            placeholder="Search for a player..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={() => {
              if (search.trim()) setOpen(true);
            }}
            className="w-full h-14 px-4 pl-12 rounded-xl bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        )}
      </div>

      {open && !selectedPlayer && (
        <div className="absolute top-full left-0 right-0 z-50 mt-2 rounded-xl border border-border bg-popover shadow-xl overflow-hidden">
          {filteredPlayers.length === 0 ? (
            <div className="p-4 text-center text-muted-foreground text-sm">
              No player found.
            </div>
          ) : (
            <ul className="max-h-64 overflow-auto py-2">
              {filteredPlayers.map((player) => (
                <li key={player.id}>
                  <button
                    onClick={() => handleSelect(player)}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-accent transition-colors text-left"
                  >
                    <img
                      src={
                        player.image ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(player.name)}&background=random`
                      }
                      alt={player.name}
                      className="w-10 h-10 rounded-full object-cover bg-card"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(player.name)}&background=374151&color=fff`;
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">
                        {player.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {player.position} · {player.clubs[0]?.league}
                      </p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};
