import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { addToWishlist, isInWishlist, removeFromWishlist } = useWishlist();
    const isWishlisted = isInWishlist(product.id);

    const handleWishlist = (e) => {
        e.preventDefault();
        if (isWishlisted) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product);
    };

    return (
        <Link to={`/product/${product.id}`} className="group">
            <Card className="h-full flex flex-col relative" hover>
                {/* Badges */}
                <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
                    {product.new && <Badge variant="primary">NEW</Badge>}
                    {product.discount > 0 && <Badge variant="danger">-{product.discount}%</Badge>}
                </div>

                {/* Wishlist Button */}
                <button
                    onClick={handleWishlist}
                    className={`absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm transition-colors ${isWishlisted ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
                        }`}
                >
                    <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>

                {/* Image */}
                <div className="aspect-[4/5] overflow-hidden bg-gray-100 dark:bg-gray-800 relative">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Quick Add Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/60 to-transparent">
                        <Button
                            onClick={handleAddToCart}
                            variant="primary"
                            className="w-full shadow-none"
                            size="sm"
                        >
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Add to Cart
                        </Button>
                    </div>
                </div>

                {/* Info */}
                <div className="p-4 flex-1 flex flex-col">
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">{product.category}</div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {product.name}
                    </h3>

                    <div className="flex items-center mb-3">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium ml-1 text-gray-700 dark:text-gray-300">{product.rating}</span>
                        <span className="text-xs text-gray-500 ml-1">({Math.floor(Math.random() * 100)})</span>
                    </div>

                    <div className="mt-auto flex items-center justify-between">
                        <div className="flex flex-col">
                            {product.discount > 0 && (
                                <span className="text-xs text-gray-500 line-through">
                                    ${(product.price * (1 + product.discount / 100)).toFixed(2)}
                                </span>
                            )}
                            <span className="text-lg font-bold text-primary">
                                ${product.price}
                            </span>
                        </div>
                    </div>
                </div>
            </Card>
        </Link>
    );
};

export default ProductCard;
