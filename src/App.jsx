import React, { useState, useEffect, useRef } from "react";

function App() {
  const TARGET_CLICKS = 15;
  const TOTAL_TIME = 11;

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
  const [isRunning, setIsRunning] = useState(false);

  const intervalRef = useRef(null);

  // Initialize fruits
  useEffect(() => {
    const initialFruits = FRUITS.map((fruit, index) => ({
      id: index,
      type: fruit.type,
      img: fruit.img,
      top: Math.random() * 85 + "%",
      left: Math.random() * 85 + "%",
    }));
    setFruits(initialFruits);
  }, []);

  // Timer
  useEffect(() => {
    if (!isRunning || gameOver) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setGameOver(true);
          setIsRunning(false);
          setGameResult(score >= TARGET_CLICKS ? "You Win! 🎉" : "Time's Up! You Lose 😢");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [isRunning, gameOver]);

  // Move fruits
  const moveAllFruits = () => {
    setFruits(prev =>
      prev.map(fruit => ({
        ...fruit,
        top: Math.random() * 85 + "%",
        left: Math.random() * 85 + "%",
      }))
    );
  };

  // Click handler
  const handleClick = (fruit) => {
    if (!isRunning || gameOver) return;

    if (fruit.type === "apple") {
      setScore(prev => {
        const newScore = prev + 1;

        if (newScore >= TARGET_CLICKS) {
          setGameOver(true);
          setGameResult("You Win! 🎉");
          setIsRunning(false);
          clearInterval(intervalRef.current);
        }

        return newScore;
      });
    }

    moveAllFruits();
  };

  // Restart
  const restartGame = () => {
    setScore(0);
    setTimeLeft(TOTAL_TIME);
    setGameOver(false);
    setGameResult("");
    setIsRunning(false);
    clearInterval(intervalRef.current);

    const newFruits = FRUITS.map((fruit, index) => ({
      id: index,
      type: fruit.type,
      img: fruit.img,
      top: Math.random() * 85 + "%",
      left: Math.random() * 85 + "%",
    }));
    setFruits(newFruits);
  };

  const btnStyle = {
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "10px",
    backgroundColor: "#4CAF50",
    border: "none",
    color: "#fff",
    margin: "5px",
  };

  return (
    <div
      style={{
        textAlign: "center",
        fontFamily: "Arial",
        minHeight: "100vh",
        backgroundImage: "url('/Background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "30px",
        color: "#fff",
        textShadow: "2px 2px 4px #000",
      }}
    >
      <h1>Catch the Apple 🍎</h1>
      <p>Time Left: {timeLeft}s</p>
      <p>Score: {score} / {TARGET_CLICKS}</p>

      {/* Buttons */}
      <div>
        {!isRunning && !gameOver && timeLeft === TOTAL_TIME && (
          <button onClick={() => setIsRunning(true)} style={btnStyle}>
            Start
          </button>
        )}

        {isRunning && (
          <button onClick={() => setIsRunning(false)} style={btnStyle}>
            Pause
          </button>
        )}

        {!isRunning && timeLeft < TOTAL_TIME && !gameOver && (
          <button onClick={() => setIsRunning(true)} style={btnStyle}>
            Resume
          </button>
        )}
      </div>

      {!gameOver ? (
        <div
          style={{
            position: "relative",
            width: "90%",
            maxWidth: "900px",
            height: "60vh",
            marginTop: "20px",
            border: "2px solid #fff",
            borderRadius: "15px",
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
                width: "12%",
                maxWidth: "70px",
                height: "auto",
                cursor: "pointer",
                top: fruit.top,
                left: fruit.left,
                transition: "top 0.15s, left 0.15s",
              }}
            />
          ))}
        </div>
      ) : (
        <>
          <h2>{gameResult}</h2>
          <button onClick={restartGame} style={btnStyle}>
            Restart
          </button>
        </>
      )}
    </div>
  );
}

export default App;