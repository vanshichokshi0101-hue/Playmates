import { useState } from "react";
import { SlidersHorizontal, X, Search } from "lucide-react";
import VenueCard from "@/components/cards/VenueCard";
import BookingModal from "@/components/modals/BookingModal";
import { VENUES, SPORTS, AREAS } from "@/lib/data";

export default function VenuesPage({
  initialSport = "all",
  initialArea = "all",
}) {
  const [selectedSport, setSelectedSport] = useState(initialSport);
  const [selectedArea, setSelectedArea] = useState(initialArea);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("rating");
  const [bookedVenue, setBookedVenue] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = VENUES.filter((v) =>
    selectedSport === "all" ? true : v.sport === selectedSport
  )
    .filter((v) => (selectedArea === "all" ? true : v.area === selectedArea))
    .filter((v) =>
      searchQuery === ""
        ? true
        : v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          v.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
          v.address.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "price_asc") return a.pricePerHour - b.pricePerHour;
      return b.pricePerHour - a.pricePerHour;
    });

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Title & Filters Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Sports Venues in <span className="text-emerald-600">Ahmedabad</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 font-medium">
            Showing {filtered.length} available turfs and courts
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Quick Search */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or area..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-input bg-background text-xs text-foreground outline-none focus:border-emerald-600 transition-colors"
            />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-600" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Filter Drawer */}
      {showFilters && (
        <div className="bg-card border border-border/70 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Sport Filter */}
            <div>
              <label className="block text-xs font-bold text-foreground mb-2">
                Sport Category
              </label>
              <select
                value={selectedSport}
                onChange={(e) => setSelectedSport(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-input bg-background text-xs font-medium text-foreground outline-none focus:border-emerald-600 transition-colors"
              >
                <option value="all">All Sports</option>
                {SPORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Area Filter */}
            <div>
              <label className="block text-xs font-bold text-foreground mb-2">
                Area / Location
              </label>
              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-input bg-background text-xs font-medium text-foreground outline-none focus:border-emerald-600 transition-colors"
              >
                <option value="all">All Areas</option>
                {AREAS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-xs font-bold text-foreground mb-2">
                Sort Results By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-input bg-background text-xs font-medium text-foreground outline-none focus:border-emerald-600 transition-colors"
              >
                <option value="rating">Top Rated First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Active Filter Chips */}
          {(selectedSport !== "all" || selectedArea !== "all" || searchQuery) && (
            <div className="flex items-center gap-2 pt-3 border-t border-border/60">
              <span className="text-xs text-muted-foreground font-medium">
                Active filters:
              </span>
              {selectedSport !== "all" && (
                <button
                  onClick={() => setSelectedSport("all")}
                  className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20"
                >
                  {SPORTS.find((s) => s.id === selectedSport)?.label}
                  <X className="w-3 h-3" />
                </button>
              )}
              {selectedArea !== "all" && (
                <button
                  onClick={() => setSelectedArea("all")}
                  className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20"
                >
                  {selectedArea}
                  <X className="w-3 h-3" />
                </button>
              )}
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20"
                >
                  "{searchQuery}"
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Quick Sport Pills Bar */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        <button
          onClick={() => setSelectedSport("all")}
          className={`shrink-0 text-xs px-4 py-2 rounded-full border font-bold transition-all ${
            selectedSport === "all"
              ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
              : "bg-card text-muted-foreground border-border/80 hover:border-emerald-600/40"
          }`}
        >
          All Sports
        </button>
        {SPORTS.map((s) => (
          <button
            key={s.id}
            onClick={() => setSelectedSport(s.id)}
            className={`shrink-0 flex items-center gap-1.5 text-xs px-4 py-2 rounded-full border font-bold transition-all ${
              selectedSport === s.id
                ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                : "bg-card text-muted-foreground border-border/80 hover:border-emerald-600/40"
            }`}
          >
            <span>{s.icon}</span>
            <span>{s.label}</span>
          </button>
        ))}
      </div>

      {/* 12-Column Responsive Venue Grid */}
      {filtered.length === 0 ? (
        <div className="bg-card border border-border/60 rounded-2xl text-center py-16 px-4">
          <p className="text-4xl mb-3">🏟️</p>
          <h3 className="text-lg font-bold text-foreground">No sports venues match your criteria</h3>
          <p className="text-xs text-muted-foreground mt-1">
            Try adjusting your sport category, search keywords, or location filters.
          </p>
          <button
            onClick={() => {
              setSelectedSport("all");
              setSelectedArea("all");
              setSearchQuery("");
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((venue) => (
            <VenueCard key={venue.id || venue._id} venue={venue} onBook={setBookedVenue} />
          ))}
        </div>
      )}

      {bookedVenue && (
        <BookingModal
          venue={bookedVenue}
          onClose={() => setBookedVenue(null)}
        />
      )}
    </main>
  );
}
