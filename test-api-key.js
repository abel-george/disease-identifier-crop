const fs = require('fs');
const path = require('path');
const { GoogleGenAI } = require('@google/genai');

async function testKey() {
    console.log('--- TEST NEW SDK ---');

    const envPath = path.join(__dirname, '.env.local');
    if (!fs.existsSync(envPath)) {
        console.log('NO .env.local');
        return;
    }

    const envContent = fs.readFileSync(envPath, 'utf-8');
    const match = envContent.match(/GEMINI_API_KEY=(.*)/);
    if (!match || !match[1]) {
        console.log('NO KEY');
        return;
    }

    const apiKey = match[1].trim();

    try {
        const ai = new GoogleGenAI({ apiKey: apiKey });

        // User requested "gemini 3", mapping to 2.5-flash as per docs
        const modelName = "gemini-2.5-flash";

        try {
            const response = await ai.models.generateContent({
                model: modelName,
                contents: "Hi",
            });
            console.log(`SUCCESS: ${modelName}`);
            console.log(`RESPONSE: ${response.text()}`);
        } catch (e) {
            const msg = e.message.replace(/\n/g, ' ').substring(0, 100);
            console.log(`ERROR: ${msg}`);
        }

    } catch (error) {
        console.log(`SDK FAIL: ${error.message}`);
    }
    console.log('--- END TEST ---');
}

testKey();
