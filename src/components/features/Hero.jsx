import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';

const Hero = () => {
    return (
        <div className="relative h-[600px] w-full overflow-hidden">
            {/* Background Image/Video */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1600&auto=format&fit=crop&q=80"
                    alt="Sports Hero"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative container mx-auto px-4 h-full flex items-center">
                <div className="max-w-2xl text-white space-y-6 animate-fade-in-up">
                    <span className="inline-block px-4 py-1 bg-primary text-black font-bold rounded-full text-sm uppercase tracking-wider mb-2">
                        New Collection 2025
                    </span>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
                        UNLEASH YOUR <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">POTENTIAL</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 max-w-lg">
                        Premium sports equipment designed for athletes who demand the best. Elevate your performance with our cutting-edge gear.
                    </p>
                    <div className="flex space-x-4 pt-4">
                        <Link to="/shop">
                            <Button variant="primary" size="lg" className="group">
                                Shop Now
                                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link to="/shop?category=new">
                            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-black">
                                View New Arrivals
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
