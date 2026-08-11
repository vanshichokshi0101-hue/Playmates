import { ShieldCheck, MapPin, Users, Calendar, Award, Zap, ArrowRight } from "lucide-react";

export default function AboutPage({ onNavigate }) {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 text-xs font-semibold">
          <Zap className="w-3.5 h-3.5" />
          <span>Ahmedabad's #1 Sports Tech Platform</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
          Empowering Sports Enthusiasts across <span className="text-emerald-600">Ahmedabad</span>
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          PlayMates connects turf owners, players, and teams. From instant venue booking to AI matchmaking and live slot synchronization, we make playing sports effortless.
        </p>
      </div>

      {/* Stats Grid - 12 Columns */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { icon: Calendar, label: "Venues Listed", value: "10+", color: "text-emerald-600 bg-emerald-500/10" },
          { icon: MapPin, label: "Areas Covered", value: "12", color: "text-blue-600 bg-blue-500/10" },
          { icon: Users, label: "Active Players", value: "500+", color: "text-indigo-600 bg-indigo-500/10" },
          { icon: Award, label: "Matches Hosted", value: "1,200+", color: "text-amber-600 bg-amber-500/10" },
        ].map((stat, idx) => (
          <div key={idx} className="bg-card/80 backdrop-blur-md border border-border/60 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
            <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div className="text-3xl font-extrabold text-foreground">{stat.value}</div>
            <div className="text-xs font-medium text-muted-foreground mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Core Platform Features Grid */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">Why Players Choose PlayMates</h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-2">
            Built specifically for cricket turfs, football arenas, pickleball courts, and padel clubs in Ahmedabad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Instant Hourly Booking",
              desc: "Select your preferred venue, check live available slots, and confirm your booking in under 60 seconds.",
              badge: "Speed & Ease",
            },
            {
              title: "Real-Time Slot Sync",
              desc: "Never double-book. Real-time Socket.IO broadcasts ensure slot changes update instantly for all players.",
              badge: "Live WebSockets",
            },
            {
              title: "Player Matchmaking",
              desc: "Find opponents, double partners, or players of your skill level in Satellite, Bopal, SG Highway & more.",
              badge: "Community",
            },
          ].map((feature, idx) => (
            <div key={idx} className="bg-card border border-border/60 rounded-2xl p-6 shadow-sm hover:border-emerald-600/40 hover:-translate-y-1 transition-all">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                {feature.badge}
              </span>
              <h3 className="text-lg font-bold text-foreground mt-4 mb-2">{feature.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl shadow-emerald-950/10">
        <div className="space-y-3 text-center md:text-left max-w-xl">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">Ready to Play Your Next Match?</h2>
          <p className="text-sm text-emerald-100 leading-relaxed">
            Explore premium sports turfs in Ahmedabad and reserve your court today.
          </p>
        </div>
        <button
          onClick={() => onNavigate && onNavigate("venues")}
          className="px-6 py-3.5 rounded-xl bg-white text-emerald-900 font-bold text-sm hover:bg-emerald-50 transition-all flex items-center gap-2 shrink-0 shadow-lg"
        >
          <span>Explore Venues</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </main>
  );
}
