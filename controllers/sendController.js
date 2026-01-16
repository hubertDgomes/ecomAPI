const { log } = require("console");
const emailValidation = require("../helpers/emailValidation");
const emailVarification = require("../helpers/emailVarification");
const userSchema = require("../models/userSchema");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

const sendController = async (req, res) => {
  const { name, lastName, email, password } = req.body;
  if (!name || !lastName) {
    return res.send({ error: "Name is missing" });
  }
  if (!password) {
    return res.send({ error: "Name is missing" });
  }
  if (!emailValidation(email)) {
    return res.send({ error: "Invalid Email!" });
  }

  const duplicateEmail = await userSchema.findOne({ email });
  if (duplicateEmail) {
    return res.json({ error: "Email already existed!" });
  }

  const otp = crypto.randomInt(100000, 999999).toString();
  console.log(otp);

  const expOtp = new Date(Date.now() + 1 * 60 * 1000);
  console.log(expOtp);
  

  bcrypt.hash(password, 10, function (err, hash) {
    const user = userSchema({
      name,
      lastName,
      email,
      password: hash,
      otp: otp,
      expOtp: expOtp,
    });
    emailVarification(email, name);
    user.save();
    res.json(user);
  });
};

module.exports = sendController;
