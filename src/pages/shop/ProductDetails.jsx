import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../../data/mockData';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import ProductGallery from '../../components/features/ProductGallery';
import ProductTabs from '../../components/features/ProductTabs';
import Button from '../../components/common/Button';
import { ShoppingCart, Heart, Share2, Truck, ShieldCheck, Minus, Plus } from 'lucide-react';
import FeaturedProducts from '../../components/features/FeaturedProducts';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const product = products.find(p => p.id === parseInt(id));
    const { addToCart } = useCart();
    const { addToWishlist, isInWishlist, removeFromWishlist } = useWishlist();

    const [quantity, setQuantity] = useState(1);
    const isWishlisted = product ? isInWishlist(product.id) : false;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!product) {
        return <div className="text-center py-20">Product not found</div>;
    }

    const handleAddToCart = () => {
        addToCart(product, quantity);
    };

    const handleBuyNow = () => {
        addToCart(product, quantity);
        navigate('/cart');
    };

    const handleWishlist = () => {
        if (isWishlisted) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    // Mock images array (using same image for demo)
    const images = [product.image, product.image, product.image, product.image];

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                {/* Gallery */}
                <ProductGallery images={images} />

                {/* Info */}
                <div className="space-y-6">
                    <div>
                        <span className="text-primary font-bold tracking-wider uppercase text-sm">{product.category}</span>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mt-2 mb-2">
                            {product.name}
                        </h1>
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center text-yellow-400">
                                <span className="text-gray-900 dark:text-white font-bold mr-1">{product.rating}</span>
                                <span className="text-gray-500 text-sm">(120 Reviews)</span>
                            </div>
                            <span className="text-green-500 font-medium text-sm">In Stock</span>
                        </div>
                    </div>

                    <div className="flex items-end space-x-4 border-b border-gray-200 dark:border-gray-700 pb-6">
                        <span className="text-4xl font-bold text-primary">${product.price}</span>
                        {product.discount > 0 && (
                            <>
                                <span className="text-xl text-gray-500 line-through mb-1">
                                    ${(product.price * (1 + product.discount / 100)).toFixed(2)}
                                </span>
                                <span className="text-red-500 font-bold mb-1">{product.discount}% OFF</span>
                            </>
                        )}
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {product.description}
                    </p>

                    {/* Quantity */}
                    <div className="flex items-center space-x-4">
                        <span className="font-medium text-gray-900 dark:text-white">Quantity:</span>
                        <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                            <button
                                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                            >
                                <Minus className="h-4 w-4" />
                            </button>
                            <span className="w-12 text-center font-bold">{quantity}</span>
                            <button
                                onClick={() => setQuantity(q => q + 1)}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                            >
                                <Plus className="h-4 w-4" />
                            </button>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Button onClick={handleAddToCart} variant="outline" size="lg" className="flex-1">
                            <ShoppingCart className="h-5 w-5 mr-2" /> Add to Cart
                        </Button>
                        <Button onClick={handleBuyNow} variant="primary" size="lg" className="flex-1">
                            Buy Now
                        </Button>
                        <button
                            onClick={handleWishlist}
                            className={`p-4 rounded-lg border transition-colors ${isWishlisted
                                    ? 'border-red-500 text-red-500 bg-red-50 dark:bg-red-900/10'
                                    : 'border-gray-300 dark:border-gray-600 hover:border-primary hover:text-primary'
                                }`}
                        >
                            <Heart className={`h-6 w-6 ${isWishlisted ? 'fill-current' : ''}`} />
                        </button>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-2 gap-4 pt-6">
                        <div className="flex items-center space-x-3 text-sm text-gray-600 dark:text-gray-400">
                            <Truck className="h-5 w-5 text-primary" />
                            <span>Free Delivery over $50</span>
                        </div>
                        <div className="flex items-center space-x-3 text-sm text-gray-600 dark:text-gray-400">
                            <ShieldCheck className="h-5 w-5 text-primary" />
                            <span>1 Year Warranty</span>
                        </div>
                    </div>

                    {/* Share */}
                    <div className="flex items-center space-x-4 pt-4">
                        <span className="text-sm font-medium text-gray-500">Share:</span>
                        <div className="flex space-x-2">
                            <button className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-primary hover:text-white transition-colors">
                                <Share2 className="h-4 w-4" />
                            </button>
                            {/* Add more social icons if needed */}
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <ProductTabs
                description={product.description}
                specs={product.specs}
                reviews={product.reviews || []}
            />

            {/* Related Products */}
            <div className="mt-16">
                <FeaturedProducts title="Related Products" />
            </div>
        </div>
    );
};

export default ProductDetails;
