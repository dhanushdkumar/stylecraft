// Product detail page functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeProductPage();
});

let currentProduct = null;
let selectedSize = '';
let selectedColor = '';
let selectedQuantity = 1;

function initializeProductPage() {
    loadProductFromURL();
    initializeImageGallery();
    initializeProductOptions();
    initializeQuantitySelector();
    initializeActionButtons();
    initializeTabs();
    initializeZoomModal();
    loadRelatedProducts();
}

// Load product based on URL parameter
function loadProductFromURL() {
    const productId = getURLParameter('id');
    if (!productId) {
        showNotification('Product not found.', 'error');
        window.location.href = 'shop.html';
        return;
    }

    currentProduct = getProductById(productId);
    if (!currentProduct) {
        showNotification('Product not found.', 'error');
        window.location.href = 'shop.html';
        return;
    }

    renderProductDetails();
    loadProductReviews();
}

// Render product details
function renderProductDetails() {
    if (!currentProduct) return;

    // Update page title and breadcrumb
    document.title = `${currentProduct.name} - StyleCraft`;
    const breadcrumb = document.getElementById('productBreadcrumb');
    if (breadcrumb) {
        breadcrumb.textContent = currentProduct.name;
    }

    // Render product badges
    const badges = [];
    if (currentProduct.isNew) badges.push('<span class="badge badge-new">New</span>');
    if (currentProduct.isSale) badges.push('<span class="badge badge-sale">Sale</span>');
    
    const badgesContainer = document.getElementById('productBadges');
    if (badgesContainer) {
        badgesContainer.innerHTML = badges.join('');
    }

    // Product title
    const titleElement = document.getElementById('productTitle');
    if (titleElement) {
        titleElement.textContent = currentProduct.name;
    }

    // Product rating
    const ratingContainer = document.getElementById('productRating');
    if (ratingContainer) {
        ratingContainer.innerHTML = `
            <div class="stars">
                ${generateStars(currentProduct.rating)}
            </div>
            <span class="rating-text">(${currentProduct.reviewCount} reviews)</span>
        `;
    }

    // Product price
    const priceContainer = document.getElementById('productPrice');
    if (priceContainer) {
        const originalPriceHTML = currentProduct.originalPrice 
            ? `<span class="original-price">${formatPrice(currentProduct.originalPrice)}</span>` 
            : '';
        
        priceContainer.innerHTML = `
            <span class="current-price">${formatPrice(currentProduct.price)}</span>
            ${originalPriceHTML}
        `;
    }

    // Product description
    const descriptionElement = document.getElementById('productDescription');
    if (descriptionElement) {
        descriptionElement.textContent = currentProduct.description;
    }

    // Detailed content for description tab
    const detailContent = document.getElementById('productDetailContent');
    if (detailContent) {
        detailContent.innerHTML = `
            <p>${currentProduct.description}</p>
            <h4>Material</h4>
            <p>${currentProduct.material || 'Premium quality materials'}</p>
            <h4>Care Instructions</h4>
            <ul>
                <li>Machine wash cold with like colors</li>
                <li>Do not bleach</li>
                <li>Tumble dry low</li>
                <li>Iron on low heat if needed</li>
            </ul>
            <h4>Features</h4>
            <ul>
                <li>Premium quality construction</li>
                <li>Comfortable fit</li>
                <li>Durable materials</li>
                <li>Modern styling</li>
            </ul>
        `;
    }

    // Set default selections
    selectedSize = currentProduct.sizes[0] || '';
    selectedColor = currentProduct.colors[0] || '';
}

