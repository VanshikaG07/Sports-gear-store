import Hero from '../components/features/Hero';
import CategorySlider from '../components/features/CategorySlider';
import FlashSale from '../components/features/FlashSale';
import FeaturedProducts from '../components/features/FeaturedProducts';
import BrandsCarousel from '../components/features/BrandsCarousel';
import Testimonials from '../components/features/Testimonials';
import BlogPreview from '../components/features/BlogPreview';

const Home = () => {
    return (
        <div className="animate-fade-in">
            <Hero />
            <CategorySlider />
            <FlashSale />
            <FeaturedProducts title="Best Sellers" />
            <FeaturedProducts title="New Arrivals" />
            <BrandsCarousel />
            <Testimonials />
            <BlogPreview />
        </div>
    );
};

export default Home;
