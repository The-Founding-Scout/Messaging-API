import { Router } from "express";

import * as conversationController from "@/controllers/conversation.js";

import authenticate from "@/middleware/authenticate.js";
import validateParams from "@/middleware/validate-params.js";

import { conversationParamsSchema } from "@/schemas/conversation.js";


const conversationRouter = Router();

conversationRouter.use(authenticate);

conversationRouter.get("/", conversationController.getAllConversations);

conversationRouter.get(
  "/:conversationId",
  validateParams(conversationParamsSchema),
  conversationController.getConversationById
);

conversationRouter.patch(
  "/:conversationId/hide",
  validateParams(conversationParamsSchema),
  conversationController.hideConversation
);

export default conversationRouter;