import "../styles/core-values.css";

const coreValues = [
  {
    id: 1,
    icon: "🏆",
    title: "Excellence",
    description: "We encourage learners to achieve their best."
  },

  {
    id: 2,
    icon: "🤝",
    title: "Respect",
    description: "We value others and appreciate differences."
  },

  {
    id: 3,
    icon: "⭐",
    title: "Integrity",
    description: "We promote honesty and good character."
  },

  {
    id: 4,
    icon: "📚",
    title: "Discipline",
    description: "We encourage responsibility and self-control."
  },

  {
    id: 5,
    icon: "💡",
    title: "Creativity",
    description: "We inspire innovation and independent thinking."
  },

  {
    id: 6,
    icon: "❤️",
    title: "Responsibility",
    description: "We teach learners to make positive contributions."
  }
];

function CoreValues() {

  return (

    <section className="core-values-section">

      <div className="core-values-container">

        <div className="core-values-heading">

          <span className="core-values-subtitle">
            WHAT WE STAND FOR
          </span>

          <h2 className="core-values-title">
            Our Core Values
          </h2>

          <p className="core-values-introduction">
            The principles that guide our teaching,
            learning and school community.
          </p>

        </div>


        <div className="core-values-grid">

          {coreValues.map((value) => (

            <article
              className="core-value-card"
              key={value.id}
            >

              <div className="core-value-icon">
                {value.icon}
              </div>

              <h3 className="core-value-title">
                {value.title}
              </h3>

              <p className="core-value-description">
                {value.description}
              </p>

            </article>

          ))}

        </div>

      </div>

    </section>

  );

}

export default CoreValues;