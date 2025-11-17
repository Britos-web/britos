import ImageWithText from '@/components/sections/ImageWithText'
import FeaturedCollection from '@/components/sections/FeaturedCollection'
import Features from '@/components/sections/Features'
import AboutSection from '@/components/sections/AboutSection'
import ContactSection from '@/components/sections/ContactSection'

export default function Home() {
  return (
    <div>
          <section className="bg-[#fdfdfd] py-24 md:py-32">
            <div className="page-width">
              <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight mb-8 leading-[1.15]">
                  Born in Jalgaon. Built for the World.
                </h1>
                <p className="text-base md:text-lg text-[#1a1a1a]/80 leading-relaxed mb-10 max-w-2xl mx-auto">
                  Crafted from the Banana Belt using clean oils, organic flavours, and science-led processes — delivering joy without guilt in every bite.
                </p>
                <a
                  href="#flavors"
                  className="inline-block px-10 py-4 text-sm font-medium border-2 border-[#1a1a1a] bg-[#1a1a1a] text-white hover:bg-white hover:text-[#1a1a1a] transition-all duration-200"
                >
                  Explore Our Flavors
                </a>
              </div>
            </div>
          </section>
          
          <div id="flavors">
            <FeaturedCollection
              title="Better Snacking, Inside Out"
              headingSize="h1"
              description="<p>Born in Jalgaon. Built for the world. Discover our range of heart-healthy chips, crafted with organic seasonings and eco-responsibility.</p>"
              productsToShow={6}
              columnsDesktop={3}
              columnsMobile={2}
              showViewAll={false}
              viewAllStyle="solid"
              paddingTop={100}
              paddingBottom={100}
            />
          </div>

      <div id="difference">
        <Features
          title="The Britos Difference"
          subtitle="Every layer — from soil to seasoning — upholds integrity and lightness"
          paddingTop={100}
          paddingBottom={100}
        />
      </div>

      <div id="values">
        <AboutSection
          title="Our Values"
          subtitle="Better Snacking, Inside Out"
          content="We're guided by five core principles: Honesty in our ingredients and process, Innovation through food science and creativity, Affordability with Pride for a premium yet accessible experience, Sustainability in every energy and packaging decision, and Excellence as a habit, not an occasion."
          paddingTop={100}
          paddingBottom={100}
        />
      </div>

      <ContactSection
        paddingTop={100}
        paddingBottom={100}
      />
    </div>
  )
}

