const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false } 
});

app.get('/', (req, res) => {
    res.send('Hello World! PRYMS Backend is officially running!');
});


app.get('/test-db', async (req, res) => {
    try {

        const result = await pool.query('SELECT NOW();');
        res.json({
            success: true,
            message: "Database connection successful!",
            time: result.rows[0].now
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: err.message });
    }
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});