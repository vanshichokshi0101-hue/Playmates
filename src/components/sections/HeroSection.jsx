import { Search, MapPin, ChevronRight, Star, Zap, ShieldCheck } from "lucide-react";
import { SPORTS, AREAS } from "@/lib/data";

export default function HeroSection({
  onExplore,
  selectedSport,
  onSportChange,
  selectedArea,
  onAreaChange,
}) {
  return (
    <section className="relative overflow-hidden bg-card border-b border-border/60">
      {/* 1. Soft Layered Ambient Gradients & Blurred Abstract Orbs */}
      <div className="absolute -top-24 -left-24 w-[30rem] h-[30rem] rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 left-1/3 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        {/* 12-Column Responsive Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN: Hero Copy, Search Bar & Stats (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Location & Trust Badge */}
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3.5 py-1.5 shadow-2xs backdrop-blur-md">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span>Ahmedabad, Gujarat</span>
              <span className="w-1 h-1 rounded-full bg-emerald-600" />
              <span className="text-emerald-800 font-semibold">Live Availability</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight leading-[1.12]">
              Book Your{" "}
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 bg-clip-text text-transparent">
                Sports Venue
              </span>
              <br />
              in Minutes
            </h1>

            {/* Subtitle */}
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-2xl font-medium">
              Find and book cricket turfs, football grounds, pickleball courts, and padel arenas across Ahmedabad. Hourly booking, instant real-time confirmation.
            </p>

            {/* Floating Glassmorphic Search Bar */}
            <div className="bg-background/90 backdrop-blur-xl border border-border/80 rounded-2xl p-2.5 sm:p-3 flex flex-col sm:flex-row items-center gap-2 sm:gap-3 shadow-xl shadow-emerald-950/5 max-w-2xl transition-all">
              <div className="flex-1 w-full flex items-center gap-2.5 px-3 py-1.5">
                <Search className="w-4 h-4 text-emerald-600 shrink-0" />
                <select
                  value={selectedSport}
                  onChange={(e) => onSportChange(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold text-foreground outline-none cursor-pointer"
                  aria-label="Select sport"
                >
                  <option value="all">All Sports</option>
                  {SPORTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="h-6 w-px bg-border/80 hidden sm:block" />

              <div className="flex-1 w-full flex items-center gap-2.5 px-3 py-1.5">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                <select
                  value={selectedArea}
                  onChange={(e) => onAreaChange(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold text-foreground outline-none cursor-pointer"
                  aria-label="Select area"
                >
                  <option value="all">All Areas</option>
                  {AREAS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => onExplore("venues")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl text-xs sm:text-sm font-bold hover:bg-emerald-700 transition-all shrink-0 shadow-md shadow-emerald-950/10 active:scale-[0.99]"
              >
                <span>Search Venues</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Sport Category Filter Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {SPORTS.map((sport) => (
                <button
                  key={sport.id}
                  onClick={() => {
                    onSportChange(sport.id);
                    onExplore("venues");
                  }}
                  className={`flex items-center gap-2 text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-all ${
                    selectedSport === sport.id
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                      : `${sport.color} hover:opacity-80`
                  }`}
                >
                  <span>{sport.icon}</span>
                  <span>{sport.label}</span>
                </button>
              ))}
            </div>

            {/* Statistics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-border/40 max-w-xl">
              {[
                { value: "10+", label: "Venues" },
                { value: "12", label: "Areas Covered" },
                { value: "500+", label: "Happy Players" },
                { value: "4", label: "Sports" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-extrabold text-foreground tracking-tight">{stat.value}</p>
                  <p className="text-xs font-medium text-muted-foreground mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Professional Sports Illustration & Glass Card (5 Cols) */}
          <div className="lg:col-span-5 relative">
            
            {/* Glassmorphic Showcase Container */}
            <div className="relative bg-card/60 backdrop-blur-xl border border-border/70 rounded-3xl p-3 shadow-2xl shadow-emerald-950/10 hover:shadow-emerald-600/10 transition-all duration-500 group">
              
              {/* Inner Real Photo Frame */}
              <div className="relative rounded-2xl overflow-hidden bg-secondary/40 aspect-[4/3]">
                <img
                  src="/venues/hero_sports_arena.jpg"
                  alt="Sports Venue Arena Ahmedabad"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Clean Bottom Gradient Transition */}
      <div className="h-4 bg-gradient-to-b from-transparent to-background/30" />
    </section>
  );
}
