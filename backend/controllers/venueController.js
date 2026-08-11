const Venue = require("../models/Venue");
const mongoose = require("mongoose");

const defaultVenues = [
  {
    _id: "venue_1",
    name: "Arena Cricket Hub",
    sport: "cricket",
    area: "Satellite",
    address: "Near Shivranjani Cross Road, Satellite, Ahmedabad",
    pricePerHour: 800,
    rating: 4.7,
    reviewCount: 124,
    image: "/venues/cricket-turf.png",
    amenities: ["Floodlights", "Parking", "Changing Room", "Canteen", "First Aid"],
    openTime: "06:00",
    closeTime: "23:00",
    availableSlots: ["06:00", "07:00", "08:00", "16:00", "17:00", "19:00", "20:00", "21:00"]
  },
  {
    _id: "venue_2",
    name: "GreenField Cricket Turf",
    sport: "cricket",
    area: "Bopal",
    address: "Bopal-Ghuma Road, Bopal, Ahmedabad",
    pricePerHour: 700,
    rating: 4.5,
    reviewCount: 89,
    image: "/venues/cricket-turf.png",
    amenities: ["Floodlights", "Parking", "Changing Room", "Drinking Water"],
    openTime: "05:30",
    closeTime: "22:00",
    availableSlots: ["05:30", "06:00", "07:00", "08:00", "18:00", "19:00", "20:00"]
  },
  {
    _id: "venue_3",
    name: "ProKick Football Arena",
    sport: "football",
    area: "Prahlad Nagar",
    address: "Prahlad Nagar Garden Road, Ahmedabad",
    pricePerHour: 1200,
    rating: 4.8,
    reviewCount: 203,
    image: "/venues/football-turf.png",
    amenities: ["Floodlights", "Valet Parking", "Changing Room", "Canteen", "Shower", "CCTV"],
    openTime: "06:00",
    closeTime: "24:00",
    availableSlots: ["06:00", "07:00", "09:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"]
  },
  {
    _id: "venue_4",
    name: "Goal Zone Football Ground",
    sport: "football",
    area: "Vastrapur",
    address: "Vastrapur Lake Road, Vastrapur, Ahmedabad",
    pricePerHour: 1000,
    rating: 4.4,
    reviewCount: 156,
    image: "/venues/football-turf.png",
    amenities: ["Floodlights", "Parking", "Changing Room", "Canteen"],
    openTime: "05:00",
    closeTime: "23:00",
    availableSlots: ["05:00", "06:00", "07:00", "18:00", "19:00", "20:00", "21:00"]
  },
  {
    _id: "venue_5",
    name: "PickleZone Courts",
    sport: "pickleball",
    area: "Thaltej",
    address: "Thaltej Cross Road, Near S.G. Highway, Ahmedabad",
    pricePerHour: 600,
    rating: 4.9,
    reviewCount: 67,
    image: "/venues/pickleball-court.png",
    amenities: ["Outdoor Courts", "Parking", "Locker Room", "Equipment Rental", "Coach Available"],
    openTime: "06:00",
    closeTime: "22:00",
    availableSlots: ["06:00", "07:00", "08:00", "09:00", "16:00", "17:00", "18:00", "19:00", "20:00"]
  },
  {
    _id: "venue_6",
    name: "Padel Pro Ahmedabad",
    sport: "padel",
    area: "SG Highway",
    address: "Sola Road, Near S.G. Highway, Ahmedabad",
    pricePerHour: 1500,
    rating: 4.9,
    reviewCount: 38,
    image: "/venues/padel-court.png",
    amenities: ["Glass Courts", "AC Lounge", "Pro Shop", "Coaching", "Parking", "Cafeteria"],
    openTime: "06:00",
    closeTime: "23:00",
    availableSlots: ["06:00", "07:00", "09:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"]
  }
];

const inMemoryVenues = [...defaultVenues];
const isDbConnected = () => mongoose.connection.readyState === 1;

const getVenues = async (req, res) => {
  try {
    if (isDbConnected()) {
      const venues = await Venue.find({});
      return res.json(venues.length > 0 ? venues : defaultVenues);
    } else {
      return res.json(inMemoryVenues);
    }
  } catch (error) {
    console.error("Fetch Venues Error:", error);
    return res.json(defaultVenues);
  }
};

module.exports = { getVenues };
