const express = require("express");

const {
    analyzeInventory,
    getKpis
} = require("../services/slobService");

const router = express.Router();

router.get("/", async (req, res) => {

    try {

        const data = await analyzeInventory();

        res.json(data);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Unable to analyze inventory"
        });
    }
});

router.get("/kpis", async (req, res) => {

    try {

        const data = await getKpis();

        res.json(data);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Unable to calculate KPIs"
        });
    }
});

module.exports = router;