var express = require('express');
var router = express.Router();

// ข้อมูลจำลอง Coffee Shop
const CoffeeShop = [
    {
        name: "Graph Cafe",
        province: "เชียงใหม่",
        district: "เมืองเชียงใหม่"
    },
    {
        name: "Ristr8to Coffee",
        province: "เชียงใหม่",
        district: "เมืองเชียงใหม่"
    },
    {
        name: "The Little Prince Café Bangkok",
        province: "กรุงเทพมหานคร",
        district: "เขตสาทร"
    },
    {
        name: "Ryoku Cafe",
        province: "กรุงเทพมหานคร",
        district: "เขตวัฒนา"
    },
    {
        name: "Harudot Chonburi by Nana Coffee Roaster",
        province: "ชลบุรี",
        district: "เมืองชลบุรี"
    },
    {
        name: "Carp cafe'sriracha",
        province: "ชลบุรี",
        district: "ศรีราชา"
    },
    {
        name: "Refill Coffee",
        province: "ขอนแก่น",
        district: "เมืองขอนแก่น"
    },
    {
        name: "Godfather Coffee - II Khonkaen",
        province: "ขอนแก่น",
        district: "เมืองขอนแก่น"
    },
    {
        name: "Campus Coffee Roaster",
        province: "ภูเก็ต",
        district: "เมืองภูเก็ต"
    },
    {
        name: "The Feelsion Cafe",
        province: "ภูเก็ต",
        district: "เมืองภูเก็ต"
    }
];

router.get('/', function (req, res, next) {
    res.status(200).json({
        message: "Coffee shops data retrieved successfully",
        data: CoffeeShop,
        total: CoffeeShop.length
    });
});


router.get('/name', function (req, res, next) {
    res.status(200).json({
        name: 'Coffee Shop',
        city: 'Khon Kaen',
    });
});

// POST /shops/name - ไม่ต้อง login
router.post('/name', function (req, res) {
    try {
        let body = req.body;

        if (!body.name || !body.city) {
            throw new Error('Name and city are required');
        }

        res.status(200).json({
            name: req.body.name,
            city: req.body.city,
        })

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

module.exports = router;