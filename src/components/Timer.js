import { useEffect, useState } from "react";

const Timer = ({ totalTime, onTimeUp, stop }) => {
  const [time, setTime] = useState(totalTime);

  useEffect(() => {
    if (stop) return;          // 🛑 stop on logout
    if (time === 0) {
      onTimeUp();              // ⏰ quiz end
      return;
    }

    const id = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(id);
  }, [time, stop, onTimeUp]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <div className="timer">
      ⏱️ Time Left: {minutes}:{seconds < 10 ? "0" : ""}{seconds}
    </div>
  );
};

export default Timer;
