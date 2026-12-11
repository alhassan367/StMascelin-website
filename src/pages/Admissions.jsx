import { Link } from "react-router-dom";
import "../styles/admissions.css";

function Admissions() {
  const admissionLevels = [
    {
      id: 1,
      title: "Nursery",
      description:
        "We welcome young children into a caring environment where they begin their educational journey through play and discovery.",
      classes: "Nursery 1 and Nursery 2",
    },
    {
      id: 2,
      title: "Kindergarten",
      description:
        "Our kindergarten programme prepares children for primary education through interactive activities and foundational learning.",
      classes: "KG 1 and KG 2",
    },
    {
      id: 3,
      title: "Primary School",
      description:
        "We welcome pupils who are ready to develop their academic knowledge, confidence and essential learning skills.",
      classes: "Basic 1 to Basic 6",
    },
    {
      id: 4,
      title: "Junior High School",
      description:
        "We provide opportunities for learners to strengthen their academic abilities and prepare for further education.",
      classes: "JHS 1 to JHS 3",
    },
  ];

  const admissionSteps = [
    {
      number: "01",
      title: "Make an Enquiry",
      description:
        "Contact the school administration or visit the school to obtain information about available places and admission requirements.",
    },
    {
      number: "02",
      title: "Obtain an Application Form",
      description:
        "Request and complete the school's admission application form with accurate information about the child.",
    },
    {
      number: "03",
      title: "Submit Required Documents",
      description:
        "Provide the necessary documents requested by the school during the admission process.",
    },
    {
      number: "04",
      title: "Admission Confirmation",
      description:
        "The school will review the application and communicate the admission decision and any further instructions.",
    },
  ];

  const admissionDocuments = [
    "Completed admission application form",
    "Child's birth certificate or proof of age",
    "Recent passport-sized photographs",
    "Previous school report, where applicable",
    "Transfer certificate, where applicable",
  ];

  return (
    <div className="admissions-page">

      {/* ADMISSIONS HERO SECTION */}
      <section className="admissions-hero-section">
        <div className="admissions-hero-container">

          <span className="admissions-hero-subtitle">
            Join Our School Community
          </span>

          <h1 className="admissions-hero-title">
            Admissions at Saint Marcellin Champagnat School
          </h1>

          <p className="admissions-hero-description">
            Give your child the opportunity to learn, grow and
            achieve excellence in a supportive educational environment.
            We welcome enquiries from parents and guardians.
          </p>

          <Link
            to="/contact"
            className="admissions-hero-button"
          >
            Contact Us Today
          </Link>

        </div>
      </section>


      {/* ADMISSIONS INTRODUCTION */}
      <section className="admissions-introduction-section">
        <div className="admissions-container">

          <div className="admissions-introduction-content">

            <span className="admissions-section-subtitle">
              Begin Your Journey With Us
            </span>

            <h2 className="admissions-section-title">
              Welcome to Saint Marcellin Champagnat School
            </h2>

            <p className="admissions-introduction-description">
              At Saint Marcellin Champagnat School, we believe every child deserves
              access to quality education and an opportunity to reach
              their full potential.
            </p>

            <p className="admissions-introduction-description">
              Our admissions programme welcomes learners from Nursery
              through Junior High School. We work together with parents
              and guardians to provide a positive and supportive
              educational experience.
            </p>

          </div>

        </div>
      </section>


      {/* AVAILABLE ACADEMIC LEVELS */}
      <section className="admissions-levels-section">
        <div className="admissions-container">

          <div className="admissions-section-heading">

            <span className="admissions-section-subtitle">
              Educational Opportunities
            </span>

            <h2 className="admissions-section-title">
              Classes Available for Admission
            </h2>

            <p className="admissions-section-description">
              We provide educational opportunities for children
              at different stages of their academic development.
            </p>

          </div>

          <div className="admissions-levels-grid">

            {admissionLevels.map((level) => (
              <article
                className="admission-level-card"
                key={level.id}
              >

                <span className="admission-level-number">
                  0{level.id}
                </span>

                <h3 className="admission-level-title">
                  {level.title}
                </h3>

                <p className="admission-level-description">
                  {level.description}
                </p>

                <span className="admission-level-classes">
                  {level.classes}
                </span>

              </article>
            ))}

          </div>

        </div>
      </section>


      {/* ADMISSION REQUIREMENTS */}
      <section className="admission-requirements-section">
        <div className="admissions-container">

          <div className="admission-requirements-layout">

            <div className="admission-requirements-content">

              <span className="admissions-section-subtitle">
                What You Need
              </span>

              <h2 className="admissions-section-title">
                Admission Requirements
              </h2>

              <p className="admission-requirements-description">
                Parents and guardians should prepare the required
                information and documents when applying for admission.
                Please contact the school for the exact requirements
                for your child's class.
              </p>

              <ul className="admission-requirements-list">
                {admissionDocuments.map((document, index) => (
                  <li
                    className="admission-requirement-item"
                    key={index}
                  >
                    <span className="admission-check-icon">✓</span>
                    {document}
                  </li>
                ))}
              </ul>

            </div>

            <div className="admission-requirements-highlight">

              <div className="admission-highlight-icon">
                📚
              </div>

              <h3 className="admission-highlight-title">
                Every Child Deserves a Bright Future
              </h3>

              <p className="admission-highlight-description">
                Our goal is to provide every learner with the
                opportunity to develop academically, socially
                and personally.
              </p>

              <Link
                to="/contact"
                className="admission-highlight-button"
              >
                Make an Enquiry
              </Link>

            </div>

          </div>

        </div>
      </section>


      {/* ADMISSION PROCESS */}
      <section className="admission-process-section">
        <div className="admissions-container">

          <div className="admissions-section-heading">

            <span className="admissions-section-subtitle">
              Simple Application Steps
            </span>

            <h2 className="admissions-section-title">
              How to Apply
            </h2>

            <p className="admissions-section-description">
              Follow these steps to begin your child's admission
              process at Saint Keepers School.
            </p>

          </div>

          <div className="admission-process-grid">

            {admissionSteps.map((step) => (
              <article
                className="admission-process-card"
                key={step.number}
              >

                <span className="admission-process-number">
                  {step.number}
                </span>

                <h3 className="admission-process-title">
                  {step.title}
                </h3>

                <p className="admission-process-description">
                  {step.description}
                </p>

              </article>
            ))}

          </div>

        </div>
      </section>


      {/* ADMISSIONS CALL TO ACTION */}
      <section className="admissions-cta-section">
        <div className="admissions-cta-container">

          <h2 className="admissions-cta-title">
            Give Your Child a Strong Foundation for the Future
          </h2>

          <p className="admissions-cta-description">
            We invite parents and guardians to contact us for
            admission enquiries and further information.
          </p>

          <div className="admissions-cta-buttons">

            <Link
              to="/contact"
              className="admissions-contact-button"
            >
              Contact the School
            </Link>

            <Link
              to="/academics"
              className="admissions-academics-button"
            >
              Explore Academics
            </Link>

          </div>

        </div>
      </section>

    </div>
  );
}

export default Admissions;




// function Admissions() {

//   return (

//     <section className="admissions-page">

//       <div className="admissions-container">

//         <h1 className="admissions-page-title">
//           Admissions
//         </h1>

//         <p className="admissions-page-description">
//           Welcome to Saint Marcellin Champagnat School.

//           We welcome parents and guardians who wish to
//           give their children quality education.
//         </p>

//       </div>

//     </section>

//   );

// }

// export default Admissions;