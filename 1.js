

        // --- Shopping Cart Logic ---
        let cart = [];

        const cartSidebar = document.getElementById('cart-sidebar');
        const cartOverlay = document.getElementById('cart-overlay');
        const cartToggleBtn = document.getElementById('cart-toggle');
        const closeCartBtn = document.getElementById('close-cart');
        const cartItemsContainer = document.getElementById('cart-items');
        const cartCountSpan = document.getElementById('cart-count');
        const cartTotalSpan = document.getElementById('cart-total');

        /**
         * Renders the items currently in the cart to the sidebar.
         */
        function renderCart() {
            cartItemsContainer.innerHTML = '';

            if (cart.length === 0) {
                cartItemsContainer.classList.remove('cart-has-items');
                cartItemsContainer.innerHTML = `
                    <div class="text-center py-8" id="empty-cart-message">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-gray-400" fill="none"
                            viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1"
                                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <p class="mt-4 text-gray-500">Your cart is empty</p>
                    </div>
                `;
            } else {
                cartItemsContainer.classList.add('cart-has-items');
                cart.forEach(item => {
                    const cartItemHTML = `
                        <div class="flex items-center border-b pb-4">
                            <div class="flex-grow">
                                <p class="font-semibold text-gray-800">${item.name}</p>
                                <p class="text-sm text-gray-500">Price: ₹${(item.price * item.quantity).toLocaleString('en-IN')}</p>
                            </div>
                            <div class="flex items-center space-x-2">
                                <span class="text-lg font-medium">x${item.quantity}</span>
                                <button class="text-red-500 hover:text-red-700 remove-from-cart" data-id="${item.id}">
                                    <i class="fas fa-trash-alt text-sm"></i>
                                </button>
                            </div>
                        </div>
                    `;
                    cartItemsContainer.insertAdjacentHTML('beforeend', cartItemHTML);
                });
            }

            // Update total and count
            updateCartSummary();
        }

        /**
         * Updates the total price and item count in the cart summary.
         */
        function updateCartSummary() {
            const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

            cartCountSpan.textContent = totalItems;
            cartTotalSpan.textContent = `₹${total.toLocaleString('en-IN')}`;

            // Animate cart icon when count changes
            if (totalItems > 0 && totalItems > parseInt(cartToggleBtn.dataset.prevCount || 0)) {
                cartToggleBtn.classList.add('cart-animate');
                setTimeout(() => {
                    cartToggleBtn.classList.remove('cart-animate');
                }, 500);
            }
            cartToggleBtn.dataset.prevCount = totalItems;
        }

        /**
         * Adds a product to the cart or increments its quantity.
         * @param {string} id - Product ID.
         * @param {string} name - Product Name.
         * @param {number} price - Product Price.
         */
        function addToCart(id, name, price) {
            const existingItem = cart.find(item => item.id === id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, name, price, quantity: 1 });
            }

            renderCart();
            openCart();
        }

        /**
         * Removes a product from the cart completely.
         * @param {string} id - Product ID to remove.
         */
        function removeFromCart(id) {
            cart = cart.filter(item => item.id !== id);
            renderCart();
        }
        /**
         * Event listener for all "Add to cart" buttons.
         */
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function (e) {
                e.preventDefault(); 

                // Get product details from the data attributes
                const id = this.dataset.productId;
                const name = this.dataset.productName;
                const price = parseFloat(this.dataset.productPrice); 

                if (id && name && !isNaN(price)) {
                    addToCart(id, name, price);
                } else {
                    console.error('Missing product data for cart addition.');
                }
            });
        });

        // Event listener delegation for dynamically added remove buttons
        cartItemsContainer.addEventListener('click', function (e) {
            if (e.target.closest('.remove-from-cart')) {
                const id = e.target.closest('.remove-from-cart').dataset.id;
                if (id) {
                    removeFromCart(id);
                }
            }
        });

        // --- Sidebar Toggle Logic ---

        function openCart() {
            cartSidebar.classList.remove('translate-x-full');
            cartOverlay.classList.remove('hidden');
        }

        function closeCart() {
            cartSidebar.classList.add('translate-x-full');
            cartOverlay.classList.add('hidden');
        }

        // Toggle button listener
        cartToggleBtn.addEventListener('click', openCart);

        // Close button listener
        closeCartBtn.addEventListener('click', closeCart);

        // Overlay close listener
        cartOverlay.addEventListener('click', closeCart);

        // --- Other Scripts ---

        // Mobile/Touch Support: Toggle on click
        function toggleCard(card) {
            if (window.innerWidth <= 768) {
                // Close other active cards first
                document.querySelectorAll('.card.active').forEach(c => {
                    if (c !== card) {
                        c.classList.remove('active');
                    }
                });
                card.classList.toggle('active');
            }
        }

        // Close on outside click (for mobile)
        document.addEventListener('click', function (e) {
            if (window.innerWidth <= 768 && !e.target.closest('.card')) {
                document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
            }
        });



        // card ka kam (Show More/Show Less)
        const toggleButton = document.getElementById("toggleBtn");

        const allCards = document.querySelectorAll(".col-lg-3 .card");
        toggleButton.addEventListener("click", () => {
            // Find all direct parent columns of cards that are currently hidden
            const hiddenCols = document.querySelectorAll(".row > .col-12.hidden");

            if (hiddenCols.length > 0) {
                // Show all hidden cards' containers
                hiddenCols.forEach(col => {
                    col.classList.remove("hidden");
                });
                toggleButton.textContent = "Show Less";
            } else {
                // If the button is "Show Less", hide all cards starting from the 5th one
                // You'll need to update your HTML with more than 4 cards for this to work properly.
                // Since there are only 4, this won't do anything currently.
                // For a proper implementation, you would need to add the 'hidden' class to the card's parent column.
            }
        });

        // Initial call to set up the cart summary
        updateCartSummary();


        //is sa nichay ka mat chon aap log plzzzz
    
        // Mobile/Touch Support: Toggle on click
        function toggleCard(card) {
            if (window.innerWidth <= 768) {
                card.classList.toggle('active');
            }
        }

        // Close on outside click (for mobile)
        document.addEventListener('click', function (e) {
            if (!e.target.closest('.card')) {
                document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
            }
        });



        // card ka kam
        const button = document.getElementById("toggleBtn");
        const hiddenCards = document.querySelectorAll(".card.hidden");

        button.addEventListener("click", () => {
            hiddenCards.forEach(card => {
                card.classList.toggle("hidden");
            });

            // Button text change
            if (button.textContent === "Show More") {
                button.textContent = "Show Less";
            } else {
                button.textContent = "Show More";
            }
        });



    window.addEventListener('scroll', function() {
      const navbar = document.getElementById('head');
      if (window.scrollY > 50) { // 50px scroll hone par
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });



    




