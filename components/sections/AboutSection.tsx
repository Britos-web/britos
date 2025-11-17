interface AboutSectionProps {
  title?: string
  subtitle?: string
  content?: string
  stats?: Array<{
    value: string
    label: string
  }>
  paddingTop?: number
  paddingBottom?: number
}

const defaultStats = [
  { value: "Honesty", label: "Total Transparency" },
  { value: "Innovation", label: "Food Science" },
  { value: "Pride", label: "Accessible Premium" },
  { value: "Excellence", label: "Every Time" }
]

export default function AboutSection({
  title = "Our Story",
  subtitle = "Crafted with passion, one chip at a time",
  content = "At Britos, we believe that great snacks start with great ingredients. Founded in 2020, we've dedicated ourselves to creating artisanal chips that combine traditional techniques with innovative flavors. Every batch is made by hand in small quantities to ensure the perfect crunch and taste in every bite.",
  stats = defaultStats,
  paddingTop = 80,
  paddingBottom = 80,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-[#fdfdfd]"
      style={{
        paddingTop: `${paddingTop}px`,
        paddingBottom: `${paddingBottom}px`,
      }}
    >
      <div className="page-width">
        <div className="max-w-5xl mx-auto bg-white border-2 border-[#1a1a1a] p-12 md:p-16">
              {/* Header */}
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight mb-5">
                  {title}
                </h2>
                <p className="text-base md:text-lg text-[#1a1a1a]/70 max-w-2xl mx-auto leading-relaxed">
                  {subtitle}
                </p>
              </div>

          {/* Content */}
          <div className="mb-16">
            <p className="text-sm md:text-base text-[#1a1a1a]/75 leading-loose text-center max-w-2xl mx-auto">
              {content}
            </p>
          </div>
          
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-2 border-[#1a1a1a]">
                {stats.map((stat, index) => (
                  <div 
                    key={index} 
                    className="text-center p-8 hover:bg-[#f8f8f8] transition-colors"
                    style={{
                      borderRight: (index + 1) % 4 !== 0 && index !== stats.length - 1 ? '2px solid #1a1a1a' : 'none',
                      borderBottom: index < stats.length - 4 ? '2px solid #1a1a1a' : 'none'
                    }}
                  >
                    <div className="text-2xl md:text-3xl font-normal mb-2">
                      {stat.value}
                    </div>
                    <div className="text-xs uppercase tracking-wider text-[#1a1a1a]/60">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
        </div>
      </div>
    </section>
  )
}

