import React from "react";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const Footer = () => {
	const currentYear = new Date().getFullYear();

	// Configurable data - easily customizable
	const footerConfig = {
		brand: {
			name: "Velocity",
			logo: null, // or add a logo path: "/logo.png"
			description: "Building modern, responsive web applications with cutting-edge technology."
		},
		socialLinks: [
			{
				name: "GitHub",
				icon: <Github size={20} />,
				href: "https://github.com/yourusername",
			},
			{
				name: "LinkedIn",
				icon: <Linkedin size={20} />,
				href: "https://linkedin.com/in/yourprofile",
			},
			{
				name: "Twitter",
				icon: <Twitter size={20} />,
				href: "https://twitter.com/yourusername",
			},
			{
				name: "Email",
				icon: <Mail size={20} />,
				href: "mailto:hello@yourdomain.com",
			},
		],
		navigation: [
			{ name: "Home", href: "/" },
			{ name: "Projects", href: "/projects" },
			{ name: "About", href: "/about" },
			{ name: "Contact", href: "/contact" },
		],
		contact: {
			email: "hello@yourdomain.com",
			phone: "+1 (555) 123-4567",
			location: "Based in Your City, Country"
		},
		technologies: [
			
		],
		legalLinks: [
			{ name: "Privacy Policy", href: "/privacy-policy" },
			{ name: "Terms of Service", href: "/terms-of-service" },
			{ name: "Cookies", href: "/cookies" },
		]
	};

	return (
		<footer className="bg-white border-t border-gray-200">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				{/* Main Footer Content */}
				<div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
					{/* Brand Section */}
					<div className="md:col-span-2">
						<div className="flex items-center mb-4">
							{footerConfig.brand.logo ? (
								<img
									className="cursor-pointer"
									src={footerConfig.brand.logo}
									alt={footerConfig.brand.name}
									width={200}
									height={200}
								/>
							) : (
								<span className="text-2xl font-bold text-black">
									{footerConfig.brand.name}
								</span>
							)}
						</div>
						<p className="text-gray-600 max-w-md mb-4">
							{footerConfig.brand.description}
						</p>
						<div className="flex space-x-4">
							{footerConfig.socialLinks.map((social) => (
								<a
									key={social.name}
									href={social.href}
									className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-200 hover:scale-110 transition-all duration-200"
									aria-label={social.name}
									target="_blank"
									rel="noopener noreferrer"
								>
									{social.icon}
								</a>
							))}
						</div>
					</div>

					{/* Quick Links */}
					<div>
						<h3 className="text-lg font-semibold text-black mb-4">
							Navigation
						</h3>
						<ul className="space-y-2">
							{footerConfig.navigation.map((item) => (
								<li key={item.name}>
									<a
										href={item.href}
										className="text-gray-600 hover:text-black transition-colors duration-200"
									>
										{item.name}
									</a>
								</li>
							))}
						</ul>
					</div>

					{/* Contact Info */}
					<div>
						<h3 className="text-lg font-semibold text-black mb-4">
							Get In Touch
						</h3>
						<ul className="space-y-2 text-gray-600">
							<li>
								<a
									href={`mailto:${footerConfig.contact.email}`}
									className="hover:text-black transition-colors duration-200"
								>
									{footerConfig.contact.email}
								</a>
							</li>
							<li>
								<a
									href={`tel:${footerConfig.contact.phone}`}
									className="hover:text-black transition-colors duration-200"
								>
									{footerConfig.contact.phone}
								</a>
							</li>
							<li className="text-sm">
								{footerConfig.contact.location}
							</li>
						</ul>
					</div>
				</div>

				{/* Skills/Technologies */}
				<div className="border-t border-gray-200 pt-8 mb-8">
					<h3 className="text-black font-semibold mb-4 text-center">
						Technologies & Skills
					</h3>
					<div className="flex flex-wrap justify-center gap-3">
						{footerConfig.technologies.map((tech) => (
							<span
								key={tech}
								className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors duration-200"
							>
								{tech}
							</span>
						))}
					</div>
				</div>

				{/* Bottom Bar */}
				<div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
					<div className="text-gray-500 text-sm mb-4 md:mb-0">
						© {currentYear} {footerConfig.brand.name}. All rights reserved.
					</div>

					{/* Legal Links */}
					<div className="flex space-x-6 text-sm">
						{footerConfig.legalLinks.map((link) => (
							<a
								key={link.name}
								href={link.href}
								className="text-gray-500 hover:text-black transition-colors duration-200"
							>
								{link.name}
							</a>
						))}
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;