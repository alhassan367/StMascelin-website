import "../styles/facilities.css";

function Facilities() {
  const schoolFacilities = [
    {
      id: 1,
      title: "Modern Classrooms",
      image: "/images/classrooms.jpg",
      description:
        "Our classrooms provide a comfortable and welcoming environment where learners can concentrate, participate and develop their knowledge.",
    },
    {
      id: 2,
      title: "Science Laboratory",
      image: "/images/science-lab.jpg",
      description:
        "Our science laboratory supports practical learning and encourages students to explore scientific ideas through experiments and observation.",
    },
    {
      id: 3,
      title: "Computer Laboratory",
      image: "/images/computer-lab.jpg",
      description:
        "Our computer laboratory introduces learners to digital technology and develops essential computer skills for the modern world.",
    },
    {
      id: 4,
      title: "School Library",
      image: "/images/library.jpg",
      description:
        "Our library encourages reading, independent learning and research through access to educational books and learning materials.",
    },
    {
      id: 5,
      title: "Playground",
      image: "/images/playground.jpg",
      description:
        "Our playground provides space for physical activities, recreation, teamwork and the development of social skills.",
    },
    {
      id: 6,
      title: "School Environment",
      image: "/images/school-environment.jpg",
      description:
        "We aim to maintain a clean, safe and attractive school environment that supports teaching, learning and student development.",
    },
  ];

  return (
    <div className="facilities-page">

      {/* FACILITIES HERO SECTION */}
      <section className="facilities-hero-section">
        <div className="facilities-hero-container">

          <span className="facilities-hero-subtitle">
            Our Learning Environment
          </span>

          <h1 className="facilities-hero-title">
            School Facilities
          </h1>

          <p className="facilities-hero-description">
            Discover the facilities and learning spaces that
            support quality education, creativity and the
            development of every learner at Saint Marcellin Champagnat School.
          </p>

        </div>
      </section>


      {/* FACILITIES INTRODUCTION */}
      <section className="facilities-introduction-section">
        <div className="facilities-container">

          <div className="facilities-introduction-content">

            <span className="facilities-section-subtitle">
              Supporting Every Learner
            </span>

            <h2 className="facilities-section-title">
              A Better Environment for Learning
            </h2>

            <p className="facilities-introduction-description">
              At Saint Marcellin Champagnat School, we believe that a good
              learning environment plays an important role in
              the educational development of every child.
            </p>

            <p className="facilities-introduction-description">
              Our facilities are designed to support classroom
              teaching, practical activities, reading, creativity,
              physical development and personal growth.
            </p>

          </div>

        </div>
      </section>


      {/* SCHOOL FACILITIES GRID */}
      <section className="school-facilities-section">
        <div className="facilities-container">

          <div className="facilities-section-heading">

            <span className="facilities-section-subtitle">
              Explore Our Facilities
            </span>

            <h2 className="facilities-section-title">
              Facilities That Inspire Excellence
            </h2>

            <p className="facilities-section-description">
              Explore some of the important learning spaces
              and facilities that contribute to our school experience.
            </p>

          </div>


          <div className="school-facilities-grid">

            {schoolFacilities.map((facility) => (
              <article
                className="school-facility-card"
                key={facility.id}
              >

                <div className="school-facility-image-container">

                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="school-facility-image"
                  />

                </div>

                <div className="school-facility-content">

                  <h3 className="school-facility-title">
                    {facility.title}
                  </h3>

                  <p className="school-facility-description">
                    {facility.description}
                  </p>

                </div>

              </article>
            ))}

          </div>

        </div>
      </section>


      {/* SCHOOL ENVIRONMENT MESSAGE */}
      <section className="facilities-environment-section">
        <div className="facilities-environment-container">

          <div className="facilities-environment-content">

            <span className="facilities-section-subtitle">
              Growing Together
            </span>

            <h2 className="facilities-environment-title">
              Creating Opportunities for Every Child
            </h2>

            <p className="facilities-environment-description">
              We are committed to providing an environment
              where children feel safe, supported and motivated
              to learn. Through our facilities and educational
              resources, we encourage every learner to discover
              their talents and reach their full potential.
            </p>

          </div>

        </div>
      </section>

    </div>
  );
}

export default Facilities;




// function Facilities() {
//   return (
//     <section className="facilities-page">
//       <h1 className="facilities-page-title">Our Facilities</h1>
//     </section>
//   );
// }

// export default Facilities;