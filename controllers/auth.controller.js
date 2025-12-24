const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User.model");

exports.register = (req, res) => {
  console.log("👉 Register API hit");
  console.log("👉 Body:", req.body);

  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      message: "Name, email and password are required",
    });
  }

  User.findUserByEmail(email, (err, result) => {
    // ✅ FIX: handle error FIRST
    if (err) {
      console.error("❌ DB Error (findUserByEmail):", err);
      return res.status(500).json({
        message: "Database error",
        error: err,
      });
    }


    if (result.length > 0) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    User.createUser(
      { name, email, password: hashedPassword },
      (err, insertResult) => {
        if (err) {
          console.error("❌ DB Error (createUser):", err);
          return res.status(500).json({
            message: "User creation failed",
            error: err,
          });
        }

        res.status(201).json({
          message: "User registered successfully",
        });
      }
    );
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  User.findUserByEmail(email, (err, result) => {
    // ✅ error first
    if (err) {
      console.error("❌ DB Error (login):", err);
      return res.status(500).json({
        message: "Database error",
        error: err,
      });
    }

    if (result.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const user = result[0];
    const isMatch = bcrypt.compareSync(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token });
  });
};
