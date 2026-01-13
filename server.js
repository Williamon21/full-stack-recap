// Bring in express so we can set up a new Express Application
const express = require("express");
// set up an express app
const app = express();
const coffeeController = require("./controllers/coffee") 
const methodOverride = require('method-override')

// Middlewares
// require DB connection
require('./db/connection')
// Add a middle to allow json
// this on adds json data into the req.body
app.use(express.json())
// Add in a middleware to allow form data (from a html page)
// This adds the form data into the req.body variable
app.use(express.urlencoded({extended: true}))
// add in static / public setup
app.use(express.static('public'))
app.use(methodOverride('_method'))

// Routes
app.get('/', (req, res) => {
    // render the home.ejs template
    res.render('home.ejs')
})
// attach coffee routes to our app
app.use(coffeeController)

app.listen(3000, () => console.log("Coffee Time on port 3000"));
