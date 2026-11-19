import type { Product } from '#/types/product'

export const mockProducts: Product[] = [
  {
    id: 'classic-leather-tote',
    name: 'Classic Leather Tote',
    description:
      'A clean-lined everyday tote in rich pebbled leather, finished with a spacious interior and softly structured handles.',
    salePrice: 35000,
    originalPrice: 45000,
    images: [
      {
        id: 'classic-leather-tote-1',
        url: '/products/classic-tote-1.webp',
        alt: 'Classic leather tote in a warm neutral tone',
      },
      {
        id: 'classic-leather-tote-2',
        url: '/products/classic-tote-2.webp',
        alt: 'Classic leather tote styled for everyday carry',
      },
    ],
    isAvailable: true,
    collectionId: 'everyday-collection',
  },
  {
    id: 'everyday-shoulder-bag',
    name: 'Everyday Shoulder Bag',
    description:
      'An easy shoulder silhouette with a secure zip closure, polished hardware and just enough room for daily essentials.',
    salePrice: 28500,
    originalPrice: 36000,
    images: [
      {
        id: 'everyday-shoulder-bag-1',
        url: '/products/everyday-shoulder-1.webp',
        alt: 'Everyday shoulder bag with a refined silhouette',
      },
      {
        id: 'everyday-shoulder-bag-2',
        url: '/products/everyday-shoulder-2.webp',
        alt: 'Everyday shoulder bag detail',
      },
    ],
    isAvailable: true,
    collectionId: 'everyday-collection',
  },
  {
    id: 'mini-crossbody-bag',
    name: 'Mini Crossbody Bag',
    description:
      'A compact crossbody designed for light days, with an adjustable strap and a softly rounded shape.',
    salePrice: 42000,
    originalPrice: 52000,
    images: [
      {
        id: 'mini-crossbody-bag-1',
        url: '/products/mini-crossbody-1.webp',
        alt: 'Mini crossbody bag in a neutral finish',
      },
      {
        id: 'mini-crossbody-bag-2',
        url: '/products/mini-crossbody-2.webp',
        alt: 'Mini crossbody bag with adjustable strap',
      },
    ],
    isAvailable: true,
    collectionId: 'everyday-collection',
  },
  {
    id: 'structured-satchel',
    name: 'Structured Satchel',
    description:
      'A polished satchel with a defined shape, elegant top handle and detachable shoulder strap for versatile wear.',
    salePrice: 48000,
    originalPrice: 58000,
    images: [
      {
        id: 'structured-satchel-1',
        url: '/products/structured-satchel-1.webp',
        alt: 'Structured satchel with a top handle',
      },
      {
        id: 'structured-satchel-2',
        url: '/products/structured-satchel-2.webp',
        alt: 'Structured satchel in a rich finish',
      },
    ],
    isAvailable: true,
    collectionId: 'new-arrivals',
  },
  {
    id: 'soft-hobo-bag',
    name: 'Soft Hobo Bag',
    description:
      'A relaxed hobo shape in supple leather, made for effortless days and elegant evenings alike.',
    salePrice: 39500,
    originalPrice: 47500,
    images: [
      {
        id: 'soft-hobo-bag-1',
        url: '/products/soft-hobo-1.webp',
        alt: 'Soft hobo bag with a relaxed silhouette',
      },
      {
        id: 'soft-hobo-bag-2',
        url: '/products/soft-hobo-2.webp',
        alt: 'Soft hobo bag with a curved profile',
      },
    ],
    isAvailable: true,
    collectionId: 'new-arrivals',
  },
  {
    id: 'evening-clutch',
    name: 'Evening Clutch',
    description:
      'A refined clutch with a slim profile and subtle shine, designed to complete occasion dressing.',
    salePrice: 55000,
    originalPrice: 68000,
    images: [
      {
        id: 'evening-clutch-1',
        url: '/products/evening-clutch-1.webp',
        alt: 'Evening clutch with a sleek finish',
      },
      {
        id: 'evening-clutch-2',
        url: '/products/evening-clutch-2.webp',
        alt: 'Evening clutch styled for an occasion',
      },
    ],
    isAvailable: true,
    collectionId: 'elegance-redefined',
  },
  {
    id: 'quilted-flap-bag',
    name: 'Quilted Flap Bag',
    description:
      'A timeless quilted flap bag with a polished chain strap and a softly structured front flap.',
    salePrice: 62500,
    originalPrice: 78000,
    images: [
      {
        id: 'quilted-flap-bag-1',
        url: '/products/quilted-flap-1.webp',
        alt: 'Quilted flap bag with chain strap',
      },
      {
        id: 'quilted-flap-bag-2',
        url: '/products/quilted-flap-2.webp',
        alt: 'Quilted flap bag detail',
      },
    ],
    isAvailable: true,
    collectionId: 'elegance-redefined',
  },
  {
    id: 'woven-tote',
    name: 'Woven Tote',
    description:
      'An artisanal woven tote with an open, airy texture and generous interior for weekends and getaways.',
    salePrice: 72000,
    originalPrice: 85000,
    images: [
      {
        id: 'woven-tote-1',
        url: '/products/woven-tote-1.webp',
        alt: 'Woven tote bag with a textured finish',
      },
    ],
    isAvailable: true,
    collectionId: 'premium-picks',
  },
  {
    id: 'bucket-bag',
    name: 'Signature Bucket Bag',
    description:
      'A modern bucket bag with a drawstring closure and structured base, balancing ease with quiet elegance.',
    salePrice: 45500,
    originalPrice: 56000,
    images: [
      {
        id: 'bucket-bag-1',
        url: '/products/bucket-bag-1.webp',
        alt: 'Signature bucket bag with drawstring closure',
      },
      {
        id: 'bucket-bag-2',
        url: '/products/bucket-bag-2.webp',
        alt: 'Signature bucket bag in a rich neutral tone',
      },
    ],
    isAvailable: false,
    collectionId: 'premium-picks',
  },
]
