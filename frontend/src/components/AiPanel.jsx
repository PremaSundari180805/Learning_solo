import { useState } from "react";

function AiPanel({ item }) {

    const [explanation, setExplanation] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    async function getAIExplanation() {

        setLoading(true);

        try {

            const response = await fetch(
                "https://kaartech-backend.onrender.com/api/ai/recommend",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        materialId:
                            item.materialId
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {

                setExplanation(
                    "AI request failed: " +
                    (data.reason || data.message)
                );

            } else {

                setExplanation(
                    data.explanation
                );
            }

        } catch (error) {

            setExplanation(
                "Unable to reach the AI service."
            );

        }

        setLoading(false);
    }

    return (
        <div className="ai-panel">

            <h2>AI Recommendation</h2>

            <h3>
                {item.materialName}
            </h3>

            <p>
                <strong>
                    Classification:
                </strong>{" "}
                {item.classification}
            </p>

            <p>
                <strong>
                    Recommended Action:
                </strong>{" "}
                {item.action}
            </p>

            <p>
                <strong>
                    Inventory Value:
                </strong>{" "}
                ₹{item.value.toLocaleString()}
            </p>

            <button
                onClick={getAIExplanation}
                disabled={loading}
            >
                {loading
                    ? "Analyzing..."
                    : "Get AI Explanation"}
            </button>

            {explanation && (
                <div className="explanation">

                    <h3>AI Analysis</h3>

                    <p>
                        {explanation}
                    </p>

                </div>
            )}

        </div>
    );
}

export default AiPanel;