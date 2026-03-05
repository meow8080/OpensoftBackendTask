import jwt from "jsonwebtoken";

// the secret was just made using:
// node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

export function generateToken(payload) {
	return jwt.sign(payload, process.env.JWT_SECRET, {
		expiresIn: "5m",
	});
}

export function verifyToken(token) {
	return jwt.verify(token, process.env.JWT_SECRET);
}
