export default function Footer() {
  const currentYear = new Date().getFullYear()

      return (
    <footer className="bg-[#fdfdfd] border-t-2 border-[#1a1a1a]">
      <div className="page-width py-16">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand Info */}
          <div className="col-span-1">
            <img 
              src="/images/logos/logo_white.jpeg" 
              alt="Britos" 
              className="h-8 w-auto mb-4"
            />
            <p className="text-sm text-[#1a1a1a]/70 leading-relaxed">
              Pure Joy, Crafted with Science. Born in Jalgaon. Built for the world.
            </p>
          </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-xs uppercase tracking-wide mb-5 font-medium">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#flavors" className="text-[#1a1a1a]/70 hover:opacity-60 transition-opacity">
                      Flavors
                    </a>
                  </li>
                  <li>
                    <a href="#difference" className="text-[#1a1a1a]/70 hover:opacity-60 transition-opacity">
                      Our Difference
                    </a>
                  </li>
                  <li>
                    <a href="#values" className="text-[#1a1a1a]/70 hover:opacity-60 transition-opacity">
                      Values
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="text-[#1a1a1a]/70 hover:opacity-60 transition-opacity">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              {/* Info */}
              <div>
                <h4 className="text-xs uppercase tracking-wide mb-5 font-medium">Our Pillars</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#difference" className="text-[#1a1a1a]/70 hover:opacity-60 transition-opacity">
                      Banana Belt
                    </a>
                  </li>
                  <li>
                    <a href="#difference" className="text-[#1a1a1a]/70 hover:opacity-60 transition-opacity">
                      Heart-Healthy Oils
                    </a>
                  </li>
                  <li>
                    <a href="#difference" className="text-[#1a1a1a]/70 hover:opacity-60 transition-opacity">
                      Sustainability
                    </a>
                  </li>
                </ul>
              </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs uppercase tracking-wide mb-5 font-medium">Newsletter</h4>
            <p className="text-sm text-[#1a1a1a]/70 mb-4">
              Get exclusive offers and updates.
            </p>
                <form className="flex border border-[#1a1a1a]/30">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="flex-1 px-3 py-2 text-sm focus:outline-none bg-white"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#1a1a1a] text-white hover:bg-[#1a1a1a]/90 border-l border-[#1a1a1a]/30 transition-colors text-xs font-medium"
                  >
                    Join
                  </button>
                </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t-2 border-[#1a1a1a] pt-8 mt-10">
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-[#1a1a1a]/60">
            <div className="mb-4 md:mb-0">
              <p>&copy; {currentYear} Britos. All rights reserved.</p>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="hover:opacity-60 transition-opacity">
                Privacy Policy
              </a>
              <a href="#" className="hover:opacity-60 transition-opacity">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

