import { MessageCircle, MapPin, UserPlus } from "lucide-react";
import { getSportColor, getLevelColor, SPORTS } from "@/lib/data";

export default function PlayerCard({ player, onConnect, onMessage }) {
  const sport = SPORTS.find((s) => s.id === player.sport);

  return (
    <article className="bg-card border border-border/70 rounded-2xl p-5 hover:shadow-xl hover:border-emerald-600/30 transition-all duration-300 flex flex-col justify-between space-y-4 group">
      <div className="space-y-3.5">
        {/* Top Header: Avatar + (Name & Level Row 1, Location Row 2) */}
        <div className="flex items-center gap-3">
          {/* Avatar Circle */}
          <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 text-emerald-600 font-extrabold text-sm border border-emerald-600/20 flex items-center justify-center shrink-0 shadow-2xs">
            {player.avatar}
          </div>

          {/* Player Info */}
          <div className="flex-1 min-w-0 space-y-1">
            {/* Line 1: Full Name & Level Badge */}
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-extrabold text-foreground text-sm leading-tight truncate">
                {player.name}
              </h3>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 shadow-2xs ${getLevelColor(player.level)}`}
              >
                {player.level}
              </span>
            </div>

            {/* Line 2: Location Area */}
            <div className="flex items-center gap-1 text-xs text-muted-foreground font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="truncate">{player.area}</span>
            </div>
          </div>
        </div>

        {/* Middle Info: Sport Badge & Play Style / Position */}
        <div className="flex items-center gap-2 pt-2 border-t border-border/40">
          <span
            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 shrink-0 ${getSportColor(player.sport)}`}
          >
            <span>{sport?.icon}</span>
            <span>{sport?.label}</span>
          </span>
          <span className="text-xs font-semibold text-muted-foreground truncate">
            {player.position}
          </span>
        </div>
      </div>

      {/* Action Buttons: Unified 2-Button Row for All Cards */}
      <div className="flex items-center gap-2 pt-1">
        <button
          onClick={() => onConnect?.(player)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-all shadow-md shadow-emerald-950/10 active:scale-[0.99]"
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>Connect</span>
        </button>

        <button
          onClick={() => onMessage?.(player)}
          aria-label={`Message ${player.name}`}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-secondary/50 text-foreground border border-border/80 hover:bg-secondary hover:border-emerald-600/40 text-xs font-semibold transition-all active:scale-[0.99]"
        >
          <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
          <span>Message</span>
        </button>
      </div>
    </article>
  );
}
