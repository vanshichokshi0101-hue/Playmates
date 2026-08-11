import { useState } from "react";
import {
  Calendar,
  Users,
  UserPlus,
  Swords,
  MessageCircle,
  MapPin,
  Clock,
  Handshake,
  IndianRupee,
  LogOut,
  XCircle,
  Shield,
} from "lucide-react";
import ChatModal from "@/components/modals/ChatModal";
import PrivateRoute from "@/components/pages/PrivateRoute";
import { SPORTS, getSportColor } from "@/lib/data";
import { useApp } from "@/lib/store";

const STATUS_STYLES = {
  pending: "bg-amber-500/10 text-amber-600 border border-amber-500/20",
  accepted: "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20",
  rejected: "bg-red-500/10 text-red-600 border border-red-500/20",
};

function StatusBadge({ status }) {
  const label = status.charAt(0).toUpperCase() + status.slice(1);
  return (
    <span
      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${STATUS_STYLES[status] || STATUS_STYLES.pending}`}
    >
      {status === "pending" ? "Pending…" : label}
    </span>
  );
}

export default function ProfilePage() {
  const { bookings, cancelBooking, connects, updateConnectStatus, joins, matches, threads, currentUser, logout } = useApp();
  const [tab, setTab] = useState("bookings");
  const [chatPeer, setChatPeer] = useState(null);

  const getInitials = (n) => {
    if (!n) return "P";
    return n
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  if (!currentUser) {
    return (
      <PrivateRoute>
        <div />
      </PrivateRoute>
    );
  }

  const tabs = [
    {
      id: "bookings",
      label: "My Bookings",
      icon: Calendar,
      count: bookings.length,
    },
    {
      id: "connects",
      label: "Connections",
      icon: UserPlus,
      count: connects.length,
    },
    { id: "teams", label: "Team Requests", icon: Users, count: joins.length },
    { id: "matches", label: "Match Challenges", icon: Swords, count: matches.length },
    {
      id: "messages",
      label: "Inbox Messages",
      icon: MessageCircle,
      count: threads.length,
    },
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Profile Banner Header */}
      <div className="bg-card border border-border/70 rounded-3xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-600/10 text-emerald-600 border border-emerald-600/20 flex items-center justify-center font-black text-xl shrink-0 shadow-sm">
            {getInitials(currentUser.name)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-foreground">{currentUser.name}</h1>
              {currentUser.role === "admin" && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 border border-amber-500/20 flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  Admin
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span>Ahmedabad</span> · <span>{SPORTS.find((s) => s.id === currentUser.sport)?.icon} {SPORTS.find((s) => s.id === currentUser.sport)?.label} player</span>
            </p>
            <p className="text-[11px] text-muted-foreground font-medium mt-0.5">
              {currentUser.email} · {currentUser.phone}
            </p>
          </div>
        </div>

        <button
          onClick={logout}
          className="px-4 py-2.5 rounded-xl border border-border/80 text-xs font-bold text-red-600 hover:bg-red-500/10 transition-colors flex items-center justify-center gap-2 self-start sm:self-center"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Overview Stat Cards - 12 Column Responsive Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "My Bookings", value: bookings.length, color: "text-emerald-600 bg-emerald-500/10" },
          { label: "Player Connections", value: connects.length, color: "text-blue-600 bg-blue-500/10" },
          { label: "Team Requests", value: joins.length, color: "text-indigo-600 bg-indigo-500/10" },
          { label: "Match Challenges", value: matches.length, color: "text-amber-600 bg-amber-500/10" },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-card border border-border/70 rounded-2xl p-4 shadow-2xs flex items-center justify-between"
          >
            <div>
              <p className="text-2xl font-black text-foreground">{s.value}</p>
              <p className="text-xs font-semibold text-muted-foreground mt-0.5">{s.label}</p>
            </div>
            <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center font-bold text-xs`}>
              ✓
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide border-b border-border/60 pb-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-card text-muted-foreground border border-border/60 hover:text-foreground hover:bg-secondary/60"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
              {t.count > 0 && (
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {t.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT */}

      {/* 1. MY BOOKINGS TAB */}
      {tab === "bookings" && (
        <Section
          empty={bookings.length === 0}
          emptyText="No venue bookings found. Explore sports venues in Ahmedabad and book a court!"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bookings.map((b) => {
              const sport = SPORTS.find((s) => s.id === b.sport);
              return (
                <div
                  key={b._id || b.id}
                  className="bg-card border border-border/70 rounded-2xl p-5 shadow-2xs flex flex-col justify-between space-y-4 hover:border-emerald-600/30 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center text-lg font-bold shrink-0">
                          {sport?.icon || "🏟️"}
                        </div>
                        <div>
                          <h3 className="font-bold text-foreground text-sm leading-snug">
                            {b.venueName}
                          </h3>
                          <p className="text-xs text-muted-foreground font-medium flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3 text-emerald-600" />
                            <span>{b.area}</span>
                          </p>
                        </div>
                      </div>

                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 shrink-0">
                        Confirmed
                      </span>
                    </div>

                    <div className="bg-secondary/40 rounded-xl p-3 space-y-1.5 text-xs text-muted-foreground border border-border/50">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="font-semibold text-foreground">{b.date}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="font-medium text-foreground">
                          {Array.isArray(b.slots) ? b.slots.join(", ") : b.slots}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-border/60">
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Total Paid</span>
                      <p className="font-extrabold text-emerald-600 text-base">
                        ₹{Number(b.amount).toLocaleString()}
                      </p>
                    </div>

                    <button
                      onClick={() => cancelBooking(b._id || b.id)}
                      className="px-3 py-1.5 rounded-xl border border-red-500/30 text-red-600 hover:bg-red-500/10 text-xs font-bold transition-colors flex items-center gap-1.5"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Cancel</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </Section>
      )}

      {/* 2. CONNECTIONS TAB */}
      {tab === "connects" && (
        <Section
          empty={connects.length === 0}
          emptyText="No player connection requests yet. Search players and send connection invites!"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {connects.map((c) => {
              const userSelfName = (currentUser?.name || currentUser?.username || "").toLowerCase();
              const userSelfEmail = (currentUser?.email || "").toLowerCase();

              const senderLower = (c.username || c.senderName || "").toLowerCase();
              const isSender = senderLower === userSelfName || senderLower === userSelfEmail || senderLower.includes(userSelfName);

              const displayName = isSender ? c.playerName : (c.senderName || c.username || "Player");
              const displayAvatar = isSender ? (c.playerAvatar || "P") : (c.senderAvatar || displayName.slice(0, 2).toUpperCase());
              const status = c.status || "pending";

              return (
                <div
                  key={c._id || c.id}
                  className="bg-card border border-border/70 rounded-2xl p-4 flex items-center justify-between gap-3.5 shadow-2xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-full bg-emerald-600/10 text-emerald-600 font-extrabold text-sm border border-emerald-600/20 flex items-center justify-center shrink-0">
                      {displayAvatar}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-foreground text-sm truncate">
                        {displayName}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5 font-medium flex items-center gap-1.5">
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${getSportColor(c.sport)}`}
                        >
                          {c.sport}
                        </span>
                        <span>·</span>
                        <span>{c.area || "Ahmedabad"}</span>
                      </p>
                      {c.note && (
                        <p className="text-[10px] text-muted-foreground italic mt-0.5 truncate">
                          "{c.note}"
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    {!isSender && status === "pending" ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updateConnectStatus(c._id || c.id, "accepted")}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-bold transition-colors shadow-2xs"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => updateConnectStatus(c._id || c.id, "rejected")}
                          className="px-3 py-1.5 rounded-xl border border-red-500/30 text-red-600 hover:bg-red-500/10 text-xs font-bold transition-colors"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <StatusBadge status={status} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Section>
      )}

      {/* 3. TEAM REQUESTS TAB */}
      {tab === "teams" && (
        <Section
          empty={joins.length === 0}
          emptyText="No team join requests yet. Explore teams and submit roster requests!"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {joins.map((j) => (
              <div
                key={j._id || j.id}
                className="bg-card border border-border/70 rounded-2xl p-4 flex items-center gap-3.5 shadow-2xs"
              >
                <div className="w-12 h-12 rounded-2xl bg-indigo-600/10 text-indigo-600 font-extrabold text-sm border border-indigo-600/20 flex items-center justify-center shrink-0">
                  {j.teamAvatar || "T"}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-foreground text-sm truncate">
                    {j.teamName}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5 font-medium">
                    Join request ·{" "}
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${getSportColor(j.sport)}`}
                    >
                      {j.sport}
                    </span>
                  </p>
                </div>
                <StatusBadge status={j.status || "pending"} />
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* 4. MATCH CHALLENGES TAB */}
      {tab === "matches" && (
        <Section
          empty={matches.length === 0}
          emptyText="No match challenges yet. Challenge rival teams from the Teams page!"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {matches.map((m) => (
              <div
                key={m._id || m.id}
                className="bg-card border border-border/70 rounded-2xl p-4 shadow-2xs space-y-2"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 font-bold text-xs border border-amber-500/20 flex items-center justify-center shrink-0">
                      {m.toAvatar || "VS"}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-foreground text-sm truncate">
                        {m.fromTeam}{" "}
                        <span className="text-muted-foreground font-semibold">vs</span>{" "}
                        {m.toTeam}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5 font-medium flex items-center gap-1">
                        {m.matchType === "competitive" ? (
                          <>
                            <IndianRupee className="w-3 h-3 text-amber-600" />
                            <span>Competitive · ₹{m.stake?.toLocaleString()} stake</span>
                          </>
                        ) : (
                          <>
                            <Handshake className="w-3 h-3 text-emerald-600" />
                            <span>Friendly Match</span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={m.status || "pending"} />
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* 5. MESSAGES INBOX TAB */}
      {tab === "messages" && (() => {
        const userSelfName = (currentUser?.name || currentUser?.username || "").toLowerCase();
        const userSelfEmail = (currentUser?.email || "").toLowerCase();
        const userSelfPrefix = userSelfEmail.split("@")[0];

        const filteredThreads = threads.filter((t) => {
          if (!t.playerName) return false;
          const pName = t.playerName.toLowerCase();
          const pPrefix = pName.split("@")[0];
          return (
            pName !== userSelfName &&
            pName !== userSelfEmail &&
            pPrefix !== userSelfPrefix
          );
        });

        // Deduplicate threads by playerName
        const uniqueThreads = Array.from(
          new Map(filteredThreads.map((t) => [t.playerName.toLowerCase(), t])).values()
        );

        return (
          <Section
            empty={uniqueThreads.length === 0}
            emptyText="No active message threads yet. Connect with players to start chatting!"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {uniqueThreads.map((t) => {
                const last = t.messages?.[t.messages.length - 1];
                return (
                  <button
                    key={t._id || t.id}
                    onClick={() =>
                      setChatPeer({
                        name: t.playerName,
                        avatar: t.playerAvatar,
                        sport: t.sport,
                      })
                    }
                    className="w-full text-left bg-card border border-border/70 rounded-2xl p-4 flex items-center gap-3.5 hover:border-emerald-600/30 transition-all shadow-2xs group"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-600/10 text-emerald-600 font-extrabold text-sm border border-emerald-600/20 flex items-center justify-center shrink-0">
                      {t.playerAvatar || "P"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-bold text-foreground text-sm truncate group-hover:text-emerald-600 transition-colors">
                          {t.playerName}
                        </h3>
                        <span className="text-[10px] text-muted-foreground font-semibold shrink-0">
                          {last?.time}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground truncate mt-1 font-medium">
                        {last?.from === "me" ? "You: " : ""}
                        {last?.text}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </Section>
        );
      })()}

      {chatPeer && (
        <ChatModal peer={chatPeer} onClose={() => setChatPeer(null)} />
      )}
    </main>
  );
}

function Section({ empty, emptyText, children }) {
  if (empty) {
    return (
      <div className="text-center py-16 px-4 bg-card border border-dashed border-border/80 rounded-2xl">
        <p className="text-xs font-semibold text-muted-foreground max-w-sm mx-auto leading-relaxed">
          {emptyText}
        </p>
      </div>
    );
  }
  return <div className="space-y-4">{children}</div>;
}
