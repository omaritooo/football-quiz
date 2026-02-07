import { GameCards } from "@/components/shared/GameCards";

interface GameCard {
  id: string;
  title: string;
  description: string;
  path: string;
}

const games: GameCard[] = [
  {
    id: "who-are-ya",
    title: "Who Are Ya?",
    description: "Guess the mystery football player based on clues",
    path: "/who-are-ya",
  },
  {
    id: "career-path",
    title: "Career Path",
    description: "Guess the mystery football player based on their career",
    path: "/career-path",
  },
  {
    id: "missing-xi",
    title: "Missing XI",
    description: "Guess all 11 players from a famous match lineup",
    path: "/missing-xi",
  },
  {
    id: "wordle",
    title: "Football Wordle",
    description: "Guess the footballer's surname in 6 tries",
    path: "/wordle",
  },
];

export const Home = () => {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-background text-foreground p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2">Football Quiz</h1>
        <p className="text-muted-foreground text-center mb-12">
          Choose a game to play
        </p>

        <div className="flex flex-wrap justify-center gap-8">
          {games.map((game) => (
            <GameCards
              key={game.id}
              title={game.title}
              url={game.path}
              description={game.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
