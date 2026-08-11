const Thread = require("../models/Thread");
const mongoose = require("mongoose");

const inMemoryThreads = [];
const isDbConnected = () => mongoose.connection.readyState === 1;

const isOwnerMatch = (str, targetRaw, targetPrefix) => {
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

const getThreads = async (req, res) => {
  const { username } = req.query;
  const targetRaw = (username || "").trim().toLowerCase();
  const targetPrefix = targetRaw.split("@")[0];

  try {
    if (isDbConnected()) {
      const allThreads = await Thread.find({}).sort({ updatedAt: -1 });
      const filtered = targetRaw
        ? allThreads.filter((t) => isOwnerMatch(t.username, targetRaw, targetPrefix))
        : allThreads;
      return res.json(filtered);
    } else {
      const filtered = targetRaw
        ? inMemoryThreads.filter((t) => isOwnerMatch(t.username, targetRaw, targetPrefix))
        : inMemoryThreads;
      return res.json(filtered);
    }
  } catch (error) {
    console.error("Fetch Threads Error:", error);
    return res.json(inMemoryThreads);
  }
};

const createOrUpdateThread = async (req, res) => {
  const { playerName, playerAvatar, sport, messageText, username, senderName } = req.body;
  const senderUser = (username || req.user?.email || "guest").trim();
  const recipientName = (playerName || "").trim();
  const senderDisplayName = (senderName || senderUser).trim();
  const now = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  const io = req.app.get("io");

  const myMsg = { from: "me", sender: senderUser, text: messageText, time: now };
  const peerMsg = { from: "peer", sender: senderUser, text: messageText, time: now };

  const senderRaw = senderUser.toLowerCase();
  const senderPrefix = senderRaw.split("@")[0];
  const recRaw = recipientName.toLowerCase();
  const recPrefix = recRaw.split("@")[0];

  try {
    if (isDbConnected()) {
      // 1. Update Sender Thread (for xyz -> card shows Vanshi)
      let senderThread = await Thread.findOne({
        $or: [
          { username: senderUser, playerName: recipientName },
          { username: senderPrefix, playerName: recipientName },
        ],
      });

      if (senderThread) {
        senderThread.messages.push(myMsg);
        await senderThread.save();
      } else {
        senderThread = await Thread.create({
          username: senderUser,
          playerName: recipientName,
          playerAvatar: playerAvatar || recipientName.slice(0, 2).toUpperCase(),
          sport: sport || "football",
          messages: [myMsg],
        });
      }

      // 2. Update Recipient Thread (for Vanshi -> card shows xyz)
      let recipientThread = await Thread.findOne({
        $or: [
          { username: recipientName, playerName: senderDisplayName },
          { username: recPrefix, playerName: senderDisplayName },
        ],
      });

      if (recipientThread) {
        recipientThread.messages.push(peerMsg);
        await recipientThread.save();
      } else {
        recipientThread = await Thread.create({
          username: recipientName,
          playerName: senderDisplayName,
          playerAvatar: senderDisplayName.slice(0, 2).toUpperCase(),
          sport: sport || "football",
          messages: [peerMsg],
        });
      }

      io?.emit("threadUpdated", senderThread);
      io?.emit("threadUpdated", recipientThread);
      return res.status(200).json(senderThread);
    } else {
      // Offline fallback storage
      let senderThread = inMemoryThreads.find(
        (t) =>
          isOwnerMatch(t.username, senderRaw, senderPrefix) &&
          isOwnerMatch(t.playerName, recRaw, recPrefix)
      );

      if (senderThread) {
        senderThread.messages.push(myMsg);
        senderThread.updatedAt = new Date().toISOString();
      } else {
        senderThread = {
          _id: "thread_" + Date.now(),
          id: "thread_" + Date.now(),
          username: senderUser,
          playerName: recipientName,
          playerAvatar: playerAvatar || recipientName.slice(0, 2).toUpperCase(),
          sport: sport || "football",
          messages: [myMsg],
          updatedAt: new Date().toISOString(),
        };
        inMemoryThreads.unshift(senderThread);
      }

      // Also create/update recipient's thread view (for Vanshi -> card shows xyz)
      let recipientThread = inMemoryThreads.find(
        (t) =>
          isOwnerMatch(t.username, recRaw, recPrefix) &&
          isOwnerMatch(t.playerName, senderRaw, senderPrefix)
      );

      if (recipientThread) {
        recipientThread.messages.push(peerMsg);
        recipientThread.updatedAt = new Date().toISOString();
      } else {
        recipientThread = {
          _id: "thread_rec_" + Date.now(),
          id: "thread_rec_" + Date.now(),
          username: recipientName,
          playerName: senderDisplayName,
          playerAvatar: senderDisplayName.slice(0, 2).toUpperCase(),
          sport: sport || "football",
          messages: [peerMsg],
          updatedAt: new Date().toISOString(),
        };
        inMemoryThreads.unshift(recipientThread);
      }

      io?.emit("threadUpdated", senderThread);
      io?.emit("threadUpdated", recipientThread);
      return res.status(200).json(senderThread);
    }
  } catch (error) {
    console.error("Create/Update Thread Error:", error);
    return res.status(500).json({ error: "Server error updating chat thread" });
  }
};

module.exports = { getThreads, createOrUpdateThread };
