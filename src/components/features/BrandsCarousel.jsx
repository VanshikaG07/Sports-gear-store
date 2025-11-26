const BrandsCarousel = () => {
    const brands = [
        { name: 'Nike', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg' },
        { name: 'Adidas', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg' },
        { name: 'Puma', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/88/Puma_Logo.png' }, // Placeholder, might need better SVG
        { name: 'Under Armour', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Under_armour_logo.svg' },
        { name: 'Reebok', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Reebok_2019_logo.svg' },
    ];

    return (
        <section className="py-12 bg-gray-50 dark:bg-dark border-y border-gray-200 dark:border-gray-700">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-8">Trusted by Top Brands</h2>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                    {brands.map((brand) => (
                        <div key={brand.name} className="w-24 h-12 flex items-center justify-center">
                            {/* Using text for simplicity if images fail, but trying images first */}
                            <span className="text-xl font-bold text-gray-500 dark:text-gray-400">{brand.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BrandsCarousel;
