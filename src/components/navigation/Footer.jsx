import { Link } from 'react-router-dom';
import { FiInstagram, FiTwitter, FiFacebook } from 'react-icons/fi';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

const Footer = () => {
  return (
    <footer className="bg-brand-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <h3 className="font-display text-2xl font-semibold text-white">Brew District</h3>
            <p className="mt-4 max-w-sm text-sm text-gray-300">
              Premium-affordable coffee for the KPHB community.
            </p>
            <div className="mt-6 space-y-2 text-sm text-gray-300">
              <p>KPHB Road No. 6, Kukatpally</p>
              <p>Hyderabad, Telangana 500085</p>
              <p>hello@brewdistrict.com</p>
            </div>
            <div className="mt-6 flex items-center gap-4 text-gray-300">
              <a href="#" className="transition hover:text-white" aria-label="Instagram">
                <FiInstagram className="h-5 w-5" />
              </a>
              <a href="#" className="transition hover:text-white" aria-label="Twitter">
                <FiTwitter className="h-5 w-5" />
              </a>
              <a href="#" className="transition hover:text-white" aria-label="Facebook">
                <FiFacebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-base font-semibold text-white">Explore</h4>
            <ul className="mt-5 space-y-3 text-sm text-gray-300">
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition hover:text-white">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/offers" className="transition hover:text-white">
                  Offers
                </Link>
              </li>
              <li>
                <Link to="/rewards" className="transition hover:text-white">
                  Rewards
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold text-white">Company</h4>
            <ul className="mt-5 space-y-3 text-sm text-gray-300">
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="transition hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="transition hover:text-white">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold text-white">Newsletter</h4>
            <p className="mt-5 text-sm text-gray-300">
              Get the latest tasting notes, seasonal drinks, and member perks.
            </p>
            <form className="mt-5 space-y-3">
              <Input
                type="email"
                placeholder="Email address"
                className="bg-brand-800 border-brand-700 text-white placeholder:text-gray-400 focus:border-brand-500 focus:ring-brand-500"
              />
              <Button type="submit" variant="secondary" className="w-full bg-brand-700 text-white hover:bg-brand-600">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-brand-800 pt-6 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Brew District. All rights reserved.</p>
          <p className="mt-2">Crafted with care for coffee lovers everywhere.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
