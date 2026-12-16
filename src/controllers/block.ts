import type { Request, Response, NextFunction } from "express";

import * as blockService from "@/services/block.js";

import getAuthenticatedUserId from "@/utils/get-authenticated-user-id.js";
import getParam from "@/utils/get-param.js";



export async function blockUser(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await blockService.blockUser(
      getAuthenticatedUserId(req),
      getParam(req, "id"),
    );

    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

export async function unblockUser(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await blockService.unblockUser(
      getAuthenticatedUserId(req),
      getParam(req, "id"),
    );

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function getAllBlockedUsers(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await blockService.getAllBlockedUsers(
      getAuthenticatedUserId(req),
    );

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}
