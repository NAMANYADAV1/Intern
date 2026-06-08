const express = require("express");

const {
  registerUser,
  loginUser
} = require(
  "../controllers/authController"
);

const {
  body
} = require(
  "express-validator"
);

const router = express.Router();

/*
 REGISTER
*/
router.post(
  "/register",
  [
    body("name")
      .notEmpty()
      .withMessage(
        "Name required"
      ),

    body("email")
      .isEmail()
      .withMessage(
        "Valid email required"
      ),

    body("password")
      .isLength({ min: 6 })
      .withMessage(
        "Password must be at least 6 chars"
      )
  ],
  registerUser
);

/*
 LOGIN
*/
router.post(
  "/login",
  [
    body("email")
      .isEmail()
      .withMessage(
        "Valid email required"
      ),

    body("password")
      .notEmpty()
      .withMessage(
        "Password required"
      )
  ],
  loginUser
);

module.exports = router;