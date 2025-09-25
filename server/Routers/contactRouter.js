const express = require("express");
const router = express.Router();
const Contact = require("../Models/contactSchema");

router.post("/addContact", async (req, res) => {
  try {
    const newContact = {
      fullName: req.body.fullName,
      email: req.body.email,
      phoneNumber: req.body.phoneNumber,
      birthDate: req.body.birthDate,
    };
    await Contact.create(newContact);
    res.send({ msg: "Contact created !", newContact });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: error });
  }
});

router.get("/contactsList", async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.send({ msg: "contacts list", contacts });
  } catch (error) {
    res.status(500).json("Server error");
    console.log(error);
  }
});

router.get("/getByid/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const contact = await Contact.find({_id: id})
        res.send({msg: 'contact found', contact})
    } catch (error) {
        console.log(error)
        res.status(500).json(error)
    }
})

module.exports = router;
