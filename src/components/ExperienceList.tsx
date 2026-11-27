import { experience } from '../data';

export default function ExperienceList() {
  return (
    <div className="experience">
      {experience.map((job) => (
        <article className="job" id={`experience-${job.id}`} key={job.id} aria-labelledby={`job-${job.id}`}>
          <p className="date">{job.date}</p>
          <div>
            <h3 id={`job-${job.id}`}>{job.role}</h3>
            <p className="organization">{job.organization}</p>
            <p>{job.description}</p>
            {job.link ? <a className="text-link job-link" href={job.link.href}>{job.link.label}</a> : null}
          </div>
        </article>
      ))}
    </div>
  );
}
