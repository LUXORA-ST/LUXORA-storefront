import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Button } from '#/components/ui/button'
import { Container } from '#/components/ui/container'
import { ProductImage } from '#/components/products/product-image'

export function HomeHero() {
  return (
    <section className="overflow-hidden border-b border-border bg-background">
      <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ink-muted">
            <Sparkles aria-hidden="true" className="size-3.5 text-accent" />
            Premium handbags, thoughtfully curated
          </span>
          <h1 className="mt-6 font-display text-5xl leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Elevate
            <span className="block italic text-primary">Your Style.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-ink-muted sm:text-lg">
            Discover handbags chosen for the modern Nigerian woman: refined
            shapes, beautiful textures and quiet details that make every outfit
            feel considered.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#collections">
                Shop the collection
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/about">Our story</Link>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-faint">
            <span>Nationwide delivery</span>
            <span className="hidden size-1 rounded-full bg-accent sm:block" />
            <span>Curated in Nigeria</span>
            <span className="hidden size-1 rounded-full bg-accent sm:block" />
            <span>Order via WhatsApp</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2rem] border border-accent/30 sm:-inset-6"
          />
          <div className="relative overflow-hidden rounded-[1.5rem] border border-border bg-surface shadow-soft">
            <ProductImage
              src="/products/classic-tote-2.webp"
              alt="A LUXORA leather handbag styled for an editorial portrait"
              className="aspect-[4/5] rounded-none"
              imageClassName="p-8 sm:p-12"
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-border bg-surface/95 px-4 py-3 backdrop-blur">
              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-accent">
                  The signature edit
                </p>
                <p className="mt-1 font-display text-xl text-ink">
                  Effortless, every day
                </p>
              </div>
              <span className="flex size-9 items-center justify-center rounded-full bg-primary text-white">
                <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
