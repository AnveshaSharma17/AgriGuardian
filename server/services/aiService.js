const axios = require('axios');

const LOVABLE_AI_GATEWAY_URL = 'https://ai.gateway.lovable.dev/v1/chat/completions';
const AI_MODEL = 'google/gemini-2.5-flash';

/**
 * Call Lovable AI Gateway with system prompt and user message
 * @param {string} systemPrompt - The system instruction
 * @param {string|Array} userContent - User message (string or array with image)
 * @returns {Promise<object>} - AI response
 */
async function callAI(systemPrompt, userContent) {
    const apiKey = process.env.LOVABLE_API_KEY;

    if (!apiKey) {
        throw new Error('LOVABLE_API_KEY is not configured');
    }

    try {
        const response = await axios.post(
            LOVABLE_AI_GATEWAY_URL,
            {
                model: AI_MODEL,
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userContent }
                ]
            },
            {
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        return response.data;
    } catch (error) {
        // Handle specific error codes
        if (error.response) {
            const status = error.response.status;

            if (status === 429) {
                throw new Error('Rate limit exceeded. Please try again later.');
            }
            if (status === 402) {
                throw new Error('AI credits exhausted. Please add credits.');
            }

            console.error('AI Gateway error:', status, error.response.data);
            throw new Error(`AI gateway error: ${status}`);
        }

        throw error;
    }
}

/**
 * Parse AI response from JSON or plain text
 * @param {string} aiResponse - Raw AI response
 * @returns {object} - Parsed response object
 */
function parseAIResponse(aiResponse) {
    try {
        // Extract JSON from markdown code blocks if present
        const jsonMatch = aiResponse.match(/```json\n?([\s\S]*?)\n?```/) ||
            aiResponse.match(/```\n?([\s\S]*?)\n?```/);
        const jsonStr = jsonMatch ? jsonMatch[1] : aiResponse;

        return JSON.parse(jsonStr);
    } catch (error) {
        // Fallback to plain text
        return {
            reply: aiResponse,
            error: 'Could not parse structured response'
        };
    }
}

module.exports = {
    callAI,
    parseAIResponse
};
