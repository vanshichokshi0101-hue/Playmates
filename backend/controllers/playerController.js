const Player = require("../models/Player");
const User = require("../models/User");
const mongoose = require("mongoose");

const defaultPlayers = [
  {"_id": "player_1", "name": "Riya Shah", "sport": "pickleball", "position": "All-rounder", "area": "Thaltej", "level": "Intermediate", "avatar": "RS"},
  {"_id": "player_2", "name": "Priya Desai", "sport": "padel", "position": "Doubles", "area": "SG Highway", "level": "Pro", "avatar": "PD"},
  {"_id": "player_3", "name": "Rohan Bhatt", "sport": "padel", "position": "Singles", "area": "Bodakdev", "level": "Beginner", "avatar": "RB"},
  {"_id": "player_4", "name": "Siddhi Kapoor", "sport": "pickleball", "position": "Singles & Doubles", "area": "Navrangpura", "level": "Advanced", "avatar": "SK"}
];

const inMemoryPlayers = [...defaultPlayers];
const isDbConnected = () => mongoose.connection.readyState === 1;

const getPlayers = async (req, res) => {
  try {
    let players = [];
    if (isDbConnected()) {
      players = await Player.find({});
      const users = await User.find({});
      const userPlayers = users.map((u) => ({
        _id: "usr_" + u._id,
        id: "usr_" + u._id,
        name: u.name,
        sport: u.sport || "football",
        position: "All-rounder",
        area: "Satellite",
        level: "Intermediate",
        avatar: u.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) || "P",
      }));
      const combined = [...userPlayers, ...players, ...defaultPlayers];
      const unique = Array.from(new Map(combined.map((item) => [item.name.toLowerCase(), item])).values());
      return res.json(unique);
    } else {
      // Offline fallback: Merge inMemoryUsers from authController with inMemoryPlayers
      const authController = require("./authController");
      const inMemoryUsers = authController.inMemoryUsers || [];
      const userPlayers = inMemoryUsers.map((u) => ({
        _id: "usr_" + (u._id || u.id),
        id: "usr_" + (u._id || u.id),
        name: u.name,
        sport: u.sport || "football",
        position: "All-rounder",
        area: "Satellite",
        level: "Intermediate",
        avatar: u.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) || "P",
      }));
      const combined = [...userPlayers, ...inMemoryPlayers];
      const unique = Array.from(new Map(combined.map((item) => [item.name.toLowerCase(), item])).values());
      return res.json(unique);
    }
  } catch (error) {
    console.error("Fetch Players Error:", error);
    return res.json(defaultPlayers);
  }
};

const createPlayer = async (req, res) => {
  const { name, sport, position, area, level, avatar } = req.body;
  const io = req.app.get("io");

  try {
    if (isDbConnected()) {
      const player = await Player.create({
        name,
        sport,
        position,
        area,
        level,
        avatar,
      });
      io?.emit("playerCreated", player);
      return res.status(201).json(player);
    } else {
      const newPlayer = {
        _id: "player_" + Date.now(),
        name,
        sport,
        position: position || "All-rounder",
        area: area || "Satellite",
        level: level || "Intermediate",
        avatar: avatar || name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2),
      };
      inMemoryPlayers.unshift(newPlayer);
      io?.emit("playerCreated", newPlayer);
      return res.status(201).json(newPlayer);
    }
  } catch (error) {
    console.error("Create Player Error:", error);
    return res.status(500).json({ error: "Server error creating player profile" });
  }
};

module.exports = { getPlayers, createPlayer, inMemoryPlayers };
