import ContactList from "./ContactList";
import LocalTime from "./LocalTime";
import { headingClass } from "./Section";

/** The page closes on the same blue panel it opened with. */
export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto w-full max-w-[80rem] px-3 py-10 sm:px-5 md:py-16">
      {/* Two columns only from lg: any narrower and the email addresses break in half. */}
      <div className="panel grid gap-10 rounded-[2rem] px-5 py-14 sm:px-10 md:py-20 lg:grid-cols-2 lg:gap-8 lg:px-16">
        <div className="min-w-0">
          <h2 id="contact-title" className={headingClass}>
            Get in touch
          </h2>
          <p className="mt-6 max-w-md text-xl leading-relaxed text-pretty text-fg">
            I’m always open to new opportunities to grow in UI/UX design, computer vision, and machine learning. Feel
            free to reach out.
          </p>
          <LocalTime className="mt-6" />
        </div>
        <div className="min-w-0">
          <ContactList />
        </div>
      </div>
    </section>
  );
}
