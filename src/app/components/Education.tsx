import Section from "./Section";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <h3 className="text-2xl font-medium tracking-tight text-fg md:text-[1.75rem]">{education.school}</h3>
      <p className="mt-1 text-lg text-accent">{education.degree}</p>
      <p className="mt-1 text-muted">
        {education.period}, {education.status}
      </p>

      <h4 className="mt-10 font-medium text-fg">Relevant courses</h4>
      <ul className="mt-3 max-w-2xl gap-x-10 text-muted sm:columns-2">
        {education.courses.map((course) => (
          <li key={course} className="break-inside-avoid py-1.5">
            {course}
          </li>
        ))}
      </ul>
    </Section>
  );
}
