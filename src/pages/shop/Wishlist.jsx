import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import ProductCard from '../../components/features/ProductCard';
import Button from '../../components/common/Button';

const Wishlist = () => {
    const { wishlist } = useWishlist();

    if (wishlist.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <div className="max-w-md mx-auto">
                    <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Heart className="h-10 w-10 text-gray-400" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Your wishlist is empty</h1>
                    <p className="text-gray-600 dark:text-gray-400 mb-8">
                        Looks like you haven't added any items to your wishlist yet. Explore our products and find something you love!
                    </p>
                    <Link to="/shop">
                        <Button variant="primary" size="lg">
                            <ShoppingBag className="h-5 w-5 mr-2" />
                            Start Shopping
                        </Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Wishlist</h1>
                <span className="text-gray-600 dark:text-gray-400">
                    {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}
                </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {wishlist.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default Wishlist;
