import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, User, Search, Menu, X, Sun, Moon } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Button from '../common/Button';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { cart } = useCart();
    const { wishlist } = useWishlist();
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/shop?search=${searchQuery}`);
            setIsMenuOpen(false);
        }
    };

    return (
        <nav className="sticky top-0 z-50 bg-white/80 dark:bg-secondary/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="text-2xl font-bold text-primary tracking-tighter">
                        SPORT<span className="text-gray-900 dark:text-white">GEAR</span>
                    </Link>

                    {/* Desktop Search */}
                    <div className="hidden md:flex flex-1 max-w-md mx-8">
                        <form onSubmit={handleSearch} className="w-full relative">
                            <input
                                type="text"
                                placeholder="Search for products..."
                                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                        </form>
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center space-x-6">
                        <button onClick={toggleTheme} className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">
                            {theme === 'dark' ? <Sun className="h-6 w-6" /> : <Moon className="h-6 w-6" />}
                        </button>

                        <Link to="/shop" className="text-gray-600 dark:text-gray-300 hover:text-primary font-medium transition-colors">
                            Shop
                        </Link>

                        <Link to="/wishlist" className="relative text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">
                            <Heart className="h-6 w-6" />
                            {wishlist.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                    {wishlist.length}
                                </span>
                            )}
                        </Link>

                        <Link to="/cart" className="relative text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">
                            <ShoppingCart className="h-6 w-6" />
                            {cart.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                    {cart.length}
                                </span>
                            )}
                        </Link>

                        {user ? (
                            <div className="relative group">
                                <Link to="/profile" className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">
                                    <User className="h-6 w-6" />
                                    <span className="font-medium">{user.name.split(' ')[0]}</span>
                                </Link>
                                {/* Dropdown could go here */}
                            </div>
                        ) : (
                            <Link to="/login">
                                <Button variant="primary" size="sm">Login</Button>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-600 dark:text-gray-300"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white dark:bg-secondary border-t border-gray-200 dark:border-gray-700 p-4 space-y-4">
                    <form onSubmit={handleSearch} className="relative">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-primary outline-none"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                    </form>

                    <div className="flex flex-col space-y-3">
                        <Link to="/shop" className="text-gray-600 dark:text-gray-300 font-medium" onClick={() => setIsMenuOpen(false)}>Shop</Link>
                        <Link to="/wishlist" className="flex items-center justify-between text-gray-600 dark:text-gray-300 font-medium" onClick={() => setIsMenuOpen(false)}>
                            <span>Wishlist</span>
                            <span className="bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full text-xs">{wishlist.length}</span>
                        </Link>
                        <Link to="/cart" className="flex items-center justify-between text-gray-600 dark:text-gray-300 font-medium" onClick={() => setIsMenuOpen(false)}>
                            <span>Cart</span>
                            <span className="bg-primary/20 text-primary px-2 py-0.5 rounded-full text-xs">{cart.length}</span>
                        </Link>
                        {user ? (
                            <>
                                <Link to="/profile" className="text-gray-600 dark:text-gray-300 font-medium" onClick={() => setIsMenuOpen(false)}>Profile</Link>
                                <button onClick={() => { logout(); setIsMenuOpen(false); }} className="text-left text-red-500 font-medium">Logout</button>
                            </>
                        ) : (
                            <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                                <Button variant="primary" className="w-full">Login</Button>
                            </Link>
                        )}
                        <button onClick={toggleTheme} className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 font-medium">
                            {theme === 'dark' ? <><Sun className="h-5 w-5" /> <span>Light Mode</span></> : <><Moon className="h-5 w-5" /> <span>Dark Mode</span></>}
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
