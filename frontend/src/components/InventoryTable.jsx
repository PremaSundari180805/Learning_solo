function InventoryTable({
    inventory,
    onSelect
}) {

    return (
        <div className="table-container">

            <h2>Inventory Risk Analysis</h2>

            <table>

                <thead>
                    <tr>
                        <th>Material</th>
                        <th>Age</th>
                        <th>Demand</th>
                        <th>Value</th>
                        <th>Status</th>
                        <th>Action</th>
                        <th>AI</th>
                    </tr>
                </thead>

                <tbody>

                    {inventory.map((item) => (

                        <tr key={item.materialId}>

                            <td>
                                {item.materialName}
                            </td>

                            <td>
                                {item.noMovementDays} days
                            </td>

                            <td>
                                {item.demand}
                            </td>

                            <td>
                                ₹{item.value.toLocaleString()}
                            </td>

                            <td>
                                <span
                                    className={
                                        item.classification
                                    }
                                >
                                    {item.classification}
                                </span>
                            </td>

                            <td>
                                <strong>
                                    {item.action}
                                </strong>
                            </td>

                            <td>

                                <button
                                    onClick={() =>
                                        onSelect(item)
                                    }
                                >
                                    Explain
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default InventoryTable;

