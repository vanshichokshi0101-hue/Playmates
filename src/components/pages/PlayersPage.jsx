import { useState, useMemo } from "react";
import { Shuffle, CheckCircle, MessageCircle, UserPlus, Search } from "lucide-react";
import PlayerCard from "@/components/cards/PlayerCard";
import ChatModal from "@/components/modals/ChatModal";
import ConnectModal from "@/components/modals/ConnectModal";
import { PLAYERS, SPORTS, AREAS } from "@/lib/data";
import { useApp } from "@/lib/store";

export default function PlayersPage() {
  const { currentUser, createdPlayers, addConnect } = useApp();
  const [selectedSport, setSelectedSport] = useState("all");
  const [selectedArea, setSelectedArea] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [connectPlayer, setConnectPlayer] = useState(null);
  const [chatPlayer, setChatPlayer] = useState(null);
  const [randomPlayer, setRandomPlayer] = useState(null);
  const [sentTo, setSentTo] = useState(null);

  const allPlayers = useMemo(() => {
    const rawList = [...createdPlayers, ...PLAYERS];

    // Deduplicate players by name/id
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

    return deduped.filter((p) => {
      const pName = (p.name || "").toLowerCase().trim();
      const pUsername = (p.username || "").toLowerCase().trim();
      const pEmail = (p.email || "").toLowerCase().trim();
      const pRole = (p.role || "").toLowerCase().trim();

      // 1. Hide Admin accounts
      if (
        pRole === "admin" ||
        pUsername === "admin" ||
        pName.includes("admin") ||
        pName === "system administrator" ||
        pEmail.startsWith("admin@")
      ) {
        return false;
      }

      // 2. Hide current logged-in user (e.g. Vanshi)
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
    });
  }, [createdPlayers, currentUser]);

  const filtered = allPlayers
    .filter((p) => (selectedSport === "all" ? true : p.sport === selectedSport))
    .filter((p) => (selectedArea === "all" ? true : p.area === selectedArea))
    .filter((p) =>
      searchQuery === ""
        ? true
        : p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.sport.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const findRandomPlayer = () => {
    const pool = filtered.length > 0 ? filtered : allPlayers;
    setRandomPlayer(pool[Math.floor(Math.random() * pool.length)]);
  };

  const confirmConnect = () => {
    if (!connectPlayer) return;
    addConnect({
      playerName: connectPlayer.name,
      playerAvatar: connectPlayer.avatar,
      sport: connectPlayer.sport,
      area: connectPlayer.area,
    });
    setSentTo(connectPlayer.name.split(" ")[0]);
    setConnectPlayer(null);
    setTimeout(() => setSentTo(null), 2500);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Find Sports <span className="text-emerald-600">Playmates</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 font-medium">
            Connect with {filtered.length} active players near you in Ahmedabad
          </p>
        </div>

        <button
          onClick={findRandomPlayer}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors shadow-sm"
        >
          <Shuffle className="w-4 h-4" />
          <span>Match Me Randomly</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-card border border-border/70 rounded-2xl p-4 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {/* Quick Search */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by player name or area..."
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-input bg-background text-xs text-foreground outline-none focus:border-emerald-600 transition-colors"
            />
          </div>

          {/* Area Selector */}
          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="w-full sm:w-56 px-3.5 py-2.5 rounded-xl border border-input bg-background text-xs font-medium text-foreground outline-none focus:border-emerald-600 transition-colors"
          >
            <option value="all">All Areas in Ahmedabad</option>
            {AREAS.map((a) => (
              <option key={a} value={a}>
                Near {a}
              </option>
            ))}
          </select>
        </div>

        {/* Sport Category Pills */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pt-1">
          <button
            onClick={() => setSelectedSport("all")}
            className={`shrink-0 text-xs px-4 py-2 rounded-full border font-bold transition-all ${
              selectedSport === "all"
                ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                : "bg-background text-muted-foreground border-border/80 hover:border-emerald-600/40"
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
                  : "bg-background text-muted-foreground border-border/80 hover:border-emerald-600/40"
              }`}
            >
              <span>{s.icon}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200/80 rounded-2xl p-4 flex items-center gap-3 shadow-2xs">
        <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
        <p className="text-xs text-foreground font-medium leading-relaxed">
          Direct messaging is active for all racket and field sports! Tap <strong>Connect</strong> or <strong>Message</strong> to coordinate your next game.
        </p>
      </div>

      {/* Random Match Result Box */}
      {randomPlayer && (
        <div className="bg-card border-2 border-emerald-600/40 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 text-emerald-600 font-extrabold text-sm border border-emerald-600/20 flex items-center justify-center shrink-0">
              {randomPlayer.avatar}
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                Random Playmate Match
              </span>
              <h3 className="font-bold text-foreground text-sm mt-1">{randomPlayer.name}</h3>
              <p className="text-xs text-muted-foreground font-medium">
                {randomPlayer.sport.toUpperCase()} · {randomPlayer.position} · {randomPlayer.area}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setChatPlayer(randomPlayer)}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-border bg-secondary/40 text-xs font-bold text-foreground hover:bg-secondary"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>Message</span>
            </button>
            <button
              onClick={() => setConnectPlayer(randomPlayer)}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Connect</span>
            </button>
            <button
              onClick={() => setRandomPlayer(null)}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* 12-Column Responsive Player Grid */}
      {filtered.length === 0 ? (
        <div className="bg-card border border-border/60 rounded-2xl text-center py-16 px-4">
          <p className="text-4xl mb-3">🏃</p>
          <h3 className="text-lg font-bold text-foreground">No players match your search</h3>
          <p className="text-xs text-muted-foreground mt-1 font-medium">
            Try choosing a different sport category or location area.
          </p>
          <button
            onClick={() => {
              setSelectedSport("all");
              setSelectedArea("all");
              setSearchQuery("");
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((player) => (
            <PlayerCard
              key={player.id || player._id}
              player={player}
              onConnect={setConnectPlayer}
              onMessage={setChatPlayer}
            />
          ))}
        </div>
      )}

      {connectPlayer && (
        <ConnectModal
          player={connectPlayer}
          onClose={() => setConnectPlayer(null)}
          onConfirm={confirmConnect}
        />
      )}

      {sentTo && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-foreground text-background text-xs font-bold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>Request sent to {sentTo}</span>
        </div>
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
    </main>
  );
}
