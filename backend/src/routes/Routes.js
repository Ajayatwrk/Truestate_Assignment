const express = require("express");
const { getSalesHandler } = require("../controllers/Controller");

const router = express.Router();

router.get("/", getSalesHandler);

module.exports = router;
