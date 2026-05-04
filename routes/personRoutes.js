const express = require('express')
const router = express.Router()
const Person = require("../models/Person");

router.post("/", async (req, res) => {
  try {
    const data = req.body;

    const newPerson = new Person(data);
    const responce = await newPerson.save();

    console.log("data saved");
    res.status(200).json(responce);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const data = await Person.find();
    console.log("data fetched");
    res.status(200).json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal server problem" });
  }
});

router.get("/:workType", async (req, res) => {
  try {
    const workType = req.params.workType;
    if (workType == "chef" || workType == "manager" || workType == "waiter") {
      const responce = await Person.find({ work: workType });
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

router.put('/:id', async (req, res) => {
    try {
        const personalId = req.params.id;
        const updatedPersonData = req.body;
        const response = await Person.findByIdAndUpdate(personalId, updatedPersonData, {
            new: true,
            runValidators: true,
        })

        if (!response) {
            return res.status(404).json({error:'Person not fouond'})
        }

        console.log('data Updated')
        res.status(200).json(response)

    } catch (error) {
        console.log(error)
        res.status(500).json({error:'System fault'})
    }
})


router.delete('/:id', async (req, res) => {
    try {
        const personalId = req.params.id;
        const response = await Person.findByIdAndDelete(personalId)

        if (!response) {
          return res.status(404).json({ error: "Person not fouond" });
        }

        console.log("data deleted");
        res.status(200).json({message: 'person deleted successed'});

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "System fault" });
    }
})

module.exports = router;