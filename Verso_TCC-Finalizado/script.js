// Lista dos produtos da loja.
// Para trocar nome, preço, categoria ou foto, edite os dados aqui.
const products = [
    {
        id: 1,
        name: "Camiseta Skeleton",
        category: "blusas",
        price: 89.90,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85",
        tag: "Novo"
    },
    {
        id: 2,
        name: "Jersey 23",
        category: "blusas",
        price: 119.90,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=85",
        tag: "Destaque"
    },
    {
        id: 3,
        name: "Camiseta Sport",
        category: "blusas",
        price: 79.90,
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=700&q=85",
        tag: ""
    },
    {
        id: 4,
        name: "Jeans Cross",
        category: "calcas",
        price: 149.90,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=85",
        tag: "Novo"
    },
    {
        id: 5,
        name: "Jeans Wide Leg",
        category: "calcas",
        price: 169.90,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=85",
        tag: ""
    },
    {
        id: 6,
        name: "Jeans Chain",
        category: "calcas",
        price: 179.90,
        image: "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=700&q=85",
        tag: "Destaque"
    },
    {
        id: 7,
        name: "Vestido Drapeado",
        category: "vestidos",
        price: 139.90,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85",
        tag: ""
    },
    {
        id: 8,
        name: "Vestido Babados",
        category: "vestidos",
        price: 159.90,
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85",
        tag: "Novo"
    }
];

// Aqui guardamos os produtos que a pessoa colocou na sacola.
let cart = [];

// Procuramos os elementos do HTML que vamos controlar pelo JavaScript.
const productsArea = document.getElementById("products");
const cartCount = document.getElementById("cart-count");
const cartPanel = document.getElementById("cart-panel");
const cartItemsArea = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutTotal = document.getElementById("checkout-total");
const modalBackground = document.getElementById("modal-background");
const checkoutModal = document.getElementById("checkout-modal");
const successModal = document.getElementById("success-modal");
const toast = document.getElementById("toast");

// Transformamos um número em preço no formato brasileiro.
function formatPrice(value) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Mostramos os produtos na página.
function showProducts(category = "todos") {
    productsArea.innerHTML = "";

    products.forEach(function(product) {
        // Se a categoria não combinar com o filtro, não mostramos o produto.
        if (category !== "todos" && product.category !== category) {
            return;
        }

        // Criamos o cartão de cada produto.
        const productCard = document.createElement("article");
        productCard.className = "product";

        productCard.innerHTML = `
            <div class="product-photo">
                ${product.tag ? `<span class="tag">${product.tag}</span>` : ""}
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="product-info">
                <h3>${product.name}</h3>
                <span class="price">${formatPrice(product.price)}</span>
                <button class="add-button" onclick="addToCart(${product.id})">
                    Adicionar +
                </button>
            </div>
        `;

        productsArea.appendChild(productCard);
    });
}

// Adicionamos um produto à sacola.
function addToCart(productId) {
    const selectedProduct = products.find(function(product) {
        return product.id === productId;
    });

    // Verificamos se esse produto já está na sacola.
    const productInCart = cart.find(function(item) {
        return item.id === productId;
    });

    if (productInCart) {
        // Se já estiver, aumentamos a quantidade.
        productInCart.quantity++;
    } else {
        // Se não estiver, adicionamos com quantidade 1.
        cart.push({
            ...selectedProduct,
            quantity: 1
        });
    }

    updateCart();
    showToast(selectedProduct.name + " foi adicionada à sacola!");
}

