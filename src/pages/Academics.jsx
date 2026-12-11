import "../styles/academics.css";

function Academics() {
  const academicLevels = [
    {
      id: 1,
      title: "Nursery",
      description:
        "We provide a caring and playful learning environment where young children begin developing their language, social and motor skills.",
      classes: "Nursery 1 and Nursery 2",
    },
    {
      id: 2,
      title: "Kindergarten",
      description:
        "Our kindergarten programme builds children's confidence and prepares them for formal primary education through interactive learning.",
      classes: "KG 1 and KG 2",
    },
    {
      id: 3,
      title: "Primary School",
      description:
        "We provide quality basic education that develops pupils' reading, writing, numeracy, creativity and problem-solving abilities.",
      classes: "Basic 1 to Basic 6",
    },
    {
      id: 4,
      title: "Junior High School",
      description:
        "Our Junior High School programme prepares learners academically and socially for their future education and responsibilities.",
      classes: "JHS 1 to JHS 3",
    },
  ];

  return (
    <section className="academics-page">
      <div className="academics-container">

        <div className="academics-heading">
          <span className="academics-subtitle">
            Learning and Excellence
          </span>

          <h1 className="academics-title">
            Our Academic Programmes
          </h1>

          <p className="academics-introduction">
            At Saint Marcellin Champagnat School, we provide quality education
            from Nursery to Junior High School. Our programmes
            encourage academic excellence, creativity and personal
            development.
          </p>
        </div>

        <div className="academics-levels-grid">
          {academicLevels.map((level) => (
            <article className="academic-level-card" key={level.id}>
              <div className="academic-level-number">
                0{level.id}
              </div>

              <h2 className="academic-level-title">
                {level.title}
              </h2>

              <p className="academic-level-description">
                {level.description}
              </p>

              <span className="academic-level-classes">
                {level.classes}
              </span>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Academics;