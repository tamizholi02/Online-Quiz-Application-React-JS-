import { useLocation, useNavigate } from "react-router-dom";

const Result = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    navigate("/");
    return null;
  }

  return (
    <div className="center">
      <h1>Result</h1>
      <h2>Score: {state.score} / {state.total}</h2>

      <button onClick={() => navigate("/quiz")}>
        Restart Quiz
      </button>
    </div>
  );
};

export default Result;
