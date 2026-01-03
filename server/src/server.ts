import "dotenv/config";
import app from "./app";
import mongoose from "mongoose";
import { createServer } from "http";
import { Server } from "socket.io";

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/tiktok";

const httpServer = createServer(app);
export const io = new Server(httpServer, { cors: { origin: "*" } });

io.on("connection", () => console.log("Socket connected"));

async function start() {
	try {
		await mongoose.connect(MONGO_URI);
		console.log("MongoDB connected");

		httpServer.listen(5000, () => {
			console.log("Server listening on port 5000");
		});
	} catch (err: any) {
		console.error("MongoDB connection error:", err.message || err);
		// Friendly hint for common causes
		console.error("Ensure MongoDB is running and MONGO_URI is correct.");
		process.exit(1);
	}
}

start();
