import Navigation from "@/components/Navigation";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function Index() {
  const houseImages = [
    "https://cdn.builder.io/api/v1/image/assets%2F13dcd905bbdb45e0ac14fd42a940c54a%2F975309b28d894d929cd85205e018a5a8?format=webp&width=800&height=1200",
    "https://cdn.builder.io/api/v1/image/assets%2F46d38b5da69c4cf2922f155fb8ca5864%2F71d2b7e7b50446f2b1b1809469e1e639?format=webp&width=1920&height=1080",
    "https://cdn.builder.io/api/v1/image/assets%2F46d38b5da69c4cf2922f155fb8ca5864%2F3a16f815304b4461bd29a7215c82483e?format=webp&width=1920&height=1080",
    "https://cdn.builder.io/api/v1/image/assets%2F46d38b5da69c4cf2922f155fb8ca5864%2Fbf3a211391774c79b92b989085518fad?format=webp&width=1920&height=1080",
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const cities = ["Nairobi", "Eldoret", "Mombasa", "Kisumu", "Nakuru"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % houseImages.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [houseImages.length]);

  return (
    <>
      <Navigation />

      {/* Hero Section - Carousel */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden transition-all duration-1000"
        style={{
          backgroundImage: `url('${houseImages[currentImageIndex]}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <style>{`
          section {
            background-attachment: fixed;
          }
        `}</style>
        {/* Strong gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-40 pb-20">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-light text-white mb-6 tracking-tight drop-shadow-lg">
            Find Your Perfect Home, Faster
          </h1>
          <p className="text-lg sm:text-xl text-white mb-12 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            kejazone simplifies house hunting by reducing time, cutting costs, and eliminating the risk of fake agents. Discover verified properties across Kenya with confidence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/get-a-house"
              className="inline-flex items-center justify-center gap-2 bg-black hover:bg-black/80 text-white font-light px-8 py-4 rounded transition-all duration-300"
            >
              Browse Keja
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Carousel Indicators */}
          <div className="flex justify-center gap-2 mt-16">
            {houseImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentImageIndex ? "bg-white w-8" : "bg-white/50 w-2"
                }`}
                aria-label={`View property ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </section>

      {/* Top Categories Section */}
      <section className="py-16 sm:py-24 md:py-32 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-center text-black mb-16 sm:mb-20 tracking-tight">
            kejazone Top Categories
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <Link
              to="/get-a-house?type=homes"
              className="group overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              <div className="p-4 bg-white text-center border-b border-gray-100">
                <h3 className="text-lg font-light text-black uppercase tracking-wider">
                  Homes
                </h3>
              </div>
              <div className="relative h-48 bg-gray-200 overflow-hidden">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F13dcd905bbdb45e0ac14fd42a940c54a%2Feb9d5e0760ad4e7f8434d6afd4dba74e?format=webp&width=800&height=1200"
                  alt="Homes"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-4 bg-white text-center">
                <span className="inline-flex items-center justify-center gap-2 bg-black hover:bg-black/80 text-white font-light px-6 py-3 rounded transition-all duration-300 w-full text-sm group-hover:bg-black/90">
                  Browse Homes
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            <Link
              to="/get-a-house?type=shops"
              className="group overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              <div className="p-4 bg-white text-center border-b border-gray-100">
                <h3 className="text-lg font-light text-black uppercase tracking-wider">
                  Shops
                </h3>
              </div>
              <div className="relative h-48 bg-gray-200 overflow-hidden">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F13dcd905bbdb45e0ac14fd42a940c54a%2F132705353ae549d482a60a22120d59ed?format=webp&width=800&height=1200"
                  alt="Shops"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-4 bg-white text-center">
                <span className="inline-flex items-center justify-center gap-2 bg-black hover:bg-black/80 text-white font-light px-6 py-3 rounded transition-all duration-300 w-full text-sm group-hover:bg-black/90">
                  Browse Shops
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            <Link
              to="/get-a-house?type=tents"
              className="group overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              <div className="p-4 bg-white text-center border-b border-gray-100">
                <h3 className="text-lg font-light text-black uppercase tracking-wider">
                  Tents
                </h3>
              </div>
              <div className="relative h-48 bg-gray-200 overflow-hidden">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F13dcd905bbdb45e0ac14fd42a940c54a%2F569078bc98474b3090ad700b5c6250d0?format=webp&width=800&height=1200"
                  alt="Tents"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-4 bg-white text-center">
                <span className="inline-flex items-center justify-center gap-2 bg-black hover:bg-black/80 text-white font-light px-6 py-3 rounded transition-all duration-300 w-full text-sm group-hover:bg-black/90">
                  Browse Tents
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Section - Minimal */}
      <section className="py-16 sm:py-24 md:py-32 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-center text-black mb-16 sm:mb-20 tracking-tight">
            Why kejazone
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h3 className="text-base font-light text-white bg-black p-3 rounded">Faster Search</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Verified properties aggregated in one place. Find your home in minutes, not weeks.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-base font-light text-white bg-black p-3 rounded">Transparent Pricing</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                No hidden fees. No broker commissions. Direct connections with property owners.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-base font-light text-white bg-black p-3 rounded">Verified Trust</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Every property authenticated. Every agent verified. Say goodbye to fake listings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="bg-black border-t border-gray-200 py-12 sm:py-16 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 sm:gap-12 mb-12">
            <div>
              <Link to="/" className="flex items-center gap-2 mb-6 hover:opacity-80 transition-opacity">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F46d38b5da69c4cf2922f155fb8ca5864%2F7c87543a995b49799ee7d0cb44861d7c?format=webp&width=800&height=1200"
                  alt="KejaZone"
                  className="h-14 w-auto"
                />
              </Link>
              <p className="text-gray-400 font-light text-sm">
                Verified homes across Kenya
              </p>
            </div>

            <div>
              <h4 className="font-light text-white mb-4 text-sm uppercase tracking-wide">Navigation</h4>
              <ul className="space-y-3">
                <li><Link to="/" className="text-gray-400 hover:text-white font-light text-sm transition">Home</Link></li>
                <li><Link to="/about" className="text-gray-400 hover:text-white font-light text-sm transition">About</Link></li>
                <li><Link to="/catalogue" className="text-gray-400 hover:text-white font-light text-sm transition">Browse</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-light text-white mb-4 text-sm uppercase tracking-wide">Cities</h4>
              <ul className="space-y-3">
                {cities.map((city) => (
                  <li key={city} className="text-gray-400 font-light text-sm">{city}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-light text-white mb-4 text-sm uppercase tracking-wide">Contact</h4>
              <ul className="space-y-3">
                <li><Link to="/contact" className="text-gray-400 hover:text-white font-light text-sm transition">Email Us</Link></li>
                <li><a href="https://wa.me/254712345678" className="text-gray-400 hover:text-white font-light text-sm transition" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-400 font-light text-sm">
              &copy; 2026 kejazone. Verified properties. Real connections.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
