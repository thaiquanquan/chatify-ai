// listModels.js
const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

async function listAllModels() {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  try {
    const models = await genAI.listModels();
    
    console.log("=== DANH SÁCH MODEL BẠN CÓ THỂ DÙNG ===");
    
    models.forEach(model => {
      if (model.supportedGenerationMethods?.includes('generateContent')) {
        console.log(`- Tên model: ${model.name}`);
        console.log(`  Mô tả: ${model.description}`);
        console.log(`  Input token limit: ${model.inputTokenLimit}`);
        console.log(`  Output token limit: ${model.outputTokenLimit}`);
        console.log('---');
      }
    });
    
  } catch (error) {
    console.error("Lỗi khi lấy danh sách model:");
    console.error(error);
  }
}

listAllModels();