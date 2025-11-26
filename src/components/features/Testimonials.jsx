import Card from '../common/Card';
import { Star } from 'lucide-react';

const Testimonials = () => {
    const testimonials = [
        {
            id: 1,
            name: "Alex Johnson",
            role: "Pro Athlete",
            content: "The quality of the gear is unmatched. Highly recommended for serious athletes.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60"
        },
        {
            id: 2,
            name: "Maria Garcia",
            role: "Fitness Coach",
            content: "Great customer service and fast delivery. The products are exactly as described.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60"
        },
        {
            id: 3,
            name: "David Kim",
            role: "Marathon Runner",
            content: "I've improved my time significantly since using their running shoes. Fantastic!",
            rating: 4,
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60"
        }
    ];

    return (
        <section className="py-16 bg-white dark:bg-secondary">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">What Our Athletes Say</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial) => (
                        <Card key={testimonial.id} className="p-6 text-center" hover>
                            <div className="w-16 h-16 mx-auto rounded-full overflow-hidden mb-4 border-2 border-primary">
                                <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex justify-center mb-3">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`h-4 w-4 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                                    />
                                ))}
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 mb-4 italic">"{testimonial.content}"</p>
                            <h4 className="font-bold text-gray-900 dark:text-white">{testimonial.name}</h4>
                            <span className="text-sm text-primary">{testimonial.role}</span>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
