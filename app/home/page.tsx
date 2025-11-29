"use client";

import { Navbar } from "../componets/Navbar";
import Image from "next/image";
import Reports from "../componets/Reports";
import Footer from "../componets/Footer";

export default function Home() {
	return (
		<>
			<Navbar />

			{/* HERO SECTION */}
			<div className="relative w-full min-h-[600px] bg-cover bg-center bg-no-repeat text-white flex items-center px-4 py-12 bg-img">
				{/* Container */}
				<div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
					{/* LEFT CONTENT */}
					<div className="text-center lg:text-left px-2">
						<h1 className="text-3xl sm:text-4xl font-bold leading-tight">
							Healthcare Market Research Reports
						</h1>

						<p className="mt-3 text-base sm:text-lg text-gray-200">
							Go through our vast portfolio of Pharmaceutical and
							MedTech reports.
						</p>

						{/* SEARCH BAR */}
						<div className="mt-6 w-full max-w-md mx-auto lg:mx-0">
							<div className="flex bg-white rounded-xl px-4 py-3 items-center text-black shadow-lg">
								<span className="text-blue-600 text-xl mr-2">
									🔍
								</span>
								<input
									type="text"
									placeholder="What are you looking for?"
									className="w-full outline-none"
								/>
							</div>
						</div>

						{/* BUTTONS */}
						<div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mt-6">
							<button className="bg-blue-600 px-5 py-3 rounded-lg text-white font-semibold shadow-md hover:bg-blue-700 transition w-full sm:w-auto">
								Report Store
							</button>
							<button className="bg-blue-600 px-5 py-3 rounded-lg text-white font-semibold shadow-md hover:bg-blue-700 transition w-full sm:w-auto">
								Business Consulting
							</button>
						</div>
					</div>

					{/* RIGHT DISCOUNT SECTION */}
					<div className="flex flex-col items-center text-center mt-10 lg:mt-0">
						<h2 className="tracking-[0.3em] text-md sm:text-lg">
							Y E A R &nbsp; E N D
						</h2>

						<h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif italic mt-2">
							Discounts
						</h1>

						<div className="bg-[#C1272D] text-white font-bold text-lg sm:text-xl px-8 sm:px-10 py-3 sm:py-4 rounded-full mt-4 shadow-xl">
							UP TO 50% OFF
						</div>

						<button className="mt-6 bg-white text-red-600 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-gray-100 transition">
							Check Now
						</button>
					</div>
				</div>

				{/* SPOTLIGHT EFFECTS */}
				<div className="absolute top-0 left-0 w-full h-full pointer-events-none">
					<div className="absolute top-5 left-1/4 w-24 h-24 sm:w-32 sm:h-32 bg-white opacity-10 blur-3xl rounded-full"></div>
					<div className="absolute top-5 left-1/2 w-24 h-24 sm:w-32 sm:h-32 bg-white opacity-10 blur-3xl rounded-full"></div>
					<div className="absolute top-5 left-3/4 w-24 h-24 sm:w-32 sm:h-32 bg-white opacity-10 blur-3xl rounded-full"></div>
				</div>
			</div>

			<Reports />
			<Footer />
		</>
	);
}
