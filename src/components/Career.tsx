import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>Nurture Dream</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Developed the complete design and development of a US-based kids
              school platform, Nurture Dream. The website allows teachers to
              upload tasks and students to complete and submit those tasks.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>Delhi Bytes</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Worked on the education-based platform Delhi Bytes, handling both
              frontend and backend issues and improving overall platform
              reliability and performance.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Designer & Developer</h4>
                <h5>Parma Academy</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Designed and deployed the website for Parma Academy, a school
              based in Ayodhya, with a focus on a modern and accessible web
              experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
