import { Router } from "express";

import * as friendRequestController from "@/controllers/friend-request.js";

import validate from "@/middleware/validate.js";
import validateParams from "@/middleware/validate-params.js";
import authenticate from "@/middleware/authenticate.js";
import validateParams from "@/middleware/validate-params.js";

import { sendFriendRequestSchema, friendRequestParamsSchema } from "@/schemas/friend-request.js";


const friendRequestRouter = Router();

friendRequestRouter.use(authenticate);

friendRequestRouter.post("/", validate(sendFriendRequestSchema), friendRequestController.sendFriendRequest);
friendRequestRouter.get("/received", friendRequestController.getAllReceivedFriendRequests);
friendRequestRouter.get("/sent", friendRequestController.getAllSentFriendRequests);
friendRequestRouter.patch("/:requestId/accept", validateParams(friendRequestParamsSchema), friendRequestController.acceptFriendRequest);
friendRequestRouter.patch("/:requestId/reject", validateParams(friendRequestParamsSchema), friendRequestController.rejectFriendRequest);
friendRequestRouter.delete("/:requestId", validateParams(friendRequestParamsSchema), friendRequestController.deleteFriendRequest);

export default friendRequestRouter;