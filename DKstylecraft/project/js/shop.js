// Shop page functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeShopPage();
});

let currentFilters = {
    categories: [],
    priceRange: [0, 500],
    sizes: [],
    colors: []
};

let currentSort = 'featured';
let currentSearchQuery = '';
let filteredProducts = [...products];

function initializeShopPage() {
    initializeFilters();
    initializeSorting();
    initializePriceSlider();
    initializeMobileFilters();
    loadUrlParameters();
    applyFiltersAndRender();
    updateProductCount();
}

// Load URL parameters for initial filtering
function loadUrlParameters() {
    const category = getURLParameter('category');
    const search = getURLParameter('search');
    const newOnly = getURLParameter('new');

    if (category) {
        currentFilters.categories = [category];
        // Check the category filter
        const categoryCheckbox = document.querySelector(`input[name="category"][value="${category}"]`);
        if (categoryCheckbox) {
            categoryCheckbox.checked = true;
        }
    }

    if (search) {
        currentSearchQuery = search;
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.value = search;
        }
    }

    if (newOnly === 'true') {
        // Filter only new products
        filteredProducts = products.filter(product => product.isNew);
    }
}

// Filter functionality
function initializeFilters() {
    // Category filters
    const categoryCheckboxes = document.querySelectorAll('input[name="category"]');
    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                currentFilters.categories.push(this.value);
            } else {
                currentFilters.categories = currentFilters.categories.filter(cat => cat !== this.value);
            }
            applyFiltersAndRender();
        });
    });

    // Size filters
    const sizeCheckboxes = document.querySelectorAll('input[name="size"]');
    sizeCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                currentFilters.sizes.push(this.value);
            } else {
                currentFilters.sizes = currentFilters.sizes.filter(size => size !== this.value);
            }
            applyFiltersAndRender();
        });
    });

    // Color filters
    const colorCheckboxes = document.querySelectorAll('input[name="color"]');
    colorCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                currentFilters.colors.push(this.value);
            } else {
                currentFilters.colors = currentFilters.colors.filter(color => color !== this.value);
            }
            applyFiltersAndRender();
        });
    });

    // Clear filters
    const clearFiltersBtn = document.getElementById('clearFilters');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function() {
            clearAllFilters();
        });
    }
}

// Price slider functionality
function initializePriceSlider() {
    const priceSlider = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    
    if (!priceSlider || !priceValue) return;

    priceSlider.addEventListener('input', function() {
        const value = parseInt(this.value);
        priceValue.textContent = `$${value}`;
        currentFilters.priceRange = [0, value];
        
        // Debounce the filter application
        clearTimeout(this.filterTimeout);
        this.filterTimeout = setTimeout(() => {
            applyFiltersAndRender();
        }, 300);
    });
}

// Sorting functionality
function initializeSorting() {
    const sortSelect = document.getElementById('sortSelect');
    if (!sortSelect) return;

    sortSelect.addEventListener('change', function() {
        currentSort = this.value;
        applyFiltersAndRender();
    });
}

// Mobile filters functionality
function initializeMobileFilters() {
    const mobileFiltersToggle = document.getElementById('mobileFiltersToggle');
    const filtersSidebar = document.getElementById('filtersSidebar');
    
    if (!mobileFiltersToggle || !filtersSidebar) return;

    mobileFiltersToggle.addEventListener('click', function() {
        filtersSidebar.classList.toggle('active');
        document.body.style.overflow = filtersSidebar.classList.contains('active') ? 'hidden' : '';
    });

    // Close filters when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768 && 
            !filtersSidebar.contains(e.target) && 
            !mobileFiltersToggle.contains(e.target)) {
            filtersSidebar.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// Apply filters and render products
function applyFiltersAndRender() {
    showLoading('productsGrid');
    
    setTimeout(() => {
        // Start with all products or search results
        let productsToFilter = currentSearchQuery 
            ? searchProducts(currentSearchQuery)
            : [...products];

        // Apply filters
        filteredProducts = filterProducts(productsToFilter, currentFilters);
        
        // Apply sorting
        filteredProducts = sortProducts(filteredProducts, currentSort);
        
        // Render products
        renderProducts(filteredProducts);
        updateProductCount();
        updateWishlistUI();
        
        hideLoading();
    }, 300);
}

// Render products
function renderProducts(productsToRender) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    if (productsToRender.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-products" style="grid-column: 1 / -1; text-align: center; padding: 4rem 2rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: #a0aec0; margin-bottom: 1rem;"></i>
                <h3 style="margin-bottom: 1rem; color: #2d3748;">No products found</h3>
                <p style="color: #718096; margin-bottom: 2rem;">Try adjusting your filters or search terms.</p>
                <button class="btn btn-primary" onclick="clearAllFilters()">Clear All Filters</button>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = productsToRender
        .map(product => createProductCard(product))
        .join('');
}

// Update product count
function updateProductCount() {
    const productCountElement = document.getElementById('productCount');
    if (!productCountElement) return;

    const count = filteredProducts.length;
    productCountElement.textContent = `${count} Product${count !== 1 ? 's' : ''}`;
}

// Clear all filters
function clearAllFilters() {
    // Reset filter state
    currentFilters = {
        categories: [],
        priceRange: [0, 500],
        sizes: [],
        colors: []
    };
    currentSearchQuery = '';

    // Reset UI elements
    const checkboxes = document.querySelectorAll('.filter-option input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });

    const priceSlider = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    if (priceSlider && priceValue) {
        priceSlider.value = 500;
        priceValue.textContent = '$500';
    }

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = '';
    }

    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.value = 'featured';
        currentSort = 'featured';
    }

    // Clear URL parameters
    const url = new URL(window.location.href);
    url.search = '';
    window.history.pushState({}, '', url.toString());

    // Reapply filters
    applyFiltersAndRender();
}

