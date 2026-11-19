import { Container } from '#/components/ui/container'

export function AboutStory() {
  return (
    <section className="py-14 sm:py-16">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-accent">
              Our story
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-ink">
              Considered from the very beginning
            </h2>
          </div>
          <div className="space-y-5 text-sm leading-7 text-ink-muted sm:text-base">
            <p>
              LUXORA began with a simple belief: the right handbag can change
              the way a woman feels as she moves through her day. Not through
              loud branding or passing trends, but through beautiful materials,
              balanced proportions and details that reward a closer look.
            </p>
            <p>
              We curate each collection with the modern Nigerian woman in mind.
              Our pieces are selected to work across occasions, from busy
              weekdays and quiet weekends to celebrations that call for
              something special.
            </p>
            <p>
              The result is an edit that feels personal, polished and
              uncomplicated. Pieces you reach for often, carry with confidence
              and keep for years.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
