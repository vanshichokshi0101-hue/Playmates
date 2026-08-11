import { createContext, useContext, useState, useEffect, useRef } from "react";
import api, { authApi } from "@/services/authApi";
import { io } from "socket.io-client";

// Create the Context container. Other components will consume this.
const AppContext = createContext(null);

// Helper utility to generate unique random IDs (fallback)
const uid = () => Math.random().toString(36).slice(2, 9);

// Helper utility to format the current local time
const now = () =>
  new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

function scheduleResolution(id, setter) {
  setTimeout(() => {
    const outcome = Math.random() > 0.35 ? "accepted" : "rejected";
    setter((prev) =>
      prev.map((item) =>
        item.id === id || item._id === id ? { ...item, status: outcome } : item
      )
    );
  }, 3200);
}

/**
 * APP PROVIDER COMPONENT
 * 
 * Central state provider for the React app. Automatically fetches data
 * from the Express REST API on mount. Provides Real-Time Socket.IO broadcasts
 * for slot bookings.
 */
export function AppProvider({ children }) {
  // --- STATE DECLARATIONS ---
  const [allBookings, setAllBookings] = useState([]); // Master list of all bookings for real-time slot conflict checking
  const [userBookings, setUserBookings] = useState([]);
  const [connects, setConnects] = useState([]);
  const [joins, setJoins] = useState([]);
  const [matches, setMatches] = useState([]);
  const [threads, setThreads] = useState([]);
  const [createdTeams, setCreatedTeams] = useState([]);
  const [createdPlayers, setCreatedPlayers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  // Global Toast State
  const [toast, setToast] = useState(null);
  const [toastType, setToastType] = useState("success"); // "success" | "error"

  const showToast = (message, type = "success") => {
    setToast(message);
    setToastType(type);
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // --- REAL-TIME SOCKET.IO INITIALIZATION ---
  useEffect(() => {
    let socket;
    try {
      socket = io("http://localhost:8000", {
        transports: ["websocket", "polling"],
        timeout: 5000,
      });

      socket.on("connect_error", (err) => {
        console.warn("Socket connection error:", err.message);
      });

      socket.on("connect", () => {
        console.log("⚡ Real-time Socket Connected:", socket.id);
      });

    socket.on("bookingCreated", (newBooking) => {
      setAllBookings((prev) => {
        const exists = prev.some((b) => b._id === newBooking._id || b.id === newBooking.id);
        if (exists) return prev;
        return [newBooking, ...prev];
      });
    });

    socket.on("bookingCancelled", ({ bookingId }) => {
      setAllBookings((prev) => prev.filter((b) => b._id !== bookingId && b.id !== bookingId));
      setUserBookings((prev) => prev.filter((b) => b._id !== bookingId && b.id !== bookingId));
    });

    // Real-Time Socket.IO Player Connection Listener
    socket.on("connectCreated", (newConnect) => {
      setConnects((prev) => {
        const exists = prev.some((c) => c._id === newConnect._id || c.id === newConnect.id);
        if (exists) return prev;
        return [newConnect, ...prev];
      });
    });

    // Real-Time Socket.IO Team Join Request Listener
    socket.on("joinCreated", (newJoin) => {
      setJoins((prev) => {
        const exists = prev.some((j) => j._id === newJoin._id || j.id === newJoin.id);
        if (exists) return prev;
        return [newJoin, ...prev];
      });
    });

    // Real-Time Socket.IO Match Challenge Listener
    socket.on("matchCreated", (newMatch) => {
      setMatches((prev) => {
        const exists = prev.some((m) => m._id === newMatch._id || m.id === newMatch.id);
        if (exists) return prev;
        return [newMatch, ...prev];
      });
    });

    // Real-Time Socket.IO Chat Thread Listener
    socket.on("threadUpdated", (updatedThread) => {
      setThreads((prev) => {
        const idx = prev.findIndex((t) => t.playerName === updatedThread.playerName || t._id === updatedThread._id);
        if (idx !== -1) {
          const clone = [...prev];
          clone[idx] = updatedThread;
          return clone;
        }
        return [updatedThread, ...prev];
      });
    });

    // Real-Time Socket.IO Player Registration Listener
    socket.on("playerCreated", (newPlayer) => {
      setCreatedPlayers((prev) => {
        const exists = prev.some((p) => p._id === newPlayer._id || p.id === newPlayer.id);
        if (exists) return prev;
        return [newPlayer, ...prev];
      });
    });

    // Real-Time Socket.IO Team Registration Listener
    socket.on("teamCreated", (newTeam) => {
      setCreatedTeams((prev) => {
        const exists = prev.some((t) => t._id === newTeam._id || t.id === newTeam.id);
        if (exists) return prev;
        return [newTeam, ...prev];
      });
    });
    } catch (e) {
      console.warn("Socket initialization error:", e);
    }

    return () => {
      if (socket) socket.disconnect();
    };
  }, []);

  // --- CONNECTIVITY: FETCH DATA ON COMPONENT MOUNT ---
  useEffect(() => {
    // 1. Fetch ALL bookings for real-time slot conflict calculation
    api.get("/bookings?all=true")
      .then((res) => setAllBookings(res.data))
      .catch(() => console.log("All Bookings API offline. Using fallback."));

    // 2. Fetch public Directories (Players and Teams)
    api.get("/players")
      .then((res) => setCreatedPlayers(res.data))
      .catch(() => console.log("Players API offline. Using local players."));

    api.get("/teams")
      .then((res) => setCreatedTeams(res.data))
      .catch(() => console.log("Teams API offline. Using local teams."));

    // 3. Restore User Auth Session
    const savedUser = localStorage.getItem("playmates_user");
    const savedToken = localStorage.getItem("playmates_token");
    if (savedUser && savedToken) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem("playmates_user");
        localStorage.removeItem("playmates_token");
      }
    }
  }, []);

  // --- CONNECTIVITY: FETCH USER-SPECIFIC DATA AFTER LOGIN ---
  useEffect(() => {
    if (!currentUser) {
      setUserBookings([]);
      setConnects([]);
      setJoins([]);
      setMatches([]);
      setThreads([]);
      return;
    }

    const username = currentUser.username || currentUser.email;

    // Fetch user-specific bookings
    api.get(`/bookings?username=${username}`)
      .then((res) => setUserBookings(res.data))
      .catch(() => console.log("User Bookings API offline."));

    api.get(`/connects?username=${username}`)
      .then((res) => setConnects(res.data))
      .catch(() => console.log("Connects API offline."));

    api.get(`/joins?username=${username}`)
      .then((res) => setJoins(res.data))
      .catch(() => console.log("Joins API offline."));

    api.get(`/matches?username=${username}`)
      .then((res) => setMatches(res.data))
      .catch(() => console.log("Matches API offline."));

    api.get(`/threads?username=${username}`)
      .then((res) => setThreads(res.data))
      .catch(() => console.log("Threads API offline."));
  }, [currentUser]);

  // --- CRUD REST API DISPATCH ACTION TRIGGERS ---

  // CREATE Booking
  const addBooking = async (b) => {
    const payload = {
      ...b,
      username: currentUser?.username || currentUser?.email || "guest",
      userName: b.userName || currentUser?.name || "Player",
      userPhone: b.userPhone || currentUser?.phone || "+91 99999 88888",
    };

    try {
      const res = await api.post("/bookings", payload);
      setUserBookings((prev) => [res.data, ...prev]);
      setAllBookings((prev) => [res.data, ...prev]);
      showToast(`Slot(s) booked successfully for ${res.data.venueName}!`, "success");
      return res.data;
    } catch (e) {
      const errMessage = e.response?.data?.error || "Failed to book slot.";
      showToast(errMessage, "error");
      throw new Error(errMessage);
    }
  };

  // DELETE/Cancel Booking
  const cancelBooking = async (bookingId) => {
    try {
      await api.delete(`/bookings/${bookingId}`);
      setUserBookings((prev) => prev.filter((b) => b.id !== bookingId && b._id !== bookingId));
      setAllBookings((prev) => prev.filter((b) => b.id !== bookingId && b._id !== bookingId));
      showToast("Booking cancelled successfully", "success");
    } catch (e) {
      setUserBookings((prev) => prev.filter((b) => b.id !== bookingId && b._id !== bookingId));
      setAllBookings((prev) => prev.filter((b) => b.id !== bookingId && b._id !== bookingId));
      showToast("Booking cancelled", "success");
    }
  };

  const addConnect = async (c) => {
    const payload = {
      ...c,
      username: currentUser?.username || currentUser?.email,
      senderName: currentUser?.name || currentUser?.username || currentUser?.email,
    };
    try {
      const res = await api.post("/connects", payload);
      setConnects((prev) => [res.data, ...prev]);
    } catch (e) {
      const id = uid();
      setConnects((prev) => [{ ...payload, id, status: "pending" }, ...prev]);
      scheduleResolution(id, setConnects);
    }
  };

  const addJoin = async (j) => {
    const payload = { ...j, username: currentUser?.username || currentUser?.email };
    try {
      const res = await api.post("/joins", payload);
      setJoins((prev) => [res.data, ...prev]);
    } catch (e) {
      const id = uid();
      setJoins((prev) => [{ ...payload, id, status: "pending" }, ...prev]);
      scheduleResolution(id, setJoins);
    }
  };

  const addMatch = async (m) => {
    const payload = { ...m, username: currentUser?.username || currentUser?.email };
    try {
      const res = await api.post("/matches", payload);
      setMatches((prev) => [res.data, ...prev]);
    } catch (e) {
      const id = uid();
      setMatches((prev) => [{ ...payload, id, status: "pending" }, ...prev]);
      scheduleResolution(id, setMatches);
    }
  };

  const addTeam = async (t) => {
    try {
      const res = await api.post("/teams", t);
      setCreatedTeams((prev) => [res.data, ...prev]);
    } catch (e) {
      setCreatedTeams((prev) => [t, ...prev]);
    }
  };

  const addPlayer = async (p) => {
    try {
      const res = await api.post("/players", p);
      setCreatedPlayers((prev) => [res.data, ...prev]);
    } catch (e) {
      setCreatedPlayers((prev) => [p, ...prev]);
    }
  };

  const sendMessage = async (player, text) => {
    const payload = {
      playerName: player.name,
      playerAvatar: player.avatar,
      sport: player.sport,
      messageText: text,
      username: currentUser?.username || currentUser?.email,
      senderName: currentUser?.name || currentUser?.username || currentUser?.email,
    };
    try {
      const res = await api.post("/threads", payload);
      setThreads((prev) => {
        const otherThreads = prev.filter((t) => t.playerName !== player.name);
        return [res.data, ...otherThreads];
      });
    } catch (e) {
      setThreads((prev) => {
        const existing = prev.find((t) => t.playerName === player.name);
        const myMsg = { from: "me", text, time: now() };
        if (existing) {
          return prev.map((t) =>
            t.playerName === player.name
              ? { ...t, messages: [...t.messages, myMsg] }
              : t
          );
        }
        return [
          {
            id: uid(),
            playerName: player.name,
            playerAvatar: player.avatar,
            sport: player.sport,
            messages: [myMsg],
            username: currentUser?.username || currentUser?.email,
          },
          ...prev,
        ];
      });
    }
  };

  const login = async (email, password) => {
    try {
      const userData = await authApi.login(email, password);
      const fullUserData = {
        ...userData,
        username: userData.username || userData.email,
      };
      setCurrentUser(fullUserData);
      localStorage.setItem("playmates_token", userData.token);
      localStorage.setItem("playmates_user", JSON.stringify(fullUserData));
      showToast("Login Successful", "success");
      return fullUserData;
    } catch (err) {
      const errMessage = err.response?.data?.error || "Login failed";
      showToast(errMessage, "error");
      throw new Error(errMessage);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("playmates_token");
    localStorage.removeItem("playmates_user");
    showToast("Logged out successfully", "success");
  };

  const signup = async (signupData) => {
    try {
      const data = await authApi.register(signupData);
      const fullUserData = {
        ...data,
        username: data.username || data.email || signupData.email,
      };
      if (data.token) {
        setCurrentUser(fullUserData);
        localStorage.setItem("playmates_token", data.token);
        localStorage.setItem("playmates_user", JSON.stringify(fullUserData));
      }

      const avatarInitials = signupData.name?.split(" ")?.map((w) => w[0])?.join("")?.toUpperCase()?.slice(0, 2) || "P";
      const newPlayerObj = {
        _id: "player_" + (data._id || Date.now()),
        id: "player_" + (data._id || Date.now()),
        name: signupData.name,
        sport: signupData.sport || "football",
        position: "All-rounder",
        area: "Satellite",
        level: "Intermediate",
        avatar: avatarInitials,
      };
      setCreatedPlayers((prev) => {
        const exists = prev.some((p) => p.name.toLowerCase() === signupData.name.toLowerCase());
        if (exists) return prev;
        return [newPlayerObj, ...prev];
      });
      showToast("Account Created & Logged In!", "success");
      return fullUserData;
    } catch (err) {
      const errMessage = err.response?.data?.error || "Registration failed";
      showToast(errMessage, "error");
      throw new Error(errMessage);
    }
  };

  const updateProfile = async (profileData) => {
    try {
      const data = await authApi.updateProfile(profileData);
      const token = localStorage.getItem("playmates_token");
      const fullUserData = {
        ...data,
        token,
        username: data.username || data.email,
      };
      setCurrentUser(fullUserData);
      localStorage.setItem("playmates_user", JSON.stringify(fullUserData));
      showToast("Profile Updated Successfully", "success");
      return fullUserData;
    } catch (err) {
      const errMessage = err.response?.data?.error || "Profile update failed";
      showToast(errMessage, "error");
      throw new Error(errMessage);
    }
  };

  const updateConnectStatus = async (connectId, status, isNotified = false) => {
    try {
      const res = await api.put(`/connects/${connectId}`, { status, notified: isNotified });
      setConnects((prev) =>
        prev.map((c) => ((c._id || c.id) === connectId ? res.data : c))
      );
      if (!isNotified) {
        showToast(`Connection request ${status}`, "success");
      }
      return res.data;
    } catch (e) {
      setConnects((prev) =>
        prev.map((c) => ((c._id || c.id) === connectId ? { ...c, status, notified: isNotified } : c))
      );
      if (!isNotified) {
        showToast(`Connection request ${status}`, "success");
      }
    }
  };

  const notifiedConnectIdsRef = useRef(new Set());

  // Automatic Notification Check when User Logs in / Returns
  useEffect(() => {
    if (!currentUser || connects.length === 0) return;
    const userSelfName = (currentUser.name || currentUser.username || "").toLowerCase();
    const userSelfEmail = (currentUser.email || "").toLowerCase();

    connects.forEach((c) => {
      const cId = c._id || c.id;
      if (!cId || notifiedConnectIdsRef.current.has(cId)) return;

      const senderLower = (c.username || c.senderName || "").toLowerCase();
      const isSender =
        senderLower === userSelfName ||
        senderLower === userSelfEmail ||
        (userSelfName && senderLower.includes(userSelfName));

      if (isSender && c.status && c.status !== "pending" && !c.notified) {
        notifiedConnectIdsRef.current.add(cId);
        if (c.status === "accepted") {
          showToast(`🎉 ${c.playerName} accepted your connection request!`, "success");
        } else if (c.status === "rejected") {
          showToast(`❌ ${c.playerName} declined your connection request.`, "info");
        }
        api.put(`/connects/${cId}`, { status: c.status, notified: true }).catch(() => {});
      }
    });
  }, [currentUser, connects]);

  return (
    <AppContext.Provider
      value={{
        bookings: userBookings,
        allBookings,
        connects,
        joins,
        matches,
        threads,
        createdTeams,
        createdPlayers,
        addBooking,
        cancelBooking,
        addConnect,
        updateConnectStatus,
        addJoin,
        addMatch,
        addTeam,
        addPlayer,
        sendMessage,
        currentUser,
        login,
        signup,
        updateProfile,
        logout,
        toast,
        toastType,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
