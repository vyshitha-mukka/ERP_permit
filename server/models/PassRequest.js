const mongoose = require("mongoose");

const passSchema = new mongoose.Schema(

  {

    name: {
      type: String
    },

    rollNumber: {
      type: String
    },

    branch: {
      type: String
    },

    section: {
      type: String
    },

    attendance: {
      type: String
    },

    outgoingDate: {
      type: String
    },

    incomingDate: {
      type: String
    },

    parentPhone: {
      type: String
    },

    reason: {
      type: String
    },

    days: {
      type: String
    },
    passType: {
  type: String
},
    status: {

      type: String,

      default: "Pending at HOD"

    }

  },

  {

    timestamps: true

  }

);

module.exports = mongoose.model(
  "PassRequest",
  passSchema
);