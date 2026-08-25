const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

const stockFile = path.join(__dirname, "../data/stock.csv");
const demandFile = path.join(__dirname, "../data/demand.csv");

function readCsv(filePath) {
    return new Promise((resolve, reject) => {
        const results = [];

        fs.createReadStream(filePath)
            .pipe(csv())
            .on("data", (data) => results.push(data))
            .on("end", () => resolve(results))
            .on("error", reject);
    });
}

function calculateAge(lastMovement) {
    const today = new Date();
    const movementDate = new Date(lastMovement);

    const difference =
        today.getTime() - movementDate.getTime();

    return Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );
}

function classify(age, demand) {

    if (age <= 90) {
        return "NORMAL";
    }

    if (age <= 180) {
        return "SLOW_MOVING";
    }

    if (age > 180 && demand === 0) {
        return "OBSOLETE";
    }

    return "SLOW_MOVING";
}

function recommendAction(classification, demand) {

    if (classification === "NORMAL") {
        return "KEEP";
    }

    if (
        classification === "SLOW_MOVING" &&
        demand > 0
    ) {
        return "DISCOUNT";
    }

    if (
        classification === "SLOW_MOVING" &&
        demand === 0
    ) {
        return "RETURN";
    }

    if (classification === "OBSOLETE") {
        return "WRITE_OFF";
    }

    return "REVIEW";
}

async function analyzeInventory() {

    const stock = await readCsv(stockFile);
    const demand = await readCsv(demandFile);

    const results = [];

    for (const item of stock) {

        const stockValue = Number(item.value);

        if (stockValue < 0) {
            continue;
        }

        const movementDate = new Date(
            item.last_movement
        );

        if (isNaN(movementDate.getTime())) {
            continue;
        }

        const demandItem = demand.find(
            (d) =>
                d.material_id === item.material_id
        );

        const demandValue = demandItem
            ? Number(demandItem.demand)
            : 0;

        const age = calculateAge(
            item.last_movement
        );

        const classification =
            classify(age, demandValue);

        const action =
            recommendAction(
                classification,
                demandValue
            );

        results.push({
            materialId: item.material_id,
            materialName: item.material_name,
            lastMovement: item.last_movement,
            noMovementDays: age,
            demand: demandValue,
            value: stockValue,
            classification,
            action
        });
    }

    return results;
}

async function getKpis() {

    const results = await analyzeInventory();

    let totalInventoryValue = 0;
    let slobValue = 0;
    let writeOffExposure = 0;
    let slobItems = 0;

    for (const item of results) {

        totalInventoryValue += item.value;

        if (item.classification !== "NORMAL") {
            slobValue += item.value;
            slobItems++;
        }

        if (item.action === "WRITE_OFF") {
            writeOffExposure += item.value;
        }
    }

    return {
        totalInventoryValue,
        slobValue,
        slobItems,
        writeOffExposure
    };
}

module.exports = {
    analyzeInventory,
    getKpis
};