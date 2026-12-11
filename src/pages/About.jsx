import "../styles/about.css";

function About() {
  return (
    <div className="about-page">

      {/* ABOUT INTRODUCTION */}
      <section className="about-hero-section">
        <div className="about-hero-container">

          <span className="about-hero-subtitle">
            Discover Our School
          </span>

          <h1 className="about-hero-title">
            About Saint Marcellin Champagnat School
          </h1>

          <p className="about-hero-description">
            Building a strong foundation for lifelong learning,
            character development and academic excellence.
          </p>

        </div>
      </section>


      {/* SCHOOL HISTORY */}
      <section className="school-history-section">
        <div className="school-history-container">

          <div className="school-history-content">

            <span className="about-section-subtitle">
              Our Story
            </span>

            <h2 className="about-section-title">
              The History of Our School
            </h2>

            <p className="school-history-description">
              Saint Marcellin Champagnat School is committed to providing
              quality education in a safe, welcoming and supportive
              learning environment.
            </p>

            <p className="school-history-description">
              Our school aims to develop confident, responsible
              and knowledgeable learners through effective teaching,
              discipline, creativity and practical learning experiences.
            </p>

            <p className="school-history-description">
              From early childhood education to Junior High School,
              we encourage every learner to discover their potential
              and prepare for a successful future.
            </p>

          </div>

          <div className="school-history-image-container">
            <img
              src="/images/school-welcome.jpg"
              alt="Students learning at Saint Marcellin Champagnat School"
              className="school-history-image"
            />
          </div>

        </div>
      </section>


      {/* WELCOME MESSAGE */}
      <section className="school-welcome-section">
        <div className="school-welcome-container">

          <div className="school-welcome-heading">
            <span className="about-section-subtitle">
              A Message to Our Community
            </span>

            <h2 className="about-section-title">
              Welcome to Saint Marcellin Champagnat School
            </h2>
          </div>

          <div className="school-welcome-content">

            <p className="school-welcome-description">
              Welcome to Saint Marcellin Champagnat School, where every child
              matters and every opportunity is a chance to grow.
              We believe that education goes beyond the classroom.
              It is about building good character, developing
              confidence and preparing children to become
              responsible members of society.
            </p>

            <p className="school-welcome-description">
              We work together with parents, teachers and the
              community to create an environment where learners
              feel supported, inspired and motivated to achieve
              their best.
            </p>

            <p className="school-welcome-signature">
              Management
              <span>Saint Marcellin Champagnat School</span>
            </p>

          </div>

        </div>
      </section>


      {/* SCHOOL MISSION AND VISION */}
      <section className="about-mission-vision-section">
        <div className="about-mission-vision-container">

          <div className="about-mission-card">

            <div className="about-card-icon">
              🎯
            </div>

            <h2 className="about-card-title">
              Our Mission
            </h2>

            <p className="about-card-description">
              To provide quality education that develops
              responsible, confident and knowledgeable learners
              through effective teaching, discipline and creativity.
            </p>

          </div>


          <div className="about-vision-card">

            <div className="about-card-icon">
              🌟
            </div>

            <h2 className="about-card-title">
              Our Vision
            </h2>

            <p className="about-card-description">
              To become a leading educational institution that
              inspires excellence, encourages lifelong learning
              and prepares learners for a brighter future.
            </p>

          </div>

        </div>
      </section>


      {/* SCHOOL LEADERSHIP */}
      <section className="school-leadership-section">
        <div className="school-leadership-container">

          <div className="school-leadership-heading">

            <span className="about-section-subtitle">
              Our Leadership
            </span>

            <h2 className="about-section-title">
              Guided by Dedicated Leadership
            </h2>

            <p className="school-leadership-introduction">
              Our school leadership is committed to maintaining
              high educational standards and creating a positive
              learning environment for every child.
            </p>

          </div>

          <div className="school-leadership-card">

            <div className="school-leader-image-container">
              <img
                src="/images/school-director.jpg"
                alt="School Director"
                className="school-leader-image"
              />
            </div>

            <div className="school-leader-information">

              <h3 className="school-leader-name">
                Director's Name
              </h3>

              <span className="school-leader-position">
                School Director
              </span>

              <p className="school-leader-description">
                Our Director provides leadership and guidance
                towards achieving the school's educational goals
                and maintaining a supportive environment for
                learners and staff.
              </p>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}

export default About;




// function About() {
//   return (
//     <section className="about-page">
//       <div className="about-container">
//         <h1 className="about-page-title">
//           About Saint Keepers School
//         </h1>

//         <p className="about-page-description">
//           Welcome to Saint Keepers School. We are committed to
//           providing quality education in a caring and supportive
//           environment.
//         </p>
//       </div>
//     </section>
//   );
// }

// export default About;