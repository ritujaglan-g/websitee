import React from "react";

function Footer() {
  return (
    <footer className="bg-teal-600 py-8 text-white">
      <div className="container mx-auto px-4">
        
        <div className="mb-6 flex justify-center">
          <div className="flex space-x-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-300">
              <span className="text-xs text-gray-600">social icons</span>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-300">
              <span className="text-xs text-gray-600">social icons</span>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-300">
              <span className="text-xs text-gray-600">social icons</span>
            </div>
          </div>
        </div>

        
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        
          <div>
            <h3 className="mb-4 text-lg font-semibold">Browse Pages</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="transition-colors hover:text-gray-300">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-gray-300">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-gray-300">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-gray-300">
                  Course
                </a>
              </li>
            </ul>
          </div>

          
          <div className="text-center">
            <div className="mb-2">
              <span className="text-xs text-gray-300">By Jeremy</span>
            </div>
            <div className="mb-2 flex items-center justify-center">
              <span className="text-2xl font-bold text-black">Code</span>
              <span className="text-2xl font-bold text-orange-500">+</span>
            </div>
            <div className="mx-auto h-0.5 w-16 bg-orange-500"></div>
          </div>

          
          <div>
            <h3 className="mb-4 text-lg font-semibold">Browse policies</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="transition-colors hover:text-gray-300">
                  Privacy policy
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-gray-300">
                  Terms and Condition
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-gray-300">
                  Refund Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
