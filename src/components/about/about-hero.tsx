import { ProductImage } from '#/components/products/product-image'
import { Container } from '#/components/ui/container'

export function AboutHero() {
  return (
    <section className="border-b border-border bg-background">
      <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-accent">
            The LUXORA story
          </p>
          <h1 className="mt-4 font-display text-5xl leading-[0.95] text-ink sm:text-6xl">
            Quiet luxury,
            <span className="block italic text-primary">made for you.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-ink-muted sm:text-lg">
            LUXORA is a Nigerian handbag house created for women who value
            beautiful things without the noise. Every piece is chosen for its
            shape, texture and the ease with which it moves through your day.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-ink-muted sm:text-base">
            From polished everyday totes to occasion-ready clutches, our edit is
            guided by quiet confidence, thoughtful details and enduring style.
          </p>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2rem] border border-accent/30 sm:-inset-6"
          />
          <ProductImage
            src="/products/evening-clutch-2.webp"
            alt="A refined LUXORA handbag styled for an editorial portrait"
            className="aspect-[4/5] rounded-[1.5rem] border border-border shadow-soft"
            imageClassName="p-8 sm:p-12"
            sizes="(max-width: 1024px) 90vw, 45vw"
          />
        </div>
      </Container>
    </section>
  )
}