// Atualizamos a quantidade e o valor total da sacola.
function updateCart() {
    cartItemsArea.innerHTML = "";

    let total = 0;
    let totalItems = 0;

    cart.forEach(function(item) {
        total += item.price * item.quantity;
        totalItems += item.quantity;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div class="cart-item-info">
                <strong>${item.name}</strong>
                <p>${formatPrice(item.price)} cada</p>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>

            <button class="remove-button" onclick="removeFromCart(${item.id})">
                Remover
            </button>
        `;

        cartItemsArea.appendChild(cartItem);
    });

    // Se a sacola estiver vazia, mostramos uma mensagem.
    if (cart.length === 0) {
        cartItemsArea.innerHTML = "<p>Sua sacola está vazia.</p>";
    }

    cartCount.textContent = totalItems;
    cartTotal.textContent = formatPrice(total);
    checkoutTotal.textContent = formatPrice(total);
}

// Aumentamos ou diminuímos a quantidade de um produto.
function changeQuantity(productId, change) {
    const item = cart.find(function(product) {
        return product.id === productId;
    });

    if (!item) return;

    item.quantity += change;

    // Se a quantidade chegar a zero, removemos o produto.
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
    }
}

// Removemos um produto da sacola.
function removeFromCart(productId) {
    cart = cart.filter(function(item) {
        return item.id !== productId;
    });

    updateCart();
}

// Abrimos a sacola lateral.
function openCart() {
    cartPanel.classList.add("open");
    modalBackground.classList.add("visible");
    document.body.classList.add("no-scroll");
}

// Fechamos a sacola lateral.
function closeCart() {
    cartPanel.classList.remove("open");
    modalBackground.classList.remove("visible");
    document.body.classList.remove("no-scroll");
}

// Abrimos a janela de checkout.
function openCheckout() {
    if (cart.length === 0) {
        showToast("Adicione algum produto antes de finalizar.");
        return;
    }

    closeCart();
    checkoutModal.classList.add("open");
    modalBackground.classList.add("visible");
    document.body.classList.add("no-scroll");
}

// Fechamos a janela de checkout.
function closeCheckout() {
    checkoutModal.classList.remove("open");
    modalBackground.classList.remove("visible");
    document.body.classList.remove("no-scroll");
}

// Mostramos uma mensagem temporária na parte inferior da tela.
let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function() {
        toast.classList.remove("show");
    }, 2600);
}

// Quando clicamos nos filtros, mostramos só a categoria escolhida.
document.querySelectorAll(".filter").forEach(function(button) {
    button.addEventListener("click", function() {
        document.querySelectorAll(".filter").forEach(function(filterButton) {
            filterButton.classList.remove("active");
        });

        button.classList.add("active");
        showProducts(button.dataset.category);
    });
});

// Botões que abrem e fecham a sacola e o checkout.
document.getElementById("open-cart").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
document.getElementById("go-checkout").addEventListener("click", openCheckout);
document.getElementById("close-checkout").addEventListener("click", closeCheckout);

// Clicando no fundo escuro, fechamos as janelas abertas.
modalBackground.addEventListener("click", function() {
    closeCart();
    closeCheckout();
});

// Simulamos o envio do formulário de cadastro.
document.getElementById("newsletter-form").addEventListener("submit", function(event) {
    event.preventDefault();

    showToast("Cadastro demonstrativo realizado!");
    this.reset();
});

// Quando o formulário de compra for enviado, mostramos a confirmação.
document.getElementById("checkout-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const customerName = document.getElementById("customer-name").value;
    const paymentMethod = document.getElementById("payment-method").value;

    document.getElementById("success-message").textContent =
        "Obrigado, " + customerName + "! Seu pedido foi registrado com pagamento simulado por " + paymentMethod + ".";

    checkoutModal.classList.remove("open");
    successModal.classList.add("open");

    // Esvaziamos a sacola depois da confirmação.
    cart = [];
    updateCart();
    this.reset();
});

// Fechamos a confirmação e voltamos para a loja.
document.getElementById("finish-button").addEventListener("click", function() {
    successModal.classList.remove("open");
    modalBackground.classList.remove("visible");
    document.body.classList.remove("no-scroll");
});

// Mostramos os produtos assim que a página carrega.
showProducts();
updateCart();
