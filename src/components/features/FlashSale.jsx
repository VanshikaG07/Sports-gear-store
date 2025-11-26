import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';

const FlashSale = () => {
    const [timeLeft, setTimeLeft] = useState({
        hours: 12,
        minutes: 45,
        seconds: 30,
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
                if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
                return prev;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <section className="py-16 bg-gradient-to-r from-primary to-accent text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10 pattern-grid-lg opacity-20" />
            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="text-center md:text-left">
                        <h2 className="text-4xl font-extrabold mb-4 uppercase tracking-tighter">Flash Sale</h2>
                        <p className="text-xl mb-6 font-medium">Up to 50% off on selected items. Hurry up!</p>
                        <Link to="/shop?sale=true">
                            <Button variant="secondary" size="lg" className="bg-white text-black hover:bg-gray-100 border-none">
                                Shop Deals
                            </Button>
                        </Link>
                    </div>

                    <div className="flex gap-4">
                        {Object.entries(timeLeft).map(([unit, value]) => (
                            <div key={unit} className="flex flex-col items-center">
                                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/30">
                                    <span className="text-3xl font-bold font-mono">{String(value).padStart(2, '0')}</span>
                                </div>
                                <span className="mt-2 text-sm font-bold uppercase tracking-wider">{unit}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FlashSale;
