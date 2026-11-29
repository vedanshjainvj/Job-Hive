import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaDribbble,
} from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";

const socials = [
  { Icon: FaLinkedinIn, label: "LinkedIn" },
  { Icon: FaTwitter, label: "Twitter" },
  { Icon: FaFacebookF, label: "Facebook" },
  { Icon: FaInstagram, label: "Instagram" },
  { Icon: FaDribbble, label: "Dribbble" },
];

const aboutLinks = ["Product", "Terms & Policies", "FAQ's", "Job Packages", "CV Packages"];

const Footer = () => {
  const currentYear = new Date().getFullYear(); // Dynamic Year

  return (
    <footer className="mt-20 text-gray-800">
      <div className="rounded-3xl border border-brand-soft bg-brand-soft/40">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Company Info */}
            <div>
              <h2 className="font-display text-2xl font-bold">
                Job<span className="text-highlight">Hive</span>
              </h2>
              <p className="mt-4 text-sm text-gray-600">
                Collin Street West, Victor 8007, Australia.
              </p>
              <p className="mt-2 text-sm text-gray-600">+1 246-345-0695</p>
              <p className="mt-1 text-sm text-gray-600">info@jobhive.com</p>
            </div>

            {/* About Us */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand">About Us</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {aboutLinks.map((item) => (
                  <li
                    key={item}
                    className="cursor-pointer text-gray-600 transition-colors duration-200 hover:text-brand"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand">Follow Us</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {socials.map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm transition-colors duration-200 hover:bg-brand hover:text-white"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter / Help */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand">Still Need Help?</h3>
              <p className="mt-4 text-sm text-gray-600">
                Let us know about your issue, and a professional will reach out.
              </p>
              <div className="mt-4 flex items-center rounded-full bg-white shadow-sm focus-within:ring-2 focus-within:ring-brand/40">
                <input
                  type="email"
                  placeholder="Enter valid email address"
                  className="flex-1 rounded-l-full bg-transparent px-4 py-3 text-sm text-gray-700 outline-none"
                />
                <button
                  aria-label="Subscribe"
                  className="rounded-r-full bg-brand px-5 py-3 text-white transition-colors duration-200 hover:bg-brand-dark"
                >
                  <HiArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-10 border-t border-brand-soft pt-6 text-center">
            <p className="text-sm text-gray-600">
              &copy; {currentYear} Job Hive. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
