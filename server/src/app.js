require('dotenv').config();
const express = require('express');
const app = express();
const authRouter = require('./routes/auth.routes');
// const usersRouter = require('./routes/users.routes');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const passport = require('passport');
const path = require('path');
const jwt = require('jsonwebtoken');
const userModel = require('./models/user.model');
const session = require('express-session');
const axios = require("axios");



app.use(cors({
  origin: 'http://localhost:5173',
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));



app.get("/api/music", async (req, res) => {
  const API_KEY = "523532";
  const mood = req.query.mood?.toLowerCase() || "neutral";
  console.log("Mood received:", req.query.mood);


  // Opposite mood mapping — what to play depending on mood
  const oppositeMoods = {
    sad: ["happy", "party", "dance", "pop"],
    angry: ["calm", "acoustic", "chill"],
    fearful: ["inspirational", "hopeful", "ambient"],
    disgusted: ["romantic", "soft", "love"],
    happy: ["chill", "acoustic", "indie"],
    neutral: ["pop", "indie", "electronic"]
  };


  const genreArtists = {
    pop: ["Ed Sheeran", "Taylor Swift", "Ariana Grande"],
    indie: ["Coldplay", "Imagine Dragons", "Lana Del Rey"],
    electronic: ["Daft Punk", "Calvin Harris", "Zedd"],
    happy: ["Pharrell Williams", "Katy Perry", "Bruno Mars"],
    calm: ["Adele", "Norah Jones", "Sam Smith"],
    chill: ["Shawn Mendes", "Lauv", "Billie Eilish"]
  };


  // Pick opposite genres for the mood
  const genres = oppositeMoods[mood] || ["pop"];
  const randomGenre = genres[Math.floor(Math.random() * genres.length)];
  const artistList = genreArtists[randomGenre] || ["Coldplay"];
  const randomArtist = artistList[Math.floor(Math.random() * artistList.length)];

  try {


    const response = await axios.get(
      `https://theaudiodb.com/api/v1/json/${API_KEY}/searchtrack.php?s=${encodeURIComponent(randomArtist)}`
    );


    const allSongs = response.data?.track || [];

    // Proper empty check
    if (!allSongs.length) return res.json({ songs: [] });

    // Keep only valid songs with mood & cover
    const songsWithMood = allSongs.filter(song =>
      song.strTrack &&
      song.strArtist &&
      song.strTrackThumb &&
      song.strMood &&
      song.strMood.trim() !== ""
    );

    // Shuffle the results so we get new ones every time
    const shuffled = songsWithMood.sort(() => Math.random() - 0.5);

    // Limit to 10 results
    const songs = shuffled.slice(0, 10).map(song => ({
      name: song.strTrack,
      artist: song.strArtist,
      album: song.strAlbum,
      mood: song.strMood || randomGenre,
      genre: song.strGenre,
      description: song.strDescriptionEN,
      year: song.intYearReleased,
      cover: song.strTrackThumb,
      Duration: song.intDuration
    }));

    res.json({ songs });
  } catch (err) {
    console.error("Error fetching songs:", err);
    res.status(500).json({ error: "Server error" });
  }
});


app.use(express.static(path.join(__dirname, "dist")));

app.use(express.static('dist', {
  setHeaders: (res, path) => {
    if (path.endsWith('.css')) {
      res.setHeader('Content-Type', 'text/css');
    }
  }
}));





app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(passport.initialize());
app.use(
  session({
    resave: false,
    saveUninitialized: false,
    secret: process.env.SESSION_SECRET
  })
);



app.use(async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (token) {
      const decode = jwt.verify(token, process.env.JWT_KEY);

      const currentUser = await userModel.findById(decode.id);

      req.user = currentUser;
      res.locals.user = currentUser;

    } else {
      req.user = null;
      res.locals.user = null;
    }

  } catch (err) {
    console.error("❌ JWT Error:", err.message);
    req.user = null;
    res.locals.user = null;
  }

  next();
});



app.get("/api/current_user", async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "User is not authenticated" });
    }

    const user = await userModel.findById(req.user._id);

    res.json({ user });
  } catch (err) {
    console.error("Error fetching user:", err);
    res.status(500).json({ error: "Server error" });
  }
});


app.use('/api/auth', authRouter);
// app.use('/api/users', usersRouter);

module.exports = app;