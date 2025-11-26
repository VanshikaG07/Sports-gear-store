import { Trash2, Minus, Plus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';

const CartItem = ({ item }) => {
    const { updateQuantity, removeFromCart } = useCart();

    return (
        <div className="flex flex-col sm:flex-row items-center gap-4 py-6 border-b border-gray-200 dark:border-gray-700 last:border-0">
            {/* Image */}
            <Link to={`/product/${item.id}`} className="w-24 h-24 flex-shrink-0 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </Link>

            {/* Info */}
            <div className="flex-1 text-center sm:text-left">
                <Link to={`/product/${item.id}`} className="font-bold text-gray-900 dark:text-white hover:text-primary transition-colors">
                    {item.name}
                </Link>
                <p className="text-sm text-gray-500 dark:text-gray-400">{item.category}</p>
                <div className="mt-1 font-bold text-primary">${item.price}</div>
            </div>

            {/* Quantity */}
            <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
                    disabled={item.quantity <= 1}
                >
                    <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-bold text-sm">{item.quantity}</span>
                <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                    <Plus className="h-4 w-4" />
                </button>
            </div>

            {/* Total & Remove */}
            <div className="flex items-center gap-4">
                <span className="font-bold text-gray-900 dark:text-white w-20 text-right">
                    ${(item.price * item.quantity).toFixed(2)}
                </span>
                <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                >
                    <Trash2 className="h-5 w-5" />
                </button>
            </div>
        </div>
    );
};

export default CartItem;
