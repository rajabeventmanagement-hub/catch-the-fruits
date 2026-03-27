import React, { useState, useEffect, useRef } from "react";

function App() {
  const TARGET_CLICKS = 15;
  const TOTAL_TIME = 10;

  // Define all fruits
  const FRUITS = [
    { type: "apple", img: "/Apple.png" },
    { type: "banana", img: "/Banana.png" },
    { type: "orange", img: "/Orange.png" },
    { type: "melon", img: "/Melon.png" },
    { type: "grapes", img: "/Grapes.png" },
  ];

  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [gameOver, setGameOver] = useState(false);
  const [gameResult, setGameResult] = useState("");
  const [fruits, setFruits] = useState([]);

  const timeRef = useRef(TOTAL_TIME);
  const intervalRef = useRef(null);

  // Initialize fruits positions (use % for both top and left)
  useEffect(() => {
    const initialFruits = FRUITS.map((fruit, index) => ({
      id: index,
      type: fruit.type,
      img: fruit.img,
      top: Math.random() * 85 + "%", // stay inside container
      left: Math.random() * 85 + "%",
    }));
    setFruits(initialFruits);
  }, []);

  // Timer
  useEffect(() => {
    if (gameOver) return;

    intervalRef.current = setInterval(() => {
      timeRef.current -= 1;
      setTimeLeft(timeRef.current);

      if (timeRef.current <= 0) {
        clearInterval(intervalRef.current);
        setGameOver(true);
        setGameResult(score >= TARGET_CLICKS ? "You Win! 🎉" : "Time's Up! You Lose 😢");
      }
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [gameOver]);

  // Move all fruits to random positions
  const moveAllFruits = () => {
    setFruits(prevFruits =>
      prevFruits.map(fruit => ({
        ...fruit,
        top: Math.random() * 85 + "%",
        left: Math.random() * 85 + "%",
      }))
    );
  };

  const handleClick = (fruit) => {
    if (gameOver) return;

    if (fruit.type === "apple") {
      setScore(prev => {
        const newScore = prev + 1;
        if (newScore >= TARGET_CLICKS) {
          setGameOver(true);
          setGameResult("You Win! 🎉");
          clearInterval(intervalRef.current);
        }
        return newScore;
      });
    }

    moveAllFruits();
  };

  const restartGame = () => {
    setScore(0);
    setTimeLeft(TOTAL_TIME);
    timeRef.current = TOTAL_TIME;
    setGameOver(false);
    setGameResult("");

    const newFruits = FRUITS.map((fruit, index) => ({
      id: index,
      type: fruit.type,
      img: fruit.img,
      top: Math.random() * 85 + "%",
      left: Math.random() * 85 + "%",
    }));
    setFruits(newFruits);
    clearInterval(intervalRef.current);
  };

  return (
    <div
      style={{
        textAlign: "center",
        fontFamily: "Arial",
        margin: 0,
        padding: 0,
        minHeight: "100vh",
        backgroundImage: "url('/Background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: "30px",
        color: "#fff",
        textShadow: "2px 2px 4px #000",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>Catch the Apple 🍎</h1>
      <p style={{ fontSize: "1.2rem" }}>Time Left: {timeLeft}s</p>
      <p style={{ fontSize: "1.2rem" }}>Score: {score} / {TARGET_CLICKS}</p>

      {!gameOver ? (
        <div
          style={{
            position: "relative",
            width: "90%",
            maxWidth: "900px",
            height: "60vh",
            margin: "20px auto",
            border: "2px solid #fff",
            borderRadius: "15px",
            backgroundColor: "rgba(0,0,0,0.3)",
            overflow: "hidden",
            backgroundImage: "url('/Background-1.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {fruits.map(fruit => (
            <img
              key={fruit.id}
              src={fruit.img}
              alt={fruit.type}
              onClick={() => handleClick(fruit)}
              style={{
                position: "absolute",
                width: "30%", // scale relative to container
                height: "auto",
                maxWidth: "60px",
                cursor: "pointer",
                top: fruit.top,
                left: fruit.left,
                transition: "top 0.05s, left 0.05s",
              }}
            />
          ))}
        </div>
      ) : (
        <>
          <h2 style={{ fontSize: "2rem" }}>{gameResult}</h2>
          <button
            onClick={restartGame}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              cursor: "pointer",
              borderRadius: "10px",
              backgroundColor: "#ff4d4d",
              border: "none",
              color: "#fff",
              boxShadow: "2px 2px 5px rgba(0,0,0,0.3)",
              marginTop: "20px",
            }}
          >
            Restart
          </button>
        </>
      )}
    </div>
  );
}

export default App;