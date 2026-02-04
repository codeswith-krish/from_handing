const mongoose = require("mongoose");

const admissionSchema = new mongoose.Schema({
    first_name: String,
    last_name: String,
    date_of_birth: String,
    gender: String,
    phone_number: String,
    Email: String,
    resident_address: {
        street1: String,
        street2: String,
        city: String,
        pincode: String,
        state: String
    },
    permanent_address: {
        street1: String,
        street2: String,
        city: String,
        pincode: String,
        state: String
    }
});

module.exports = mongoose.model("Admission", admissionSchema);
