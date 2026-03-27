import express from 'express';

const app = express();
const PORT = 3001;

app.get('/info', (req, res) => {
    res.json({
        service: 'info-service',
        status: 'ok',
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`Info service running on http://localhost:${PORT}`);
});
