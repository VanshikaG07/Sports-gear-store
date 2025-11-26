const About = () => {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-3xl mx-auto text-center mb-16">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">About SportGear</h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                    We are passionate about sports and committed to providing athletes with the best equipment to help them reach their full potential.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                    <img src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&auto=format&fit=crop&q=80" alt="Our Team" className="w-full h-full object-cover" />
                </div>
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Our Mission</h2>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
                        At SportGear, our mission is simple: to empower athletes of all levels. Whether you're a professional competitor or a weekend warrior, we believe you deserve gear that performs as hard as you do.
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 text-lg">
                        Founded in 2023, we've quickly grown from a small local shop to a leading online retailer, thanks to our dedication to quality, innovation, and customer satisfaction.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Premium Quality</h3>
                    <p className="text-gray-600 dark:text-gray-400">We partner with top brands to ensure every product meets rigorous standards.</p>
                </div>
                <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Expert Support</h3>
                    <p className="text-gray-600 dark:text-gray-400">Our team of sports enthusiasts is here to help you find exactly what you need.</p>
                </div>
                <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Community First</h3>
                    <p className="text-gray-600 dark:text-gray-400">We support local sports programs and initiatives to give back to the community.</p>
                </div>
            </div>
        </div>
    );
};

export default About;
