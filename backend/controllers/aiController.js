// controllers/aiController.js
const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Chat với AI bot
const chatWithAI = async (req, res) => {
  try {
    const { message, history } = req.body;
    const model = genAI.getGenerativeModel({ model:"models/gemini-flash-latest"});

    // Xây dựng lịch sử chat theo format của Gemini
    let chat = model.startChat({
      history: (history || []).map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      })),
    });

    const result = await chat.sendMessage(message);
    const reply = result.response.text();

    res.json({ success: true, reply: reply });
  } catch (error) {
    console.error('AI Chat error:', error);
    res.status(500).json({ success: false, message: 'Lỗi khi gọi AI, vui lòng thử lại sau' });
  }
};

// Tóm tắt đoạn chat
const summarizeChat = async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || messages.length === 0) {
      return res.status(400).json({ success: false, message: 'Không có tin nhắn để tóm tắt' });
    }

    const model = genAI.getGenerativeModel({ model: "models/gemini-flash-latest" });
    const chatContent = messages.map(msg => `${msg.senderName}: ${msg.content}`).join('\n');
    
    const prompt = `Summarize the following conversation in bullet points (3-5 points). Be concise and highlight key points. Use Vietnamese or English as the conversation language.\n\n${chatContent}`;
    
    const result = await model.generateContent(prompt);
    const summary = result.response.text();

    res.json({ success: true, summary: summary });
  } catch (error) {
    console.error('Summarize error:', error);
    res.status(500).json({ success: false, message: 'Lỗi khi tóm tắt chat' });
  }
};

// Gợi ý câu trả lời
const suggestReplies = async (req, res) => {
  try {
    const { lastMessage } = req.body;
    const model = genAI.getGenerativeModel({ model: "models/gemini-flash-latest" });
    
    const prompt = `Suggest 3 short, natural reply options for the last message. Return as JSON array. Example: ["reply1", "reply2", "reply3"]. Last message: "${lastMessage}". Only return the JSON array.`;
    
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    let suggestions = [];
    try {
      suggestions = JSON.parse(responseText);
    } catch {
      suggestions = ['Ok', 'Hi', 'Thanks'];
    }

    res.json({ success: true, suggestions: suggestions });
  } catch (error) {
    console.error('Suggest replies error:', error);
    res.status(500).json({ success: false, message: 'Lỗi khi gợi ý câu trả lời' });
  }
};

module.exports = { chatWithAI, summarizeChat, suggestReplies };