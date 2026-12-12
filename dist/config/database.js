import mongoose from "mongoose";
import { MONGODB_URI } from "./env.js";
export default async function connectDatabase(uri = MONGODB_URI) {
    await mongoose.connect(uri);
    console.log("MongoDB connected successfully");
}
//# sourceMappingURL=database.js.map