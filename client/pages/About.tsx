import Navigation from "@/components/Navigation";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 sm:py-24 md:py-32 bg-cover bg-center relative" style={{backgroundImage: 'url(https://cdn.builder.io/api/v1/image/assets%2Fa36c5b325b4f4572907beb9de9bd3414%2F39b1a971cdf842d69683c2bc3ef68345?format=webp&width=800&height=1200)'}}>
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-white mb-6">
            Our Story — A Home For Verified Homes
          </h1>
          <p className="text-base sm:text-lg text-white leading-relaxed max-w-3xl">
            Kejazone was born from a simple idea: finding a home shouldn't be complicated. We watched families and business owners waste time, money, and energy searching for properties through unreliable channels.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-12 sm:py-20 md:py-28 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-black mb-6">
                The Problem We Solved
              </h2>
              <p className="text-gray-700 text-sm sm:text-base mb-4 leading-relaxed">
                Finding the right home, shop, or rental space in Kenya has always been challenging. Fake agents, hidden fees, unverified listings, and wasted time are the norm.
              </p>
              <p className="text-gray-700 text-sm sm:text-base mb-4 leading-relaxed">
                Families and business owners spend months viewing properties only to discover they're already taken or misrepresented. The toll is real: money, time, and stress.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                We built Kejazone to fix this. A platform where property owners and renters connect directly, verified listings are guaranteed, and finding your space takes days, not months.
              </p>
            </div>

            {/* Image */}
            <div className="rounded-lg overflow-hidden">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fa36c5b325b4f4572907beb9de9bd3414%2Fc77251bf511e4352b85e93872cacc724?format=webp&width=800&height=1200"
                alt="The Long Road to Finding Home"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-12 sm:py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-black mb-8">
            Our Mission
          </h2>
          <p className="text-sm sm:text-base text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed">
            To revolutionize house hunting in Kenya by creating a transparent,
            efficient, and trustworthy platform that connects people with
            verified homes and eliminates intermediaries, scams, and wasted time.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            <div className="bg-white p-3 sm:p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">✓</div>
              <h3 className="text-sm sm:text-base font-semibold text-black mb-1 sm:mb-2">
                Transparency
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm">
                Clear pricing, verified properties, and honest agent information
              </p>
            </div>

            <div className="bg-white p-3 sm:p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="text-sm sm:text-base font-semibold text-black mb-1 sm:mb-2">
                Efficiency
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm">
                Find your home in days, not months. Smart search and filters
              </p>
            </div>

            <div className="bg-white p-3 sm:p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🛡️</div>
              <h3 className="text-sm sm:text-base font-semibold text-black mb-1 sm:mb-2">
                Safety
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm">
                Verified listings and authenticated caretakers you can trust
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white py-12 sm:py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light mb-4">
            Ready to Find Your Perfect Space?
          </h2>
          <p className="text-sm sm:text-base text-gray-300 mb-8">
            Join thousands of Kenyans finding homes they love on Kejazone
          </p>
          <Link
            to="/get-a-house"
            className="inline-block bg-gold-dark hover:bg-gold-dark/90 text-white font-semibold px-8 py-4 rounded-lg transition-colors"
          >
            Browse Kejas
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6 sm:py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600">
          <p>&copy; 2026 kejazone. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
