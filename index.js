import "dotenv/config"
import express from "express"
import mongoose from "mongoose"

import authRoutes from "./authRoutes.js"
import Users from "./userModel.js"

const app = express();
app.use(express.json());
app.get("/", (req, res) => {
	res.send({
		msg: "Hello World"
	})
})

app.get("/users", async (req, res) => {
	const users = await Users.find({}).sort({ createdAt: -1 });
	res.status(200).json(users);
})

app.use("/api", authRoutes);

const port = 3000;

try {
	await mongoose.connect(process.env.MONGO_URL)
} catch (e) {
	console.log(e)
}

app.listen(port, () => {
	console.log("Listening on port", port)
})
