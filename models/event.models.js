const mongoose = require("mongoose");

const speakerSchema = new mongoose.Schema({
  name: String,
  designation: String,
  image: String,
});

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  hostedBy: {
    type: String,
    required: true,
  },

  eventType: {
    type: String,
    required: true,
  },
  eventDate: String,
  eventTime: String,
  venue: String,
  address: String,
  price: String,
  dressCode: String,
  ageRestriction: String,
  description: String,
  eventImage: String,
  tags: [String],
  speakers: [speakerSchema],
});

module.exports = mongoose.model("Event", eventSchema);