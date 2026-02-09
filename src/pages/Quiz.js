import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import questions from "../data/questions";
import Timer from "../components/Timer";

const Quiz = () => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [stopTimer, setStopTimer] = useState(false);

  const navigate = useNavigate();

  // 🔒 Protect quiz page
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
   if (isLoggedIn !== "true") {
  navigate("/login");
}
  }, [navigate]);

  // 🚪 Logout
 const handleLogout = () => {
  setStopTimer(true);              // 🛑 stop timer
  localStorage.removeItem("isLoggedIn");
  navigate("/");
};

  const handleAnswer = (option) => {
    setSelected(option);

    if (option === questions[current].answer) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      nextQuestion();
    }, 800);
  };

  const nextQuestion = () => {
    setSelected(null);

    if (current + 1 < questions.length) {
      setCurrent((prev) => prev + 1);
    } else {
      navigate("/result", {
        state: { score, total: questions.length }
      });
    }
  };

  const handleTimeUp = () => {
    nextQuestion();
  };
const handleQuizTimeUp = () => {
  navigate("/result", {
    state: { score, total: questions.length }
  });
};

  return (
    <div className="quiz-box fade-in">
      {/* Header */}
      <div className="quiz-header">
  <Timer
  totalTime={600}     // ⏱️ 10 minutes for 20 questions
  onTimeUp={handleQuizTimeUp}
  stop={stopTimer}
/>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <h3 className="slide-in">
        Question {current + 1} / {questions.length}
      </h3>

      <h2 className="slide-in">{questions[current].question}</h2>

      {questions[current].options.map((opt, index) => {
        let className = "option";

        if (selected) {
          if (opt === questions[current].answer) {
            className += " correct";
          } else if (opt === selected) {
            className += " wrong";
          }
        }

        return (
          <button
            key={index}
            className={className}
            disabled={selected}
            onClick={() => handleAnswer(opt)}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
};

export default Quiz;
