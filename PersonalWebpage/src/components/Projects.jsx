import React from 'react';
import '../styles/Projects.css';

const projects = [
  {
    id: 1,
    title: "Voxylex AI: Clinical Speech Research Platform",
    description: "Multi-app clinical platform (iOS/Android, Windows, web) on one Firebase backend for UIC oropharyngeal research, backed by 2,100+ Flutter tests and 650+ Jest tests.",
    techStack: ["Flutter", "Firebase", "Dart", "Cloud Run", "GitHub Actions"],
  },
  {
    id: 2,
    title: "Orosense: Real-Time Oral Motor Assessment",
    description: "iOS app measuring tongue function in real millimeters via TrueDepth depth data and a custom Swift/CoreML pose-detection pipeline.",
    techStack: ["Swift", "CoreML", "YOLO11-pose", "TrueDepth"],
  },
  {
    id: 3,
    title: "Chicago 311 Response Times",
    description: "Loads about 7.5 million city service requests into PostgreSQL and measures how long people wait by request type and neighborhood. Nightly tests catch changes in the city's live API.",
    techStack: ["Python", "PostgreSQL", "SQL", "Playwright", "GitHub Actions"],
    repo: "https://github.com/FernandoLpz0911/chicago-311-response-times",
  },
  {
    id: 4,
    title: "LotTrail",
    description: "Turns a factory's mismatched shift spreadsheets into one history per production lot, with the file and row behind every fact, so a buyer's complaint can be answered from the records.",
    techStack: ["Python", "FastAPI", "React", "SQLite", "IBM Granite"],
    repo: "https://github.com/FernandoLpz0911/LotTrail",
  },
  {
    id: 5,
    title: "StudyEngine",
    description: "Study app that decides what to review next using spaced repetition and a map of which topics depend on which. Grades answers against computed solutions and explains each one step by step.",
    techStack: ["Python", "FastAPI", "React", "TypeScript", "SQLite"],
    repo: "https://github.com/FernandoLpz0911/StudyEngine",
  },
  {
    id: 6,
    title: "RepIQ",
    description: "Workout tracker that works offline and suggests the weight and reps for your next session. A separate Python API trains an XGBoost model on your lifting history.",
    techStack: ["Flutter", "Python", "XGBoost", "FastAPI", "SQLite"],
    repo: "https://github.com/FernandoLpz0911/Workout-XGBoost-Model",
  },
  {
    id: 7,
    title: "ProphetHacks 2026: Autonomous Trading Agent",
    description: "Autonomous trading agent live on Kalshi for 14 days unattended, with an LLM forecasting ensemble and an 8-constraint risk pipeline.",
    techStack: ["Python", "GCP", "Docker", "SQLite"],
    repo: "https://github.com/FernandoLpz0911/NailongUIC-ProphetHacks",
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">
          Projects
        </h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">
                  {project.description}
                </p>
                <p className="tech-stack">
                  {project.techStack.join(', ')}
                </p>
                {project.repo && (
                  <a
                    className="project-link"
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} code on GitHub`}
                  >
                    View code
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
