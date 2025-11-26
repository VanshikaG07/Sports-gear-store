import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import Button from '../common/Button';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-secondary border-t border-gray-200 dark:border-gray-700 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Brand Info */}
                    <div>
                        <Link to="/" className="text-2xl font-bold text-primary tracking-tighter mb-4 block">
                            SPORT<span className="text-gray-900 dark:text-white">GEAR</span>
                        </Link>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">
                            Premium sports equipment for professionals and enthusiasts. Elevate your game with our high-quality gear.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Youtube className="h-5 w-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link to="/shop" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Shop All</Link></li>
                            <li><Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link to="/blog" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Blog</Link></li>
                            <li><Link to="/contact" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Customer Support */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Support</h3>
                        <ul className="space-y-2">
                            <li><Link to="/faq" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">FAQs</Link></li>
                            <li><Link to="/shipping" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Shipping Policy</Link></li>
                            <li><Link to="/returns" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Returns & Refunds</Link></li>
                            <li><Link to="/privacy" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Terms & Conditions</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Stay Updated</h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">Subscribe to our newsletter for the latest deals and sports news.</p>
                        <form className="space-y-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-primary outline-none"
                            />
                            <Button variant="primary" className="w-full">Subscribe</Button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500 dark:text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} SportGear. All rights reserved.
                    </p>
                    <div className="flex items-center space-x-6 mt-4 md:mt-0">
                        <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-500 text-sm">
                            <Phone className="h-4 w-4" />
                            <span>+1 (555) 123-4567</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-500 text-sm">
                            <Mail className="h-4 w-4" />
                            <span>support@sportgear.com</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
