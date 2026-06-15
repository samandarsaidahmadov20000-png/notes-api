const moongose = require("mongoose");

function connectDB() {
  moongose
    .connect("mongodb://localhost:27017/notesapp")
    .then((res) => console.log("success"))
    .catch((err) => console.log(err));
}

module.exports = connectDB;
