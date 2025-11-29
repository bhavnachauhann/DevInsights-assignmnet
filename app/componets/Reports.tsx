"use client";

import { Navbar } from "../componets/Navbar";
// import Image from "next/image";

export default function Reports() {
	return (
		<>
			{/* TOP BLACK BAR */}
			<div className="bg-black text-white text-center py-3 flex justify-center items-center gap-4">
				<p className="text-sm md:text-base font-medium">
					Stay tuned with exclusive ESMO 2025 coverage to get all the
					latest oncology updates
				</p>
				<button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-white text-sm">
					Connect Now
				</button>
			</div>

			{/* TABS SECTION */}
			<div className="max-w-7xl mx-auto px-6 py-10">
				<div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start">
					{/* LEFT HEADING */}
					<div className="col-span-1 text-lg font-semibold">
						Analysis from <br /> Recent Conference <br /> Coverage
					</div>

					{/* ITEMS */}
					<div className="col-span-4 grid grid-cols-1 md:grid-cols-4 gap-6 text-sm">
						<div className="border-l pl-4">
							<p className="text-blue-700 font-bold text-xl">1</p>
							<p className="mt-2">
								NIVOPDSTOP Marks first breakthrough in 20 years
							</p>
						</div>

						<div className="border-l pl-4">
							<p className="text-blue-700 font-bold text-xl">2</p>
							<p className="mt-2">
								Merus reported a 80% 12-month overall survival
								rate in HNSCC
							</p>
						</div>

						<div className="border-l pl-4">
							<p className="text-blue-700 font-bold text-xl">3</p>
							<p className="mt-2">
								Key Genitourinary Cancers Abstracts in ASCO 2025
							</p>
						</div>

						<div className="border-l pl-4">
							<p className="text-blue-700 font-bold text-xl">4</p>
							<p className="mt-2">
								A Glimpse into Trispecific Therapies in Focus in
								ASCO 2025
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* LATEST REPORTS SECTION */}
			<div className="max-w-7xl mx-auto px-6 py-12">
				{/* GRID: 4 Columns */}
				<div className="grid grid-cols-1 md:grid-cols-4 gap-10">
					{/* LEFT TEXT SECTION (Column 1) */}
					<div className="col-span-1">
						<h2 className="text-2xl font-bold">Latest Reports</h2>
						<div className="w-20 h-[3px] bg-blue-600 mt-1 mb-4"></div>

						<p className="text-gray-700 leading-relaxed">
							Get comprehensive insights into the healthcare
							industry and epidemiology-based market forecasts
							with a 360° panoramic picture of the market
							alongside the latest trends, developments, and
							future opportunities.
						</p>
					</div>

					{/* RIGHT SIDE IMAGES (3 Columns) */}
					<div className="col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
						{/* CARD 1 */}
						<div className="relative bg-white p-4 rounded-lg shadow-md bg-cover hover:shadow-lg transition">
							<span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-3 py-1 rounded-full">
								SALE
							</span>
							<img
								src="https://www.delveinsight.com/_next/image?url=https%3A%2F%2Fassets.delveinsight.com%2Fproducts%2Freport-image%2Fpeanut-allergy-market.png&w=3840&q=75"
								className="rounded-lg w-full"
							/>
						</div>

						{/* CARD 2 */}
						<div className="relative bg-white p-4 rounded-lg shadow-md  bg-cover hover:shadow-lg transition">
							<span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-3 py-1 rounded-full">
								SALE
							</span>
							<img
								src="https://www.delveinsight.com/_next/image?url=https%3A%2F%2Fassets.delveinsight.com%2Fproducts%2Freport-image%2Fpeanut-allergy-market.png&w=3840&q=75"
								className="rounded-lg w-full"
							/>
						</div>

						{/* CARD 3 */}
						<div className="relative bg-white p-4 rounded-lg shadow-md ">
							<span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-3 py-1 rounded-full">
								SALE
							</span>
							<img
								src="https://www.delveinsight.com/_next/image?url=https%3A%2F%2Fassets.delveinsight.com%2Fproducts%2Freport-image%2Fpeanut-allergy-market.png&w=3840&q=75"
								className="rounded-lg w-full"
							/>
						</div>
					</div>
				</div>
			</div>

			{/* LATEST REPORTS SECTION */}
			<div className="max-w-7xl mx-auto px-6 py-6">
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-12"></div>

				{/* RIGHT SIDE REPORT CARDS (GRID) */}
				<div className="lg:col-span-2">
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
						{/* SECOND ROW */}

						{/* CARD 4 */}
						<div className="relative bg-white p-4 rounded-lg shadow-md ">
							<span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-3 py-1 rounded-full">
								SALE
							</span>
							<img
								src="https://www.delveinsight.com/_next/image?url=https%3A%2F%2Fassets.delveinsight.com%2Fproducts%2Freport-image%2Fpeanut-allergy-market.png&w=3840&q=75"
								className="rounded-lg w-full"
								alt="HER2-low Cancers"
							/>
						</div>

						{/* CARD 5 */}
						<div className="relative bg-white p-4 rounded-lg shadow-md ">
							<span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-3 py-1 rounded-full">
								SALE
							</span>
							<img
								src="https://www.delveinsight.com/_next/image?url=https%3A%2F%2Fassets.delveinsight.com%2Fproducts%2Freport-image%2Fpeanut-allergy-market.png&w=3840&q=75"
								className="rounded-lg w-full"
								alt="Peanut Allergy"
							/>
						</div>

						{/* REPORT STORE BOX */}
						<div className="bg-gray-100 p-6 rounded-xl shadow-md flex flex-col justify-between">
							<div>
								<h3 className="text-xl font-bold">
									Report Store
								</h3>
								<div className="w-20 h-[3px] bg-blue-600 mt-1 mb-4"></div>

								<p className="text-gray-600 text-sm">
									With over 7000 research reports in the
									repository covering 27 therapeutic areas,
									stay updated about the most recent trends,
									news, and developments in the healthcare
									domain.
								</p>
							</div>

							<button className="bg-blue-600 text-white px-5 py-2 rounded-lg mt-6 hover:bg-blue-700 transition">
								Explore Now
							</button>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
