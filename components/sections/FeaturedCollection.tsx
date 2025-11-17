import Image from 'next/image'

interface Product {
  id: string
  title: string
  description: string
  image: string
}

interface FeaturedCollectionProps {
  title?: string
  headingSize?: 'h0' | 'h1' | 'h2' | 'hxl' | 'hxxl'
  description?: string
  collection?: string
  productsToShow?: number
  columnsDesktop?: number
  columnsMobile?: number
  showViewAll?: boolean
  viewAllStyle?: 'link' | 'outline' | 'solid'
  colorScheme?: string
  imageRatio?: 'adapt' | 'portrait' | 'square'
  imageShape?: 'default' | 'arch' | 'blob' | 'chevronleft' | 'chevronright' | 'diamond' | 'parallelogram' | 'round'
  showSecondaryImage?: boolean
  showVendor?: boolean
  showRating?: boolean
  paddingTop?: number
  paddingBottom?: number
}

// Mock products data - replace with actual data fetching
const mockProducts: Product[] = [
  {
    id: '1',
    title: 'Classic Salted',
    description: 'Simply seasoned with sea salt',
    image: '/images/packets/classic_salted.png',
  },
  {
    id: '2',
    title: 'Sweet BBQ',
    description: 'Bold and smoky barbecue flavor',
    image: '/images/packets/sweet_bbq.png',
  },
  {
    id: '3',
    title: 'Noodles Masala',
    description: 'A kick of masala spices',
    image: '/images/packets/noodles_masala.png',
  },
  {
    id: '4',
    title: 'Cream Cheese',
    description: 'Rich and creamy cheese flavor',
    image: '/images/packets/cream_cheese.png',
  },
  {
    id: '5',
    title: 'Lemon Mint',
    description: 'Refreshing lemon with mint',
    image: '/images/packets/lemon_mint.png',
  },
  {
    id: '6',
    title: 'Tomato Chilli',
    description: 'Tangy tomato with chilli heat',
    image: '/images/packets/tomato_chilli.png',
  },
]

export default function FeaturedCollection({
  title = 'Our Signature Flavors',
  headingSize = 'h1',
  description,
  productsToShow = 4,
  columnsDesktop = 4,
  columnsMobile = 2,
  showViewAll = false,
  viewAllStyle = 'solid',
  imageRatio = 'adapt',
  paddingTop = 36,
  paddingBottom = 36,
}: FeaturedCollectionProps) {
  const headingClasses = {
    h0: 'text-3xl md:text-4xl lg:text-5xl',
    h1: 'text-2xl md:text-3xl lg:text-4xl',
    h2: 'text-xl md:text-2xl lg:text-3xl',
    hxl: 'text-4xl md:text-5xl lg:text-6xl',
    hxxl: 'text-5xl md:text-6xl lg:text-7xl',
  }

  const gridColsMobile = columnsMobile === 1 ? 'grid-cols-1' : 'grid-cols-2'
  const gridColsDesktopMap: Record<number, string> = {
    1: 'md:grid-cols-1',
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-4',
    5: 'md:grid-cols-5',
    6: 'md:grid-cols-6',
  }
  const gridColsDesktop = gridColsDesktopMap[columnsDesktop] || 'md:grid-cols-4'

  const products = mockProducts.slice(0, productsToShow)

      return (
        <section
          className="bg-[#fdfdfd]"
          style={{
            paddingTop: `${paddingTop}px`,
            paddingBottom: `${paddingBottom}px`,
          }}
        >
      <div className="page-width">
            {/* Title */}
            {title && (
              <div className="mb-16 text-center">
                <h2 className={`${headingClasses[headingSize]} mb-5 font-normal tracking-tight`}>
                  {title}
                </h2>
                {description && (
                  <div
                    className="text-sm md:text-base text-[#1a1a1a]/70 max-w-2xl mx-auto leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: description }}
                  />
                )}
              </div>
            )}

            {/* Product Grid */}
            <div className={`grid ${gridColsMobile} ${gridColsDesktop} gap-6 ${showViewAll ? 'mb-16' : ''}`}>
              {products.map((product) => (
                <div
                  key={product.id}
                  className="group"
                >
                  <div className={`relative aspect-[3/4] bg-white flex items-center justify-center ${product.id === '1' || product.id === '4' ? 'p-10' : 'p-12'}`}>
                    <div className="relative w-full h-full" style={{ filter: 'drop-shadow(0 15px 30px rgba(0, 0, 0, 0.2))' }}>
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1400px) 25vw, (min-width: 750px) 50vw, 50vw"
                        unoptimized
                      />
                    </div>
                  </div>
                  <div className="text-center pt-3">
                    <h3 className="font-normal text-base mb-1">
                      {product.title}
                    </h3>
                    <p className="text-[#1a1a1a]/60 text-sm">{product.description}</p>
                  </div>
                </div>
              ))}
            </div>

        {/* View All */}
            {showViewAll && (
              <div className="text-center mt-16">
                <a
                  href="#contact"
                  className={`inline-block text-base font-semibold ${
                    viewAllStyle === 'link'
                      ? 'text-orange-600 underline hover:no-underline'
                      : viewAllStyle === 'outline'
                      ? 'border border-orange-600 bg-white text-orange-600 px-8 py-3 hover:bg-orange-600 hover:text-white'
                      : 'bg-orange-600 text-white px-8 py-3 hover:bg-orange-700'
                  } transition-colors`}
                >
                  Get In Touch
                </a>
              </div>
            )}
      </div>
    </section>
  )
}

