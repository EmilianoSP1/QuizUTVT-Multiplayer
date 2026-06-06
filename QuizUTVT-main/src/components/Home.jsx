import logo from "../assets/images/logo-utvt.png";
import "../App.css";

function Home({ setStart, setMode }) {
  return (
    <div className="home-container">
      <img src={logo} alt="UTVT Logo" className="logo" />

      <h1>QuizUTVT</h1>
      <p>Trivia de la carrera Ingenieria en Desarrollo y Gestión de Software</p>

      <button
        onClick={() => {
          setMode("single");
          setStart(true);
        }}
      >
        Individual
      </button>

      <button
        onClick={() => {
          setMode("multi");
          setStart(true);
        }}
      >
        Multijugador (local)
      </button>

      <button
        onClick={() => {
          setMode("online");
          setStart(true);
        }}
      >
        Duelo 1v1 Online
      </button>
    </div>
  );
}

export default Home;
