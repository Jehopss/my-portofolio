import HiddenStar from "./HiddenStar";
import ScrollText from "./ScrollText";
import Section from "./Section";
import { Reveal } from "./motion";

export default function About() {
  return (
    <Section id="about" title="About me">
      <ScrollText
        className="text-[clamp(1.25rem,6vw,1.6rem)] leading-[1.6] tracking-[-0.01em] text-fg md:text-[2.1rem] lg:text-[2.5rem] lg:leading-[1.5]"
        segments={[
          // The no-break space keeps "of" from being left alone on a line.
          { text: "Hi, I’m Jonathan! My primary interests lie at the intersection\u00a0of " },
          { text: "human-computer interaction", box: "frame" },
          { text: " and " },
          { text: "intelligent systems.", box: "detection" },
        ]}
      />
      <Reveal delay={0.1}>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-pretty text-muted">
          I am passionate about <strong className="font-medium text-fg">UI/UX Design, Computer Vision</strong> and{" "}
          <strong className="font-medium text-fg">Machine Learning</strong>, and I am actively seeking
          opportunities to grow in these fields. <HiddenStar id="about" />
        </p>
      </Reveal>
    </Section>
  );
}
