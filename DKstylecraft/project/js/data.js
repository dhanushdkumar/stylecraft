// Product data
const products = [
    {
        id: '1',
        name: 'Classic Denim Jacket',
        price: 89.99,
        originalPrice: 119.99,
        image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=500',
        images: [
            'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/3651597/pexels-photo-3651597.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        description: 'Premium quality denim jacket with vintage wash. Perfect for layering and casual wear. Made from 100% cotton with classic fit and timeless style.',
        category: 'jackets',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Blue', 'Black', 'Light Blue'],
        rating: 4.5,
        reviewCount: 124,
        isNew: false,
        isSale: true,
        material: '100% Cotton'
    },
    {
        id: '2',
        name: 'Premium Cotton T-Shirt',
        price: 24.99,
        image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
        images: [
            'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        description: 'Soft, comfortable cotton t-shirt with modern fit. Essential wardrobe staple for everyday wear.',
        category: 'shirts',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['White', 'Black', 'Navy', 'Gray'],
        rating: 4.7,
        reviewCount: 89,
        isNew: true,
        material: '100% Cotton'
    },
    {
        id: '3',
        name: 'Slim Fit Chinos',
        price: 59.99,
        image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=500',
        images: [
            'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        description: 'Modern slim-fit chinos crafted from premium cotton blend. Versatile for work and weekend.',
        category: 'jeans',
        sizes: ['28', '30', '32', '34', '36', '38'],
        colors: ['Khaki', 'Navy', 'Black', 'Olive'],
        rating: 4.3,
        reviewCount: 156,
        material: '98% Cotton, 2% Elastane'
    },
    {
        id: '4',
        name: 'Leather Oxford Shoes',
        price: 129.99,
        image: 'https://images.pexels.com/photos/3651628/pexels-photo-3651628.jpeg?auto=compress&cs=tinysrgb&w=500',
        images: [
            'https://images.pexels.com/photos/3651628/pexels-photo-3651628.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        description: 'Handcrafted leather Oxford shoes with classic styling. Perfect for formal and business occasions.',
        category: 'shoes',
        sizes: ['7', '8', '9', '10', '11', '12'],
        colors: ['Brown', 'Black', 'Tan'],
        rating: 4.8,
        reviewCount: 203,
        material: 'Genuine Leather'
    },
    {
        id: '5',
        name: 'Casual Button-Up Shirt',
        price: 49.99,
        image: 'https://images.pexels.com/photos/5698462/pexels-photo-5698462.jpeg?auto=compress&cs=tinysrgb&w=500',
        images: [
            'https://images.pexels.com/photos/5698462/pexels-photo-5698462.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/5698463/pexels-photo-5698463.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        description: 'Versatile button-up shirt in premium cotton. Great for both casual and semi-formal occasions.',
        category: 'shirts',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['White', 'Light Blue', 'Gray', 'Green'],
        rating: 4.4,
        reviewCount: 67,
        material: '100% Cotton'
    },
    {
        id: '6',
        name: 'Classic Wool Blazer',
        price: 199.99,
        image: 'https://images.pexels.com/photos/3651597/pexels-photo-3651597.jpeg?auto=compress&cs=tinysrgb&w=500',
        images: [
            'https://images.pexels.com/photos/3651597/pexels-photo-3651597.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        description: 'Tailored wool blazer with modern cut. Perfect for business meetings and formal events.',
        category: 'jackets',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Navy', 'Charcoal', 'Black'],
        rating: 4.6,
        reviewCount: 91,
        material: '80% Wool, 20% Polyester'
    },
    {
        id: '7',
        name: 'Casual Sneakers',
        price: 79.99,
        originalPrice: 99.99,
        image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=500',
        images: [
            'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        description: 'Comfortable casual sneakers for everyday wear. Breathable materials and cushioned sole.',
        category: 'shoes',
        sizes: ['7', '8', '9', '10', '11', '12'],
        colors: ['White', 'Black', 'Gray', 'Blue'],
        rating: 4.2,
        reviewCount: 145,
        isSale: true,
        material: 'Canvas & Rubber'
    },
    {
        id: '8',
        name: 'Slim Fit Jeans',
        price: 69.99,
        image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=500',
        images: [
            'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        description: 'Classic slim fit jeans with premium denim. Comfortable stretch and modern styling.',
        category: 'jeans',
        sizes: ['28', '30', '32', '34', '36', '38'],
        colors: ['Dark Blue', 'Light Blue', 'Black'],
        rating: 4.5,
        reviewCount: 198,
        material: '98% Cotton, 2% Elastane'
    },
    {
        id: '9',
        name: 'Polo Shirt',
        price: 39.99,
        image: 'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=500',
        images: [
            'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        description: 'Classic polo shirt in premium pique cotton. Perfect for smart-casual occasions.',
        category: 'shirts',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Navy', 'White', 'Green', 'Red'],
        rating: 4.3,
        reviewCount: 76,
        material: '100% Cotton Pique'
    },
    {
        id: '10',
        name: 'Leather Belt',
        price: 35.99,
        image: 'https://images.pexels.com/photos/934064/pexels-photo-934064.jpeg?auto=compress&cs=tinysrgb&w=500',
        images: [
            'https://images.pexels.com/photos/934064/pexels-photo-934064.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        description: 'Classic leather belt with metal buckle. Essential accessory for any wardrobe.',
        category: 'accessories',
        sizes: ['32', '34', '36', '38', '40', '42'],
        colors: ['Brown', 'Black'],
        rating: 4.4,
        reviewCount: 112,
        material: 'Genuine Leather'
    },
    {
        id: '11',
        name: 'Winter Coat',
        price: 249.99,
        image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=500',
        images: [
            'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/3651597/pexels-photo-3651597.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        description: 'Warm winter coat with premium insulation. Water-resistant and windproof.',
        category: 'jackets',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'Navy', 'Gray'],
        rating: 4.7,
        reviewCount: 83,
        isNew: true,
        material: 'Polyester & Down Fill'
    },
    {
        id: '12',
        name: 'Dress Shoes',
        price: 159.99,
        image: 'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=500',
        images: [
            'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/3651628/pexels-photo-3651628.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        description: 'Elegant dress shoes for formal occasions. Handcrafted with premium leather.',
        category: 'shoes',
        sizes: ['7', '8', '9', '10', '11', '12'],
        colors: ['Black', 'Brown'],
        rating: 4.8,
        reviewCount: 167,
        material: 'Genuine Leather'
    }
];

// Reviews data
const reviews = {
    '1': [
        {
            id: 1,
            userName: 'John D.',
            rating: 5,
            date: '2024-01-15',
            comment: 'Excellent quality denim jacket. Fits perfectly and looks great!'
        },
        {
            id: 2,
            userName: 'Mike S.',
            rating: 4,
            date: '2024-01-10',
            comment: 'Good jacket, but runs slightly small. Order one size up.'
        },
        {
            id: 3,
            userName: 'Alex R.',
            rating: 5,
            date: '2024-01-05',
            comment: 'Love this jacket! Great quality and fast shipping.'
        }
    ],
    '2': [
        {
            id: 1,
            userName: 'Sarah M.',
            rating: 5,
            date: '2024-01-12',
            comment: 'Super soft and comfortable. Perfect fit!'
        },
        {
            id: 2,
            userName: 'David L.',
            rating: 4,
            date: '2024-01-08',
            comment: 'Great basic t-shirt. Good value for money.'
        }
    ],
    '3': [
        {
            id: 1,
            userName: 'James W.',
            rating: 4,
            date: '2024-01-14',
            comment: 'Nice fit and quality. Perfect for office wear.'
        },
        {
            id: 2,
            userName: 'Robert K.',
            rating: 5,
            date: '2024-01-09',
            comment: 'Excellent chinos! Very comfortable and versatile.'
        }
    ],
    '4': [
        {
            id: 1,
            userName: 'Michael B.',
            rating: 5,
            date: '2024-01-13',
            comment: 'Beautiful shoes! Excellent craftsmanship and comfortable.'
        },
        {
            id: 2,
            userName: 'Thomas H.',
            rating: 5,
            date: '2024-01-07',
            comment: 'Perfect for business meetings. High quality leather.'
        }
    ]
};

// Sample orders data
const sampleOrders = [
    {
        id: 'ORD-001',
        date: '2024-01-15',
        status: 'delivered',
        total: 159.98,
        items: [
            { productId: '1', quantity: 1, size: 'M', color: 'Blue' },
            { productId: '2', quantity: 2, size: 'L', color: 'White' }
        ]
    },
    {
        id: 'ORD-002',
        date: '2024-01-10',
        status: 'shipped',
        total: 89.99,
        items: [
            { productId: '3', quantity: 1, size: '32', color: 'Navy' }
        ]
    },
    {
        id: 'ORD-003',
        date: '2024-01-05',
        status: 'confirmed',
        total: 249.99,
        items: [
            { productId: '11', quantity: 1, size: 'L', color: 'Black' }
        ]
    }
];

// Utility functions
function getProductById(id) {
    return products.find(product => product.id === id);
}

function getProductsByCategory(category) {
    if (!category) return products;
    return products.filter(product => 
        product.category.toLowerCase() === category.toLowerCase()
    );
}

function searchProducts(query) {
    if (!query) return products;
    const searchTerm = query.toLowerCase();
    return products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
}

function filterProducts(filters) {
    let filteredProducts = [...products];

    // Category filter
    if (filters.categories && filters.categories.length > 0) {
        filteredProducts = filteredProducts.filter(product =>
            filters.categories.some(cat => 
                product.category.toLowerCase() === cat.toLowerCase()
            )
        );
    }

    // Price filter
    if (filters.priceRange) {
        const [min, max] = filters.priceRange;
        filteredProducts = filteredProducts.filter(product =>
            product.price >= min && product.price <= max
        );
    }

    // Size filter
    if (filters.sizes && filters.sizes.length > 0) {
        filteredProducts = filteredProducts.filter(product =>
            filters.sizes.some(size => product.sizes.includes(size))
        );
    }

    // Color filter
    if (filters.colors && filters.colors.length > 0) {
        filteredProducts = filteredProducts.filter(product =>
            filters.colors.some(color => 
                product.colors.some(productColor => 
                    productColor.toLowerCase().includes(color.toLowerCase())
                )
            )
        );
    }

    return filteredProducts;
}

function sortProducts(products, sortBy) {
    const sortedProducts = [...products];
    
    switch (sortBy) {
        case 'price-low':
            return sortedProducts.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sortedProducts.sort((a, b) => b.price - a.price);
        case 'newest':
            return sortedProducts.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        case 'rating':
            return sortedProducts.sort((a, b) => b.rating - a.rating);
        default:
            return sortedProducts;
    }
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let starsHTML = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star star"></i>';
    }
    
    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt star"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star star empty"></i>';
    }
    
    return starsHTML;
}

function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        products,
        reviews,
        sampleOrders,
        getProductById,
        getProductsByCategory,
        searchProducts,
        filterProducts,
        sortProducts,
        generateStars,
        formatPrice,
        formatDate
    };
}