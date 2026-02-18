import { useEffect, useState } from "react";

export const useGameLogic = (cardValues) => {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [similarCards, setSimilarCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isFixed, setIsFixed] = useState(false);

  const shuffleArray = (arr) => {
    const shuff = [...arr];
    for (let i = shuff.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuff[i], shuff[j]] = [shuff[j], shuff[i]];
    }
    return shuff;
  };

  const startGame = () => {
    const shuff = shuffleArray(cardValues);

    const endCards = shuff.map((val, i) => ({
      id: i,
      val,
      isFlipped: false,
      isSimilar: false,
    }));

    setCards(endCards);
    setIsFixed(false);
    setMoves(0);
    setScore(0);
    setSimilarCards([]);
    setFlippedCards([]);
  };

  useEffect(() => {
    startGame();
  }, []);

  const handleCardClick = (card) => {
    if (
      card.isFlipped ||
      card.isSimilar ||
      isFixed ||
      flippedCards.length === 2
    ) {
      return;
    }

    const nCards = cards.map((c) => {
      if (c.id === card.id) {
        return { ...c, isFlipped: true };
      } else {
        return c;
      }
    });

    setCards(nCards);

    const newFlips = [...flippedCards, card.id];
    setFlippedCards(newFlips);

    // check for similarity if two crds are flipped

    if (flippedCards.length === 1) {
      setIsFixed(true);
      const fCard = cards[flippedCards[0]];

      if (fCard.val === card.val) {
        setTimeout(() => {
          setSimilarCards((prev) => [...prev, fCard, card.id]);
          setScore((prev) => prev + 1);
          setCards((prev) =>
            prev.map((c) => {
              if (c.id === card.id || c.id === fCard.id) {
                return { ...c, isSimilar: true };
              } else {
                return c;
              }
            })
          );

          setFlippedCards([]);
          setIsFixed(false);
        }, 500);
      } else {
        // flip back card 1, card 2

        setTimeout(() => {
          const flippedBackCard = nCards.map((c) => {
            if (newFlips.includes(c.id) || c.id === card.id) {
              return { ...c, isFlipped: false };
            } else {
              return c;
            }
          });

          setCards(flippedBackCard);
          setIsFixed(false);
          setFlippedCards([]);
        }, 1000);
      }
      setMoves((prev) => prev + 1);
    }
  };

  const isLevelEnd = similarCards.length === cardValues.length;

  return {
    cards,
    score,
    moves,
    isLevelEnd,
    startGame,
    handleCardClick,
  };
};
