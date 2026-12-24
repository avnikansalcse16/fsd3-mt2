
const express = require("express");
const router = express.Router();

const {
    addRegistration,
    getRegistrations
} = require("../controllers/registration.controller");

router.post("/", addRegistration);
router.get("/", getRegistrations);

module.exports = router;