// Initialize image gallery
function initializeImageGallery() {
    if (!currentProduct) return;

    const mainImage = document.getElementById('mainProductImage');
    const thumbnailsContainer = document.getElementById('imageThumbnails');

    if (!mainImage || !thumbnailsContainer) return;

    // Set main image
    mainImage.src = currentProduct.images[0] || currentProduct.image;
    mainImage.alt = currentProduct.name;

    // Create thumbnails
    const images = currentProduct.images.length > 0 ? currentProduct.images : [currentProduct.image];
    thumbnailsContainer.innerHTML = images.map((image, index) => `
        <div class="thumbnail ${index === 0 ? 'active' : ''}" data-image="${image}">
            <img src="${image}" alt="${currentProduct.name} ${index + 1}" loading="lazy">
        </div>
    `).join('');

    // Thumbnail click handlers
    const thumbnails = thumbnailsContainer.querySelectorAll('.thumbnail');
    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            const imageUrl = this.dataset.image;
            
            // Update main image
            mainImage.src = imageUrl;
            
            // Update active thumbnail
            thumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Initialize product options
function initializeProductOptions() {
    if (!currentProduct) return;

    // Size options
    const sizeContainer = document.getElementById('sizeOptions');
    if (sizeContainer && currentProduct.sizes.length > 0) {
        sizeContainer.innerHTML = currentProduct.sizes.map(size => `
            <button class="size-option ${size === selectedSize ? 'active' : ''}" data-size="${size}">
                ${size}
            </button>
        `).join('');

        // Size click handlers
        const sizeButtons = sizeContainer.querySelectorAll('.size-option');
        sizeButtons.forEach(button => {
            button.addEventListener('click', function() {
                selectedSize = this.dataset.size;
                
                // Update active state
                sizeButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }

    // Color options
    const colorContainer = document.getElementById('colorOptions');
    if (colorContainer && currentProduct.colors.length > 0) {
        colorContainer.innerHTML = currentProduct.colors.map(color => `
            <button class="color-option ${color === selectedColor ? 'active' : ''}" data-color="${color}">
                <span class="color-swatch" style="background: ${getColorValue(color)}"></span>
                ${color}
            </button>
        `).join('');

        // Color click handlers
        const colorButtons = colorContainer.querySelectorAll('.color-option');
        colorButtons.forEach(button => {
            button.addEventListener('click', function() {
                selectedColor = this.dataset.color;
                
                // Update active state
                colorButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
}

// Get color value for color swatch
function getColorValue(colorName) {
    const colorMap = {
        'black': '#000000',
        'white': '#ffffff',
        'blue': '#2563eb',
        'navy': '#1e3a8a',
        'light blue': '#60a5fa',
        'gray': '#6b7280',
        'grey': '#6b7280',
        'brown': '#92400e',
        'tan': '#d2b48c',
        'khaki': '#f0e68c',
        'olive': '#6b8e23',
        'green': '#16a34a',
        'red': '#dc2626'
    };
    
    return colorMap[colorName.toLowerCase()] || '#a0aec0';
}

// Initialize quantity selector
function initializeQuantitySelector() {
    const quantityInput = document.getElementById('quantity');
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');

    if (!quantityInput || !decreaseBtn || !increaseBtn) return;

    decreaseBtn.addEventListener('click', function() {
        const currentValue = parseInt(quantityInput.value);
        if (currentValue > 1) {
            quantityInput.value = currentValue - 1;
            selectedQuantity = currentValue - 1;
        }
    });

    increaseBtn.addEventListener('click', function() {
        const currentValue = parseInt(quantityInput.value);
        const maxValue = parseInt(quantityInput.max) || 10;
        if (currentValue < maxValue) {
            quantityInput.value = currentValue + 1;
            selectedQuantity = currentValue + 1;
        }
    });

    quantityInput.addEventListener('change', function() {
        const value = parseInt(this.value);
        const min = parseInt(this.min) || 1;
        const max = parseInt(this.max) || 10;
        
        if (value < min) {
            this.value = min;
            selectedQuantity = min;
        } else if (value > max) {
            this.value = max;
            selectedQuantity = max;
        } else {
            selectedQuantity = value;
        }
    });
}

// Initialize action buttons
function initializeActionButtons() {
    const addToCartBtn = document.getElementById('addToCartBtn');
    const buyNowBtn = document.getElementById('buyNowBtn');
    const wishlistBtn = document.getElementById('wishlistBtn');

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            if (!selectedSize && currentProduct.sizes.length > 0) {
                showNotification('Please select a size.', 'error');
                return;
            }
            
            if (!selectedColor && currentProduct.colors.length > 0) {
                showNotification('Please select a color.', 'error');
                return;
            }

            addToCart(currentProduct.id, selectedQuantity, selectedSize, selectedColor);
        });
    }

    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', function() {
            if (!selectedSize && currentProduct.sizes.length > 0) {
                showNotification('Please select a size.', 'error');
                return;
            }
            
            if (!selectedColor && currentProduct.colors.length > 0) {
                showNotification('Please select a color.', 'error');
                return;
            }

            // Add to cart and redirect to checkout
            addToCart(currentProduct.id, selectedQuantity, selectedSize, selectedColor);
            setTimeout(() => {
                window.location.href = 'checkout.html';
            }, 500);
        });
    }

    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', function() {
            toggleWishlist(currentProduct.id);
            updateWishlistButton();
        });
        
        // Update wishlist button state
        updateWishlistButton();
    }
}

// Update wishlist button state
function updateWishlistButton() {
    const wishlistBtn = document.getElementById('wishlistBtn');
    if (!wishlistBtn || !currentProduct) return;

    const wishlist = getWishlist();
    const isInWishlist = wishlist.includes(currentProduct.id);

    if (isInWishlist) {
        wishlistBtn.innerHTML = '<i class="fas fa-heart"></i>';
        wishlistBtn.classList.add('active');
    } else {
        wishlistBtn.innerHTML = '<i class="far fa-heart"></i>';
        wishlistBtn.classList.remove('active');
    }
}

// Initialize tabs
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.dataset.tab;
            
            // Remove active class from all tabs and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            const targetContent = document.getElementById(tabId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// Initialize zoom modal
function initializeZoomModal() {
    const zoomIcon = document.querySelector('.zoom-icon');
    const zoomModal = document.getElementById('zoomModal');
    const zoomImage = document.getElementById('zoomImage');
    const closeZoom = document.querySelector('.close-zoom');

    if (!zoomIcon || !zoomModal || !zoomImage || !closeZoom) return;

    zoomIcon.addEventListener('click', function() {
        const mainImage = document.getElementById('mainProductImage');
        if (mainImage) {
            zoomImage.src = mainImage.src;
            zoomModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });

    closeZoom.addEventListener('click', function() {
        zoomModal.classList.remove('active');
        document.body.style.overflow = '';
    });

    zoomModal.addEventListener('click', function(e) {
        if (e.target === zoomModal) {
            zoomModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// Load product reviews
function loadProductReviews() {
    if (!currentProduct) return;

    const productReviews = reviews[currentProduct.id] || [];
    
    // Update average rating
    const avgRatingElement = document.getElementById('avgRating');
    const avgStarsElement = document.getElementById('avgStars');
    const totalReviewsElement = document.getElementById('totalReviews');

    if (avgRatingElement) {
        avgRatingElement.textContent = currentProduct.rating.toFixed(1);
    }
    
    if (avgStarsElement) {
        avgStarsElement.innerHTML = generateStars(currentProduct.rating);
    }
    
    if (totalReviewsElement) {
        totalReviewsElement.textContent = `${currentProduct.reviewCount} Reviews`;
    }

    // Render reviews
    const reviewsList = document.getElementById('reviewsList');
    if (reviewsList) {
        if (productReviews.length === 0) {
            reviewsList.innerHTML = `
                <div class="no-reviews">
                    <p>No reviews yet. Be the first to review this product!</p>
                </div>
            `;
        } else {
            reviewsList.innerHTML = productReviews.map(review => `
                <div class="review-item">
                    <div class="review-header">
                        <div class="reviewer-info">
                            <h4>${review.userName}</h4>
                            <div class="stars">
                                ${generateStars(review.rating)}
                            </div>
                        </div>
                        <span class="review-date">${formatDate(review.date)}</span>
                    </div>
                    <p class="review-text">${review.comment}</p>
                </div>
            `).join('');
        }
    }

    // Load more reviews button
    const loadMoreReviews = document.getElementById('loadMoreReviews');
    if (loadMoreReviews) {
        if (productReviews.length <= 3) {
            loadMoreReviews.style.display = 'none';
        } else {
            loadMoreReviews.addEventListener('click', function() {
                // In a real app, this would load more reviews from the server
                showNotification('All reviews loaded.', 'info');
                this.style.display = 'none';
            });
        }
    }
}

// Load related products
function loadRelatedProducts() {
    if (!currentProduct) return;

    const relatedProductsContainer = document.getElementById('relatedProducts');
    if (!relatedProductsContainer) return;

    // Get products from the same category, excluding current product
    const relatedProducts = products
        .filter(product => 
            product.category === currentProduct.category && 
            product.id !== currentProduct.id
        )
        .slice(0, 4);

    if (relatedProducts.length === 0) {
        // If no products in same category, show random products
        const randomProducts = products
            .filter(product => product.id !== currentProduct.id)
            .sort(() => 0.5 - Math.random())
            .slice(0, 4);
        
        relatedProductsContainer.innerHTML = randomProducts
            .map(product => createProductCard(product))
            .join('');
    } else {
        relatedProductsContainer.innerHTML = relatedProducts
            .map(product => createProductCard(product))
            .join('');
    }

    // Update wishlist UI for related products
    setTimeout(updateWishlistUI, 100);
}

// Handle browser back/forward buttons
window.addEventListener('popstate', function() {
    loadProductFromURL();
});

// Add structured data for SEO (JSON-LD)
function addStructuredData() {
    if (!currentProduct) return;

    const structuredData = {
        "@context": "https://schema.org/",
        "@type": "Product",
        "name": currentProduct.name,
        "image": currentProduct.images || [currentProduct.image],
        "description": currentProduct.description,
        "brand": {
            "@type": "Brand",
            "name": "StyleCraft"
        },
        "offers": {
            "@type": "Offer",
            "url": window.location.href,
            "priceCurrency": "USD",
            "price": currentProduct.price,
            "availability": "https://schema.org/InStock"
        },
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": currentProduct.rating,
            "reviewCount": currentProduct.reviewCount
        }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);
}

// Initialize structured data
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(addStructuredData, 1000);
});