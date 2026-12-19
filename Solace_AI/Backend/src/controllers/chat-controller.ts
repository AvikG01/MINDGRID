import { NextFunction, Request, Response } from "express";
import User from "../Models/User.js";
import OpenAI from "openai";

export const generateChatCompletion = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { message } = req.body;
    const user = await User.findById(res.locals.jwtData.id);
    if (!user) {
      return res
        .status(401)
        .json({ message: "User not registered OR Token malfunctioned" });
    }

    user.chats.push({ content: message, role: "user" });

    let assistantMessage = "";
    if (
      process.env.OPENAI_API_KEY &&
      !process.env.OPENAI_API_KEY.startsWith("dummy")
    ) {
      try {
        const openai = new OpenAI({
          apiKey: process.env.OPENAI_API_KEY,
        });

        const promptMessages = user.chats.map(({ role, content }) => ({
          role: role as "user" | "assistant" | "system",
          content,
        }));

        const chatResponse = await openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages: [
            {
              role: "system",
              content:
                "You are Solace AI, a warm, compassionate, and supportive mental health companion. Listen actively, validate emotions, and offer gentle encouragement.",
            },
            ...promptMessages,
          ],
        });

        assistantMessage =
          chatResponse.choices[0]?.message?.content ||
          "I hear you, and I am here with you. Take a deep breath.";
      } catch (aiError: any) {
        console.error("OpenAI error:", aiError?.message || aiError);
        assistantMessage =
          "I hear you, and your feelings are completely valid. (OpenAI request failed: please check your OPENAI_API_KEY in the backend .env). I am always here to listen.";
      }
    } else {
      assistantMessage =
        "Thank you for sharing your thoughts with me. It takes courage to open up, and I want you to know that your feelings are valid. Take a gentle breath. (Note: To enable live GPT responses, add your OpenAI API key to Solace_AI/Backend/.env).";
    }

    user.chats.push({ content: assistantMessage, role: "assistant" });
    await user.save();
    return res.status(200).json({ chats: user.chats });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ message: "Something went wrong", cause: error?.message });
  }
};

// Send chats to the user
export const sendChatsToUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await User.findById(res.locals.jwtData.id);
    if (!user) {
      return res.status(401).send("User not registered OR Token malfunctioned");
    }
    if (user._id.toString() !== res.locals.jwtData.id) {
      return res.status(401).send("Permissions didn't match");
    }
    return res.status(200).json({ message: "OK", chats: user.chats });
  } catch (error: any) {
    console.log(error);
    return res.status(500).json({ message: "ERROR", cause: error.message });
  }
};

// Delete chats
export const deleteChats = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await User.findById(res.locals.jwtData.id);
    if (!user) {
      return res.status(401).send("User not registered OR Token malfunctioned");
    }
    if (user._id.toString() !== res.locals.jwtData.id) {
      return res.status(401).send("Permissions didn't match");
    }
    user.chats = [];
    await user.save();
    return res.status(200).json({ message: "OK" });
  } catch (error: any) {
    console.log(error);
    return res.status(500).json({ message: "ERROR", cause: error.message });
  }
};
