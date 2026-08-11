const Team = require("../models/Team");
const mongoose = require("mongoose");

const defaultTeams = [
  {"_id": "team_1", "name": "Satellite Strikers", "sport": "cricket", "area": "Satellite", "level": "Advanced", "members": 6, "maxMembers": 8, "avatar": "SS", "captain": "Arjun Mehta", "description": "Satellite Cricket Club. Looking for 2 Batsmen.", "wins": 23, "losses": 7, "lookingFor": "2 Batsmen"},
  {"_id": "team_2", "name": "Bopal Blasters", "sport": "football", "area": "Bopal", "level": "Intermediate", "members": 8, "maxMembers": 11, "avatar": "BB", "captain": "Dev Patel", "description": "Fun football team playing on weekends.", "wins": 15, "losses": 12, "lookingFor": "Defender and Goalkeeper"}
];

const inMemoryTeams = [...defaultTeams];
const isDbConnected = () => mongoose.connection.readyState === 1;

const getTeams = async (req, res) => {
  try {
    if (isDbConnected()) {
      const teams = await Team.find({});
      return res.json(teams.length > 0 ? teams : defaultTeams);
    } else {
      return res.json(inMemoryTeams);
    }
  } catch (error) {
    console.error("Fetch Teams Error:", error);
    return res.json(defaultTeams);
  }
};

const createTeam = async (req, res) => {
  const { name, sport, area, level, maxMembers, captain, description, lookingFor } = req.body;
  const io = req.app.get("io");

  try {
    if (isDbConnected()) {
      const team = await Team.create({
        name,
        sport,
        area,
        level,
        members: 1,
        maxMembers: maxMembers || 8,
        avatar: name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2),
        captain,
        description,
        wins: 0,
        losses: 0,
        lookingFor,
      });
      io?.emit("teamCreated", team);
      return res.status(201).json(team);
    } else {
      const newTeam = {
        _id: "team_" + Date.now(),
        name,
        sport,
        area,
        level,
        members: 1,
        maxMembers: maxMembers || 8,
        avatar: name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2),
        captain,
        description,
        wins: 0,
        losses: 0,
        lookingFor,
      };
      inMemoryTeams.unshift(newTeam);
      io?.emit("teamCreated", newTeam);
      return res.status(201).json(newTeam);
    }
  } catch (error) {
    console.error("Create Team Error:", error);
    return res.status(500).json({ error: "Server error creating team" });
  }
};

module.exports = { getTeams, createTeam };
