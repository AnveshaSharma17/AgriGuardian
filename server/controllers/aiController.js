const { callAI, parseAIResponse } = require('../services/aiService');
const Crop = require('../models/Crop');
const Pest = require('../models/Pest');
const Advisory = require('../models/Advisory');
const AILog = require('../models/AILog');

// POST /api/ai/chat
exports.chat = async (req, res) => {
    try {
        const { message, context } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        // Fetch relevant pest data for RAG (Retrieval Augmented Generation)
        let pestContext = '';
        if (context?.crop) {
            const cropData = await Crop.findOne({
                name: new RegExp(context.crop, 'i')
            }).select('id name name_hi');

            if (cropData) {
                const pests = await Pest.find({ crop_id: cropData._id })
                    .select('name name_hi symptoms symptoms_hi damage damage_hi')
                    .populate({
                        path: 'crop_id',
                        select: 'name name_hi'
                    })
                    .lean();

                // Get advisories for these pests
                const pestIds = pests.map(p => p._id);
                const advisories = await Advisory.find({ pest_id: { $in: pestIds } })
                    .select('pest_id prevention prevention_hi mechanical mechanical_hi biological biological_hi chemical chemical_hi safety safety_hi')
                    .lean();

                // Merge advisories with pests
                const pestsWithAdvisories = pests.map(pest => {
                    const advisory = advisories.find(a => a.pest_id.toString() === pest._id.toString());
                    return { ...pest, advisories: advisory };
                });

                if (pestsWithAdvisories.length > 0) {
                    pestContext = `\n\nRelevant pest database for ${cropData.name}:\n${JSON.stringify(pestsWithAdvisories, null, 2)}`;
                }
            }
        }

        const language = context?.language === 'hi' ? 'Hindi' : 'English';

        const systemPrompt = `You are KrishiRakshak AI, an expert agricultural pest management advisor for Indian farmers.

IMPORTANT RULES:
1. Always respond in ${language}.
2. If the farmer hasn't mentioned their crop or symptoms, ASK clarifying questions first.
3. ALWAYS follow IPM (Integrated Pest Management) sequence:
   - First: Prevention strategies
   - Second: Mechanical/physical methods
   - Third: Biological control
   - LAST RESORT: Chemical pesticides (with safety warnings)
4. Include safety warnings for any chemical recommendations.
5. Be concise but thorough. Use simple language farmers can understand.
6. If you're not sure about something, say so. Don't hallucinate.
7. Consider the farmer's location (${context?.location || 'Punjab, India'}) and crop stage (${context?.cropStage || 'unknown'}).

${pestContext}

Recent spray history: ${JSON.stringify(context?.recentSprays || [])}

Format your response as JSON with these fields:
{
  "reply": "Your farmer-friendly answer in ${language}",
  "likelyPests": [{"name": "pest name", "confidence": 0.8}],
  "actions": ["action 1", "action 2"],
  "warnings": ["safety warning 1"],
  "followUpQuestions": ["question if needed"]
}`;

        // Call AI
        const aiData = await callAI(systemPrompt, message);
        const aiResponseText = aiData.choices?.[0]?.message?.content;

        // Parse response
        let parsedResponse;
        try {
            parsedResponse = parseAIResponse(aiResponseText);
        } catch (error) {
            parsedResponse = {
                reply: aiResponseText || 'I apologize, I could not process that request.',
                likelyPests: [],
                actions: [],
                warnings: [],
                followUpQuestions: []
            };
        }

        // Log AI interaction
        if (req.userId) {
            await AILog.create({
                user_id: req.userId,
                type: 'chat',
                input_summary: message.substring(0, 200),
                output_summary: parsedResponse.reply?.substring(0, 200)
            });
        }

        res.json(parsedResponse);
    } catch (error) {
        console.error('AI Chat error:', error);
        res.status(500).json({ error: error.message });
    }
};

