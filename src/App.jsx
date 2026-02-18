import { Cards } from "./components/Cards";
import { GameHeader } from "./components/GameHeader";
import { VictorSent } from "./components/VictorSent";
import { useGameLogic } from "./hooks/useGameLogic";

const cardValues = [
  "🐶",
  "🐺",
  "🐱",
  "🦁",
  "🐰",
  "🦄",
  "🐷",
  "🐼",
  "🐶",
  "🐺",
  "🐱",
  "🦁",
  "🐰",
  "🦄",
  "🐷",
  "🐼",
];

function App() {

  const {
    cards,
    score,
    moves,
    isLevelEnd,
    startGame,
    handleCardClick,
  } = useGameLogic(cardValues);

  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={startGame} />

      {isLevelEnd && <VictorSent moves={moves}/>}

      <div className="cards-grid">
        {cards.map((card) => (
          <Cards card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  );
}

export default App;