// Enhanced filter function
function filterProducts(productsArray, filters) {
    let filtered = [...productsArray];

    // Category filter
    if (filters.categories && filters.categories.length > 0) {
        filtered = filtered.filter(product =>
            filters.categories.some(cat => 
                product.category.toLowerCase() === cat.toLowerCase()
            )
        );
    }

    // Price filter
    if (filters.priceRange) {
        const [min, max] = filters.priceRange;
        filtered = filtered.filter(product =>
            product.price >= min && product.price <= max
        );
    }

    // Size filter
    if (filters.sizes && filters.sizes.length > 0) {
        filtered = filtered.filter(product =>
            filters.sizes.some(size => product.sizes.includes(size))
        );
    }

    // Color filter
    if (filters.colors && filters.colors.length > 0) {
        filtered = filtered.filter(product =>
            filters.colors.some(color => 
                product.colors.some(productColor => 
                    productColor.toLowerCase().includes(color.toLowerCase())
                )
            )
        );
    }

    return filtered;
}

// Search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    let searchTimeout;
    
    searchInput.addEventListener('input', function(e) {
        clearTimeout(searchTimeout);
        const query = e.target.value.trim();
        
        searchTimeout = setTimeout(() => {
            currentSearchQuery = query;
            applyFiltersAndRender();
            
            // Update URL
            if (query) {
                setURLParameter('search', query);
            } else {
                const url = new URL(window.location.href);
                url.searchParams.delete('search');
                window.history.pushState({}, '', url.toString());
            }
        }, 300);
    });
});

// Infinite scroll or load more functionality
function initializeLoadMore() {
    const loadMoreBtn = document.getElementById('loadMore');
    if (!loadMoreBtn) return;

    let currentPage = 1;
    const itemsPerPage = 12;

    loadMoreBtn.addEventListener('click', function() {
        const startIndex = currentPage * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const nextProducts = filteredProducts.slice(startIndex, endIndex);

        if (nextProducts.length > 0) {
            const productsGrid = document.getElementById('productsGrid');
            const newProductsHTML = nextProducts
                .map(product => createProductCard(product))
                .join('');
            
            productsGrid.insertAdjacentHTML('beforeend', newProductsHTML);
            currentPage++;
            
            // Update wishlist UI for new products
            setTimeout(updateWishlistUI, 100);
        }

        // Hide load more button if no more products
        if (endIndex >= filteredProducts.length) {
            loadMoreBtn.style.display = 'none';
        }
    });

    // Show/hide load more button based on product count
    const shouldShowLoadMore = filteredProducts.length > itemsPerPage;
    loadMoreBtn.style.display = shouldShowLoadMore ? 'block' : 'none';
}

// Filter by category from URL or category cards
function filterByCategory(category) {
    currentFilters.categories = [category];
    
    // Update UI
    const categoryCheckboxes = document.querySelectorAll('input[name="category"]');
    categoryCheckboxes.forEach(checkbox => {
        checkbox.checked = checkbox.value === category;
    });
    
    // Update URL
    setURLParameter('category', category);
    
    applyFiltersAndRender();
}

// Quick filter buttons (could be added to UI)
function createQuickFilters() {
    const quickFiltersContainer = document.createElement('div');
    quickFiltersContainer.className = 'quick-filters';
    quickFiltersContainer.innerHTML = `
        <button class="btn btn-secondary" onclick="filterByCategory('shirts')">Shirts</button>
        <button class="btn btn-secondary" onclick="filterByCategory('jeans')">Jeans</button>
        <button class="btn btn-secondary" onclick="filterByCategory('jackets')">Jackets</button>
        <button class="btn btn-secondary" onclick="filterByCategory('shoes')">Shoes</button>
        <button class="btn btn-secondary" onclick="showOnlyNewProducts()">New Arrivals</button>
        <button class="btn btn-secondary" onclick="showOnlySaleProducts()">Sale Items</button>
    `;
    
    return quickFiltersContainer;
}

// Show only new products
function showOnlyNewProducts() {
    filteredProducts = products.filter(product => product.isNew);
    renderProducts(filteredProducts);
    updateProductCount();
    setURLParameter('new', 'true');
}

// Show only sale products
function showOnlySaleProducts() {
    filteredProducts = products.filter(product => product.isSale);
    renderProducts(filteredProducts);
    updateProductCount();
    setURLParameter('sale', 'true');
}

// Handle window resize for mobile filters
window.addEventListener('resize', function() {
    const filtersSidebar = document.getElementById('filtersSidebar');
    if (window.innerWidth > 768 && filtersSidebar) {
        filtersSidebar.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Initialize load more functionality after initial render
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        initializeLoadMore();
    }, 500);
});