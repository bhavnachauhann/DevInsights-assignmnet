import React from 'react';

export const Navbar = () => {
    return (
		<nav className="navbar">
			<div className="navbar-container flex items-center justify-between px-6 py-4 bg-white px-10">
				<div className="navbar-logo">
					<img
						src="https://www.delveinsight.com/_next/image?url=https%3A%2F%2Fassets.delveinsight.com%2Fpng%2Fdelve-logo.png&w=3840&q=75"
						alt=""
						className="w-full h-10"
					/>
				</div>
				<ul className="navbar-menu flex space-x-6 font-medium ">
					<li className="navbar-item ">
						<a href="/">About us </a>
					</li>
					<li className="navbar-item">
						<a href="/about">About</a>
					</li>
					<li className="navbar-item">
						<a href="/services">Services</a>
					</li>
					<li className="navbar-item">
						<a href="/contact">Contact</a>
					</li>
					<li className="navbar-item">
						<a href="/contact">therpy area</a>
					</li>
					<li className="navbar-item">
						<button className="bg-blue-800 py-1 px-2 text-white font-light rounded-md">
							{" "}
							Report Store
						</button>
					</li>
					<li className="navbar-item">
						<button className="bg-red-600 py-1 px-2 text-white font-light rounded-md">
							{" "}
							Get Purposal
						</button>
					</li>
				</ul>
			</div>
		</nav>
	);
};