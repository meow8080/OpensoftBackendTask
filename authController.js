import bcrypt from "bcrypt";
import { verifyToken, generateToken } from "./jwt.js";
import User from "./userModel.js";

// middleware for data
export function authenticate(req, res, next) {
	const authHeader = req.headers.authorization;

	if (!authHeader || !authHeader.startsWith("Bearer ")) {
		return res.status(401).json({
			success: false,
			message: "Token missing",
		});
	}

	const token = authHeader.split(" ")[1];

	try {
		const decoded = verifyToken(token);
		req.user = decoded;
		next();
	} catch (err) {
		return res.status(401).json({
			success: false,
			message: err.message,
		});
	}
}

export async function register(req, res) {
	try {
		const { username, email, password } = req.body;

		if (!username || !email || !password) {
			return res.status(400).json({
				success: false,
				message: "All fields required",
			});
		}

		// check if user already exists
		const existingUser = await User.findOne({ email });

		if (existingUser) {
			return res.status(400).json({
				success: false,
				message: "Email already registered",
			});
		}

		// hash password
		const passhash = await bcrypt.hash(password, 10);

		// create user
		const user = await User.create({
			username,
			email,
			passhash,
		});

		const token = generateToken({
			email: user.email,
			username: user.username,
		});

		return res.status(200).json({
			success: true,
			token,
		});
	} catch (err) {
		return res.status(500).json({
			success: false,
			message: err.message,
		});
	}
}

export async function login(req, res) {
	try {
		const { email, password } = req.body;

		if (!email || !password) {
			return res.status(400).json({
				success: false,
				message: "Email and password required",
			});
		}

		// find user
		const user = await User.findOne({ email });

		if (!user) {
			return res.status(401).json({
				success: false,
				message: "Invalid credentials",
			});
		}

		// compare password
		const isMatch = await bcrypt.compare(password, user.passhash);

		if (!isMatch) {
			return res.status(401).json({
				success: false,
				message: "Invalid credentials",
			});
		}

		const token = generateToken({
			email: user.email,
			username: user.username,
		});

		return res.json({
			success: true,
			token,
		});
	} catch (err) {
		return res.status(500).json({
			success: false,
			message: err.message,
		});
	}
}
