import { Router } from "express";

import * as blockController from "@/controllers/block.js";
import authenticate from "@/middleware/authenticate.js";

const blockRouter = Router();

blockRouter.use(authenticate);

blockRouter.post("/:id", blockController.blockUser);
blockRouter.delete("/:id", blockController.unblockUser);
blockRouter.get("/", blockController.getAllBlockedUsers);

export default blockRouter;
