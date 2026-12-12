import startServer from "./startup/start-server.js";

startServer().catch(() => {
  process.exit(1);
});