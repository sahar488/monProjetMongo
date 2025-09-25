const mongoose = require("mongoose")

const contactSchema = mongoose.Schema({
    fullName: {
        type: String
    },
    email: {
        type: String
    },
    phoneNumber: {
        type: Number
    },
    birthDate: {
        type: Number
    }
})

const Contacts = mongoose.model("contact", contactSchema)
module.exports = Contacts