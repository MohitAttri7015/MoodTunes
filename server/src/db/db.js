const mongoose = require('mongoose');
const config = require('config');

async function connectDB(){
    const uri = `${config.get("MONGODB_URI")}/moodtunes`;
    await mongoose.connect(uri, { 
        useNewUrlParser: true, 
        useUnifiedTopology: true 
    })
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.error("Error connecting to MongoDB", err);
    })
}


module.exports = connectDB;