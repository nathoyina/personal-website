import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 md:pt-24">
      <Reveal>
        <div className="rounded-card bg-lavender px-6 py-12 shadow-soft sm:rounded-panel sm:px-12 sm:py-16 lg:rounded-sheet">
          <h2 className="section-heading mb-6 text-foreground">A bit about me</h2>
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-foreground">
            <p>
              I&apos;m a product manager, and I build tools that make learning
              easier. It started with a kid I tutor at a volunteering centre in
              Singapore.
            </p>
            <p>
              That kid was drilling fractions with nothing to look at, so I
              built P6 visual maths — every question has a picture. Then I went
              younger, with Number builders for addition and subtraction in
              columns. Sight word adventure is the English game I made for the
              young learners I tutor.
            </p>
            <p>
              Lately the practice looks more like play. Pizza Rush turns money
              maths into a shop, Dewdrop Island hides it in a pixel world, and
              Math Rush makes it a race.
            </p>
            <p>They&apos;re live, and the code is on GitHub.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
