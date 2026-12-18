const User = require("../models/user");
const jwt = require("jwt-simple");
const config = require("../config");

const tokenForUser = (user) => {
  const timestamp = new Date().getTime();
  return jwt.encode(
    {
      sub: user._id || user.id,
      iat: timestamp,
    },

    config.secret,
  );
};

exports.login = (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: "Unauthorized access" });
  }
  res.json({ token: tokenForUser(req.user) });
};

exports.signup = async (req, res, next) => {
  const { name, email, password } = req.body;

  if (!email || !password) {
    return res.status(422).json({
      error: "You need an email and password to join Sneaker Vault",
    });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(422).json({
        error: "That email is already part of the Vault",
      });
    }

    const user = new User({ name, email, password });
    await user.save();

    res.json({
      user_id: user._id,
      name: user.name,
      token: tokenForUser(user),
    });
  } catch (error) {
    next(error);
  }
};
