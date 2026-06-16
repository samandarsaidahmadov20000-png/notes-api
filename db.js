const moongose = require("mongoose");

function connectDB() {
  moongose
    .connect(process.env.MONGO_URI)
    .then((res) => console.log("success"))
    .catch((err) => console.log(err));
}

module.exports = connectDB;
