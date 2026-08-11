const Booking = require("../models/Booking");
const mongoose = require("mongoose");

const inMemoryBookings = [];
const isDbConnected = () => mongoose.connection.readyState === 1;

const getBookings = async (req, res) => {
  const { username, all } = req.query;
  try {
    if (isDbConnected()) {
      const query = (all === "true" || !username || username === "admin") ? {} : { username };
      const bookings = await Booking.find(query).sort({ createdAt: -1 });
      return res.json(bookings);
    } else {
      const filtered = (all === "true" || !username || username === "admin")
        ? inMemoryBookings
        : inMemoryBookings.filter((b) => b.username === username);
      return res.json(filtered);
    }
  } catch (error) {
    console.error("Fetch Bookings Error:", error);
    return res.status(500).json({ error: "Server error fetching bookings" });
  }
};

const createBooking = async (req, res) => {
  const { venueName, sport, area, date, slots, amount, userName, userPhone, username } = req.body;

  if (!venueName || !date || !slots || slots.length === 0) {
    return res.status(400).json({ error: "Please select a venue, date, and at least one time slot." });
  }

  try {
    let existingBookings = [];
    if (isDbConnected()) {
      existingBookings = await Booking.find({ venueName, date });
    } else {
      existingBookings = inMemoryBookings.filter((b) => b.venueName === venueName && b.date === date);
    }

    // Check if any requested slot is already booked for this venue & date
    const bookedSlotsSet = new Set(existingBookings.flatMap((b) => b.slots || []));
    const conflictingSlots = slots.filter((slot) => bookedSlotsSet.has(slot));

    if (conflictingSlots.length > 0) {
      return res.status(400).json({
        error: `Slot(s) [${conflictingSlots.join(", ")}] have already been booked by another player for ${venueName} on ${date}. Please choose another slot.`
      });
    }

    let newBooking;
    if (isDbConnected()) {
      newBooking = await Booking.create({
        venueName,
        sport,
        area,
        date,
        slots,
        amount,
        userName,
        userPhone,
        username: username || req.user?.email || req.user?.name || "guest",
      });
    } else {
      newBooking = {
        _id: "booking_" + Date.now(),
        id: "booking_" + Date.now(),
        venueName,
        sport,
        area,
        date,
        slots,
        amount,
        userName,
        userPhone,
        username: username || req.user?.email || req.user?.name || "guest",
        createdAt: new Date().toISOString(),
      };
      inMemoryBookings.unshift(newBooking);
    }

    // Real-Time Socket Broadcast to all connected clients
    const io = req.app.get("io");
    if (io) {
      io.emit("bookingCreated", newBooking);
      io.emit("slotBooked", {
        venueName,
        date,
        slots,
        userName: userName || "Another player",
      });
    }

    return res.status(201).json(newBooking);
  } catch (error) {
    console.error("Create Booking Error:", error);
    return res.status(500).json({ error: "Server error creating booking" });
  }
};

const deleteBooking = async (req, res) => {
  const { booking_id } = req.params;
  try {
    let deleted = false;
    if (isDbConnected()) {
      const booking = await Booking.findById(booking_id);
      if (booking) {
        await Booking.findByIdAndDelete(booking_id);
        deleted = true;
      }
    } else {
      const idx = inMemoryBookings.findIndex((b) => b._id === booking_id || b.id === booking_id);
      if (idx !== -1) {
        inMemoryBookings.splice(idx, 1);
        deleted = true;
      }
    }

    if (deleted) {
      const io = req.app.get("io");
      if (io) {
        io.emit("bookingCancelled", { bookingId: booking_id });
      }
      return res.json({ message: "Booking cancelled successfully" });
    }

    return res.status(404).json({ error: "Booking not found" });
  } catch (error) {
    console.error("Delete Booking Error:", error);
    return res.status(500).json({ error: "Server error deleting booking" });
  }
};

module.exports = { getBookings, createBooking, deleteBooking };
