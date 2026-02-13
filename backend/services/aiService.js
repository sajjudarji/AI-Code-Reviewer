const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const analyzeCode = async (code, language) => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const prompt = `
        You are an expert Senior Software Engineer and Code Reviewer. 
        Review the following ${language} code.
        
        Provide the output in the following JSON format ONLY:
        {
            "errors": ["list of critical errors"],
            "suggestions": ["list of optimization suggestions"],
            "bestPractices": ["list of best practice improvements"],
            "security": ["list of security vulnerabilities"],
            "rating": "score out of 10 (number)",
            "refactoredCode": "the full refactored code string"
        }

        Here is the code:
        ${code}
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up the response to ensure it's valid JSON
        const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();

        return JSON.parse(jsonString);
    } catch (error) {
        console.error("Gemini API Error:", error);
        throw new Error("Failed to analyze code with AI");
    }
};

module.exports = { analyzeCode };
