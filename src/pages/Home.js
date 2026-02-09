import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="center">
        
    <h1 className="title-animate">
  🧠 Quiz Application
</h1>
      <p className="subtitle-animate">
  Test your knowledge!
</p>

      <button onClick={() => navigate("/login")}>
        Login
      </button>
      <button onClick={() => navigate("/signup")}>
        Signup
      </button>
    </div>
  );
};

export default Home;
