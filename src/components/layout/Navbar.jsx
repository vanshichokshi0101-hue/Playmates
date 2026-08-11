import { useState } from "react";
import { Menu, X, MapPin, User, LogOut, Shield } from "lucide-react";
import { useApp } from "@/lib/store";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "venues", label: "Venues" },
  { id: "players", label: "Find Players" },
  { id: "teams", label: "Teams" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ activeTab, onTabChange }) {
  const { currentUser, logout } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card/85 backdrop-blur-md border-b border-border/60 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <button
            onClick={() => onTabChange("home")}
            className="flex items-center gap-2.5 font-extrabold text-lg text-foreground hover:opacity-90 transition-opacity"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center shadow-md shadow-emerald-950/20">
              <span className="text-white text-sm font-black tracking-wider">
                P
              </span>
            </div>
            <span className="tracking-tight">PlayMates</span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-2.5 py-0.5 ml-1">
              <MapPin className="w-3 h-3" />
              Ahmedabad
            </span>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => onTabChange(link.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === link.id
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop Auth Controls */}
          <div className="hidden md:flex items-center gap-2">
            {currentUser ? (
              <div className="flex items-center gap-2">
                {(currentUser.role === "admin" || currentUser.username === "admin") && (
                  <button
                    onClick={() => onTabChange("admin")}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                      activeTab === "admin"
                        ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                        : "bg-emerald-500/10 text-emerald-600 border-emerald-500/30 hover:bg-emerald-500/20"
                    }`}
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>Admin Console</span>
                  </button>
                )}

                <button
                  onClick={() => onTabChange("profile")}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                    activeTab === "profile"
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                      : "bg-secondary/50 text-foreground border-border/80 hover:border-emerald-600/40"
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>{currentUser.name || currentUser.username}</span>
                </button>

                <button
                  onClick={logout}
                  title="Logout"
                  className="p-2 rounded-xl border border-border/60 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onTabChange("profile")}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
                >
                  Log In
                </button>
                <button
                  onClick={() => onTabChange("register")}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors shadow-sm"
                >
                  Register
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-xl border border-border/60 text-foreground hover:bg-secondary transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-card px-4 pt-3 pb-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                onTabChange(link.id);
                setMobileOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === link.id
                  ? "bg-emerald-600 text-white"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
              }`}
            >
              {link.label}
            </button>
          ))}

          {currentUser ? (
            <div className="pt-2 border-t border-border/60 flex flex-col gap-2">
              {(currentUser.role === "admin" || currentUser.username === "admin") && (
                <button
                  onClick={() => {
                    onTabChange("admin");
                    setMobileOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-500/10 text-emerald-600 border border-emerald-500/30"
                >
                  <Shield className="w-4 h-4" />
                  <span>Admin Console</span>
                </button>
              )}
              <button
                onClick={() => {
                  onTabChange("profile");
                  setMobileOpen(false);
                }}
                className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-secondary/80 text-foreground"
              >
                <User className="w-4 h-4" />
                <span>My Profile ({currentUser.name})</span>
              </button>
              <button
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-red-500 hover:bg-red-500/10"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="pt-2 border-t border-border/60 flex gap-2">
              <button
                onClick={() => {
                  onTabChange("profile");
                  setMobileOpen(false);
                }}
                className="flex-1 py-2.5 rounded-xl border border-border text-xs font-semibold text-foreground text-center"
              >
                Log In
              </button>
              <button
                onClick={() => {
                  onTabChange("register");
                  setMobileOpen(false);
                }}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold text-center"
              >
                Register
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
