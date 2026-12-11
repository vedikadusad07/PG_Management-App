const mongoose = require("mongoose");
const data = require("./roomsData.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/pg_management;"

main()
.then(() => {
    console.log("Connected to DB");
})
.catch((err) => {
    console.error("Error connecting to DB:", err);
});

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    await Listing.insertMany(data.roomsData);
    console.log("Data was initialized");
}
initDB();