// POST /api/ai/identify-image
exports.identifyImage = async (req, res) => {
    try {
        const { image, crop, language } = req.body;

        if (!image) {
            return res.status(400).json({ error: 'Image is required' });
        }

        // Fetch all pests for context (limit to reasonable number)
        const pests = await Pest.find()
            .select('name name_hi symptoms symptoms_hi tags')
            .populate('crop_id', 'name')
            .limit(50)
            .lean();

        const pestNames = pests.map(p => p.name).join(', ');
        const lang = language === 'hi' ? 'Hindi' : 'English';

        const systemPrompt = `You are an expert agricultural entomologist specializing in identifying insect pests in Indian crops.

Available pests in our database: ${pestNames}

Analyze the provided image and identify likely insect pest(s) affecting the crop/plant.

IMPORTANT:
1. Only identify pests that are visible or whose damage symptoms are clearly visible.
2. Provide confidence scores based on how certain you are.
3. List the top 3 most likely pests.
4. Include follow-up questions to confirm the identification.
5. Respond in ${lang}.

Respond in JSON format:
{
  "predictions": [
    {"name": "pest name in English", "nameHi": "pest name in Hindi", "confidence": 0.8, "symptoms": ["symptom 1", "symptom 2"]},
    {"name": "pest 2", "nameHi": "pest 2 hi", "confidence": 0.5, "symptoms": []}
  ],
  "observedSymptoms": ["what you see in the image"],
  "followUpQuestions": ["Do you see sticky honeydew?", "Are leaves curling?"],
  "cropDetected": "crop name if visible"
}`;

        const userContent = [
            { type: 'text', text: `Identify the pest in this ${crop || 'crop'} image.` },
            { type: 'image_url', image_url: { url: image } }
        ];

        // Call AI
        const aiData = await callAI(systemPrompt, userContent);
        const aiResponseText = aiData.choices?.[0]?.message?.content;

        // Parse response
        let parsedResponse;
        try {
            parsedResponse = parseAIResponse(aiResponseText);
        } catch (error) {
            parsedResponse = {
                predictions: [],
                observedSymptoms: [],
                followUpQuestions: [],
                error: 'Could not parse AI response'
            };
        }

        // Log AI interaction
        if (req.userId) {
            await AILog.create({
                user_id: req.userId,
                type: 'image',
                input_summary: `Image analysis for ${crop || 'unknown crop'}`,
                output_summary: JSON.stringify(parsedResponse.predictions?.slice(0, 3))
            });
        }

        res.json(parsedResponse);
    } catch (error) {
        console.error('AI Identify Image error:', error);
        res.status(500).json({ error: error.message });
    }
};

// POST /api/ai/symptom-check
exports.symptomCheck = async (req, res) => {
    try {
        const { crop, symptoms, severity, language } = req.body;

        if (!crop || !symptoms || !Array.isArray(symptoms)) {
            return res.status(400).json({ error: 'Crop and symptoms array are required' });
        }

        // Fetch pests for the specified crop
        const cropData = await Crop.findOne({
            name: new RegExp(crop, 'i')
        }).select('id name');

        let pestContext = '';
        if (cropData) {
            const pests = await Pest.find({ crop_id: cropData._id })
                .select('name name_hi symptoms symptoms_hi damage damage_hi season tags')
                .lean();

            // Get advisories
            const pestIds = pests.map(p => p._id);
            const advisories = await Advisory.find({ pest_id: { $in: pestIds } })
                .select('pest_id prevention mechanical biological chemical safety')
                .lean();

            // Merge
            const pestsWithAdvisories = pests.map(pest => {
                const advisory = advisories.find(a => a.pest_id.toString() === pest._id.toString());
                return { ...pest, advisories: advisory };
            });

            pestContext = JSON.stringify(pestsWithAdvisories, null, 2);
        }

        const lang = language === 'hi' ? 'Hindi' : 'English';

        const systemPrompt = `You are an expert agricultural entomologist. Based on the symptoms described, identify the most likely pests.

Crop: ${crop}
Symptoms reported: ${symptoms.join(', ')}
Severity: ${severity || 'unknown'}

Pest database for this crop:
${pestContext}

IMPORTANT:
1. Match the symptoms to pests in the database.
2. Rank pests by how well their symptoms match.
3. Provide confidence scores.
4. Recommend immediate actions following IPM sequence.
5. Respond in ${lang}.

Respond in JSON format:
{
  "rankedPests": [
    {"name": "pest name", "nameHi": "Hindi name", "confidence": 0.9, "matchingSymptoms": ["symptom1", "symptom2"]},
    {"name": "pest 2", "nameHi": "Hindi name", "confidence": 0.6, "matchingSymptoms": []}
  ],
  "recommendedActions": [
    {"type": "prevention", "action": "action description"},
    {"type": "mechanical", "action": "action description"},
    {"type": "biological", "action": "action description"},
    {"type": "chemical", "action": "action description", "warning": "safety warning"}
  ],
  "urgency": "high|medium|low",
  "additionalNotes": "any other advice"
}`;

        // Call AI
        const aiData = await callAI(systemPrompt, `Analyze symptoms: ${symptoms.join(', ')}`);
        const aiResponseText = aiData.choices?.[0]?.message?.content;

        // Parse response
        let parsedResponse;
        try {
            parsedResponse = parseAIResponse(aiResponseText);
        } catch (error) {
            parsedResponse = {
                rankedPests: [],
                recommendedActions: [],
                urgency: 'medium',
                error: 'Could not parse AI response'
            };
        }

        // Log AI interaction
        if (req.userId) {
            await AILog.create({
                user_id: req.userId,
                type: 'symptom',
                input_summary: `${crop}: ${symptoms.slice(0, 3).join(', ')}`,
                output_summary: JSON.stringify(parsedResponse.rankedPests?.slice(0, 3))
            });
        }

        res.json(parsedResponse);
    } catch (error) {
        console.error('AI Symptom Check error:', error);
        res.status(500).json({ error: error.message });
    }
};
