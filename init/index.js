const mongoose = require("mongoose");
const initdata = require("./data.js");

const Listing = require("../models/listing.js")

main().then(() => {
    console.log("Database connected")
}).catch((err) => {
    console.log(err)
})

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

const initDb = async () => {
    await Listing.deleteMany({});
    initdata.data=initdata.data.map((obj) => ({...obj,owner:"6ac3d1058244bef0cc41a460"}));
    await Listing.insertMany(initdata.data);
    console.log("data was initialized")
}

initDb();