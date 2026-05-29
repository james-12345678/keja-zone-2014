import Navigation from "@/components/Navigation";
import { Mail, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <>
      <Navigation />

      {/* Header */}
      <div className="bg-gradient-to-br from-gray-100/10 to-gold-light/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-3">
            Get In Touch
          </h1>
          <p className="text-gray-700">
            Have questions? We're here to help. Reach out to us anytime.
          </p>
        </div>
      </div>

      {/* Contact Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-8">
              Contact Information
            </h2>

            <div className="space-y-6">
              {/* WhatsApp */}
              <div className="bg-gradient-to-br from-gray-100/20 to-gray-100/5 p-8 rounded-lg border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="bg-black rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black mb-2">
                      WhatsApp
                    </h3>
                    <a
                      href="https://wa.me/254712345678"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg text-black font-semibold hover:text-black/80 transition-colors"
                    >
                      +254 712 345 678
                    </a>
                    <p className="text-sm text-gray-600 mt-2">
                      Available 24/7 for quick responses
                    </p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="bg-gradient-to-br from-gold-light/20 to-gold-light/5 p-8 rounded-lg border border-gold-light">
                <div className="flex items-start gap-4">
                  <div className="bg-gold-dark rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black mb-2">
                      Email
                    </h3>
                    <a
                      href="mailto:info@kejazone.com"
                      className="text-lg text-gold-dark font-semibold hover:text-gold-dark/80 transition-colors"
                    >
                      info@kejazone.com
                    </a>
                    <p className="text-sm text-gray-600 mt-2">
                      We respond to emails within 24 hours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-bold text-black mb-4">
                Common Questions
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-2">
                  <span className="text-gold-dark font-bold">→</span>
                  <span>How do I verify my property?</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-gold-dark font-bold">→</span>
                  <span>What does the KES 100 payment cover?</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-gold-dark font-bold">→</span>
                  <span>Is my information safe?</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-gold-dark font-bold">→</span>
                  <span>How long does property listing take?</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-lg">
              <h2 className="text-2xl font-bold text-black mb-6">
                Send us a Message
              </h2>

              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-black mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold-dark"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-black mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold-dark"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-black mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="0712345678"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold-dark"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-black mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="How can we help?"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold-dark"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-black mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell us more about your inquiry..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold-dark"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-black hover:bg-black/90 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Quick Contact Cards */}
            <div className="mt-6 space-y-3">
              <a
                href="https://wa.me/254712345678"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
              <a
                href="mailto:info@kejazone.com"
                className="flex items-center justify-center gap-2 bg-gold-dark hover:bg-gold-dark/90 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                <Mail className="w-5 h-5" />
                Send Email
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600">
          <p>&copy; 2024 kejazone. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
