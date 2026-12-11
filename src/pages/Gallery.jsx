import "../styles/gallery.css";

function Gallery() {
  const galleryImages = [
    {
      id: 1,
      title: "Our Classrooms",
      category: "Learning",
      image: "/images/gallery-classroom.jpg",
      description: "Our pupils enjoying their classroom learning activities.",
    },
    {
      id: 2,
      title: "Teaching and Learning",
      category: "Learning",
      image: "/images/gallery-teaching.jpg",
      description: "Teachers guiding learners through their lessons.",
    },
    {
      id: 3,
      title: "School Activities",
      category: "Activities",
      image: "/images/gallery-activities.jpg",
      description: "Students participating in school activities.",
    },
    {
      id: 4,
      title: "Sports and Games",
      category: "Sports",
      image: "/images/gallery-sports.jpg",
      description: "Learners developing teamwork through sports and games.",
    },
    {
      id: 5,
      title: "Cultural Celebration",
      category: "Events",
      image: "/images/gallery-cultural.jpg",
      description: "Celebrating culture, creativity and diversity.",
    },
    {
      id: 6,
      title: "Graduation Ceremony",
      category: "Events",
      image: "/images/gallery-graduation.jpg",
      description: "Celebrating the achievements of our learners.",
    },
    {
      id: 7,
      title: "Our Teachers",
      category: "School Community",
      image: "/images/gallery-teachers.jpg",
      description: "Dedicated teachers supporting our learners.",
    },
    {
      id: 8,
      title: "School Environment",
      category: "School Life",
      image: "/images/gallery-environment.jpg",
      description: "A look at our welcoming school environment.",
    },
    {
      id: 9,
      title: "Creative Activities",
      category: "Activities",
      image: "/images/gallery-creativity.jpg",
      description: "Learners expressing themselves through creative activities.",
    },
  ];

  return (
    <div className="gallery-page">

      {/* GALLERY HERO SECTION */}
      <section className="gallery-hero-section">
        <div className="gallery-hero-container">

          <span className="gallery-hero-subtitle">
            Moments That Matter
          </span>

          <h1 className="gallery-hero-title">
            Our School Gallery
          </h1>

          <p className="gallery-hero-description">
            Explore the memorable moments, learning experiences,
            celebrations and activities that make life at
            Saint Marcellin Champagnat School special.
          </p>

        </div>
      </section>


      {/* GALLERY INTRODUCTION */}
      <section className="gallery-introduction-section">
        <div className="gallery-container">

          <div className="gallery-introduction-content">

            <span className="gallery-section-subtitle">
              Discover Our School Life
            </span>

            <h2 className="gallery-section-title">
              Capturing Moments, Creating Memories
            </h2>

            <p className="gallery-introduction-description">
              Every day at Saint Marcellin Champagnat School brings new
              opportunities to learn, grow and achieve.
              Our gallery captures some of the special moments
              shared by our students, teachers and school community.
            </p>

          </div>

        </div>
      </section>


      {/* SCHOOL PHOTO GALLERY */}
      <section className="school-gallery-section">
        <div className="gallery-container">

          <div className="gallery-section-heading">

            <span className="gallery-section-subtitle">
              Explore Our Photos
            </span>

            <h2 className="gallery-section-title">
              Life at Saint Marcellin Champagnat School
            </h2>

            <p className="gallery-section-description">
              Take a look at our learning activities, school
              events, celebrations and everyday experiences.
            </p>

          </div>


          <div className="school-gallery-grid">

            {galleryImages.map((galleryImage) => (
              <article
                className="school-gallery-card"
                key={galleryImage.id}
              >

                <div className="school-gallery-image-container">

                  <img
                    src={galleryImage.image}
                    alt={galleryImage.title}
                    className="school-gallery-image"
                    loading="lazy"
                  />

                  <div className="school-gallery-image-overlay">
                    <span className="school-gallery-category">
                      {galleryImage.category}
                    </span>
                  </div>

                </div>

                <div className="school-gallery-content">

                  <h3 className="school-gallery-title">
                    {galleryImage.title}
                  </h3>

                  <p className="school-gallery-description">
                    {galleryImage.description}
                  </p>

                </div>

              </article>
            ))}

          </div>

        </div>
      </section>


      {/* GALLERY CLOSING MESSAGE */}
      <section className="gallery-closing-section">
        <div className="gallery-closing-container">

          <h2 className="gallery-closing-title">
            Every Child Has a Story to Tell
          </h2>

          <p className="gallery-closing-description">
            At Saint Marcellin Champagnat School, we celebrate every achievement,
            every new discovery and every step towards a brighter future.
          </p>

        </div>
      </section>

    </div>
  );
}

export default Gallery;






// function Gallery() {

//   return (

//     <section className="gallery-page">

//       <div className="gallery-container">

//         <h1 className="gallery-page-title">
//           Our School Gallery
//         </h1>

//         <p className="gallery-page-description">
//           Explore memorable moments, school activities
//           and events at Saint Marcellin Champagnat School.
//         </p>

//       </div>

//     </section>

//   );

// }

// export default Gallery;