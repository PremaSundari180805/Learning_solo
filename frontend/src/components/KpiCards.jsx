function KpiCards({ kpis }) {

    return (
        <div className="kpis">

            <div className="card">
                <h3>Total Inventory</h3>
                <p>
                    ₹{kpis.totalInventoryValue.toLocaleString()}
                </p>
            </div>

            <div className="card">
                <h3>SLOB Value</h3>
                <p>
                    ₹{kpis.slobValue.toLocaleString()}
                </p>
            </div>

            <div className="card">
                <h3>SLOB Items</h3>
                <p>
                    {kpis.slobItems}
                </p>
            </div>

            <div className="card">
                <h3>Write-off Exposure</h3>
                <p>
                    ₹{kpis.writeOffExposure.toLocaleString()}
                </p>
            </div>

        </div>
    );
}

export default KpiCards;