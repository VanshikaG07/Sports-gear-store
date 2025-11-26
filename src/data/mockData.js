export const products = [
    {
        id: 1,
        name: "Pro Speed Football",
        category: "Football",
        price: 29.99,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        brand: "Nike",
        discount: 10,
        new: true,
        description: "Professional grade football designed for speed and accuracy.",
        specs: { weight: "450g", material: "Synthetic Leather", size: "5" },
        reviews: []
    },
    {
        id: 2,
        name: "Elite Cricket Bat",
        category: "Cricket",
        price: 149.99,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        brand: "MRF",
        discount: 0,
        new: false,
        description: "English Willow bat for power hitters.",
        specs: { weight: "1.2kg", material: "English Willow", size: "Short Handle" },
        reviews: []
    },
    {
        id: 3,
        name: "Urban Running Shoes",
        category: "Gym & Fitness",
        price: 89.99,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        brand: "Adidas",
        discount: 15,
        new: true,
        description: "Lightweight running shoes for daily training.",
        specs: { weight: "250g", material: "Mesh", size: "UK 9" },
        reviews: []
    },
    {
        id: 4,
        name: "Pro Basketball",
        category: "Basketball",
        price: 34.99,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1519861531473-9200263931a2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        brand: "Spalding",
        discount: 5,
        new: false,
        description: "Official size and weight basketball.",
        specs: { weight: "600g", material: "Composite Leather", size: "7" },
        reviews: []
    },
    {
        id: 5,
        name: "Tennis Racket Pro",
        category: "Tennis",
        price: 199.99,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        brand: "Wilson",
        discount: 20,
        new: true,
        description: "Professional tennis racket for control and spin.",
        specs: { weight: "300g", material: "Graphite", size: "G3" },
        reviews: []
    }
];

export const categories = [
    { id: 1, name: "Football", image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
    { id: 2, name: "Cricket", image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
    { id: 3, name: "Gym & Fitness", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
    { id: 4, name: "Basketball", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
    { id: 5, name: "Tennis", image: "https://images.unsplash.com/photo-1595435934249-fd96316c5658?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
    { id: 6, name: "Cycling", image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
    { id: 7, name: "Swimming", image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
    { id: 8, name: "Hiking", image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
];

export const users = [
    { id: 1, name: "John Doe", email: "john@example.com", role: "user", password: "password123" },
    { id: 2, name: "Admin User", email: "admin@example.com", role: "admin", password: "adminpassword" }
];

export const blogs = [
    {
        id: 1,
        title: "Top 10 Football Drills for Beginners",
        excerpt: "Improve your game with these essential drills.",
        image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        author: "Coach Mike",
        date: "2023-10-15",
        content: "Full content here..."
    },
    {
        id: 2,
        title: "Choosing the Right Running Shoes",
        excerpt: "A guide to finding the perfect fit for your feet.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        author: "Sarah Fit",
        date: "2023-10-20",
        content: "Full content here..."
    }
];
