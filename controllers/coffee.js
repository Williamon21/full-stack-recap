// express router - Attach routes in a different file
const express = require("express");
const router = express.Router();
const Coffee = require("../models/coffee");

// I.N.D.U.C.E.S
// Index
router.get("/coffees", async (req, res) => {
  // Get back all the coffees from the database
  // Finds all the coffees in the db
  const allCoffees = await Coffee.find();
  // res.send(allCoffees)
  res.render("index.ejs", { allCoffees });
});

// New
router.get("/coffees/new", (req, res) => {
  //sends back the new coffee form
  res.render("new.ejs");
});

// Delete
router.delete("/coffees/:id", async (req, res) => {
  await Coffee.findByIdAndDelete(req.params.id);
  res.redirect("/coffees");
});

// Update
router.put('/coffees/:id', async (req, res)=>{
    await Coffee.findByIdAndUpdate(req.params.id, req.body)
    res.redirect(`/coffees/${req.params.id}`)
})

// Create
router.post("/coffees", async (req, res) => {
  // req.body will hold any data that was submitted from the form
  const newCoffee = await Coffee.create(req.body);
  // res.send(newCoffee)
  // direct the user to another / different url
  res.redirect("/coffees");
});

// // EDIT
router.get('/coffees/:id/edit', async (req, res) => {
    const coffee = await Coffee.findById(req.params.id)

    res.render("edit.ejs", { coffee })

})

//SEED
//add play data to the database
router.get("/coffees/seed", async (req, res) => {
  const coffees = [
    {
      name: "Vanilla Bean",
      size: "Large",
      description: "A blended drink",
      coffeeImage:
        "https://cloudassets.starbucks.com/is/image/sbuxcorp/VanillaBeanCremeFrappuccino?impolicy=1by1_wide_topcrop_630&crop=180,360,1440,1440&wid=630&hei=630&qlt=85",
    },
    {
      name: "Caramel Macchiato",
      size: "Medium",
      description:
        "Espresso with steamed milk, vanilla syrup, and caramel drizzle",
      coffeeImage:
        "https://cloudassets.starbucks.com/is/image/sbuxcorp/CaramelMacchiato?impolicy=1by1_wide_topcrop_630&wid=630&hei=630&qlt=85",
    },
    {
      name: "Caffè Latte",
      size: "Large",
      description: "Rich espresso with steamed milk and light foam",
      coffeeImage:
        "https://cloudassets.starbucks.com/is/image/sbuxcorp/CaffeLatte?impolicy=1by1_wide_topcrop_630&wid=630&hei=630&qlt=85",
    },
    {
      name: "Cappuccino",
      size: "Small",
      description: "Espresso with steamed milk and thick foam",
      coffeeImage:
        "https://cloudassets.starbucks.com/is/image/sbuxcorp/Cappuccino?impolicy=1by1_wide_topcrop_630&wid=630&hei=630&qlt=85",
    },
    {
      name: "Mocha",
      size: "Medium",
      description:
        "Espresso with chocolate syrup, steamed milk, and whipped cream",
      coffeeImage:
        "https://cloudassets.starbucks.com/is/image/sbuxcorp/CaffeMocha?impolicy=1by1_wide_topcrop_630&wid=630&hei=630&qlt=85",
    },
    {
      name: "White Chocolate Mocha",
      size: "Large",
      description: "Espresso with white chocolate sauce and steamed milk",
      coffeeImage:
        "https://cloudassets.starbucks.com/is/image/sbuxcorp/WhiteChocolateMocha?impolicy=1by1_wide_topcrop_630&wid=630&hei=630&qlt=85",
    },
    {
      name: "Americano",
      size: "Medium",
      description: "Espresso shots topped with hot water",
      coffeeImage:
        "https://cloudassets.starbucks.com/is/image/sbuxcorp/CaffeAmericano?impolicy=1by1_wide_topcrop_630&wid=630&hei=630&qlt=85",
    },
    {
      name: "Cold Brew",
      size: "Large",
      description: "Slow-steeped cold brew coffee served over ice",
      coffeeImage:
        "https://cloudassets.starbucks.com/is/image/sbuxcorp/ColdBrew?impolicy=1by1_wide_topcrop_630&wid=630&hei=630&qlt=85",
    },
    {
      name: "Iced Caramel Latte",
      size: "Medium",
      description: "Iced espresso with milk and caramel syrup",
      coffeeImage:
        "https://cloudassets.starbucks.com/is/image/sbuxcorp/IcedCaramelLatte?impolicy=1by1_wide_topcrop_630&wid=630&hei=630&qlt=85",
    },
    {
      name: "Espresso",
      size: "Small",
      description: "A single shot of rich, bold espresso",
      coffeeImage:
        "https://cloudassets.starbucks.com/is/image/sbuxcorp/Espresso?impolicy=1by1_wide_topcrop_630&wid=630&hei=630&qlt=85",
    },
  ];

  // some seed routes also clear the database
    await Coffee.deleteMany()
  await Coffee.create(coffees);

  res.redirect("/coffees");
});

//Show /coffees/:id
router.get("/coffees/:id", async (req, res) => {
  // get coffee back from the db using the param id
  const coffee = await Coffee.findById(req.params.id);
  // send back ta coffee and the coffee show page
  res.render("show.ejs", { coffee });
});

// make this available in server.js
module.exports = router;
