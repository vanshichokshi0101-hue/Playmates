import { Star, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { getSportColor, SPORTS } from "@/lib/data";

export default function VenueCard({ venue, onBook }) {
  const sport = SPORTS.find((s) => s.id === venue.sport);

  return (
    <article className="bg-card border border-border/70 rounded-2xl overflow-hidden hover:shadow-xl hover:border-emerald-600/30 transition-all duration-300 group flex flex-col justify-between">
      <div>
        {/* Media Header */}
        <div className="relative h-48 overflow-hidden bg-secondary/50">
          <img
            src={venue.image}
            alt={venue.name}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
          
          {/* Sport Badge */}
          <span
            className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full shadow-sm backdrop-blur-md ${getSportColor(venue.sport)}`}
          >
            {sport?.icon} {sport?.label}
          </span>
          
          {/* Price Overlay */}
          <div className="absolute bottom-3 right-3 bg-card/90 backdrop-blur-md rounded-xl px-3 py-1 border border-border/40 shadow-sm">
            <span className="text-sm font-extrabold text-foreground">
              ₹{venue.pricePerHour.toLocaleString()}
            </span>
            <span className="text-xs text-muted-foreground font-medium">/hr</span>
          </div>
        </div>

        {/* Content Info */}
        <div className="p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-foreground text-base leading-snug group-hover:text-emerald-600 transition-colors">
              {venue.name}
            </h3>
            <div className="flex items-center gap-1 shrink-0 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-foreground">
                {venue.rating}
              </span>
              <span className="text-[10px] text-muted-foreground font-medium">
                ({venue.reviewCount})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium">
            <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="truncate">
              {venue.area} · {venue.address.split(",")[0]}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium">
            <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>
              {venue.openTime} – {venue.closeTime}
            </span>
          </div>

          {/* Amenities Badges */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {venue.amenities.slice(0, 3).map((amenity) => (
              <span
                key={amenity}
                className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-secondary text-secondary-foreground border border-border/60"
              >
                {amenity}
              </span>
            ))}
            {venue.amenities.length > 3 && (
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-secondary text-muted-foreground border border-border/60">
                +{venue.amenities.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer & Action */}
      <div className="p-5 pt-0 space-y-3">
        <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold border-t border-border/60 pt-3">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{venue.availableSlots.length} hourly slots available</span>
        </div>

        <button
          onClick={() => onBook(venue)}
          className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-all shadow-md shadow-emerald-950/10 active:scale-[0.99]"
        >
          Book Court
        </button>
      </div>
    </article>
  );
}
