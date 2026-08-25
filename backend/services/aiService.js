const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL =
    process.env.GEMINI_MODEL || "gemini-3.6-flash";

async function getRecommendation(item) {

    const prompt = `
You are a supply chain analyst reviewing slow-moving and obsolete (SLOB) inventory.

Analyze ONLY the single inventory record below. Do not invent any information.

Material: ${item.materialName} (ID: ${item.materialId})
Days without any movement: ${item.noMovementDays}
Current demand: ${item.demand}
Inventory value tied up: ${item.value}
Classification: ${item.classification}
Recommended action: ${item.action}

Write an analysis that is SPECIFIC to this exact material — a different material with different numbers must get a different answer.

1. Risk assessment: Use THIS record's actual numbers (${item.noMovementDays} days idle, demand of ${item.demand}, value of ${item.value}) to explain what makes this specific situation risky or healthy.

2. Action justification: Explain why "${item.action}" is the right call for THIS material given it is classified "${item.classification}". Consider what that classification means:
   - NORMAL/KEEP: stock is fresh and moving; explain why holding is fine and what to keep watching.
   - SLOW_MOVING/DISCOUNT: stock is aging but still has demand; explain how discounting can recover cash before it becomes obsolete.
   - SLOW_MOVING/RETURN: aging stock with zero demand; explain why returning to supplier beats discounting.
   - OBSOLETE/WRITE_OFF: long-idle stock with no demand; explain why carrying it only adds holding cost and risk.

3. Manager checklist: Give 2-3 concrete checks the manager should do before executing ${item.action} on THIS material (e.g., verify warehouse records, check for pending orders, confirm supplier return terms).

Rules:
- Every sentence must reference this material's data or situation. No generic filler.
- Do not invent information.
- Keep the whole answer under 120 words.
`;

    const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": GEMINI_API_KEY
            },

            body: JSON.stringify({
                contents: [
                    {
                        parts: [{ text: prompt }]
                    }
                ],
                generationConfig: {
                    temperature: 0.6
                }
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {

        throw new Error(
            data.error?.message ||
                "Gemini API request failed"
        );
    }

    const text =
        data.candidates?.[0]?.content?.parts
            ?.map((part) => part.text)
            .filter(Boolean)
            .join("") ?? "";

    if (!text) {

        throw new Error(
            "Gemini returned an empty response"
        );
    }

    return text;
}

module.exports = {
    getRecommendation
};