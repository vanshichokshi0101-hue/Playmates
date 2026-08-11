const Match = require("../models/Match");
const mongoose = require("mongoose");

const inMemoryMatches = [];
const isDbConnected = () => mongoose.connection.readyState === 1;

const getMatches = async (req, res) => {
  const { username } = req.query;
  try {
    if (isDbConnected()) {
      const query = username ? { username } : {};
      const matches = await Match.find(query).sort({ createdAt: -1 });
      return res.json(matches);
    } else {
      const filtered = username ? inMemoryMatches.filter((m) => m.username === username) : inMemoryMatches;
      return res.json(filtered);
    }
  } catch (error) {
    console.error("Fetch Matches Error:", error);
    return res.json(inMemoryMatches);
  }
};

const createMatch = async (req, res) => {
  const { fromTeam, toTeam, toAvatar, myTeam, targetTeam, sport, matchType, stake, area, note, username } = req.body;
  const io = req.app.get("io");

  const myTeamName = fromTeam || myTeam;
  const targetTeamName = toTeam || targetTeam;

  try {
    if (isDbConnected()) {
      const match = await Match.create({
        fromTeam: myTeamName,
        toTeam: targetTeamName,
        toAvatar: toAvatar || targetTeamName?.slice(0, 2)?.toUpperCase() || "VS",
        sport,
        matchType: matchType || "friendly",
        stake: stake || 0,
        area,
        note,
        username: username || req.user?.email || "guest",
      });
      io?.emit("matchCreated", match);
      return res.status(201).json(match);
    } else {
      const newMatch = {
        _id: "match_" + Date.now(),
        id: "match_" + Date.now(),
        fromTeam: myTeamName,
        toTeam: targetTeamName,
        toAvatar: toAvatar || targetTeamName?.slice(0, 2)?.toUpperCase() || "VS",
        sport,
        matchType: matchType || "friendly",
        stake: stake || 0,
        area,
        note,
        status: "pending",
        username: username || req.user?.email || "guest",
        createdAt: new Date().toISOString(),
      };
      inMemoryMatches.unshift(newMatch);
      io?.emit("matchCreated", newMatch);
      return res.status(201).json(newMatch);
    }
  } catch (error) {
    console.error("Create Match Error:", error);
    return res.status(500).json({ error: "Server error creating match challenge" });
  }
};

module.exports = { getMatches, createMatch };
