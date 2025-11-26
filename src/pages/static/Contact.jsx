import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">Contact Us</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                {/* Contact Info */}
                <div className="space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Get in Touch</h2>
                        <p className="text-gray-600 dark:text-gray-400 mb-8">
                            Have questions about our products or your order? We're here to help. Reach out to us via email, phone, or visit our store.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-start space-x-4">
                            <div className="p-3 bg-primary/10 rounded-lg text-primary">
                                <Mail className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white">Email</h3>
                                <p className="text-gray-600 dark:text-gray-400">support@sportgear.com</p>
                                <p className="text-gray-600 dark:text-gray-400">sales@sportgear.com</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="p-3 bg-primary/10 rounded-lg text-primary">
                                <Phone className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white">Phone</h3>
                                <p className="text-gray-600 dark:text-gray-400">+1 (555) 123-4567</p>
                                <p className="text-sm text-gray-500">Mon-Fri 9am-6pm EST</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="p-3 bg-primary/10 rounded-lg text-primary">
                                <MapPin className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white">Location</h3>
                                <p className="text-gray-600 dark:text-gray-400">123 Sport St, Suite 100</p>
                                <p className="text-gray-600 dark:text-gray-400">New York, NY 10001</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white dark:bg-secondary p-8 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Send us a Message</h2>
                    <form className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <Input label="First Name" placeholder="John" />
                            <Input label="Last Name" placeholder="Doe" />
                        </div>
                        <Input label="Email" type="email" placeholder="john@example.com" />
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
                            <textarea
                                rows="4"
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                placeholder="How can we help you?"
                            ></textarea>
                        </div>
                        <Button variant="primary" className="w-full">Send Message</Button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
