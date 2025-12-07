const { getSales } = require("../services/Service");

async function getSalesHandler(req, res) {
  try {
    const result = await getSales(req.query);
    res.json(result);
  } catch (err) {
    console.error("Error in getSalesHandler:", err);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = {
  getSalesHandler,
};
