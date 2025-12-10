import mongoose from "mongoose";

const chatbotMessageSchema = mongoose.Schema({
  msg: String,
  msgchatbot: String,
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const ChatbotMessage = mongoose.model("ChatbotMessage", chatbotMessageSchema);
export default ChatbotMessage;
