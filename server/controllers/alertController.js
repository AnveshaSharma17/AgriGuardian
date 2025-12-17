const Alert = require('../models/Alert');

// GET /api/alerts
exports.getAlerts = async (req, res) => {
    try {
        const { crop_id, location, risk_level } = req.query;

        const query = { is_active: true };

        if (crop_id) query.crop_id = crop_id;
        if (location) query.location = new RegExp(location, 'i'); // Case-insensitive search
        if (risk_level) query.risk_level = risk_level;

        const alerts = await Alert.find(query)
            .populate('crop_id', 'name name_hi')
            .sort({ created_at: -1 })
            .limit(20);

        res.json(alerts);
    } catch (error) {
        console.error('Get alerts error:', error);
        res.status(500).json({ error: error.message });
    }
};
