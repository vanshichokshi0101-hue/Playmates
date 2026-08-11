import { ArrowRight, Shuffle, CheckCircle, Zap } from "lucide-react";
import HeroSection from "@/components/sections/HeroSection";
import VenueCard from "@/components/cards/VenueCard";
import PlayerCard from "@/components/cards/PlayerCard";
import TeamCard from "@/components/cards/TeamCard";
import BookingModal from "@/components/modals/BookingModal";
import ChatModal from "@/components/modals/ChatModal";
import ConnectModal from "@/components/modals/ConnectModal";
import ChallengeModal from "@/components/modals/ChallengeModal";
import JoinModal from "@/components/modals/JoinModal";
import { VENUES, PLAYERS, TEAMS } from "@/lib/data";
import { useState, useMemo } from "react";
import { useApp } from "@/lib/store";

export default function HomePage({
  onNavigate,
  selectedSport,
  onSportChange,
  selectedArea,
  onAreaChange,
}) {
  const { currentUser, createdPlayers, addConnect, addJoin, addMatch } = useApp();
  const [bookedVenue, setBookedVenue] = useState(null);
  const [connectPlayer, setConnectPlayer] = useState(null);
  const [chatPlayer, setChatPlayer] = useState(null);
  const [joinedTeam, setJoinedTeam] = useState(null);
  const [challengeTeam, setChallengeTeam] = useState(null);
  const [toast, setToast] = useState(null);

  const featuredVenues = VENUES.slice(0, 4);

  const featuredPlayers = useMemo(() => {
    const rawList = [...createdPlayers, ...PLAYERS];

    const seen = new Set();
    const deduped = [];
    for (const p of rawList) {
      const key = (p.name || p.id || "").toLowerCase().trim();
      if (!seen.has(key)) {
        seen.add(key);
        deduped.push(p);
      }
    }

    const uName = (currentUser?.name || "").toLowerCase().trim();
    const uUsername = (currentUser?.username || "").toLowerCase().trim();
    const uEmail = (currentUser?.email || "").toLowerCase().trim();

    return deduped
      .filter((p) => {
        const pName = (p.name || "").toLowerCase().trim();
        const pUsername = (p.username || "").toLowerCase().trim();
        const pEmail = (p.email || "").toLowerCase().trim();
        const pRole = (p.role || "").toLowerCase().trim();

        if (
          pRole === "admin" ||
          pUsername === "admin" ||
          pName.includes("admin") ||
          pName === "system administrator" ||
          pEmail.startsWith("admin@")
        ) {
          return false;
        }

        if (currentUser) {
          if (
            (uName && (pName === uName || pName.includes(uName) || uName.includes(pName))) ||
            (uUsername && (pUsername === uUsername || pName === uUsername)) ||
            (uEmail && (pEmail === uEmail || pUsername === uEmail))
          ) {
            return false;
          }
        }

        return true;
      })
      .slice(0, 4);
  }, [createdPlayers, currentUser]);

  const featuredTeams = TEAMS.slice(0, 3);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const confirmConnect = () => {
    if (!connectPlayer) return;
    addConnect({
      playerName: connectPlayer.name,
      playerAvatar: connectPlayer.avatar,
      sport: connectPlayer.sport,
      area: connectPlayer.area,
    });
    showToast(`Request sent to ${connectPlayer.name.split(" ")[0]}`);
    setConnectPlayer(null);
  };

  const confirmJoin = () => {
    if (!joinedTeam) return;
    addJoin({
      teamName: joinedTeam.name,
      teamAvatar: joinedTeam.avatar,
      sport: joinedTeam.sport,
    });
    showToast(`Join request sent to ${joinedTeam.name}`);
    setJoinedTeam(null);
  };

  const confirmChallenge = (fromTeam, matchType, stake) => {
    if (!challengeTeam) return;
    addMatch({
      fromTeam,
      toTeam: challengeTeam.name,
      toAvatar: challengeTeam.avatar,
      sport: challengeTeam.sport,
      matchType,
      stake,
    });
    showToast(`Match request sent to ${challengeTeam.name}`);
    setChallengeTeam(null);
  };

  return (
    <main className="space-y-12">
      <HeroSection
        onExplore={onNavigate}
        selectedSport={selectedSport}
        onSportChange={onSportChange}
        selectedArea={selectedArea}
        onAreaChange={onAreaChange}
      />

      {/* Featured Venues - 12 Column Responsive Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              Top Sports Venues in <span className="text-emerald-600">Ahmedabad</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 font-medium">
              Most popular cricket turfs, football arenas, & racket courts
            </p>
          </div>
          <button
            onClick={() => onNavigate("venues")}
            className="flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredVenues.map((venue) => (
            <VenueCard key={venue.id || venue._id} venue={venue} onBook={setBookedVenue} />
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-card border-y border-border/60 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              Simple 3-Step Process
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mt-3">
              How PlayMates Works
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1 font-medium">
              Reserve your court and connect with players in Ahmedabad seamlessly
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Select Your Sport & Venue",
                desc: "Browse through 10+ sports venues across Satellite, Bopal, Prahlad Nagar, SG Highway, and more.",
                icon: "🏟️",
              },
              {
                step: "02",
                title: "Pick Your Time Slot",
                desc: "Choose from live available hourly slots with real-time WebSocket conflict checking.",
                icon: "📅",
              },
              {
                step: "03",
                title: "Confirm & Play",
                desc: "Get instant confirmation, show up at the venue with your friends or playmates, and enjoy your game!",
                icon: "⚡",
              },
            ].map((item) => (
              <div key={item.step} className="bg-background border border-border/60 rounded-2xl p-6 text-center shadow-2xs hover:border-emerald-600/30 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-emerald-600/10 text-emerald-600 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {item.icon}
                </div>
                <span className="text-[10px] font-black text-emerald-600 tracking-widest uppercase">
                  Step {item.step}
                </span>
                <h3 className="font-bold text-foreground text-base mt-1 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Find Players Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              Find Nearby Players & Opponents
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 font-medium">
              Connect with players in Satellite, Bodakdev, Thaltej, & SG Highway
            </p>
          </div>
          <button
            onClick={() => onNavigate("players")}
            className="flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            <span>View Directory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Instant Match Banner */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200/80 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 shadow-2xs">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-foreground text-sm">
                Looking for a pickleball or padel match today?
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Connect directly with intermediate and advanced players looking for partners.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate("players")}
            className="shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors shadow-sm"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Find Playmates</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredPlayers.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
              onConnect={setConnectPlayer}
              onMessage={setChatPlayer}
            />
          ))}
        </div>
      </section>

      {/* Teams Roster Preview */}
      <section className="bg-card border-t border-border/60 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
                Active Teams & Clubs
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 font-medium">
                Join a club or challenge rival teams to competitive matches
              </p>
            </div>
            <button
              onClick={() => onNavigate("teams")}
              className="flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              <span>Explore Teams</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTeams.map((team) => (
              <TeamCard
                key={team.id}
                team={team}
                onJoin={setJoinedTeam}
                onChallenge={setChallengeTeam}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-gradient-to-r from-emerald-700 to-teal-800 rounded-3xl p-8 sm:p-12 text-center text-white space-y-4 shadow-xl shadow-emerald-950/10">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Play in Ahmedabad?
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 max-w-xl mx-auto leading-relaxed">
            Register as a player, list your team, find opponents, and book sports venues in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              onClick={() => onNavigate("register")}
              className="px-6 py-3 rounded-xl bg-white text-emerald-900 font-bold text-xs hover:bg-emerald-50 transition-colors shadow-md"
            >
              Create Free Account
            </button>
            <button
              onClick={() => onNavigate("venues")}
              className="px-6 py-3 rounded-xl border border-white/30 text-white font-bold text-xs hover:bg-white/10 transition-colors"
            >
              Browse All Turfs
            </button>
          </div>
        </div>
      </section>

      {bookedVenue && (
        <BookingModal
          venue={bookedVenue}
          onClose={() => setBookedVenue(null)}
        />
      )}

      {connectPlayer && (
        <ConnectModal
          player={connectPlayer}
          onClose={() => setConnectPlayer(null)}
          onConfirm={confirmConnect}
        />
      )}

      {chatPlayer && (
        <ChatModal
          peer={{
            name: chatPlayer.name,
            avatar: chatPlayer.avatar,
            sport: chatPlayer.sport,
          }}
          onClose={() => setChatPlayer(null)}
        />
      )}

      {joinedTeam && (
        <JoinModal
          team={joinedTeam}
          onClose={() => setJoinedTeam(null)}
          onConfirm={confirmJoin}
        />
      )}

      {challengeTeam && (
        <ChallengeModal
          team={challengeTeam}
          onClose={() => setChallengeTeam(null)}
          onSubmit={confirmChallenge}
        />
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-foreground text-background text-xs font-bold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </main>
  );
}
