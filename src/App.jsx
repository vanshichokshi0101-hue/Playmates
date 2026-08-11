import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import HomePage from "@/components/pages/HomePage";
import VenuesPage from "@/components/pages/VenuesPage";
import PlayersPage from "@/components/pages/PlayersPage";
import TeamsPage from "@/components/pages/TeamsPage";
import RegisterPage from "@/components/pages/RegisterPage";
import ProfilePage from "@/components/pages/ProfilePage";
import AdminPage from "@/components/pages/AdminPage";
import AboutPage from "@/components/pages/AboutPage";
import ContactPage from "@/components/pages/ContactPage";
import { AppProvider, useApp } from "@/lib/store";
import { CheckCircle, AlertCircle, Download } from "lucide-react";

export default function App() {
  return (
    <AppProvider>
      <PageContent />
    </AppProvider>
  );
}

function PageContent() {
  const { currentUser, toast, toastType } = useApp();
  const [activeTab, setActiveTab] = useState("home");
  const [selectedSport, setSelectedSport] = useState("all");
  const [selectedArea, setSelectedArea] = useState("all");

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background relative flex flex-col justify-between">
      <div>
        <Navbar activeTab={activeTab} onTabChange={handleTabChange} />

        {activeTab === "home" && (
          <HomePage
            onNavigate={handleTabChange}
            selectedSport={selectedSport}
            onSportChange={setSelectedSport}
            selectedArea={selectedArea}
            onAreaChange={setSelectedArea}
          />
        )}

        {activeTab === "venues" && (
          <VenuesPage initialSport={selectedSport} initialArea={selectedArea} />
        )}

        {activeTab === "players" && <PlayersPage />}

        {activeTab === "teams" && <TeamsPage />}

        {activeTab === "about" && <AboutPage onNavigate={handleTabChange} />}

        {activeTab === "contact" && <ContactPage />}

        {activeTab === "register" && <RegisterPage />}

        {activeTab === "profile" && <ProfilePage />}

        {activeTab === "admin" && (
          currentUser?.role === "admin" || currentUser?.username === "admin" ? (
            <AdminPage />
          ) : (
            <div className="max-w-md mx-auto text-center py-20 px-4">
              <h1 className="text-xl font-extrabold text-red-500">Access Denied</h1>
              <p className="text-xs text-muted-foreground mt-1">
                You do not have administrative privileges to access this console.
              </p>
            </div>
          )
        )}
      </div>

      {/* Global Application Footer */}
      <footer className="border-t border-border/60 bg-card mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2 md:col-span-1 space-y-3">
              <div className="flex items-center gap-2 font-extrabold text-foreground text-lg">
                <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white text-sm font-black">
                  P
                </div>
                <span>PlayMates</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                Ahmedabad's premier sports platform. Book turfs, find players, build teams, and play competitive &amp; friendly matches.
              </p>
            </div>

            <div>
              <p className="text-xs font-extrabold text-foreground mb-3 uppercase tracking-wider">
                Venues &amp; Turfs
              </p>
              <ul className="space-y-2">
                {[
                  "Cricket Turfs",
                  "Football Grounds",
                  "Pickleball Courts",
                  "Padel Courts",
                ].map((v) => (
                  <li key={v}>
                    <button
                      onClick={() => handleTabChange("venues")}
                      className="text-xs font-medium text-muted-foreground hover:text-emerald-600 transition-colors"
                    >
                      {v}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-extrabold text-foreground mb-3 uppercase tracking-wider">
                Community Pages
              </p>
              <ul className="space-y-2">
                {[
                  { label: "Find Players", tab: "players" },
                  { label: "Teams Directory", tab: "teams" },
                  { label: "About Us", tab: "about" },
                  { label: "Contact Us", tab: "contact" },
                ].map((l) => (
                  <li key={l.label}>
                    <button
                      onClick={() => handleTabChange(l.tab)}
                      className="text-xs font-medium text-muted-foreground hover:text-emerald-600 transition-colors"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-extrabold text-foreground mb-3 uppercase tracking-wider">
                Covered Areas
              </p>
              <ul className="space-y-2">
                {[
                  "Satellite",
                  "Bopal",
                  "Prahlad Nagar",
                  "SG Highway",
                  "Thaltej & Bodakdev",
                ].map((a) => (
                  <li key={a}>
                    <span className="text-xs font-medium text-muted-foreground">{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground font-medium">
            <div className="flex items-center gap-4">
              <a
                href="/sports-venue-booking.zip"
                download="sports-venue-booking.zip"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Project ZIP</span>
              </a>
              <p className="flex items-center gap-1">
                Made for sports lovers in <span className="text-emerald-600 font-bold">Ahmedabad, Gujarat</span>
              </p>
            </div>
          </div>
        </div>
      </footer>

      {toast && (
        <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] text-xs font-bold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 ${
          toastType === "error" 
            ? "bg-red-500 text-white border border-red-600 shadow-red-500/10" 
            : "bg-foreground text-background"
        }`}>
          {toastType === "error" ? (
            <AlertCircle className="w-4 h-4 shrink-0" />
          ) : (
            <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
          )}
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
