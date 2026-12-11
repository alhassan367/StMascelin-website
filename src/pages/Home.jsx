import Hero from "../components/Hero";
import Welcome from "../components/Welcome";
import MissionVision from "../components/MissionVision";
import CoreValues from "../components/CoreValues";

import "../styles/hero.css";

function Home() {
  return (
    <div className="home-page">

      {/* Main welcome section */}
      <Hero />

      {/* Introduction to the school */}
      <Welcome />

      {/* School mission and vision */}
      <MissionVision />

      {/* School core values */}
      <CoreValues />

    </div>
  );
}

export default Home;