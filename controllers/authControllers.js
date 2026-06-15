const Auth = require("../models/user");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const createUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const hashPassword = await bcrypt.hash(password, 10);

    const register = await Auth.create({
      email,
      password: hashPassword,
    });

    res.status(201).json({ message: "user created", userId: register._id });
  } catch (err) {
    res.status(400).json({ message: err });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Auth.findOne({ email });

    if (!user) {
      return res.json("invalid credentials");
    }

    const findUser = await bcrypt.compare(password, user.password);
    
    if(!findUser) {
       return res.status(400).json({message: "invalid password or email"})
    }


    const token = jwt.sign(
      {userId: user._id},
      "secret123",
      { expiresIn: "4h" },
    );

    res.status(200).json(token);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { createUser, loginUser };
