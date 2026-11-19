import { Container } from '#/components/ui/container'

export function AboutPhilosophy() {
  return (
    <section className="bg-primary py-16 text-white sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-accent">
            Our philosophy
          </p>
          <blockquote className="mt-5 font-display text-3xl leading-tight sm:text-5xl">
            “True style is not about being noticed. It is about feeling
            completely yourself.”
          </blockquote>
          <p className="mt-6 text-sm leading-7 text-white/70 sm:text-base">
            We choose pieces that support that feeling: beautiful to look at,
            easy to carry and made to become part of your story.
          </p>
        </div>
      </Container>
    </section>
  )
}
