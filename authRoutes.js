import express from "express";

import { authenticate, login, register } from "./authController.js";

const router = express.Router()

router.post("/register", register)
router.post("/login", login)
router.get("/data", authenticate, (req, res) => {
	res.json({
		success: true,
		message: "Authorized access",
		user: req.user,
	})
})

export default router;
