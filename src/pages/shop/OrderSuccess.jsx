import { Link } from 'react-router-dom';
import { CheckCircle, Package, Download } from 'lucide-react';
import Button from '../../components/common/Button';

const OrderSuccess = () => {
    const orderId = Math.floor(Math.random() * 1000000);

    return (
        <div className="container mx-auto px-4 py-20 text-center">
            <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-12 w-12 text-green-500" />
            </div>

            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Order Placed Successfully!</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                Thank you for your purchase. Your order ID is <span className="font-bold text-primary">#{orderId}</span>
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/profile">
                    <Button variant="primary" className="w-full sm:w-auto">
                        <Package className="h-5 w-5 mr-2" /> Track Order
                    </Button>
                </Link>
                <Button variant="outline" className="w-full sm:w-auto">
                    <Download className="h-5 w-5 mr-2" /> Download Invoice
                </Button>
                <Link to="/shop">
                    <Button variant="secondary" className="w-full sm:w-auto">
                        Continue Shopping
                    </Button>
                </Link>
            </div>
        </div>
    );
};

export default OrderSuccess;
