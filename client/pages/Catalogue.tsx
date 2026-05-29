import Navigation from "@/components/Navigation";
import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import {
  MapPin,
  Phone,
  Search,
  SlidersHorizontal,
  Sparkles,
  CheckCircle2,
  Tag,
  Maximize,
  Bed,
  Bath,
  X,
  ChevronDown,
  CreditCard,
  ArrowUpDown,
  Share2,
  Heart,
  Home,
  Store,
  Compass,
  ArrowRight,
  UserCheck,
  Check
} from "lucide-react";
import { toast } from "sonner";

// Rich interface for premium properties
interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  size: string;
  agent: string;
  phone: string;
  image: string;
  beds?: number;
  baths?: number;
  sqft?: string;
  rating: number;
  verified: boolean;
  featured: boolean;
  description: string;
}

export default function Catalogue() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Locations & Pricing filters options
  const locations = ["Nairobi", "Eldoret", "Mombasa", "Kisumu", "Nakuru"];
  const priceRanges = [
    { value: "all", label: "All Prices" },
    { value: "budget", label: "Under KES 20k" },
    { value: "mid", label: "KES 20k - 35k" },
    { value: "premium", label: "KES 35k+" },
  ];

  // Sync activeCategory from search parameters (?type=homes/shops/tents) or default to "homes"
  const typeParam = searchParams.get("type");
  const initialCategory = (typeParam === "homes" || typeParam === "shops" || typeParam === "tents")
    ? typeParam
    : "homes";

  // Page States
  const [activeCategory, setActiveCategory] = useState<"homes" | "shops" | "tents">(initialCategory);
  const [selectedLocation, setSelectedLocation] = useState<string>("Nairobi");
  const [priceRange, setPriceRange] = useState<string>("all");
  const [searchQuery, setSearchTerm] = useState<string>("");
  const [sortBy, setSortBy] = useState<"recommended" | "price-asc" | "price-desc" | "rating">("recommended");
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [onlyVerified, setOnlyVerified] = useState<boolean>(false);
  
  // Detail and inquiry sheet states
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [showDetailSheet, setShowDetailSheet] = useState<boolean>(false);
  
  // Payment simulation states
  const [paymentStep, setPaymentStep] = useState<"idle" | "form" | "sending" | "success">("idle");
  const [mpesaNumber, setMpesaNumber] = useState<string>("");
  
  // Persistent simulation states (local favorites and paid IDs)
  const [favorites, setFavorites] = useState<number[]>([]);
  const [paidProperties, setPaidProperties] = useState<number[]>([]);
  const [viewOnlyFavorites, setViewOnlyFavorites] = useState<boolean>(false);

  // Sync state back to URL when category tab changes
  const handleCategoryChange = (category: "homes" | "shops" | "tents") => {
    setActiveCategory(category);
    setSearchParams({ type: category });
  };

  // Sync category state if URL parameter changes directly
  useEffect(() => {
    if (typeParam && (typeParam === "homes" || typeParam === "shops" || typeParam === "tents")) {
      setActiveCategory(typeParam);
    }
  }, [typeParam]);

  // Premium database of curated properties with realistic specifications and high-quality images
  const mockProperties: Record<"homes" | "shops" | "tents", Property[]> = {
    homes: [
      // Nairobi Homes
      {
        id: 1,
        title: "Westlands Luxury 2BR Apartment",
        location: "Westlands, Nairobi",
        price: 35000,
        size: "2 Bedroom",
        beds: 2,
        baths: 2,
        agent: "John Kariuki",
        phone: "0712345678",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        verified: true,
        featured: true,
        description: "A sleek, contemporary apartment located in the vibrant Westlands neighborhood. Features high-speed internet accessibility, secure private parking, ultra-modern open kitchen layout, and a scenic rooftop view."
      },
      {
        id: 2,
        title: "Kilimani Modern Executive Suite",
        location: "Kilimani, Nairobi",
        price: 45000,
        size: "3 Bedroom",
        beds: 3,
        baths: 3,
        agent: "Mary Njeri",
        phone: "0723456789",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        verified: true,
        featured: true,
        description: "Spacious and naturally well-lit executive apartment offering panoramic views of the city. Features premium wooden finishes, 24/7 borehole supply, a backup generator, and highly reliable double-gate security."
      },
      {
        id: 3,
        title: "South B Cozy Haven",
        location: "South B, Nairobi",
        price: 28000,
        size: "1 Bedroom",
        beds: 1,
        baths: 1,
        agent: "Peter Mwangi",
        phone: "0734567890",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        verified: false,
        featured: false,
        description: "An incredibly cozy and budget-friendly suite tailored for young professionals or couples. Safe environment, close proximity to shopping centres, and easy access to public transit routes."
      },
      {
        id: 4,
        title: "Lavington Green Premium Flat",
        location: "Lavington, Nairobi",
        price: 55000,
        size: "4 Bedroom",
        beds: 4,
        baths: 4,
        agent: "David Kipchoge",
        phone: "0756789012",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        verified: true,
        featured: true,
        description: "Prestige family living in Nairobi's highly-sought premium diplomatic zone. Boasts an expansive green lawn, master ensuite with premium bathtub, separate servant quarters, and solar water heating."
      },
      {
        id: 5,
        title: "Langata Contemporary Vista Flat",
        location: "Langata, Nairobi",
        price: 32000,
        size: "2 Bedroom",
        beds: 2,
        baths: 2,
        agent: "Grace Omondi",
        phone: "0745678901",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        verified: true,
        featured: false,
        description: "Modern apartments with an elegant finish, dedicated balconies overlooking beautiful scenery, consistent water availability, and strong secure fencing in a serene environment."
      },
      {
        id: 6,
        title: "Kilimani Executive Studio",
        location: "Kilimani, Nairobi",
        price: 25000,
        size: "Studio",
        beds: 1,
        baths: 1,
        agent: "Sarah Kipchoge",
        phone: "0767890123",
        image: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        verified: true,
        featured: false,
        description: "Stylishly designed compact studio apartment ready for occupation or airbnb investment. Fully integrated smart locks and secure building entrance."
      },
      // Eldoret Homes
      {
        id: 7,
        title: "Kapsoya Serene Cottage",
        location: "Kapsoya, Eldoret",
        price: 22000,
        size: "2 Bedroom",
        beds: 2,
        baths: 2,
        agent: "Ruth Kipchoge",
        phone: "0723456789",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        verified: true,
        featured: false,
        description: "An incredibly quiet and private garden cottage in Kapsoya. Generous green spacing, children's play area, and excellent security gates."
      },
      {
        id: 8,
        title: "Elgon View Heights Villa",
        location: "Elgon View, Eldoret",
        price: 38000,
        size: "3 Bedroom",
        beds: 3,
        baths: 3,
        agent: "James Kiplagat",
        phone: "0712345678",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        verified: true,
        featured: true,
        description: "Prestigious residence in Eldoret's premier estate. High ceiling layouts, master walk-in wardrobe, robust security presence, and massive private garage."
      },
      // Mombasa Homes
      {
        id: 9,
        title: "Nyali Ocean Breeze Haven",
        location: "Nyali, Mombasa",
        price: 42000,
        size: "2 Bedroom",
        beds: 2,
        baths: 2,
        agent: "Ali Hassan",
        phone: "0712345678",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        verified: true,
        featured: true,
        description: "Stunning modern oceanfront apartment. Steps away from the white sandy beach, standard swimming pool access, fully air-conditioned interiors, and backup freshwater tank."
      },
      {
        id: 10,
        title: "Tudor Creek Residency",
        location: "Tudor, Mombasa",
        price: 28000,
        size: "1 Bedroom",
        beds: 1,
        baths: 1,
        agent: "Fatima Mohamed",
        phone: "0723456789",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
        rating: 4.4,
        verified: false,
        featured: false,
        description: "Spacious creek-view apartment in Tudor. Constant breeze, modern kitchen styling, reliable parking slots, and round-the-clock watchmen."
      },
      // Kisumu Homes
      {
        id: 11,
        title: "Milimani Sunset Suites",
        location: "Milimani, Kisumu",
        price: 25000,
        size: "2 Bedroom",
        beds: 2,
        baths: 2,
        agent: "Amina Ochieng",
        phone: "0723456789",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        verified: true,
        featured: false,
        description: "Elegant suites situated in the high-end Milimani area. Offers majestic sunset views of Lake Victoria, private balcony, secure perimeter, and reliable power backup."
      },
      // Nakuru Homes
      {
        id: 12,
        title: "Milimani Hills Residence",
        location: "Milimani, Nakuru",
        price: 32000,
        size: "3 Bedroom",
        beds: 3,
        baths: 2,
        agent: "Lucy Kiplagat",
        phone: "0723456789",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        verified: true,
        featured: false,
        description: "A premier home set on Nakuru's Milimani hills. Modern tiles, expansive rooms, pristine landscaping, stable water supply, and top-tier security surveillance."
      }
    ],
    shops: [
      // Nairobi Shops
      {
        id: 101,
        title: "Westlands Elite Business Hub",
        location: "Westlands, Nairobi",
        price: 95000,
        size: "600 sqft",
        sqft: "600 sqft",
        agent: "Alice Njoroge",
        phone: "0734567890",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        verified: true,
        featured: true,
        description: "Premium retail space ready for modern fit-out. Features high foot traffic, dynamic glass facade, 3-phase power supply, and centralized air conditioning."
      },
      {
        id: 102,
        title: "Nairobi CBD Retail Pavilion",
        location: "CBD, Nairobi",
        price: 85000,
        size: "500 sqft",
        sqft: "500 sqft",
        agent: "Jane Mwangi",
        phone: "0712345678",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        verified: true,
        featured: true,
        description: "Sleek, high-visibility street-level shop space. Located right in the commercial core with heavy pedestrian traffic. Exceptional brand display opportunity."
      },
      {
        id: 103,
        title: "Parklands Commercial Workspace",
        location: "Parklands, Nairobi",
        price: 72000,
        size: "400 sqft",
        sqft: "400 sqft",
        agent: "Robert Kipchoge",
        phone: "0723456789",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        verified: false,
        featured: false,
        description: "Ideal for boutique, showroom or cafe use. Safe, premium commercial building with allocated tenant parking and modern amenities."
      },
      // Eldoret Shops
      {
        id: 104,
        title: "Eldoret Town Plaza Shop",
        location: "Town Centre, Eldoret",
        price: 45000,
        size: "350 sqft",
        sqft: "350 sqft",
        agent: "Samuel Kiplagat",
        phone: "0712345678",
        image: "https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        verified: true,
        featured: false,
        description: "Highly accessible retail unit located on the ground floor of a major commercial plaza. Great visibility along Kenyatta Street."
      },
      // Mombasa Shops
      {
        id: 105,
        title: "Nyali Premium Commercial Plaza",
        location: "Nyali, Mombasa",
        price: 75000,
        size: "500 sqft",
        sqft: "500 sqft",
        agent: "Aisha Mohamed",
        phone: "0723456789",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        verified: true,
        featured: true,
        description: "Sophisticated shop floor in a brand-new Nyali commercial strip. Ample customer parking, secure environment, and standard marine-treated structures."
      }
    ],
    tents: [
      // Nairobi Tents
      {
        id: 201,
        title: "Westlands Premium Event Dome",
        location: "Westlands, Nairobi",
        price: 18000,
        size: "Large Event",
        agent: "Fatuma Ibrahim",
        phone: "0734567890",
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        verified: true,
        featured: true,
        description: "Spectacular, high-durability geodesic dome structure for wedding receptions, high-profile corporate galas, and major product launches. Complete wind resistance."
      },
      {
        id: 202,
        title: "Langata Garden Hexagon Tent",
        location: "Langata, Nairobi",
        price: 15000,
        size: "Luxury Hexagon",
        agent: "Ibrahim Hassan",
        phone: "0723456789",
        image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        verified: true,
        featured: false,
        description: "Elegant, high-peak hexagonal stretch tent ideal for luxury garden parties, premium luncheons or small family gatherings. Clean aesthetic look."
      },
      {
        id: 203,
        title: "Eastleigh Standard Canopy Tent",
        location: "Eastleigh, Nairobi",
        price: 12000,
        size: "Standard Canopy",
        agent: "Mohamed Ahmed",
        phone: "0712345678",
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        verified: false,
        featured: false,
        description: "Sturdy multi-functional canopy tent suitable for flea markets, outdoor retail popups or exhibitions. Easy to mount and fully waterproof."
      },
      // Mombasa Tents
      {
        id: 204,
        title: "Nyali Beachfront Gazebo Tent",
        location: "Nyali, Mombasa",
        price: 14000,
        size: "Luxury Gazebo",
        agent: "Omar Ali",
        phone: "0712345678",
        image: "https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        verified: true,
        featured: true,
        description: "A breezy, high-quality white stretch gazebo tailored for luxury beachside banquets, premium dinners or private coastal functions."
      }
    ]
  };

  // Helper properties count by category for active city
  const categoryCounts = useMemo(() => {
    const counts = { homes: 0, shops: 0, tents: 0 };
    (["homes", "shops", "tents"] as const).forEach(cat => {
      counts[cat] = mockProperties[cat].filter(p => 
        p.location.toLowerCase().includes(selectedLocation.toLowerCase())
      ).length;
    });
    return counts;
  }, [selectedLocation]);

  // Combined Search, Location, Price, Verification and Saved Filters
  const processedProperties = useMemo(() => {
    let list = mockProperties[activeCategory] || [];

    // Filter by selected City (using simple query matching on location string)
    list = list.filter(p => p.location.toLowerCase().includes(selectedLocation.toLowerCase()));

    // Filter by price range
    if (priceRange === "budget") {
      list = list.filter(p => p.price < 20000);
    } else if (priceRange === "mid") {
      list = list.filter(p => p.price >= 20000 && p.price <= 35000);
    } else if (priceRange === "premium") {
      list = list.filter(p => p.price > 35000);
    }

    // Filter by verification status
    if (onlyVerified) {
      list = list.filter(p => p.verified);
    }

    // Filter by text search query (title, agent, specific neighborhood)
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.location.toLowerCase().includes(q) || 
        p.agent.toLowerCase().includes(q)
      );
    }

    // Filter by Favorites (if user toggled view saved)
    if (viewOnlyFavorites) {
      list = list.filter(p => favorites.includes(p.id));
    }

    // Apply Sorting logic
    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      sorted.sort((a, b) => b.rating - a.rating);
    } else {
      // recommended: featured listings first, then higher ratings
      sorted.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return b.rating - a.rating;
      });
    }

    return sorted;
  }, [activeCategory, selectedLocation, priceRange, searchQuery, onlyVerified, sortBy, favorites, viewOnlyFavorites]);

  // Toggle favorite property ID
  const toggleFavorite = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(prev => prev.filter(item => item !== id));
      toast.info("Removed from saved list");
    } else {
      setFavorites(prev => [...prev, id]);
      toast.success("Saved to your list");
    }
  };

  // Open property details
  const handleOpenDetails = (property: Property) => {
    setSelectedProperty(property);
    setPaymentStep(paidProperties.includes(property.id) ? "success" : "idle");
    setShowDetailSheet(true);
  };

  // Launch Payment Form
  const triggerPaymentFlow = () => {
    setPaymentStep("form");
  };

  // Simulate premium M-Pesa STK Push sequence
  const handleMpesaPay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mpesaNumber || mpesaNumber.length < 9) {
      toast.error("Please enter a valid M-Pesa phone number");
      return;
    }

    setPaymentStep("sending");
    
    // Step-by-step delay simulation for premium feedback
    setTimeout(() => {
      toast.loading("Sending M-Pesa STK Push to device...", { duration: 1500 });
      
      setTimeout(() => {
        toast.loading("Awaiting prompt authorization...", { duration: 1500 });
        
        setTimeout(() => {
          if (selectedProperty) {
            setPaidProperties(prev => [...prev, selectedProperty.id]);
            setPaymentStep("success");
            toast.dismiss();
            toast.success("Payment Received! Caretaker and Location Details Unlocked.", { duration: 4000 });
          }
        }, 1800);
      }, 1500);
    }, 1200);
  };

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col font-sans">
      <Navigation />

      {/* Header Banner - Sleek Minimal Brand Block */}
      <section className="bg-black text-white relative py-20 overflow-hidden border-b border-gray-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,165,116,0.15),transparent_45%)]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 blur-3xl rounded-full" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 blur-3xl rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-light tracking-wide bg-white/10 text-gold-light mb-4 backdrop-blur-sm border border-white/5">
                <Sparkles className="w-3 h-3 text-gold" />
                Verified & Hand-Picked properties
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white mb-4">
                Explore <span className="font-semibold text-gold-light">Kejas</span> & Spaces
              </h1>
              <p className="text-gray-400 font-light text-lg max-w-xl leading-relaxed">
                Connect directly with caretakers without broker overhead. Instant payments, certified maps, and seamless local support.
              </p>
            </div>
            
            {/* Direct quick action */}
            <div className="hidden lg:flex flex-col bg-white/5 backdrop-blur-md p-6 rounded-lg border border-white/10 w-80 text-left">
              <h3 className="font-medium text-white mb-2 flex items-center gap-2 text-sm uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-gold-light" />
                No Agent Scams
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed font-light mb-4">
                We pre-verify every unit so you never lose deposit money to rogue middle-men. Pay KES 100 to instantly unlock phone numbers.
              </p>
              <div className="text-xs text-gold-light font-medium flex items-center gap-1">
                Direct owner verification guaranteed <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Search & Integrated Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-30">
        <div className="bg-white rounded-xl shadow-xl shadow-slate-200/50 p-4 border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
            
            {/* Search Input */}
            <div className="relative lg:col-span-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search neighborhood, property, agent..."
                value={searchQuery}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* City Pill Selectors (Horizontal scrollable box) */}
            <div className="lg:col-span-5 flex items-center gap-2 overflow-x-auto py-1 no-scrollbar border-t lg:border-t-0 border-gray-100 pt-3 lg:pt-0">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider hidden sm:inline ml-2 mr-1">
                City:
              </span>
              <div className="flex gap-1.5 min-w-max">
                {locations.map((city) => (
                  <button
                    key={city}
                    onClick={() => setSelectedLocation(city)}
                    className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                      selectedLocation === city
                        ? "bg-black text-white shadow-md shadow-black/10"
                        : "bg-slate-50 text-gray-600 hover:bg-slate-100 hover:text-black"
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter Pill Trigger & Controls */}
            <div className="lg:col-span-3 flex justify-end gap-2 border-t lg:border-t-0 border-gray-100 pt-3 lg:pt-0">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-light border transition-all ${
                  showFilters || priceRange !== "all" || onlyVerified
                    ? "border-gold bg-gold/5 text-gold-dark font-medium"
                    : "border-gray-200 bg-white text-gray-600 hover:bg-slate-50"
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {(priceRange !== "all" || onlyVerified) && (
                  <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                )}
              </button>

              <button
                onClick={() => {
                  setViewOnlyFavorites(!viewOnlyFavorites);
                }}
                className={`px-4 py-2.5 rounded-lg text-sm border transition-all flex items-center gap-2 ${
                  viewOnlyFavorites
                    ? "bg-red-50 text-red-500 border-red-200 font-medium"
                    : "bg-white text-gray-600 border-gray-200 hover:bg-slate-50"
                }`}
              >
                <Heart className={`w-4 h-4 ${viewOnlyFavorites ? "fill-current" : ""}`} />
                <span className="hidden sm:inline">Saved</span>
                {favorites.length > 0 && (
                  <span className="bg-red-100 text-red-600 text-xs px-1.5 py-0.5 rounded-full font-bold">
                    {favorites.length}
                  </span>
                )}
              </button>
            </div>

          </div>

          {/* Advanced Slidout Panel */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-6 animate-fadeIn">
              
              {/* Budget Range selector */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">
                  Budget Selection
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {priceRanges.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setPriceRange(option.value)}
                      className={`px-3 py-2 rounded text-xs transition-all ${
                        priceRange === option.value
                          ? "bg-gold-dark text-white font-medium"
                          : "bg-slate-50 text-gray-600 hover:bg-slate-100"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sorting Filter */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">
                  Sort Properties
                </label>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs text-gray-700 rounded p-2.5 pr-8 appearance-none focus:outline-none focus:ring-1 focus:ring-gold"
                  >
                    <option value="recommended">Default (Featured)</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Top Rated Only</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Additional Toggles */}
              <div className="flex flex-col justify-center">
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">
                  Verification Level
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-600">
                    <input
                      type="checkbox"
                      checked={onlyVerified}
                      onChange={(e) => setOnlyVerified(e.target.checked)}
                      className="rounded border-gray-300 text-gold-dark focus:ring-gold-dark focus:ring-0 h-4 w-4"
                    />
                    <span className="flex items-center gap-1 font-light">
                      <UserCheck className="w-3.5 h-3.5 text-gold-dark" />
                      Show only verified agents
                    </span>
                  </label>
                </div>
                
                {/* Clear Filters helper */}
                {(priceRange !== "all" || onlyVerified || searchQuery !== "" || sortBy !== "recommended" || viewOnlyFavorites) && (
                  <button
                    onClick={() => {
                      setPriceRange("all");
                      setOnlyVerified(false);
                      setSearchTerm("");
                      setSortBy("recommended");
                      setViewOnlyFavorites(false);
                      toast.success("Filters cleared successfully");
                    }}
                    className="text-left text-xs text-red-500 font-medium hover:underline mt-3 flex items-center gap-1"
                  >
                    Clear all filters
                  </button>
                )}
              </div>

            </div>
          )}

        </div>
      </section>

      {/* Category Tab Bar (Homes, Shops, Tents) - Sticky Minimal Navigation */}
      <section className="bg-white border-b border-gray-200 sticky top-20 z-20 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex gap-8">
              {[
                { value: "homes", label: "Residential Homes", icon: Home },
                { value: "shops", label: "Commercial Shops", icon: Store },
                { value: "tents", label: "Leisure Tents", icon: Compass },
              ].map((tab) => {
                const IconComponent = tab.icon;
                const isActive = activeCategory === tab.value;
                const count = categoryCounts[tab.value as keyof typeof categoryCounts] || 0;
                
                return (
                  <button
                    key={tab.value}
                    onClick={() => handleCategoryChange(tab.value as any)}
                    className={`py-5 px-1 font-light text-sm border-b-2 transition-all flex items-center gap-2 relative ${
                      isActive
                        ? "border-black text-black font-semibold"
                        : "border-transparent text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 ${isActive ? "text-gold" : "text-gray-400"}`} />
                    {tab.label}
                    {count > 0 && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        isActive ? "bg-black text-white" : "bg-slate-100 text-gray-500"
                      }`}>
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            
            <div className="hidden md:block text-xs font-light text-gray-400">
              Showing {processedProperties.length} listings in {selectedLocation}
            </div>
          </div>
        </div>
      </section>

      {/* Dual Column Layout (Desktop): Listings Grid on Left, Luxury Map Guide on Right */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Properties Listings (Grid style) */}
          <section className="lg:col-span-8 space-y-6">
            
            {/* Active Header Section Info */}
            <div className="mb-4">
              <h2 className="text-xl sm:text-2xl font-light text-black flex items-center gap-2">
                Available <span className="font-semibold">{activeCategory.toUpperCase()}</span> in {selectedLocation}
              </h2>
              <p className="text-xs text-gray-500 mt-1 font-light">
                All listings are verified on-site by the KejaZone clearance committee.
              </p>
            </div>

            {/* List Results */}
            {processedProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {processedProperties.map((property) => {
                  const isFavorite = favorites.includes(property.id);
                  const isPaid = paidProperties.includes(property.id);
                  
                  return (
                    <div
                      key={property.id}
                      onClick={() => handleOpenDetails(property)}
                      className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-xl hover:shadow-slate-100/70 transition-all duration-300 flex flex-col cursor-pointer"
                    >
                      {/* Property Hero Image with Hover Scale */}
                      <div className="relative h-52 overflow-hidden bg-slate-100">
                        <img
                          src={property.image}
                          alt={property.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        
                        {/* Top Gradient Overlay */}
                        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/45 to-transparent pointer-events-none" />
                        
                        {/* Favorite button overlay */}
                        <button
                          onClick={(e) => toggleFavorite(property.id, e)}
                          className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm hover:bg-white p-2 rounded-full shadow transition-all text-gray-500 hover:text-red-500 group/fav"
                          aria-label="Save Property"
                        >
                          <Heart className={`w-4 h-4 transition-transform group-hover/fav:scale-110 ${
                            isFavorite ? "fill-red-500 text-red-500" : ""
                          }`} />
                        </button>

                        {/* Verification & Featured Badges */}
                        <div className="absolute bottom-4 left-4 flex flex-wrap gap-1.5">
                          {property.verified && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-black/80 backdrop-blur-sm text-[10px] font-semibold tracking-wider text-white uppercase">
                              <CheckCircle2 className="w-3 h-3 text-gold" /> Verified
                            </span>
                          )}
                          {property.featured && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-gold/90 backdrop-blur-sm text-[10px] font-semibold tracking-wider text-black uppercase">
                              <Sparkles className="w-3 h-3 text-black" /> Premium
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Card Information */}
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        
                        {/* Primary Meta & Title */}
                        <div>
                          <div className="flex justify-between items-start gap-2 mb-2">
                            <span className="text-lg font-semibold text-slate-900 tracking-tight">
                              KES {property.price.toLocaleString()}
                              <span className="text-xs text-gray-400 font-light">/month</span>
                            </span>
                            <div className="flex items-center gap-1">
                              <span className="text-xs font-semibold text-gray-700">★</span>
                              <span className="text-xs font-medium text-slate-700">{property.rating.toFixed(1)}</span>
                            </div>
                          </div>

                          <h3 className="font-semibold text-sm text-slate-900 leading-snug group-hover:text-gold-dark transition-colors mb-2.5 line-clamp-1">
                            {property.title}
                          </h3>

                          <div className="flex items-center gap-1 text-xs text-gray-500 mb-4 font-light">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                            {property.location}
                          </div>
                        </div>

                        {/* Property Specs (Bedrooms, Bathrooms, Sqft) */}
                        <div className="border-t border-slate-50 pt-3.5 mt-auto flex items-center justify-between text-xs text-gray-500">
                          
                          <div className="flex items-center gap-3">
                            {activeCategory === "homes" && (
                              <>
                                <span className="flex items-center gap-1">
                                  <Bed className="w-3.5 h-3.5 text-gray-400" />
                                  {property.beds} Bed
                                </span>
                                <span className="flex items-center gap-1">
                                  <Bath className="w-3.5 h-3.5 text-gray-400" />
                                  {property.baths} Bath
                                </span>
                              </>
                            )}
                            
                            {activeCategory === "shops" && (
                              <span className="flex items-center gap-1">
                                <Maximize className="w-3.5 h-3.5 text-gray-400" />
                                {property.sqft}
                              </span>
                            )}

                            {activeCategory === "tents" && (
                              <span className="flex items-center gap-1 bg-slate-50 px-2 py-0.5 rounded text-[10px] font-medium text-slate-600 border border-slate-100">
                                {property.size}
                              </span>
                            )}
                          </div>

                          {/* Contact Unlock Status */}
                          <div className="text-[11px] font-light">
                            {isPaid ? (
                              <span className="text-green-600 font-semibold flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                Unlocked
                              </span>
                            ) : (
                              <span className="text-gray-400 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                                Locked Details
                              </span>
                            )}
                          </div>

                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              // Enhanced premium empty state
              <div className="bg-white border border-gray-100 rounded-xl py-16 px-4 text-center max-w-md mx-auto">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-7 h-7 text-gray-300" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-1">
                  No listings match your criteria
                </h3>
                <p className="text-sm text-gray-500 font-light mb-6">
                  Try adjusting your budget filter, choosing a different neighborhood, or searching for other keywords in {selectedLocation}.
                </p>
                <button
                  onClick={() => {
                    setPriceRange("all");
                    setOnlyVerified(false);
                    setSearchTerm("");
                    setSortBy("recommended");
                    setViewOnlyFavorites(false);
                  }}
                  className="bg-black hover:bg-black/90 text-white font-light text-sm px-5 py-2.5 rounded transition-all"
                >
                  Reset all filters
                </button>
              </div>
            )}

          </section>

          {/* Right Column: Premium Sidebar Guide & Real Estate Guarantee */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-40 h-fit">
            
            {/* Premium Guarantee Block */}
            <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold" /> KejaZone Clearance
              </h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 text-gold-dark text-xs font-bold">1</div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-0.5">Physical Verification</h4>
                    <p className="text-xs text-gray-500 font-light leading-relaxed">
                      Every rental unit goes through full physical inspection by our agents to verify active caretakers, utilities, and photos.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 text-gold-dark text-xs font-bold">2</div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-0.5">Fixed Price Lock</h4>
                    <p className="text-xs text-gray-500 font-light leading-relaxed">
                      We prevent rental scams and bait-and-switch pricing. The price you see here is locked in directly with the property.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 text-gold-dark text-xs font-bold">3</div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-0.5">Safe Escrow (KES 100)</h4>
                    <p className="text-xs text-gray-500 font-light leading-relaxed">
                      Your premium payment allows us to fund agent inspections and keep fake listings completely out of the database.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Map Widget (Mini-render showing overall zone status) */}
            <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm overflow-hidden text-center relative">
              <div className="absolute top-2 right-2 bg-green-50 text-green-700 text-[9px] px-2 py-0.5 rounded font-bold border border-green-200">
                ACTIVE
              </div>
              <h4 className="text-xs font-semibold text-slate-800 mb-2 text-left px-1">
                {selectedLocation} Real Estate Zone
              </h4>
              <div className="h-44 bg-slate-100 rounded-lg overflow-hidden border border-slate-200/50 mb-3 flex items-center justify-center relative">
                
                {/* Micro SVG styled map preview */}
                <svg viewBox="0 0 300 200" className="w-full h-full bg-slate-50">
                  <path d="M 0 30 L 300 30 M 0 100 L 300 100 M 0 170 L 300 170 M 80 0 L 80 200 M 180 0 L 180 200 M 260 0 L 260 200" stroke="#e2e8f0" strokeWidth="1" />
                  <path d="M -20 -20 L 320 180" stroke="#cbd5e1" strokeWidth="10" strokeLinecap="round" opacity="0.4" />
                  <rect x="20" y="40" width="80" height="50" rx="4" fill="#f0fdf4" opacity="0.8" />
                  <text x="60" y="70" fontSize="8" fill="#15803d" className="font-light tracking-wide text-center" textAnchor="middle">Nairobi River</text>
                  
                  {/* Local Pulse marker */}
                  <g transform="translate(150, 90)">
                    <circle r="10" fill="#29A745" opacity="0.2" className="animate-ping" style={{ transformOrigin: 'center' }} />
                    <circle r="5" fill="#29A745" />
                  </g>
                </svg>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-3 left-3 text-[10px] text-white font-medium flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  {processedProperties.length} active spaces cleared
                </span>
              </div>
              <p className="text-[11px] text-gray-500 font-light px-2">
                Click details on any card to unlock precision navigation overlay.
              </p>
            </div>

          </aside>

        </div>
      </main>

      {/* Slide-out Property Detail & M-Pesa Verification Panel (Bottom Drawer / Center Dialog Sheet) */}
      {showDetailSheet && selectedProperty && (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            
            {/* Dark background overlay */}
            <div 
              onClick={() => {
                if (paymentStep !== "sending") setShowDetailSheet(false);
              }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
              aria-hidden="true" 
            />

            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

            {/* Modal Box */}
            <div className="inline-block align-bottom bg-white rounded-xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-xl sm:w-full border border-gray-100 animate-scaleUp">
              
              {/* Close Button */}
              <button
                disabled={paymentStep === "sending"}
                onClick={() => setShowDetailSheet(false)}
                className="absolute top-4 right-4 z-10 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full transition-all disabled:opacity-50"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Property Large Image */}
              <div className="h-64 relative bg-slate-200">
                <img
                  src={selectedProperty.image}
                  alt={selectedProperty.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="flex gap-2 mb-2">
                    {selectedProperty.verified && (
                      <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-black/80 backdrop-blur-sm text-[9px] font-bold tracking-wider uppercase text-gold">
                        ✓ Verified Agent
                      </span>
                    )}
                    <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-gold text-black text-[9px] font-bold tracking-wider uppercase">
                      ★ {selectedProperty.rating.toFixed(1)} Rating
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold leading-tight text-white mb-1">
                    {selectedProperty.title}
                  </h2>
                  <p className="text-xs text-gray-300 font-light flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    {selectedProperty.location}
                  </p>
                </div>
              </div>

              {/* Detail Info & Payment Simulator Interface */}
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Spec details row */}
                <div className="flex flex-wrap items-center gap-5 pb-5 border-b border-slate-100 text-sm text-gray-600">
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400 font-light">Monthly Rent</span>
                    <span className="text-lg font-bold text-slate-900">KES {selectedProperty.price.toLocaleString()}</span>
                  </div>
                  
                  {selectedProperty.beds && (
                    <div className="flex flex-col border-l border-slate-100 pl-5">
                      <span className="text-xs text-gray-400 font-light">Bedrooms</span>
                      <span className="font-semibold text-slate-800">{selectedProperty.beds} Rooms</span>
                    </div>
                  )}

                  {selectedProperty.baths && (
                    <div className="flex flex-col border-l border-slate-100 pl-5">
                      <span className="text-xs text-gray-400 font-light">Bathrooms</span>
                      <span className="font-semibold text-slate-800">{selectedProperty.baths} Bath</span>
                    </div>
                  )}

                  {selectedProperty.sqft && (
                    <div className="flex flex-col border-l border-slate-100 pl-5">
                      <span className="text-xs text-gray-400 font-light">Total Size</span>
                      <span className="font-semibold text-slate-800">{selectedProperty.sqft}</span>
                    </div>
                  )}
                </div>

                {/* Short written description */}
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Property Description
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-light">
                    {selectedProperty.description}
                  </p>
                </div>

                {/* Lock Status & Action Panel */}
                <div className="pt-4 border-t border-slate-100">
                  
                  {/* Step 1: Idle state showing the pay request */}
                  {paymentStep === "idle" && (
                    <div className="space-y-4">
                      <div className="bg-slate-50 border border-slate-150 rounded-lg p-4 flex gap-3.5 items-start">
                        <div className="bg-gold/10 p-2.5 rounded text-gold-dark mt-0.5">
                          <CreditCard className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-slate-900 mb-0.5">Contact Details Locked</h4>
                          <p className="text-xs text-gray-500 font-light leading-relaxed">
                            Caretakers require a minimal clearing fee of <span className="font-semibold text-slate-900">KES 100</span> before releasing phone contacts and coordinates. This keeps spam away.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex gap-3">
                        <button
                          onClick={triggerPaymentFlow}
                          className="flex-1 bg-black hover:bg-slate-900 text-white font-light text-sm py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-2"
                        >
                          <CreditCard className="w-4 h-4 text-gold-light" />
                          Pay KES 100 & View Caretaker
                        </button>
                        <button
                          onClick={() => setShowDetailSheet(false)}
                          className="px-5 py-3 border border-gray-200 text-gray-600 hover:bg-slate-50 rounded-lg text-sm font-light transition-all"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Form state to enter MPesa number */}
                  {paymentStep === "form" && (
                    <form onSubmit={handleMpesaPay} className="space-y-4">
                      <div className="bg-green-50/50 border border-green-100 rounded-lg p-4 text-center">
                        <span className="inline-block text-xs font-semibold tracking-widest text-green-700 uppercase bg-green-100/60 px-2 py-0.5 rounded mb-2">
                          M-Pesa Express Check-out
                        </span>
                        <p className="text-xs text-gray-600 font-light">
                          You will receive a standard STK prompt requesting KES 100 on your device.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">
                          Enter Safaricom Number
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-semibold">
                            +254
                          </span>
                          <input
                            type="tel"
                            required
                            placeholder="712345678"
                            value={mpesaNumber}
                            onChange={(e) => setMpesaNumber(e.target.value.replace(/\D/g, "").slice(0, 9))}
                            className="w-full pl-14 pr-4 py-3 border border-gray-200 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 transition-all font-semibold tracking-wider"
                          />
                        </div>
                        <p className="text-[10px] text-gray-400 font-light">
                          Provide your registered mobile payment number. No private logs kept.
                        </p>
                      </div>

                      <div className="flex gap-3 pt-2">
                        <button
                          type="submit"
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold text-sm py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-2 shadow-md shadow-green-100"
                        >
                          Initiate KES 100 Payment
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentStep("idle")}
                          className="px-5 py-3 border border-gray-200 text-gray-600 hover:bg-slate-50 rounded-lg text-sm font-light transition-all"
                        >
                          Back
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Step 3: Sending prompt overlay loading simulation */}
                  {paymentStep === "sending" && (
                    <div className="text-center py-6 space-y-4 animate-fadeIn">
                      <div className="relative w-16 h-16 mx-auto">
                        {/* Elegant custom pulsing loading spinner */}
                        <div className="absolute inset-0 rounded-full border-4 border-slate-100" />
                        <div className="absolute inset-0 rounded-full border-4 border-t-gold animate-spin" />
                      </div>
                      
                      <div className="space-y-1">
                        <h4 className="text-sm font-semibold text-slate-900">Awaiting M-Pesa Confirmation</h4>
                        <p className="text-xs text-gray-500 font-light max-w-xs mx-auto leading-relaxed">
                          We sent a prompt to <span className="font-semibold text-slate-800">+254 {mpesaNumber}</span>. Please enter your PIN on your mobile device.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Success Unblocked View */}
                  {paymentStep === "success" && (
                    <div className="space-y-6 animate-fadeIn">
                      
                      {/* Success notification panel */}
                      <div className="bg-green-50/70 border border-green-200 rounded-lg p-4 flex gap-3.5 items-center">
                        <div className="bg-green-100 text-green-700 p-2 rounded-full flex-shrink-0">
                          <Check className="w-5 h-5 stroke-[3px]" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-green-800">Caretaker and Map Unlocked</h4>
                          <p className="text-[11px] text-green-700 font-light leading-snug">
                            Verification cleared successfully. You can now contact the verified owner below and view precise coordinates.
                          </p>
                        </div>
                      </div>

                      {/* Caretaker details contact block */}
                      <div className="bg-slate-50 border border-slate-150 rounded-lg p-5">
                        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                          Direct Contact Credentials
                        </h4>
                        
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center font-bold text-sm text-slate-700">
                              {selectedProperty.agent.split(" ").map(n => n[0]).join("")}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-slate-900">{selectedProperty.agent}</p>
                              <p className="text-xs text-slate-500 font-light">Verified Landlord / Caretaker</p>
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <a
                              href={`tel:${selectedProperty.phone}`}
                              className="flex-1 sm:flex-initial bg-black hover:bg-slate-900 text-white font-medium text-xs py-2.5 px-4 rounded-lg transition-all flex items-center justify-center gap-2"
                            >
                              <Phone className="w-3.5 h-3.5 text-gold" />
                              Call: {selectedProperty.phone}
                            </a>
                            <a
                              href={`https://wa.me/254${selectedProperty.phone.substring(1)}?text=Hello%20${encodeURIComponent(selectedProperty.agent)},%20I%20am%20interested%20in%20your%20property%20on%20KejaZone:%20${encodeURIComponent(selectedProperty.title)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-green-600 hover:bg-green-700 text-white p-2.5 rounded-lg transition-all flex items-center justify-center"
                              title="WhatsApp Caretaker"
                            >
                              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.665.988 3.3 1.472 5.357 1.473 5.4 0 9.795-4.386 9.798-9.774.001-2.61-1.01-5.064-2.846-6.914-1.837-1.849-4.285-2.867-6.9-2.868-5.404 0-9.802 4.383-9.806 9.778-.002 1.902.485 3.76 1.41 5.418L2.52 21.43l4.127-1.476z"/>
                              </svg>
                            </a>
                          </div>
                        </div>

                      </div>

                      {/* Map unblurred details wrapper */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                          Precise Map Coordinates
                        </h4>
                        
                        <div className="h-56 bg-slate-100 rounded-lg overflow-hidden border border-slate-200/60 relative">
                          {/* Elegant, fully high-fidelity vector map showing coordinate layouts */}
                          <svg viewBox="0 0 400 300" className="w-full h-full bg-[#f8fafc]">
                            {/* Grid lines representing city avenues */}
                            <path d="M 0 50 L 400 50 M 0 130 L 400 130 M 0 210 L 400 210 M 80 0 L 80 300 M 180 0 L 180 300 M 300 0 L 300 300" stroke="#e2e8f0" strokeWidth="1.5" />
                            {/* Diagonal central avenue */}
                            <path d="M -50 -50 L 450 350" stroke="#cbd5e1" strokeWidth="12" strokeLinecap="round" opacity="0.8" />
                            <path d="M -50 -50 L 450 350" stroke="#f1f5f9" strokeWidth="8" strokeLinecap="round" />
                            
                            {/* Waterfront or lake mock */}
                            <rect x="20" y="160" width="130" height="90" rx="8" fill="#e0f2fe" opacity="0.9" />
                            <text x="85" y="210" fontSize="10" fill="#0369a1" className="font-light tracking-wide text-center" textAnchor="middle">Water body</text>

                            {/* Unlocked green park */}
                            <rect x="220" y="20" width="120" height="80" rx="8" fill="#f0fdf4" opacity="0.9" />
                            <text x="280" y="65" fontSize="10" fill="#15803d" className="font-light tracking-wide text-center" textAnchor="middle">Clearance Zone</text>
                            
                            {/* High fidelity precise property pin */}
                            <g transform="translate(240, 160)">
                              <circle r="18" fill="#D4A574" opacity="0.3" className="animate-ping" style={{ transformOrigin: 'center' }} />
                              <circle r="8" fill="#D4A574" opacity="0.6" />
                              <path d="M 0 0 C -4 -4 -9 -14 -9 -21 C -9 -29 -5 -34 0 -34 C 5 -34 9 -29 9 -21 C 9 -14 5 -4 0 0 Z" fill="#B8860B" />
                              <circle cx="0" cy="-21" r="3.5" fill="#ffffff" />
                            </g>
                          </svg>

                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex justify-between items-center">
                            <span className="text-white text-xs font-light">
                              Location coordinates verified
                            </span>
                            
                            <a
                              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedProperty.title + ", " + selectedProperty.location)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-gold-dark hover:bg-gold text-white text-[10px] font-bold px-3 py-1.5 rounded transition-all flex items-center gap-1 uppercase"
                            >
                              <Compass className="w-3 h-3" />
                              Open Google Maps
                            </a>
                          </div>

                        </div>
                      </div>

                    </div>
                  )}

                </div>

              </div>

            </div>
          </div>
        </div>
      )}

      {/* Footer - Minimal Elegant Black style to match home page */}
      <footer className="bg-black text-gray-400 py-12 border-t border-gray-800 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 mb-10 text-center sm:text-left">
            <div>
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F46d38b5da69c4cf2922f155fb8ca5864%2F7c87543a995b49799ee7d0cb44861d7c?format=webp&width=800&height=1200"
                alt="KejaZone"
                className="h-12 w-auto mx-auto sm:mx-0 mb-4 hover:opacity-90 transition-opacity"
              />
              <p className="text-xs font-light text-gray-500">
                Kenya's most premium property clearance portal. Pre-verified on-site units direct from landlords.
              </p>
            </div>

            <div>
              <h4 className="text-white font-medium text-xs uppercase tracking-wider mb-3">Navigation</h4>
              <ul className="space-y-2 text-xs font-light">
                <li><a href="/home" className="hover:text-white transition">Home Page</a></li>
                <li><a href="/about" className="hover:text-white transition">About Us</a></li>
                <li><a href="/get-a-house" className="hover:text-gold transition">Catalogue</a></li>
                <li><a href="/contact" className="hover:text-white transition">Contact Support</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-medium text-xs uppercase tracking-wider mb-3">Verified Zones</h4>
              <p className="text-xs font-light text-gray-500 mb-2 leading-relaxed">
                Nairobi, Mombasa, Kisumu, Eldoret, Nakuru. More cities coming soon.
              </p>
              <div className="text-[10px] text-gold-light bg-white/5 border border-white/5 px-2.5 py-1.5 rounded inline-block">
                Direct connections • No commissions
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-light text-gray-500 text-center">
            <p>&copy; 2026 kejazone. Verified properties. Real connections. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition">Terms of Service</a>
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
