import '../styles/Projects.css';

const mainProjects = [
  {
    title: "Chicago 311 Response Times",
    image: "/projects/chicago-311.webp",
    size: [1280, 768],
    alt: "Bar chart of the median days to close for the 12 most common 311 request types, from 155 days for a tree removal inspection to 0.4 for a traffic signal",
    description: "Loads about 7.5 million city service requests into PostgreSQL and measures how long people wait by request type and neighborhood. Nightly tests catch changes in the city's live API.",
    result: "An abandoned car waits a median of 18 days in Lincoln Park and 2.7 days in the Loop.",
    techStack: ["Python", "PostgreSQL", "SQL", "Playwright", "GitHub Actions"],
    page: "/chicago-311/",
    repo: "https://github.com/FernandoLpz0911/chicago-311-response-times",
    dashboard: "https://public.tableau.com/app/profile/fernando.lopez5518/viz/Chicago311ResponseTimes/1Longwaits",
  },
  {
    title: "LotTrail",
    image: "/projects/lottrail.webp",
    size: [1280, 860],
    alt: "A buyer's complaint about lot 4417 matched to the machine, time and operator of each step, with the source row for each",
    description: "Turns a factory's mismatched shift spreadsheets into one history per production lot, so a buyer's complaint can be answered from the records.",
    result: "Every fact shows the file and row it came from. A row it can't read is set aside with the reason, never guessed.",
    techStack: ["Python", "FastAPI", "React", "SQLite", "IBM Granite"],
    repo: "https://github.com/FernandoLpz0911/LotTrail",
    demo: "https://lottrail-demo.onrender.com",
    video: "/projects/lottrail-demo.mp4",
  },
  {
    title: "StudyEngine",
    image: "/projects/studyengine.webp",
    size: [1280, 811],
    alt: "A probability lesson with a worked solution and a box to type the answer",
    description: "Study app that decides what to review next using spaced repetition and a map of which topics depend on which.",
    result: "It grades answers against computed solutions and explains each one step by step.",
    techStack: ["Python", "FastAPI", "React", "TypeScript", "SQLite"],
    repo: "https://github.com/FernandoLpz0911/StudyEngine",
  },
];

const otherProjects = [
  {
    title: "Smart-To-Do",
    description: "A to-do backend in Go and PostgreSQL. Sending the same request ten times still makes one task, a 9:00 task stays at 9:00 across a clock change, and every action can be undone. There is a test for each.",
    techStack: ["Go", "PostgreSQL", "Docker"],
    repo: "https://github.com/FernandoLpz0911/Smart-To-Do",
    demo: "https://smart-to-do-demo.onrender.com",
  },
  {
    title: "Voxylex AI: Clinical Speech Research Platform",
    description: "Multi-app clinical platform (iOS/Android, Windows, web) on one Firebase backend for UIC oropharyngeal research, backed by 2,100+ Flutter tests and 650+ Jest tests.",
    techStack: ["Flutter", "Firebase", "Dart", "Cloud Run", "GitHub Actions"],
  },
  {
    title: "Orosense: Real-Time Oral Motor Assessment",
    description: "iOS app measuring tongue function in real millimeters via TrueDepth depth data and a custom Swift/CoreML pose-detection pipeline.",
    techStack: ["Swift", "CoreML", "YOLO11-pose", "TrueDepth"],
  },
  {
    title: "RepIQ",
    description: "Workout tracker that works offline and suggests the weight and reps for your next session. A separate Python API trains an XGBoost model on your lifting history.",
    techStack: ["Flutter", "Python", "XGBoost", "FastAPI", "SQLite"],
    repo: "https://github.com/FernandoLpz0911/Workout-XGBoost-Model",
  },
  {
    title: "ProphetHacks 2026: Autonomous Trading Agent",
    description: "Autonomous trading agent that ran a 14-day unattended simulation on live Kalshi market data, with an LLM forecasting ensemble and an 8-constraint risk pipeline.",
    techStack: ["Python", "GCP", "Docker", "SQLite"],
    repo: "https://github.com/FernandoLpz0911/NailongUIC-ProphetHacks",
  }
];

const CodeLink = ({ project }) => (
  <a
    className="project-link"
    href={project.repo}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`${project.title} code on GitHub`}
  >
    View code
  </a>
);

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">
          Projects
        </h2>

        {mainProjects.map((project) => (
          <article key={project.title} className="main-project">
            <img
              src={project.image}
              alt={project.alt}
              width={project.size[0]}
              height={project.size[1]}
              loading="lazy"
              className="project-image"
            />
            <div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <p className="project-desc project-result">{project.result}</p>
              <p className="tech-stack">{project.techStack.join(', ')}</p>
              <p className="project-links">
                {project.page && <a className="project-link" href={project.page}>Read about it</a>}
                {project.demo && (
                  <a className="project-link" href={project.demo} target="_blank" rel="noopener noreferrer" title="First load can be slow while the free server wakes up">Live demo</a>
                )}
                {project.dashboard && (
                  <a className="project-link" href={project.dashboard} target="_blank" rel="noopener noreferrer">View dashboard</a>
                )}
                {project.video && (
                  <a className="project-link" href={project.video} target="_blank" rel="noopener noreferrer">Watch demo</a>
                )}
                <CodeLink project={project} />
              </p>
            </div>
          </article>
        ))}

        <h3 className="more-projects-title">More projects</h3>
        <ul>
          {otherProjects.map((project) => (
            <li key={project.title} className="other-project">
              <h4 className="project-title">{project.title}</h4>
              <p className="project-desc">{project.description}</p>
              <p className="tech-stack">{project.techStack.join(', ')}</p>
              {(project.repo || project.demo) && (
                <p className="project-links">
                  {project.demo && (
                    <a className="project-link" href={project.demo} target="_blank" rel="noopener noreferrer" title="First load can be slow while the free server wakes up">Live demo</a>
                  )}
                  {project.repo && <CodeLink project={project} />}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Projects;
