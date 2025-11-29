'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
    const router = useRouter();
    const [email, setemail] = useState('');
    const [password, setpassword] = useState("");
    
    const handleLogin = (e) => {
        e.preventDefault();

        if (email === "bhavna@gmail.com" && password === "bhavna123") {
            router.push("/home");

        }
        else {
            alert("invaild credentails");
        }
    };

    return (
		<>
			<div className="flex min-h-screen flex-col items-center justify-between p-24 bg-gray-100 border border-gray-300 rounded-xl  shadow-md">
				<form onSubmit={handleLogin} className='bg-white p-10 w-[300px] md:w-[400px]'>
					<h1
						className="text-center text-4xl font-bold mb-6 "
					>
						Login
					</h1>

					<label>Enter your email </label>
					<input
						type="email"
						placeholder="email@test.com"
						className="w-full my-2 p-2 border rounded-lg  "
						value={email}
						onChange={(e) => setemail(e.target.value)}
					/>
					<label>Enter your password </label>
					<input
						type="password"
						placeholder="password"
						className="w-full my-2 p-2 border rounded-lg "
						value={password}
						onChange={(e) => setpassword(e.target.value)}
					/>

					<button
						type="submit"
						className="p-2 bg-black text-md text-white rounded-md w-full mt-2 "
					>
						login
					</button>
				</form>
			</div>
		</>
	);
}
