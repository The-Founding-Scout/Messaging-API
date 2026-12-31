declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
      };
      clientType: "general" | "web" | "mobile";
    }
  }
}

export { };
