import type { Request, Response, NextFunction } from "express";

import * as conversationService from "@/services/conversation.js";


type ConversationParams = { conversationId: string; };


export async function getAllConversations(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.user!.id;

    const conversations =
      await conversationService.getAllConversations(userId);

    res.status(200).json({
      data: conversations,
    });
  } catch (error) {
    next(error);
  }
}


export async function getConversationById(req: Request<ConversationParams>, res: Response, next: NextFunction) {
  try {
    const userId = req.user!.id;
    const { conversationId } = req.params;

    const conversation =
      await conversationService.getConversationById(
        userId,
        conversationId
      );

    res.status(200).json({
      data: conversation,
    });
  } catch (error) {
    next(error);
  }
}


export async function hideConversation(req: Request<ConversationParams>, res: Response, next: NextFunction) {
  try {
    const userId = req.user!.id;
    const { conversationId } = req.params;

    const membership =
      await conversationService.hideConversation(
        userId,
        conversationId
      );

    res.status(200).json({
      message: "Conversation hidden successfully",
      data: membership,
    });
  } catch (error) {
    next(error);
  }
}