const mongoose = require("mongoose");


const userAuthSchem = new mongoose.Schema({
    email: {type: String, required: true, uniqe: true},
    password: {type: String, required: true}
})

const Auth = mongoose.model("oldUser",userAuthSchem);


module.exports = Auth;