import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const SECRET_KEY = "123456789"; // replace with env variable

export async function POST(req) {
	const { email, password } = await req.json();

	// Simple authentication (you will replace with real DB later)
	if (email === "bhavna@gmail.com" && password === "bhavna123") {
		// Generate JWT
		const token = jwt.sign({ email }, SECRET_KEY, { expiresIn: "1h" });

		// Response with Cookie
		const response = NextResponse.json({
			status: 1,
			message: "Login successful",
		});

		response.cookies.set("authToken", token, {
			httpOnly: true,
			secure: true, // set false in localhost if needed
			path: "/",
			maxAge: 3600, // 1 hour
		});

		return response;
	}

	return NextResponse.json(
		{ status: 0, message: "Invalid credentials" },
		{ status: 401 },
	);
}
