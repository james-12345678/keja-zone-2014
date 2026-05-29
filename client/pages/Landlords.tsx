import { useState } from "react";
import { Sparkles, Home, Store, Compass, Upload, CheckCircle2, Phone, MapPin, DollarSign, Info } from "lucide-react";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";

export default function Landlords() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<"homes" | "shops" | "tents">("homes");
  const [subType, setSubtype] = useState("1 Bedroom");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("Nairobi");
  const [neighborhood, setNeighborhood] = useState("");
  const [agentName, setAgentName] = useState("");
  const [agentPhone, setAgentPhone] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [beds, setBeds] = useState("1");
  const [baths, setBaths] = useState("1");
  const [agreed, setAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<any | null>(null);

  // High-quality presets for fast image filling
  const presetImages = {
    homes: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    shops: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80",
    tents: "https://images.unsplash.com/photo-1533873984035-25970ab07461?auto=format&fit=crop&w=800&q=80",
  };

  const handleUsePresetImage = () => {
    setImage(presetImages[category]);
    toast.info("Sample high-quality image selected!");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !agentName || !agentPhone || !neighborhood) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (!agreed) {
      toast.error("You must agree to the KejaZone on-site physical verification.");
      return;
    }

    setIsSubmitting(true);

    // Simulate submission delay
    setTimeout(() => {
      const finalImage = image || presetImages[category];
      const newListing = {
        title,
        category,
        subType,
        price: Number(price),
        location: `${neighborhood}, ${location}`,
        agent: agentName,
        phone: agentPhone,
        image: finalImage,
        beds: category === "homes" ? Number(beds) : undefined,
        baths: category === "homes" ? Number(baths) : undefined,
        description,
        verified: false,
        clearanceStatus: "PENDING_INSPECTION"
      };

      setSuccessData(newListing);
      setIsSubmitting(false);
      toast.success("Keja listed successfully! Pending physical verification.");
    }, 1200);
  };

  const handleResetForm = () => {
    setTitle("");
    setPrice("");
    setNeighborhood("");
    setAgentName("");
    setAgentPhone("");
    setDescription("");
    setImage("");
    setBeds("1");
    setBaths("1");
    setAgreed(false);
    setSuccessData(null);
  };

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section className="bg-slate-950 text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,165,116,0.15),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 bg-gold/10 border border-gold/20 px-3 py-1 rounded-full text-gold text-xs font-semibold uppercase tracking-wider mb-4 animate-pulse">
              <Sparkles className="w-3.5 h-3.5" /> Landlord Portal
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-light mb-6">
              Partner with <span className="font-semibold text-gold">KejaZone</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed mb-0">
              List your property, clear physical verification by our agent, and reach thousands of verified clients directly. No scams, no fake agents, just pure conversions.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Form or Success Card */}
          <div className="lg:col-span-8">
            {!successData ? (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-6 flex items-center gap-2">
                  <Upload className="w-5.5 h-5.5 text-gold-dark" /> Upload & List Your Space
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Property Title */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      Property Name / Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Westlands Executive Bedsitter or Kilimani Retail Shop"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                    />
                  </div>

                  {/* Category and SubType */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Property Category <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as "homes" | "shops" | "tents")}
                        className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                      >
                        <option value="homes">🏠 Residential Home</option>
                        <option value="shops">🏪 Commercial Shop</option>
                        <option value="tents">⛺ Leisure Tent</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Property Sub-type
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. BedSitter, 1 Bedroom, Mall Shop, Safari Dome"
                        value={subType}
                        onChange={(e) => setSubtype(e.target.value)}
                        className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                      />
                    </div>
                  </div>

                  {/* Price and Location */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Monthly Rent / Price (KES) <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">KES</span>
                        <input
                          type="number"
                          required
                          min="1"
                          placeholder="e.g. 25000"
                          value={price}
                          onChange={(e) => setPrice(e.target.value)}
                          className="w-full bg-slate-50 border border-gray-100 rounded-lg pl-14 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Town / County <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                      >
                        <option value="Nairobi">Nairobi</option>
                        <option value="Eldoret">Eldoret</option>
                        <option value="Mombasa">Mombasa</option>
                        <option value="Kisumu">Kisumu</option>
                        <option value="Nakuru">Nakuru</option>
                      </select>
                    </div>
                  </div>

                  {/* Neighborhood and Image URL */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Specific Estate / Neighborhood <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Westlands, Kilimani, Milimani, Elgon View"
                        value={neighborhood}
                        onChange={(e) => setNeighborhood(e.target.value)}
                        className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex justify-between items-center">
                        <span>Property Photo URL</span>
                        <button
                          type="button"
                          onClick={handleUsePresetImage}
                          className="text-[10px] text-gold-dark hover:underline lowercase font-semibold"
                        >
                          Use Sample Photo
                        </button>
                      </label>
                      <input
                        type="url"
                        placeholder="https://images.unsplash.com/..."
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                      />
                    </div>
                  </div>

                  {/* Conditional Beds / Baths (Residential only) */}
                  {category === "homes" && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                          Bedrooms
                        </label>
                        <select
                          value={beds}
                          onChange={(e) => setBeds(e.target.value)}
                          className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                        >
                          <option value="1">1 Bedroom / Studio</option>
                          <option value="2">2 Bedrooms</option>
                          <option value="3">3 Bedrooms</option>
                          <option value="4">4+ Bedrooms</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                          Bathrooms
                        </label>
                        <select
                          value={baths}
                          onChange={(e) => setBaths(e.target.value)}
                          className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                        >
                          <option value="1">1 Bathroom</option>
                          <option value="2">2 Bathrooms</option>
                          <option value="3">3+ Bathrooms</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Caretaker details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Agent / Caretaker Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. John Kamau"
                        value={agentName}
                        onChange={(e) => setAgentName(e.target.value)}
                        className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Contact Mobile Phone <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 0712345678"
                        value={agentPhone}
                        onChange={(e) => setAgentPhone(e.target.value)}
                        className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      Property Description
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Detail outstanding features, utilities, water supply availability, security level, proximity to transit, high-speed fiber presence..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light leading-relaxed"
                    />
                  </div>

                  {/* Clearance Committee Verification Agreement */}
                  <div className="bg-slate-50 rounded-xl p-4 border border-gray-100">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-gold-dark focus:ring-gold cursor-pointer"
                      />
                      <span className="text-xs text-gray-600 font-light leading-relaxed">
                        I agree to coordinate with KejaZone's <strong>Clearance Committee</strong> for an on-site physical inspection. I understand my property will only appear as <strong>Cleared</strong> once utilities, pricing, and active caretakers have been physically audited by an agent.
                      </span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-black hover:bg-black/90 text-white font-medium py-4 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Verifying details...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4.5 h-4.5" /> Submit to Clearance Queue
                      </>
                    )}
                  </button>
                </form>
              </div>
            ) : (
              /* Success Listing Result Card */
              <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden animate-scaleUp">
                <div className="bg-green-500 text-white p-6 text-center relative">
                  <div className="absolute top-4 right-4 bg-white/20 text-white text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider backdrop-blur-sm">
                    In Clearance Queue
                  </div>
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-1">Upload Received!</h3>
                  <p className="text-xs text-white/90 font-light max-w-md mx-auto">
                    Your listing is registered in the queue. Our verification agent will call you within 24 hours to schedule the physical audit.
                  </p>
                </div>

                <div className="p-6 sm:p-8">
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                    Listing Preview Profile
                  </h4>
                  
                  <div className="flex flex-col sm:flex-row gap-6 border-b border-gray-100 pb-6 mb-6">
                    <img
                      src={successData.image}
                      alt={successData.title}
                      className="w-full sm:w-44 h-36 object-cover rounded-xl bg-slate-50 flex-shrink-0"
                    />
                    <div className="space-y-2">
                      <div className="inline-block bg-slate-100 text-slate-800 text-[10px] px-2 py-0.5 rounded font-bold uppercase">
                        {successData.category.toUpperCase()} • {successData.subType}
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900">{successData.title}</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-gray-400" /> {successData.location}
                      </p>
                      <div className="text-gold-dark font-semibold text-base">
                        KES {successData.price.toLocaleString()} / month
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs font-light text-gray-600 mb-8">
                    <div>
                      <span className="font-semibold text-slate-800">Caretaker/Agent:</span> {successData.agent}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800">Contact:</span> {successData.phone}
                    </div>
                    {successData.beds && (
                      <div>
                        <span className="font-semibold text-slate-800">Beds:</span> {successData.beds}
                      </div>
                    )}
                    {successData.baths && (
                      <div>
                        <span className="font-semibold text-slate-800">Baths:</span> {successData.baths}
                      </div>
                    )}
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={handleResetForm}
                      className="flex-1 bg-black hover:bg-black/90 text-white font-medium py-3 rounded-lg text-sm text-center transition-all"
                    >
                      List Another Property
                    </button>
                    <a
                      href="/get-a-house"
                      className="flex-1 border border-gray-200 hover:bg-slate-50 text-gray-700 font-medium py-3 rounded-lg text-sm text-center transition-all flex items-center justify-center"
                    >
                      Go to Home Search
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: KejaZone Clearance Side panel */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-32 h-fit">
            
            {/* Premium Guarantee Block */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold" /> KejaZone Clearance
              </h3>
              
              <div className="space-y-5">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 text-gold-dark text-xs font-bold">1</div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-1">Physical Verification</h4>
                    <p className="text-xs text-gray-500 font-light leading-relaxed">
                      Every rental unit goes through full physical inspection by our agents to verify active caretakers, utilities, and photos.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 text-gold-dark text-xs font-bold">2</div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-1">Fixed Price Lock</h4>
                    <p className="text-xs text-gray-500 font-light leading-relaxed">
                      We prevent rental scams and bait-and-switch pricing. The price you see here is locked in directly with the property.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 text-gold-dark text-xs font-bold">3</div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-1">Safe Escrow (KES 100)</h4>
                    <p className="text-xs text-gray-500 font-light leading-relaxed">
                      Your premium payment allows us to fund agent inspections and keep fake listings completely out of the database.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Map Widget */}
            <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm overflow-hidden text-center relative">
              <div className="absolute top-2 right-2 bg-green-50 text-green-700 text-[9px] px-2 py-0.5 rounded font-bold border border-green-200">
                ACTIVE
              </div>
              <h4 className="text-xs font-semibold text-slate-800 mb-2 text-left px-1">
                {location} Real Estate Zone
              </h4>
              
              <div className="h-44 bg-slate-100 rounded-lg overflow-hidden border border-slate-200/50 mb-3 flex items-center justify-center relative">
                <svg viewBox="0 0 300 200" className="w-full h-full bg-slate-50">
                  <path d="M 0 30 L 300 30 M 0 100 L 300 100 M 0 170 L 300 170 M 80 0 L 80 200 M 180 0 L 180 200 M 260 0 L 260 200" stroke="#e2e8f0" strokeWidth="1" />
                  <path d="M -20 -20 L 320 180" stroke="#cbd5e1" strokeWidth="10" strokeLinecap="round" opacity="0.4" />
                  <rect x="20" y="40" width="80" height="50" rx="4" fill="#f0fdf4" opacity="0.8" />
                  <text x="60" y="70" fontSize="8" fill="#15803d" className="font-light tracking-wide text-center" textAnchor="middle">
                    Nairobi River
                  </text>
                  
                  {/* Local Pulse marker */}
                  <g transform="translate(150, 90)">
                    <circle r="10" fill="#29A745" opacity="0.2" className="animate-ping" style={{ transformOrigin: 'center' }} />
                    <circle r="5" fill="#29A745" />
                  </g>
                </svg>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-3 left-3 text-[10px] text-white font-medium flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  6 active spaces cleared
                </span>
              </div>
              <p className="text-[11px] text-gray-500 font-light px-2">
                Properties listed here participate in the neighborhood zone clearance.
              </p>
            </div>

          </aside>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 text-center text-sm text-gray-600">
        <div className="max-w-7xl mx-auto px-4">
          <p>&copy; 2026 kejazone. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
