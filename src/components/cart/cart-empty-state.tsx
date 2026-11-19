import { Link } from '@tanstack/react-router'
import { ShoppingBag } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { EmptyState } from '#/components/ui/empty-state'

export function CartEmptyState() {
  return (
    <EmptyState
      icon={ShoppingBag}
      title="Your cart is waiting"
      description="You have not added any pieces yet. Explore the latest LUXORA collections and find something beautiful."
      action={
        <Button asChild>
          <Link to="/">Explore the collection</Link>
        </Button>
      }
    />
  )
}
