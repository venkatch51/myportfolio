import './App.css';
import portrait from './images/my-img.png';

const experience = [
  {
    company: 'Persistent Systems',
    role: 'Lead Software Engineer',
    project: 'United Health Group',
    dates: 'Nov 2024 — Present',
    points: [
      'Build configurable AEM components and Sling Models for enterprise healthcare experiences, supporting MSM Blueprints, Live Copies, and author-controlled behavior.',
      'Integrate React modules through custom web components and data attributes, including dynamic initialization when components are authored onto a page.',
      'Develop Sling Servlets and OSGi services for external APIs and structured JCR content; work with Content Fragments, DAM assets, and AEM as a Cloud Service delivery.',
      'Deliver responsive, accessible interfaces with Optum Abyss, aligning with Figma and UHG, Optum, and UHC themes.',
    ],
    tools: 'AEM · HTL · Sling · OSGi · React · Java · Maven · Git',
  },
  {
    company: 'Infor',
    role: 'Software Engineer Associate',
    project: 'Optiva',
    dates: 'Apr 2024 — Sep 2024',
    points: [
      'Developed responsive React interfaces for a product lifecycle management suite used by process manufacturing teams.',
      'Built client-side flows with React Router, Redux, Context API, and Hooks; connected interfaces to REST APIs with fetch and Axios.',
      'Created Node.js and Express APIs, added JWT-based authentication, and supported GitHub Actions delivery to AWS Elastic Beanstalk and EC2.',
    ],
    tools: 'React · Redux · Node.js · Express · REST · AWS · GitHub Actions',
  },
  {
    company: 'Cognizant Technology Solutions',
    role: 'Programmer Analyst',
    project: 'AstraZeneca',
    dates: 'Aug 2021 — Feb 2024',
    points: [
      'Built reusable AEM components with HTL, ClientLibs, and Sling Models, keeping presentation and business logic clearly separated.',
      'Supported custom AEM functionality with Sling Servlets and OSGi bundles, working with JCR/Oak content and external APIs.',
      'Created accessible, responsive UI with semantic HTML and ARIA; also contributed React interfaces and Node.js request handling.',
      'Worked in Agile teams, using Maven and Git pull requests to build, review, and deliver changes.',
    ],
    tools: 'AEM · HTL · ClientLibs · Sling Models · Java · React · Node.js',
  },
];

const skillGroups = [
  {
    label: 'Experience platform',
    skills: ['AEM Sites', 'Templates', 'HTL', 'ClientLibs', 'Content Fragments', 'DAM / Assets', 'AEM as a Cloud Service'],
  },
  {
    label: 'Backend & integration',
    skills: ['Java', 'Sling Models', 'Sling Servlets', 'OSGi', 'Apache Sling', 'JCR / Oak', 'REST APIs'],
  },
  {
    label: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Bootstrap'],
  },
  {
    label: 'Delivery & quality',
    skills: ['Git', 'JIRA', 'Maven', 'Webpack', 'CI/CD', 'WCAG', 'Performance'],
  },
];

const certifications = [
  'Adobe Certified Professional — AEM Sites Developer',
  'Generative AI Leader',
  'Azure Fundamentals — AZ-900',
  'ReactJS Training — Edureka',
  'JavaScript Boot Camp — Udemy',
  'ReactJS, Node.js, Express.js & MongoDB — Udemy',
];

function App() {
  return (
    <div className="portfolio" id="top">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Jithendra Chitneedi, home">JC<span>.</span></a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#experience">Experience</a>
          <a href="#expertise">Expertise</a>
          <a href="#about">About</a>
        </nav>
        <a className="header-availability" href="#experience"><span /> AEM Developer · India</a>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> AEM DEVELOPER · 5 YEARS EXPERIENCE</p>
            <h1 id="hero-title">Building digital experiences <span>from content to code.</span></h1>
            <p className="hero-summary">
              I’m Jithendra Chitneedi, an AEM Full Stack Developer working across Adobe Experience Manager’s frontend and backend layers, from component architecture and platform development to enterprise integrations.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#experience">Explore my experience <span aria-hidden="true">↘</span></a>
              <a className="text-link" href="#about">A little about me <span aria-hidden="true">→</span></a>
            </div>
            <div className="hero-note"><span className="note-mark">✳</span> AEM · Sling · React · Java</div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <img src={portrait} alt="Jithendra Chitneedi" />
              <div className="portrait-label"><span>JITHENDRA</span><span>CHITNEEDI</span></div>
            </div>
            <div className="visual-index" aria-hidden="true">01 / 04</div>
            <div className="visual-stamp" aria-hidden="true">BUILD<br />WITH<br /><span>CARE</span></div>
          </div>
          <a className="scroll-cue" href="#experience"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="experience section-wrap" id="experience" aria-labelledby="experience-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> THE JOURNEY</p>
              <h2 id="experience-title">Experience<span className="heading-period">.</span></h2>
            </div>
            <p className="section-intro">AEM platform depth, front-end craft, and the teams and products I’ve helped move forward.</p>
          </div>
          <div className="experience-list">
            {experience.map((job, index) => (
              <article className="experience-item" key={job.company}>
                <div className="experience-marker"><span>0{index + 1}</span><i /></div>
                <div className="experience-main">
                  <div className="experience-topline">
                    <div>
                      <p className="experience-project">PROJECT / {job.project}</p>
                      <h3>{job.role}</h3>
                      <p className="experience-company">{job.company}</p>
                    </div>
                    <p className="experience-dates">{job.dates}<span> · India</span></p>
                  </div>
                  <ul className="experience-points">
                    {job.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  <p className="experience-tools">{job.tools}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="expertise section-wrap" id="expertise" aria-labelledby="expertise-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> TOOLKIT</p>
              <h2 id="expertise-title">Across the stack<span className="heading-period">.</span></h2>
            </div>
            <p className="section-intro">Comfortable moving between authoring needs, platform services, and polished browser experiences.</p>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group, index) => (
              <div className="skill-group" key={group.label}>
                <p className="skill-index">0{index + 1} / {group.label}</p>
                <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="about section-wrap" id="about" aria-labelledby="about-title">
          <div className="about-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> OFF THE COMPONENT</p>
            <h2 id="about-title">Good work comes from good collaboration.</h2>
          </div>
          <div className="about-details">
            <p className="about-copy">I work closely with designers, developers, stakeholders, and content authors to shape practical solutions: reusable components, clear authoring flows, and experiences that feel right on every screen.</p>
            <div className="about-columns">
              <div>
                <p className="detail-label">EDUCATION</p>
                <h3>GITAM University</h3>
                <p>B.Tech, Computer Science & Engineering<br />Graduated May 2021 · CGPA 7.66</p>
              </div>
              <div>
                <p className="detail-label">RECOGNITION</p>
                <h3>Work that gets noticed</h3>
                <p>Most Valuable Player award from a US client; appreciation from US clients for delivery and maintaining quality standards.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="certifications section-wrap" aria-labelledby="certifications-title">
          <div className="cert-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> LEARNING</p>
            <h2 id="certifications-title">Certifications<span className="heading-period">.</span></h2>
          </div>
          <ul className="cert-list">
            {certifications.map((certification, index) => (
              <li key={certification}><span>0{index + 1}</span>{certification}<span className="cert-arrow" aria-hidden="true">↗</span></li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#top" aria-label="Back to top">JC<span>.</span></a>
        <p>Jithendra Chitneedi <span>·</span> AEM Developer</p>
        <a className="back-top" href="#top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
