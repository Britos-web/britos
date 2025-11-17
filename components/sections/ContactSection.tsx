interface ContactSectionProps {
  title?: string
  subtitle?: string
  paddingTop?: number
  paddingBottom?: number
}

export default function ContactSection({
  title = "Let's Connect",
  subtitle = "Questions about our ingredients, process, or availability? We believe in total transparency. Reach out and we'll respond as soon as possible.",
  paddingTop = 80,
  paddingBottom = 80,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="bg-[#fdfdfd]"
      style={{
        paddingTop: `${paddingTop}px`,
        paddingBottom: `${paddingTop}px`,
      }}
    >
      <div className="page-width">
        <div className="max-w-2xl mx-auto">
              {/* Header */}
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight mb-5">
                  {title}
                </h2>
                <p className="text-sm md:text-base text-[#1a1a1a]/70 leading-relaxed">
                  {subtitle}
                </p>
              </div>

              {/* Contact Form */}
              <form className="bg-white border-2 border-[#1a1a1a] p-8 md:p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-wide text-[#1a1a1a]/60 mb-2">
                  Your Name
                </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 border border-[#1a1a1a]/30 focus:outline-none focus:border-[#1a1a1a] transition-colors"
                      placeholder="John Doe"
                      required
                    />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-wide text-[#1a1a1a]/60 mb-2">
                  Email Address
                </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 border border-[#1a1a1a]/30 focus:outline-none focus:border-[#1a1a1a] transition-colors"
                      placeholder="john@example.com"
                      required
                    />
              </div>
            </div>

            {/* Subject */}
            <div className="mb-6">
              <label htmlFor="subject" className="block text-xs uppercase tracking-wide text-[#1a1a1a]/60 mb-2">
                Subject
              </label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-4 py-3 border border-[#1a1a1a]/30 focus:outline-none focus:border-[#1a1a1a] transition-colors"
                    placeholder="What's this about?"
                    required
                  />
            </div>

            {/* Message */}
            <div className="mb-6">
              <label htmlFor="message" className="block text-xs uppercase tracking-wide text-[#1a1a1a]/60 mb-2">
                Message
              </label>
                  <textarea
                    id="message"
                    rows={6}
                    className="w-full px-4 py-3 border border-[#1a1a1a]/30 focus:outline-none focus:border-[#1a1a1a] transition-colors resize-none"
                    placeholder="Tell us more..."
                    required
                  ></textarea>
            </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-8 py-4 text-sm font-medium border-2 border-[#1a1a1a] bg-[#1a1a1a] text-white hover:bg-white hover:text-[#1a1a1a] transition-all duration-200"
                >
                  Send Message
                </button>
          </form>

          {/* Additional Contact Info */}
              <div className="mt-12 text-center">
                <p className="text-[#1a1a1a]/50 mb-5 text-xs uppercase tracking-wide">Or reach us directly</p>
                <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                  <a 
                    href="mailto:hello@britos.com" 
                    className="text-[#1a1a1a] hover:opacity-60 transition-opacity underline text-sm"
                  >
                hello@britos.com
              </a>
                  <a 
                    href="tel:+1234567890" 
                    className="text-[#1a1a1a] hover:opacity-60 transition-opacity underline text-sm"
                  >
                (123) 456-7890
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

