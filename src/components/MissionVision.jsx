import "../styles/mission-vision.css";

function MissionVision() {

  return (

    <section className="mission-vision-section">

      <div className="mission-vision-container">

        {/* Section Heading */}

        <div className="mission-vision-heading">

          <span className="mission-vision-subtitle">
            WHAT GUIDES US
          </span>

          <h2 className="mission-vision-title">
            Our Mission and Vision
          </h2>

          <p className="mission-vision-introduction">
            Our commitment is to provide quality education
            and create opportunities for every learner.
          </p>

        </div>


        {/* Mission Card */}

        <div className="mission-vision-grid">

          <article className="mission-card">

            <div className="mission-icon">
              🎯
            </div>

            <h3 className="mission-card-title">
              Our Mission
            </h3>

            <p className="mission-card-description">
              To provide quality education that develops
              responsible, confident and knowledgeable
              learners through effective teaching and
              supportive learning experiences.
            </p>

          </article>


          {/* Vision Card */}

          <article className="vision-card">

            <div className="vision-icon">
              🌟
            </div>

            <h3 className="vision-card-title">
              Our Vision
            </h3>

            <p className="vision-card-description">
              To become a leading educational institution
              that inspires excellence, creativity and
              lifelong learning in every child.
            </p>

          </article>

        </div>

      </div>

    </section>

  );

}

export default MissionVision;