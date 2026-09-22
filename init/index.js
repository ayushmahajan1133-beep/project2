const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/test";

main()
   .then(() => {
    console.log("connected to DB");
   })
   .catch((err) => {
    console.log(err);
   });

async function main() {
    await mongoose.connect(MONGO_URL);
}

// const initDB = async () => {
//     await Listing.deleteMany({});
//     await Listing.insertMany(initData.data);
//     console.log("data was initialized")
// };

const initDB = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({...obj, owner: "6aa0db8736f0de2f60b0c500"}))
  const modifiedData = initData.data.map((obj) => ({
    ...obj,
    image: obj.image.url   // 👈 object → string conversion
  }));

  await Listing.insertMany(modifiedData);
  console.log("data was initialized");
};

initDB();