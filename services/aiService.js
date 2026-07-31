const { GoogleGenerativeAI } = require("@google/generative-ai");


const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
);


const generateAIContent = async (content) => {

    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-3.6-flash' });


        const prompt = `
        Analyze the following note.

        Return only JSON format:
        {
            "summary": "short summary",
            "tags": ["tag1", "tag2", "tag3"]
        }

        Note:
        ${content}
        `;

        const result = await model.generateContent(prompt);

        const response = await result.response;
        const text = response.text();
        
        const aiData = JSON.parse(text);

        return aiData;

    } catch (error) {

        console.log(error);

        return {
            summary: "No summary generated",
            tags: []
        };

    }

};


module.exports = {
    generateAIContent
};