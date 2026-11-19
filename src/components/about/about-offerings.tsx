import { ShoppingBag, Sparkles, Truck } from 'lucide-react'
import { Container } from '#/components/ui/container'

const offerings = [
  {
    icon: ShoppingBag,
    title: 'A considered selection',
    description:
      'Totes, shoulder bags, clutches and statement shapes chosen for their beauty and versatility.',
  },
  {
    icon: Sparkles,
    title: 'Quiet luxury',
    description:
      'Refined finishes, balanced proportions and details that feel elevated without being loud.',
  },
  {
    icon: Truck,
    title: 'Nationwide delivery',
    description:
      'Carefully packed orders delivered across Nigeria, with delivery details confirmed personally on WhatsApp.',
  },
]

export function AboutOfferings() {
  return (
    <section className="border-y border-border bg-surface py-14 sm:py-16">
      <Container>
        <div className="max-w-2xl">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-accent">
            What we offer
          </p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-ink">
            Beautiful pieces, thoughtfully presented
          </h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {offerings.map((offering) => {
            const Icon = offering.icon
            return (
              <article
                key={offering.title}
                className="rounded-2xl border border-border bg-background p-6"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-primary text-white">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-2xl text-ink">
                  {offering.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">
                  {offering.description}
                </p>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
