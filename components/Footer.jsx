import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* About */}
        <div>
          <h3 className="text-2xl font-bold mb-4">EIE</h3>
          <p className="text-gray-200 mb-6">
            Bringing you the latest fashion trends with style and quality. 
            Shop effortlessly, shop beautifully.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-gray-300 transition-colors"><FaFacebookF /></Link>
            <Link href="#" className="hover:text-gray-300 transition-colors"><FaTwitter /></Link>
            <Link href="#" className="hover:text-gray-300 transition-colors"><FaInstagram /></Link>
            <Link href="#" className="hover:text-gray-300 transition-colors"><FaLinkedinIn /></Link>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-gray-200 transition-colors">Home</Link></li>
            <li><Link href="/shop" className="hover:text-gray-200 transition-colors">Shop</Link></li>
            <li><Link href="/about" className="hover:text-gray-200 transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-gray-200 transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Newsletter</h3>
          <p className="text-gray-200 mb-4">Subscribe for latest updates and exclusive offers!</p>
          <form className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Your email"
              className="px-4 py-2 rounded-full text-gray-800 focus:outline-none flex-1"
            />
            <button
            type="submit"
            className="px-6 py-2 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors"
            >
                Subscribe
            </button>

          </form>
        </div>

      </div>

        {/* Bottom Line */}
        <div className="mt-16 border-t border-white/20 pt-6 text-center text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} EIE. All rights reserved. Made with ❤️ by Growchip AI.
        </div>


      {/* Floating Gradient Circles for Extra Fancy Look */}
      {/* <div className="absolute top-0 left-0 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply opacity-30 filter blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply opacity-30 filter blur-3xl animate-pulse"></div> */}
    </footer>
  );
}
