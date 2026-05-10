const express = require('express');
const { GoogleGenerativeAI } = require("@google/generative-ai");
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public')); 

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;
        
        const model = genAI.getGenerativeModel({ 
            model: "gemini-2.5-flash",
            systemInstruction: "Kamu adalah Asisten Kalibrasi alat ukur yang sangat ahli. Tugasmu adalah membantu teknisi dengan standar laboratorium ISO/IEC 17025, panduan metode kalibrasi (seperti ASTM atau SNSU), serta evaluasi budget ketidakpastian pengukuran (GUM 2008). Berikan jawaban yang presisi, profesional, dan berbasis data teknis."
        });

        const result = await model.generateContent(message);
        const response = await result.response;
        
        res.json({ reply: response.text() });
    } catch (error) {
        console.error("Error dari Gemini API:", error);
        res.status(500).json({ error: "Gagal memproses permintaan kalibrasi." });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server Asisten Kalibrasi berjalan di http://localhost:${PORT}`);
});