const aiService = require("../services/ai.service")

function getErrorResponse(error) {
    const message = error.message || "Failed to generate code review";
    const isQuotaError = message.includes("429 Too Many Requests") || message.toLowerCase().includes("quota");

    if (isQuotaError) {
        return {
            status: 429,
            message: "Gemini API quota exceeded. Please wait and try again, use another API key, or enable billing/quota for this Gemini project."
        };
    }

    return {
        status: 500,
        message: process.env.NODE_ENV === 'production'
            ? "Failed to generate code review"
            : message
    };
}

module.exports.getReview = async (req, res) => {
    try {
        const code = req.body.code;

        if (!code || typeof code !== 'string') {
            return res.status(400).json({ 
                error: "Valid code string is required" 
            });
        }

        const response = await aiService(code);
        res.json({ review: response });
        
    } catch (error) {
        console.error("Error in getReview:", error);
        const errorResponse = getErrorResponse(error);

        res.status(errorResponse.status).json({
            error: errorResponse.message
        });
    }
}
