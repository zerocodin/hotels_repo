const express = require("express");
const router = express.Router();
const MenuItem = require("../models/Menu");

router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const newMenu = new MenuItem(data);
    const response = await newMenu.save();

    console.log("data saved");
    res.status(200).json(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internar Server error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const data = await MenuItem.find();
    console.log("data fetched");
    res.status(200).json(data);
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal Server problem" });
  }
});

router.get("/:menuType", async (req, res) => {
  try {
    const menuType = req.params.menuType;
    if (menuType == "spicy" ||menuType == "sweet" ||menuType == "sore") {
      const responce = await MenuItem.find({ work: menuType });
      console.log("response fetched");
      res.status(200).json(responce);
    } else {
      res.status(404).json({ error: "Invalid work type" });
    }
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//demo comment for learing commit

module.exports = router;