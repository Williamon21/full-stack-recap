const mongoose = require('mongoose')
// Set up a new Schema
const coffeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    size: String,
    description: String,
    coffeeImage: String
})

// Turn that Schema into a model (so we can do CRUD)
const Coffee = mongoose.model('Coffee', coffeeSchema)

// export our model
module.exports = Coffee