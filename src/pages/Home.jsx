import "../styles/Home.css";

function Home() {
  return (
    <div className="home-container">
      <h1>Shikiiki</h1>
      <div className="rectangles-grid">
        {Array.from({ length: 9 }, (_, index) => (
          <div key={index} className="rectangle"></div>
        ))}
      </div>
    </div>
  );
}

export default Home;
