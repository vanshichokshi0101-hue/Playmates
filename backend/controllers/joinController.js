const Join = require("../models/Join");
const mongoose = require("mongoose");

const inMemoryJoins = [];
const isDbConnected = () => mongoose.connection.readyState === 1;

const getJoins = async (req, res) => {
  const { username } = req.query;
  try {
    if (isDbConnected()) {
      const query = username ? { username } : {};
      const joins = await Join.find(query).sort({ createdAt: -1 });
      return res.json(joins);
    } else {
      const filtered = username ? inMemoryJoins.filter((j) => j.username === username) : inMemoryJoins;
      return res.json(filtered);
    }
  } catch (error) {
    console.error("Fetch Joins Error:", error);
    return res.json(inMemoryJoins);
  }
};

const createJoin = async (req, res) => {
  const { teamName, teamAvatar, sport, area, note, username } = req.body;
  const io = req.app.get("io");

  try {
    if (isDbConnected()) {
      const join = await Join.create({
        teamName,
        teamAvatar: teamAvatar || teamName?.slice(0, 2)?.toUpperCase() || "T",
        sport,
        area,
        note,
        username: username || req.user?.email || "guest",
      });
      io?.emit("joinCreated", join);
      return res.status(201).json(join);
    } else {
      const newJoin = {
        _id: "join_" + Date.now(),
        id: "join_" + Date.now(),
        teamName,
        teamAvatar: teamAvatar || teamName?.slice(0, 2)?.toUpperCase() || "T",
        sport,
        area,
        note,
        status: "pending",
        username: username || req.user?.email || "guest",
        createdAt: new Date().toISOString(),
      };
      inMemoryJoins.unshift(newJoin);
      io?.emit("joinCreated", newJoin);
      return res.status(201).json(newJoin);
    }
  } catch (error) {
    console.error("Create Join Error:", error);
    return res.status(500).json({ error: "Server error creating join request" });
  }
};

module.exports = { getJoins, createJoin };
