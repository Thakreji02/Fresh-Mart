import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12 px-4 md:px-0">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h1 className="text-xl font-bold text-white mb-4">Fresh Mart</h1>
            <p className="mb-4">
              Your one-stop shop for fresh groceries delivered to your doorstep.
            </p>
            <h2 className="mt-1">Follow Us</h2>
            <div className="flex gap-3 mt-1">
              <a href="">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="">
                <FaTwitter className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white mb-4">Quick Links</h1>
            <ul className="space-y-2">
              <li className="hover:text-green-500">About</li>
              <li className="hover:text-green-500">Contact</li>
              <li className="hover:text-green-500">FAQ</li>
              <li className="hover:text-green-500">Privacy Policy</li>
            </ul>
          </div>
          <div>
             <h1 className="text-xl font-bold text-white mb-4">Quick Links</h1>
            <ul className="space-y-2">
              <li className="hover:text-green-500">About</li>
              <li className="hover:text-green-500">Contact</li>
              <li className="hover:text-green-500">FAQ</li>
              <li className="hover:text-green-500">Privacy Policy</li>
            </ul>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white mb-4">Contact</h1>
            <p className="mb-2">123 Grocery St, Food City</p>
            <p className="mb-2">Phone: (123) 456-7890</p>
            <p className="mb-2">Email: info@freshmart.com</p>
          </div>
        </div>
        <div className=" border-t mt-8 pt-8 border-gray-700 text-center">
            <p>&copy;{new Date().getFullYear()} freshMart. All rights reserved.</p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
