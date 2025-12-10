import ChatbotMessage from "../models/chatbotMessage.model.js";

export const saveChatbotMessage = async (req, res) => {
  const { msg, msgchatbot, userId, createdAt } = req.body;

  if (!msg || !msgchatbot || !userId) {
    return res.status(400).json({ message: "Thiếu dữ liệu (msg, msgchatbot, userId)" });
  }

  try {
    const newMessage = new ChatbotMessage({ msg, msgchatbot, userId, createdAt });
    await newMessage.save();
    res.status(201).json({ message: "Lưu chatbot message thành công" });
  } catch (err) {
    res.status(500).json({ message: "Lỗi khi lưu dữ liệu", error: err.message });
  }
};
