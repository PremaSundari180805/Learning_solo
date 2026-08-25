const express = require("express");

const {
    analyzeInventory
} = require("../services/slobService");

const {
    getRecommendation
} = require("../services/aiService");

const router = express.Router();

router.post("/recommend", async (req, res) => {

    try {

        const { materialId } = req.body;

        if (!materialId) {

            return res.status(400).json({
                message: "materialId is required"
            });
        }

        const inventory =
            await analyzeInventory();

        const item = inventory.find(
            (item) =>
                item.materialId === materialId
        );

        if (!item) {

            return res.status(404).json({
                message: "Material not found"
            });
        }

        const explanation =
            await getRecommendation(item);

        res.json({
            materialId: item.materialId,
            materialName: item.materialName,
            classification: item.classification,
            action: item.action,
            explanation
        });

    } catch (error) {

        console.error(
            "AI recommendation failed:",
            error.status || "",
            error.message
        );

        res.status(500).json({
            message: "AI recommendation failed",
            reason: error.message
        });
    }
});

module.exports = router;