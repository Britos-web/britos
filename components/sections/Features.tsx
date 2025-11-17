interface Feature {
  title: string
  description: string
  icon?: string
}

interface FeaturesProps {
  title?: string
  subtitle?: string
  features?: Feature[]
  paddingTop?: number
  paddingBottom?: number
}

const defaultFeatures: Feature[] = [
  {
    title: "Crafted from the Banana Belt",
    description: "Sourced directly from Jalgaon — the world's recognised banana cluster with GI-tag credibility and strong farmer partnerships."
  },
  {
    title: "Heart-Healthy Oils",
    description: "A proprietary oil blend that supports guilt-free snacking and reduces heaviness for pure enjoyment."
  },
  {
    title: "Organic Seasonings",
    description: "No shortcuts, no artificial boosters — flavour integrity is a science backed by food experts."
  },
  {
    title: "Eco Responsibility",
    description: "Agrowaste-pellet fuel for fryers and optimized pack weights equal real sustainability, not tokenism."
  },
  {
    title: "Backed by Food Experts",
    description: "Recipes and processes validated by food technologists to guarantee consistency and excellence."
  }
]

export default function Features({
  title = "Why Choose Britos",
  subtitle = "Pure Joy, Crafted with Science",
  features = defaultFeatures,
  paddingTop = 100,
  paddingBottom = 100,
}: FeaturesProps) {
  return (
    <section
      className="bg-[#fdfdfd]"
      style={{
        paddingTop: `${paddingTop}px`,
        paddingBottom: `${paddingBottom}px`,
      }}
    >
      <div className="page-width">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight mb-5">
            {title}
          </h2>
          <p className="text-base md:text-lg text-[#1a1a1a]/70 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white border-2 border-[#1a1a1a] p-8 hover:bg-[#f8f8f8] transition-colors"
            >
              <h3 className="text-lg font-medium mb-3 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-sm text-[#1a1a1a]/70 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Guiding Line */}
        <div className="text-center mt-16">
          <p className="text-xl md:text-2xl font-normal tracking-tight">
            Born in Jalgaon. Built for the world.
          </p>
        </div>
      </div>
    </section>
  )
}
