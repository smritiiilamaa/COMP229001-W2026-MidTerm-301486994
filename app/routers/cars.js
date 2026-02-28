// app/routers/cars.js
const express = require('express');
const router = express.Router();
const Car = require('../models/cars');  // Points to the MODEL file (cars.js in models folder)

// GET all cars
router.get('/', async (req, res) => {
    try {
        const cars = await Car.find();
        res.json(cars);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET one car by id
router.get('/:id', async (req, res) => {
    try {
        const car = await Car.findById(req.params.id);
        if (!car) {
            return res.status(404).json({ message: 'Car not found' });
        }
        res.json(car);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST add new car
router.post('/', async (req, res) => {
    const car = new Car({
        make: req.body.make,
        model: req.body.model,
        year: req.body.year,
        price: req.body.price,
        color: req.body.color,
        mileage: req.body.mileage
    });

    try {
        const newCar = await car.save();
        res.status(201).json(newCar);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// UPDATE a car by id
router.put('/:id', async (req, res) => {
    try {
        const car = await Car.findById(req.params.id);
        if (!car) {
            return res.status(404).json({ message: 'Car not found' });
        }

        car.make = req.body.make || car.make;
        car.model = req.body.model || car.model;
        car.year = req.body.year || car.year;
        car.price = req.body.price || car.price;
        car.color = req.body.color || car.color;
        car.mileage = req.body.mileage || car.mileage;

        const updatedCar = await car.save();
        res.json(updatedCar);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE a car by id
router.delete('/:id', async (req, res) => {
    try {
        const car = await Car.findById(req.params.id);
        if (!car) {
            return res.status(404).json({ message: 'Car not found' });
        }
        
        await car.deleteOne();
        res.json({ message: 'Car deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;