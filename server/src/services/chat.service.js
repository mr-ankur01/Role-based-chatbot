const ChatMessage = require('../models/chatMessage.model');


const sendMessage = async (userId, messageContent) => {
    // 1. Save User Message
    const userMessage = await ChatMessage.create({
        user: userId,
        message: messageContent,
        sender: 'User',
    });

    // 2. Generate Bot Response (Mock Logic for now)
    // In a real app, this is where you'd call OpenAI or another LLM
    const botResponseContent = await generateBotResponse(messageContent);

    // 3. Save Bot Message
    const botMessage = await ChatMessage.create({
        user: userId,
        message: botResponseContent,
        sender: 'Bot',
    });

    return { userMessage, botMessage };
};


const getHistory = async (userId) => {
    return await ChatMessage.find({ user: userId }).sort({ createdAt: 1 });
};


const clearHistory = async (userId) => {
    return await ChatMessage.deleteMany({ user: userId });
};

const { GoogleGenerativeAI } = require("@google/generative-ai");
const KnowledgeBase = require("../models/knowledgeBase.model");

// Helper to generate AI response
const generateBotResponse = async (input) => {
    try {
        if (!process.env.GEMINI_API_KEY) {
            return "I am standard bot (mock). Please configure GEMINI_API_KEY to enable AI capabilities.";
        }

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });


        const kbEntries = await KnowledgeBase.find({});
        const contextText = kbEntries.map(entry => `[Content: ${entry.content}]`).join("\n");

        // 2. Construct Prompt
        const prompt = `
        You are an intelligent AI assistant for a specific organization.
        
        Using only the following Context verify if it is relevant to the user question.
        If the Context has the answer, base your response on it.
        If the Context is irrelevant or doesn't have the answer, answer generally as a helpful AI assistant.

        Context:
        ${contextText}

        User Question: ${input}
        `;

        // 3. Generate Content
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();

    } catch (error) {
        console.error("Gemini Error:", error);
        return "I'm having trouble connecting to my AI brain right now. Please try again later.";
    }
};

module.exports = {
    sendMessage,
    getHistory,
    clearHistory,
};
