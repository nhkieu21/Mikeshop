import express from "express";
import { saveChatbotMessage } from "../controllers/chatbot.controller.js";

const chatbotRoutes = express.Router();

chatbotRoutes.post("/save", saveChatbotMessage);

export default chatbotRoutes;
