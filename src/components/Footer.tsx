import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: string
  ) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page);
    }
  };

  return (
    <footer className="w-full bg-gradient-to-b from-slate-900 via-slate-850 to-slate-950 text-slate-300 mt-20 border-t border-orange-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-orange-300 bg-clip-text text-transparent">
              REVEALIAN
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Fresh products from local markets delivered to your doorstep. No
              markups, no middlemen.
            </p>
            <p className="text-xs text-slate-500">
              Supporting local businesses, one delivery at a time.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 pt-2">
              <a
                href="#"
                className="text-slate-400 hover:text-orange-400 transition-all duration-300 transform hover:scale-110"
              >
                <FaFacebook className="text-xl" />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-orange-400 transition-all duration-300 transform hover:scale-110"
              >
                <FaTwitter className="text-xl" />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-orange-400 transition-all duration-300 transform hover:scale-110"
              >
                <FaInstagram className="text-xl" />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-orange-400 transition-all duration-300 transform hover:scale-110"
              >
                <FaLinkedin className="text-xl" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-orange-300 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-slate-400 hover:text-orange-400 transition-colors text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/browse"
                  className="text-slate-400 hover:text-orange-400 transition-colors text-sm"
                >
                  Browse Products
                </Link>
              </li>
              <li>
                <Link
                  to="/track-order"
                  className="text-slate-400 hover:text-orange-400 transition-colors text-sm"
                >
                  Track Order
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-slate-400 hover:text-orange-400 transition-colors text-sm"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-orange-300 uppercase tracking-wider">
              Support
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/delivery-info"
                  className="text-slate-400 hover:text-orange-400 transition-colors text-sm"
                >
                  Delivery Info
                </Link>
              </li>
              <li>
                <Link
                  to="/refund"
                  className="text-slate-400 hover:text-orange-400 transition-colors text-sm"
                >
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-slate-400 hover:text-orange-400 transition-colors text-sm"
                >
                  Help & FAQ
                </Link>
              </li>
              <li>
                <a
                  href="mailto:support@revealian.com"
                  className="text-slate-400 hover:text-orange-400 transition-colors text-sm"
                >
                  Email Support
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-orange-300 uppercase tracking-wider">
              Stay Connected
            </h4>
            <p className="text-slate-400 text-sm">
              Get updates on products and offers.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 bg-slate-800/50 border border-orange-500/30 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-400 focus:bg-slate-800/70 transition-all duration-300"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-medium rounded-lg transition-all duration-300 text-sm whitespace-nowrap"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-400">
          <p className="text-center sm:text-left">
            © {currentYear}{" "}
            <span className="text-orange-400 font-semibold">Revealian</span>.
            All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link
              to="/terms"
              className="text-slate-400 hover:text-orange-400 transition-colors"
            >
              Terms
            </Link>
            <Link
              to="/privacy"
              className="text-slate-400 hover:text-orange-400 transition-colors"
            >
              Privacy
            </Link>
            <p>
              Made with <span className="text-orange-400">♥</span> for local
              communities
            </p>
          </div>
        </div>
      </div>

      {/* Gradient accent line */}
      <div className="h-1 bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"></div>
    </footer>
  );
}
