
    // 1. Pehle hum button aur menu ko un ki ID se pakarte hain.
    const menuButton = document.getElementById('menu-button');
    const navMenu = document.getElementById('nav-menu');

    // 2. Jab button par click ho ga, to yeh function chalega.
    menuButton.addEventListener('click', () => {
        // 3. 'hidden' class ko toggle karte hain.
        // Agar 'hidden' lagi hai, to hata de ga. Agar nahi lagi, to laga de ga.
        navMenu.classList.toggle('hidden');
    });
//gallery

   $(document).ready(function() {
            const $items = $('#gallery-slider .item');
            const totalItems = $items.length;
            
        
            const positions = [
                { transform: 'translateX(-450px) scale(0.75) rotateY(45deg)', opacity: 0.3, zIndex: 1 },
                { transform: 'translateX(-225px) scale(0.85) rotateY(30deg)', opacity: 0.6, zIndex: 2 }, 
                { transform: 'translateX(0) scale(1.1) rotateY(0deg)', opacity: 1, zIndex: 5 },        
                { transform: 'translateX(225px) scale(0.85) rotateY(-30deg)', opacity: 0.6, zIndex: 2 }, 
                { transform: 'translateX(450px) scale(0.75) rotateY(-45deg)', opacity: 0.3, zIndex: 1 }  
            ];

            let centerIndex = 2;  

            function updateCarousel() {
                $items.each(function(index) {
                    let newPosIndex = index - centerIndex;
                    
                  
                    if (newPosIndex < -2) newPosIndex += totalItems;
                    if (newPosIndex > 2) newPosIndex -= totalItems;

               
                    let cssPosIndex = newPosIndex + 2; 
                    
                    const newStyle = positions[cssPosIndex];
                    
                   
                    $(this).css({
                        'transform': newStyle.transform,
                        'opacity': newStyle.opacity,
                        'z-index': newStyle.zIndex
                    });
                    
                   
                    $(this).toggleClass('center', newPosIndex === 0);
                });
            }


            $items.on('click', function() {
                const clickedIndex = parseInt($(this).attr('data-index'));
                centerIndex = clickedIndex; 
                updateCarousel();
            });

          
            updateCarousel();
        });

