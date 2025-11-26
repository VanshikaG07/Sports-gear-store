import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { CheckCircle, CreditCard, Truck } from 'lucide-react';

const Checkout = () => {
    const navigate = useNavigate();
    const { cart, getCartTotal, clearCart } = useCart();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const subtotal = getCartTotal();
    const tax = subtotal * 0.1;
    const shipping = subtotal > 50 ? 0 : 10;
    const total = subtotal + tax + shipping;

    const handleNext = (e) => {
        e.preventDefault();
        setStep(step + 1);
    };

    const handlePlaceOrder = async () => {
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        clearCart();
        setLoading(false);
        navigate('/order-success');
    };

    if (cart.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Checkout</h1>

            {/* Steps Indicator */}
            <div className="flex justify-center mb-12">
                <div className="flex items-center">
                    {[1, 2, 3].map((s) => (
                        <div key={s} className="flex items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${step >= s ? 'bg-primary text-black' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                                }`}>
                                {step > s ? <CheckCircle className="h-6 w-6" /> : s}
                            </div>
                            {s < 3 && (
                                <div className={`w-20 h-1 mx-2 ${step > s ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`} />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
                {/* Form Steps */}
                <div className="flex-1 bg-white dark:bg-secondary rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
                    {step === 1 && (
                        <form onSubmit={handleNext} className="space-y-6 animate-fade-in">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Shipping Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input label="First Name" placeholder="John" required />
                                <Input label="Last Name" placeholder="Doe" required />
                                <Input label="Email" type="email" placeholder="john@example.com" required className="md:col-span-2" />
                                <Input label="Phone" type="tel" placeholder="+1 (555) 000-0000" required className="md:col-span-2" />
                                <Input label="Address" placeholder="123 Sport St" required className="md:col-span-2" />
                                <Input label="City" placeholder="New York" required />
                                <Input label="Zip Code" placeholder="10001" required />
                            </div>
                            <div className="flex justify-end pt-4">
                                <Button type="submit" variant="primary">Continue to Payment</Button>
                            </div>
                        </form>
                    )}

                    {step === 2 && (
                        <form onSubmit={handleNext} className="space-y-6 animate-fade-in">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Payment Method</h2>

                            <div className="space-y-4">
                                <label className="flex items-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:border-primary transition-colors">
                                    <input type="radio" name="payment" className="mr-4 text-primary focus:ring-primary" defaultChecked />
                                    <CreditCard className="h-6 w-6 mr-4 text-gray-600 dark:text-gray-400" />
                                    <div>
                                        <span className="block font-bold text-gray-900 dark:text-white">Credit/Debit Card</span>
                                        <span className="text-sm text-gray-500">Pay securely with your card</span>
                                    </div>
                                </label>

                                <label className="flex items-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:border-primary transition-colors">
                                    <input type="radio" name="payment" className="mr-4 text-primary focus:ring-primary" />
                                    <Truck className="h-6 w-6 mr-4 text-gray-600 dark:text-gray-400" />
                                    <div>
                                        <span className="block font-bold text-gray-900 dark:text-white">Cash on Delivery</span>
                                        <span className="text-sm text-gray-500">Pay when you receive your order</span>
                                    </div>
                                </label>
                            </div>

                            {/* Dummy Card Form */}
                            <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg space-y-4">
                                <Input label="Card Number" placeholder="0000 0000 0000 0000" />
                                <div className="grid grid-cols-2 gap-4">
                                    <Input label="Expiry Date" placeholder="MM/YY" />
                                    <Input label="CVV" placeholder="123" />
                                </div>
                            </div>

                            <div className="flex justify-between pt-4">
                                <Button type="button" variant="outline" onClick={() => setStep(1)}>Back</Button>
                                <Button type="submit" variant="primary">Review Order</Button>
                            </div>
                        </form>
                    )}

                    {step === 3 && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Review Order</h2>

                            <div className="space-y-4">
                                {cart.map((item) => (
                                    <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                                        <div className="flex items-center space-x-4">
                                            <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900 dark:text-white">{item.name}</p>
                                                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                            </div>
                                        </div>
                                        <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-between pt-4">
                                <Button type="button" variant="outline" onClick={() => setStep(2)}>Back</Button>
                                <Button onClick={handlePlaceOrder} variant="primary" disabled={loading}>
                                    {loading ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                                </Button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Summary Sidebar */}
                <div className="w-full lg:w-80">
                    <div className="bg-white dark:bg-secondary rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 sticky top-24">
                        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Order Summary</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                <span>Tax</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                <span>Shipping</span>
                                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                            </div>
                            <div className="border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between font-bold text-lg text-gray-900 dark:text-white">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
