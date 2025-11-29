"use client";

// import img from "next/img";

export default function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="bg-black text-white pt-12 pb-6">
			{/* TOP SECTION */}
			<div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
				{/* LEFT: LOGO + TEXT */}
				<div>
					<img
						src="https://www.delveinsight.com/_next/image?url=https%3A%2F%2Fassets.delveinsight.com%2Fpng%2Fdelve-logo.png&w=3840&q=75"
						width={180}
						height={60}
						alt="DelveInsight Logo"
						className="mb-4"
					/>
					<p className="text-gray-300 text-sm leading-relaxed">
						DelveInsight is a leading healthcare-focused market
						research and consulting firm that provides clients with
						high-quality market intelligence and analysis to support
						informed business decisions. With a team of experienced
						industry experts and a deep understanding of the life
						sciences and healthcare sectors, we offer customized
						research solutions and insights to clients across the
						globe. Connect with us to get high-quality, accurate,
						and real-time intelligence to stay ahead of the growth
						curve.
					</p>
				</div>

				{/* USEFUL LINKS */}
				<div>
					<h3 className="font-semibold text-lg mb-4 underline underline-offset-4">
						USEFUL LINKS
					</h3>

					<div className="grid grid-cols-2 gap-y-2 text-sm text-gray-300">
						<a
							href="#"
							className="hover:text-white"
						>
							Home
						</a>
						<a
							href="#"
							className="hover:text-white"
						>
							Sitemap
						</a>
						<a
							href="#"
							className="hover:text-white"
						>
							About Us
						</a>
						<a
							href="#"
							className="hover:text-white"
						>
							Case Study
						</a>
						<a
							href="#"
							className="hover:text-white"
						>
							Contact Us
						</a>
						<a
							href="#"
							className="hover:text-white"
						>
							Press Release
						</a>
						<a
							href="#"
							className="hover:text-white"
						>
							PharmDelve
						</a>
						<a
							href="#"
							className="hover:text-white"
						>
							Market Research
						</a>
						<a
							href="#"
							className="hover:text-white"
						>
							Careers
						</a>
						<a
							href="#"
							className="hover:text-white"
						>
							Business Consulting
						</a>
						<a
							href="#"
							className="hover:text-white"
						>
							Blog
						</a>
						<a
							href="#"
							className="hover:text-white"
						>
							Events
						</a>
						<a
							href="#"
							className="hover:text-white"
						>
							Newsletter
						</a>
						<a
							href="#"
							className="hover:text-white"
						>
							Report Store
						</a>
						<a
							href="#"
							className="hover:text-white"
						>
							Competitive Intelligence
						</a>
					</div>

					{/* Payment Icons */}
					<p className="mt-6 text-sm">WE ACCEPT :</p>

					<div className="flex gap-4 mt-2">
						<img
							src="https://www.delveinsight.com/_next/image?url=https%3A%2F%2Fassets.delveinsight.com%2Fimg%2Fpng%2Fvisa.png&w=3840&q=75"
							width={60}
							height={40}
							alt="Visa"
						/>
						<img
							src="https://www.delveinsight.com/_next/image?url=https%3A%2F%2Fassets.delveinsight.com%2Fimg%2Fpng%2Fvisa.png&w=3840&q=75"
							width={60}
							height={40}
							alt="Discover"
						/>
						<img
							src="https://www.delveinsight.com/_next/image?url=https%3A%2F%2Fassets.delveinsight.com%2Fimg%2Fpng%2Fvisa.png&w=3840&q=75"
							width={60}
							height={40}
							alt="Mastercard"
						/>
					</div>
				</div>

				{/* CONTACT SECTION */}
				<div className="flex flex-col gap-8 text-center">
					{/* Phone */}
					<div>
						<img
							src="https://www.delveinsight.com/_next/image?url=https%3A%2F%2Fassets.delveinsight.com%2Fimg%2Fpng%2Fvisa.png&w=3840&q=75"
							width={40}
							height={40}
							alt="Phone icon"
							className="mx-auto mb-2"
						/>
						<p className="text-gray-300 text-sm">
							USA: +14699457679 <br />
							India: 124-4147595, +91-9650213330
						</p>
					</div>

					<div className="border-t border-gray-700"></div>

					{/* Email */}
					<div>
						<img
							src="https://www.delveinsight.com/_next/image?url=https%3A%2F%2Fassets.delveinsight.com%2Fimg%2Fpng%2Fvisa.png&w=3840&q=75"
							width={40}
							height={40}
							alt="Email icon"
							className="mx-auto mb-2"
						/>
						<p className="text-gray-300 text-sm">
							Email: info@delveinsight.com
						</p>
					</div>

					<div className="border-t border-gray-700"></div>

					{/* Address */}
					<div>
						<img
							src="https://www.delveinsight.com/_next/image?url=https%3A%2F%2Fassets.delveinsight.com%2Fimg%2Fpng%2Fvisa.png&w=3840&q=75"
							width={40}
							height={40}
							alt="Location icon"
							className="mx-auto mb-2"
						/>
						<p className="text-gray-300 text-sm">
							USA: 304 S. Jones Blvd #2432, Las Vegas NV 89107{" "}
							<br />
							India: 63, M3M 113 Market, Sector 113,
							<br />
							Gurugram, Haryana-122017, India
						</p>
					</div>
				</div>
			</div>

			{/* FOOTER BOTTOM BAR */}
			<div className="border-t border-gray-700 mt-10 pt-4">
				<div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row justify-between items-center gap-4 text-sm text-gray-400">
					<p>DelveInsight Business Research LLP © {year}</p>

					<div className="flex flex-wrap gap-4 justify-center">
						<a
							href="#"
							className="hover:text-white"
						>
							Terms & Conditions
						</a>
						<span>|</span>
						<a
							href="#"
							className="hover:text-white"
						>
							Privacy Policy
						</a>
						<span>|</span>
						<a
							href="#"
							className="hover:text-white"
						>
							Refund Policy
						</a>
						<span>|</span>
						<a
							href="#"
							className="hover:text-white"
						>
							Cancellation Policy
						</a>
					</div>

					{/* Social Icons */}
					<div className="flex gap-4">
						<img
							src="https://i.ibb.co/G0SVZkw/linkedin.png"
							width={22}
							height={22}
							alt="LinkedIn"
						/>
						<img
							src="https://i.ibb.co/16Y7pJw/twitter.png"
							width={22}
							height={22}
							alt="Twitter"
						/>
						<img
							src="https://i.ibb.co/QbdtRrT/facebook.png"
							width={22}
							height={22}
							alt="Facebook"
						/>
						<img
							src="https://i.ibb.co/VDvLS8R/pinterest.png"
							width={22}
							height={22}
							alt="Pinterest"
						/>
						<img
							src="https://i.ibb.co/Z6DvC2B/youtube.png"
							width={22}
							height={22}
							alt="YouTube"
						/>
					</div>
				</div>
			</div>
		</footer>
	);
}