// add to cart ka liya 
       document.addEventListener('DOMContentLoaded', function() {
            // Cart state
            let cart = [];
            let cartOpen = false;

            // DOM elements
            const cartSidebar = document.getElementById('cart-sidebar');
            const cartOverlay = document.getElementById('cart-overlay');
            const cartToggle = document.getElementById('cart-toggle');
            const closeCart = document.getElementById('close-cart');
            const cartCount = document.getElementById('cart-count');
            const cartTotal = document.getElementById('cart-total');
            const cartItems = document.getElementById('cart-items');
            const emptyCartMessage = document.getElementById('empty-cart-message');
            const checkoutBtn = document.getElementById('checkout-btn');
            
            // Quantity controls
            document.querySelectorAll('.quantity-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const productCard = this.closest('.bg-white');
                    const quantityElement = productCard.querySelector('.quantity');
                    let quantity = parseInt(quantityElement.textContent);
                    
                    if (this.classList.contains('plus')) {
                        quantity++;
                    } else if (this.classList.contains('minus') && quantity > 1) {
                        quantity--;
                    }
                    
                    quantityElement.textContent = quantity;
                });
            });

            // Add to cart functionality
            document.querySelectorAll('.add-to-cart').forEach(btn => {
                btn.addEventListener('click', function() {
                    const productCard = this.closest('.bg-white');
                    const productName = productCard.querySelector('h3').textContent;
                    const productPriceText = productCard.querySelector('.text-indigo-600').textContent;
                    const productQuantity = parseInt(productCard.querySelector('.quantity').textContent);
                    const productImg = productCard.querySelector('img').src;
                    
                    // Extract numeric price (remove currency symbol and commas)
                    const productPrice = parseFloat(productPriceText.replace(/[^0-9.]/g, ''));
                    
                    // Check if product already in cart
                    const existingItemIndex = cart.findIndex(item => item.name === productName);
                    
                    if (existingItemIndex >= 0) {
                        // Update quantity
                        cart[existingItemIndex].quantity += productQuantity;
                    } else {
                        // Add new item
                        cart.push({
                            name: productName,
                            price: productPrice,
                            quantity: productQuantity,
                            img: productImg
                        });
                    }
                    
                    updateCart();
                    animateCartButton();
                });
            });

            // Toggle cart visibility
            cartToggle.addEventListener('click', toggleCart);
            closeCart.addEventListener('click', toggleCart);
            cartOverlay.addEventListener('click', toggleCart);

            // Checkout button
            checkoutBtn.addEventListener('click', function() {
                if (cart.length > 0) {
                    alert('Thank you for your purchase! Redirecting to checkout...');
                    // In a real app, you would redirect to a checkout page
                    cart = [];
                    updateCart();
                    toggleCart();
                }
            });

            // Update cart UI
            function updateCart() {
                // Update count
                const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
                cartCount.textContent = totalItems;
                
                // Update total
                const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                cartTotal.textContent = `₹${totalAmount.toLocaleString()}`;
                
                // Update items list
                if (cart.length > 0) {
                    emptyCartMessage.style.display = 'none';
                    
                    let itemsHTML = '';
                    cart.forEach(item => {
                        itemsHTML += `
                            <div class="flex gap-4 border-b pb-4">
                                <div class="w-16 h-16 bg-gray-100 rounded overflow-hidden">
                                    <img src="${item.img}" alt="${item.name}" class="w-full h-full object-cover" />
                                </div>
                                <div class="flex-1">
                                    <h4 class="font-medium text-gray-800">${item.name}</h4>
                                    <div class="flex justify-between items-center mt-2">
                                        <span class="text-indigo-600">₹${(item.price * item.quantity).toLocaleString()}</span>
                                        <div class="flex items-center gap-1">
                                            <button class="cart-item-decrease text-sm px-2 py-1 bg-gray-100 rounded" data-product="${item.name}">-</button>
                                            <span class="text-sm">${item.quantity}</span>
                                            <button class="cart-item-increase text-sm px-2 py-1 bg-gray-100 rounded" data-product="${item.name}">+</button>
                                        </div>
                                    </div>
                                </div>
                                <button class="cart-item-remove text-gray-400 hover:text-red-500" data-product="${item.name}">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </button>
                            </div>
                        `;
                    });
                    
                    cartItems.innerHTML = itemsHTML;
                    
                    // Add event listeners to new cart item buttons
                    document.querySelectorAll('.cart-item-increase').forEach(btn => {
                        btn.addEventListener('click', function() {
                            const productName = this.getAttribute('data-product');
                            const item = cart.find(item => item.name === productName);
                            if (item) {
                                item.quantity++;
                                updateCart();
                            }
                        });
                    });
                    
                    document.querySelectorAll('.cart-item-decrease').forEach(btn => {
                        btn.addEventListener('click', function() {
                            const productName = this.getAttribute('data-product');
                            const item = cart.find(item => item.name === productName);
                            if (item && item.quantity > 1) {
                                item.quantity--;
                                updateCart();
                            }
                        });
                    });
                    
                    document.querySelectorAll('.cart-item-remove').forEach(btn => {
                        btn.addEventListener('click', function() {
                            const productName = this.getAttribute('data-product');
                            cart = cart.filter(item => item.name !== productName);
                            updateCart();
                            if (cart.length === 0) {
                                emptyCartMessage.style.display = 'block';
                            }
                        });
                    });
                } else {
                    emptyCartMessage.style.display = 'block';
                }
            }

            // Animation for cart button
            function animateCartButton() {
                cartCount.classList.add('cart-animate');
                setTimeout(() => {
                    cartCount.classList.remove('cart-animate');
                }, 500);
            }

            // Toggle cart function
            function toggleCart() {
                cartOpen = !cartOpen;
                if (cartOpen) {
                    cartSidebar.classList.remove('translate-x-full');
                    cartOverlay.classList.remove('hidden');
                    document.body.style.overflow = 'hidden';
                } else {
                    cartSidebar.classList.add('translate-x-full');
                    cartOverlay.classList.add('hidden');
                    document.body.style.overflow = '';
                }
            }
        });


        // artist
        const cards = document.querySelectorAll(".card-toggle");
    cards.forEach(card => {
      card.addEventListener("click", () => {
        card.classList.toggle("active");
      });
    });


      // Form submission with validation and animation
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple validation
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields.');
                return;
            }
            
            // Simulate submission (replace with actual API call)
            const btn = this.querySelector('.submit-btn');
            btn.innerHTML = '<i class="fas fa-paint-brush fa-spin"></i> Sending...'; // Brushstroke loading icon
            btn.disabled = true;
            
            setTimeout(() => {
                document.getElementById('successMsg').style.display = 'block';
                btn.innerHTML = 'Message Sent!';
                btn.style.background = 'linear-gradient(135deg, #228B22, #32CD32)';
                this.reset();
                setTimeout(() => {
                    document.getElementById('successMsg').style.display = 'none';
                    btn.innerHTML = 'Send Message';
                    btn.disabled = false;
                    btn.style.background = 'linear-gradient(135deg, #8B4513, #A0522D)';
                }, 3000);
            }, 1500);
        });

        // Parallax effect on scroll (subtle for art feel)
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = document.querySelector('.contact-section');
            parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
        });


        