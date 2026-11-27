import { education, profile, projects, skills } from './data';
import ExperienceList from './components/ExperienceList';
import ProjectCard from './components/ProjectCard';
import SectionHeading from './components/SectionHeading';

export default function App() {
  return (
    <div className="site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="wrap">
        <header className="site-header">
          <nav className="nav" aria-label="Main navigation">
            <a href="#about" className="brand">{profile.name}</a>
            <ul className="nav-links">
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Portfolio</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </header>

        <main id="main-content" tabIndex={-1}>
          <section className="intro" id="about" aria-labelledby="hero-title">
            <figure className="portrait-wrap">
              <img className="portrait" src="/portrait.jpg" alt="Usman Tahir" width="130" height="130" fetchPriority="high" />
            </figure>
            <div className="bio">
              <p className="eyebrow">About me</p>
              <h1 id="hero-title">Hi, I’m Usman Tahir.</h1>
              <p>I’m a computer science student at Cal Poly San Luis Obispo, graduating in May 2027. I enjoy learning, building things, and figuring out how technology can make a difference.</p>
              <p>My work spans computer vision, applied AI, and full-stack software. I’m currently a Tech Lead at CodeBox, building tools to analyze basketball movement and support player safety, and an Instructional Student Assistant helping students learn Python.</p>
              <p>Outside of school and coding, I enjoy playing basketball, practicing yoga, staying active, and exploring nature. This is where I share what I’ve been working on and learning along the way.</p>
              <div className="socials" aria-label="Connect and resume">
                <a href={`mailto:${profile.email}`}>Email</a>
                <a href={profile.github}>GitHub</a>
                <a href={profile.linkedin}>LinkedIn</a>
                <a href={profile.resume} download>Resume <span className="link-detail">(PDF)</span></a>
              </div>
              <a className="work-cue" href="#projects">A few things I’ve been working on</a>
            </div>
          </section>

          <section className="section" id="projects" aria-labelledby="projects-title">
            <SectionHeading eyebrow="Portfolio" title="Selected work" id="projects-title" description="Projects across computer vision, applied AI, and software engineering." />
            <div className="project-list">
              {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
          </section>

          <section className="section" id="experience" aria-labelledby="experience-title">
            <SectionHeading eyebrow="Background" title="Experience" id="experience-title" description="Where I’ve learned, contributed, and collaborated." />
            <ExperienceList />
          </section>

          <section className="section" id="research" aria-labelledby="research-title">
            <SectionHeading eyebrow="Research" title="Exploring applied AI" id="research-title" />
            <div className="research-box">
              <h3>Learning from EEG signals</h3>
              <p>During Cal Poly’s Summer Undergraduate Research Program, I explored EEG classification using scalograms, multimodal fusion, and a CNN-based Deep Q-Network. I automated preprocessing in Python and benchmarked models across 37 participants.</p>
            </div>
          </section>

          <section className="section" id="education" aria-labelledby="education-title">
            <SectionHeading eyebrow="Learning" title="Education & skills" id="education-title" />
            <div className="education-list">
              {education.map((entry) => (
                <article className="education-entry" key={entry.school}>
                  <h3>{entry.school}</h3>
                  <p className="qualification">{entry.qualification} <span>· {entry.date}</span></p>
                  <p>{entry.details}</p>
                </article>
              ))}
            </div>
            <dl className="skills">
              {skills.map((skill) => <div key={skill.label}><dt>{skill.label}</dt><dd>{skill.items}</dd></div>)}
            </dl>
            <p className="recognition"><strong>Recognition</strong> · CodeBox Hackathon Hidden Track Winner, September 2026.</p>
          </section>

          <section className="section contact" id="contact" aria-labelledby="contact-title">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Let’s connect.</h2>
            <p>I’m always interested in meeting people who are building interesting things, exploring AI, or working on meaningful software.</p>
            <a className="text-link" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="socials contact-socials">
              <a href={profile.linkedin}>LinkedIn</a>
              <a href={profile.github}>GitHub</a>
              <a href={profile.resume} download>Download resume <span className="link-detail">(PDF)</span></a>
            </div>
          </section>
        </main>

      </div>
    </div>
  );
}
