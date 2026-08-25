import { useEffect, useState } from "react";

import KpiCards from "./components/KpiCards";
import InventoryTable from "./components/InventoryTable";
import AiPanel from "./components/AiPanel";

import "./App.css";

function App() {

    const [inventory, setInventory] =
        useState([]);

    const [kpis, setKpis] =
        useState(null);

    const [selectedItem, setSelectedItem] =
        useState(null);

    useEffect(() => {

        fetch(
            "https://kaartech-backend.onrender.com/api/inventory"
        )
            .then((response) => response.json())
            .then((data) => {
                setInventory(data);
            })
            .catch((error) => {
                console.log(
                    "Inventory error:",
                    error
                );
            });

        fetch(
            "https://kaartech-backend.onrender.com/api/inventory/kpis"
        )
            .then((response) => response.json())
            .then((data) => {
                setKpis(data);
            })
            .catch((error) => {
                console.log(
                    "KPI error:",
                    error
                );
            });

    }, []);

    return (
        <div className="app">

            <header>

                <h1>
                    SLOB Control Tower
                </h1>

                <p>
                    Slow-moving & Obsolete Inventory
                </p>

            </header>

            {kpis && (
                <KpiCards
                    kpis={kpis}
                />
            )}

            <InventoryTable
                inventory={inventory}
                onSelect={setSelectedItem}
            />

            {selectedItem && (
                <AiPanel
                    key={selectedItem.materialId}
                    item={selectedItem}
                />
            )}

        </div>
    );
}

export default App;