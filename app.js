const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

const MONGO_URL = "mongodb://127.0.0.1:27017/pg_management;";

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

main()
.then(() => {
    console.log("Connected to MongoDB");
})
.catch((err) => {
    console.error("Error connecting to MongoDB:", err);
});

async function main(){
    await mongoose.connect(MONGO_URL);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);

app.get('/', (req,res) => {
    res.render("home.ejs");
})

app.get('/listings', async (req, res) => {
    const allListings = await Listing.find({}).sort({ roomNumber: 1 });
    res.render("listings/index.ejs", { allListings });
});

app.get('/listings/new', (req, res) => {
    res.render("listings/new.ejs");
});

app.post('/listings', async (req,res) => {
    const newListing = new Listing(req.body.listing);
    await newListing.save();
    res.redirect('/listings');
});

app.get('/listings/:id/edit', async (req,res) => {
    const listing = await Listing.findById(req.params.id);
    res.render("listings/edit.ejs", { listing });
});

app.put('/listings/:id', async (req,res) => {
    let { id } = req.params;
   await Listing.findByIdAndUpdate(id, { ...req.body.listing })
    res.redirect('/listings');
});

app.delete('/listings/:id', async(req,res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log("Deleted listing:", deletedListing);
    res.redirect('/listings');
})

app.listen(8080, () => {
    console.log('Server is listening on port 8080');
});

