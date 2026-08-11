const Connect = require("../models/Connect");
const mongoose = require("mongoose");

const inMemoryConnects = [];
const isDbConnected = () => mongoose.connection.readyState === 1;

const isUserMatch = (str, targetRaw, targetPrefix) => {
  if (!str) return false;
  const s = str.trim().toLowerCase();
  const sPrefix = s.split("@")[0];
  return (
    s === targetRaw ||
    s === targetPrefix ||
    sPrefix === targetRaw ||
    sPrefix === targetPrefix
  );
};

const getConnects = async (req, res) => {
  const { username } = req.query;
  const targetRaw = (username || "").trim().toLowerCase();
  const targetPrefix = targetRaw.split("@")[0];

  try {
    if (isDbConnected()) {
      const allConnects = await Connect.find({}).sort({ createdAt: -1 });
      const filtered = targetRaw
        ? allConnects.filter(
            (c) =>
              isUserMatch(c.username, targetRaw, targetPrefix) ||
              isUserMatch(c.playerName, targetRaw, targetPrefix) ||
              isUserMatch(c.senderName, targetRaw, targetPrefix)
          )
        : allConnects;
      return res.json(filtered);
    } else {
      const filtered = targetRaw
        ? inMemoryConnects.filter(
            (c) =>
              isUserMatch(c.username, targetRaw, targetPrefix) ||
              isUserMatch(c.playerName, targetRaw, targetPrefix) ||
              isUserMatch(c.senderName, targetRaw, targetPrefix)
          )
        : inMemoryConnects;
      return res.json(filtered);
    }
  } catch (error) {
    console.error("Fetch Connects Error:", error);
    return res.json(inMemoryConnects);
  }
};

const createConnect = async (req, res) => {
  const { playerName, playerAvatar, sport, area, note, username, senderName } = req.body;
  const senderUser = (username || req.user?.email || "guest").trim();
  const senderDisplayName = (senderName || senderUser).trim();
  const senderAvatar = senderDisplayName.slice(0, 2).toUpperCase();
  const io = req.app.get("io");

  try {
    if (isDbConnected()) {
      const connect = await Connect.create({
        playerName: playerName.trim(),
        playerAvatar: playerAvatar || playerName?.slice(0, 2)?.toUpperCase() || "P",
        sport: sport || "football",
        area: area || "Satellite",
        note,
        status: "pending",
        username: senderUser,
        senderName: senderDisplayName,
        senderAvatar,
        notified: false,
      });
      io?.emit("connectCreated", connect);
      return res.status(201).json(connect);
    } else {
      const newConnect = {
        _id: "connect_" + Date.now(),
        id: "connect_" + Date.now(),
        playerName: playerName.trim(),
        playerAvatar: playerAvatar || playerName?.slice(0, 2)?.toUpperCase() || "P",
        sport: sport || "football",
        area: area || "Satellite",
        note,
        status: "pending",
        username: senderUser,
        senderName: senderDisplayName,
        senderAvatar,
        notified: false,
        createdAt: new Date().toISOString(),
      };
      inMemoryConnects.unshift(newConnect);
      io?.emit("connectCreated", newConnect);
      return res.status(201).json(newConnect);
    }
  } catch (error) {
    console.error("Create Connect Error:", error);
    return res.status(500).json({ error: "Server error creating connection invite" });
  }
};

const updateConnectStatus = async (req, res) => {
  const { id } = req.params;
  const { status, notified } = req.body;
  const io = req.app.get("io");

  try {
    if (isDbConnected()) {
      const connect = await Connect.findById(id);
      if (!connect) {
        return res.status(404).json({ error: "Connection request not found" });
      }
      if (status) connect.status = status;
      if (typeof notified === "boolean") connect.notified = notified;
      await connect.save();
      io?.emit("connectUpdated", connect);
      return res.json(connect);
    } else {
      const connect = inMemoryConnects.find((c) => (c._id || c.id) === id);
      if (!connect) {
        return res.status(404).json({ error: "Connection request not found" });
      }
      if (status) connect.status = status;
      if (typeof notified === "boolean") connect.notified = notified;
      io?.emit("connectUpdated", connect);
      return res.json(connect);
    }
  } catch (error) {
    console.error("Update Connect Error:", error);
    return res.status(500).json({ error: "Server error updating connection" });
  }
};

module.exports = { getConnects, createConnect, updateConnectStatus };
