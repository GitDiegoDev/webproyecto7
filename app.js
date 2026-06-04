/* ==========================
   CONFIG
========================== */

const WHATSAPP_NUMBER = "543743452838";

/* ==========================
   PRODUCTOS
========================== */

const products = {

    menuDia: [
        {
            id: "promo-1",
            emoji: "🍽️",
            name: "Promo 1",
            description: "Milanesa con puré o ensalada.",
            options: [
                { variant: "Menú del Día", price: 7500 }
            ]
        },
        {
            id: "promo-2",
            emoji: "🍲",
            name: "Promo 2",
            description: "Guiso de lentejas o mondongo.",
            options: [
                { variant: "Menú del Día", price: 7500 }
            ]
        }
    ],

    empanadas: [
        {
            id: "emp-carne",
            emoji: "🥟",
            name: "Empanadas Carne",
            options: [
                { variant: "Media Docena", price: 7000 },
                { variant: "Docena", price: 14000 }
            ]
        },
        {
            id: "emp-pollo",
            emoji: "🥟",
            name: "Empanadas Pollo",
            options: [
                { variant: "Media Docena", price: 7000 },
                { variant: "Docena", price: 14000 }
            ]
        },
        {
            id: "emp-jq",
            emoji: "🥟",
            name: "Empanadas Jamón y Queso",
            options: [
                { variant: "Media Docena", price: 7000 },
                { variant: "Docena", price: 14000 }
            ]
        },
        {
            id: "emp-osobuco",
            emoji: "🥟",
            name: "Empanadas Osobuco",
            options: [
                { variant: "Media Docena", price: 7500 },
                { variant: "Docena", price: 15000 }
            ]
        }
    ],

    pizzetas: [
        {
            id: "pizzeta",
            emoji: "🍕",
            name: "Pizzeta",
            options: [
                { variant: "x4", price: 5000 },
                { variant: "x8", price: 9000 }
            ]
        }
    ],

    hamburpizzas: [
        {
            id: "muzzarella",
            emoji: "🍔",
            name: "Hamburpizza Muzzarella",
            options: [
                { variant: "1/2", price: 11000 },
                { variant: "Entera", price: 20000 }
            ]
        },
        {
            id: "napolitana",
            emoji: "🍔",
            name: "Hamburpizza Napolitana",
            options: [
                { variant: "1/2", price: 12000 },
                { variant: "Entera", price: 21000 }
            ]
        },
        {
            id: "jamon",
            emoji: "🍔",
            name: "Hamburpizza Jamón",
            options: [
                { variant: "1/2", price: 12000 },
                { variant: "Entera", price: 21000 }
            ]
        },
        {
            id: "choclo",
            emoji: "🍔",
            name: "Hamburpizza Choclo",
            options: [
                { variant: "1/2", price: 12500 },
                { variant: "Entera", price: 22500 }
            ]
        },
        {
            id: "huevo",
            emoji: "🍔",
            name: "Hamburpizza Huevo",
            options: [
                { variant: "1/2", price: 12500 },
                { variant: "Entera", price: 22500 }
            ]
        },
        {
            id: "salchipapas",
            emoji: "🍔",
            name: "Hamburpizza Salchipapas",
            options: [
                { variant: "1/2", price: 13500 },
                { variant: "Entera", price: 25000 }
            ]
        },
        {
            id: "especial",
            emoji: "🍔",
            name: "Hamburpizza Especial 4 Gustos",
            options: [
                { variant: "1/2", price: 14500 },
                { variant: "Entera", price: 27000 }
            ]
        }
    ],

    pizzas: [
        {
            id: "pizza-muzza",
            emoji: "🍕",
            name: "Muzzarella",
            options: [{ variant: "Grande", price: 10000 }]
        },
        {
            id: "pizza-especial",
            emoji: "🍕",
            name: "Especial",
            options: [{ variant: "Grande", price: 12000 }]
        },
        {
            id: "pizza-napolitana",
            emoji: "🍕",
            name: "Napolitana",
            options: [{ variant: "Grande", price: 12000 }]
        },
        {
            id: "pizza-jamon-morron",
            emoji: "🍕",
            name: "Jamón y Morrón",
            options: [{ variant: "Grande", price: 13000 }]
        },
        {
            id: "pizza-calabresa",
            emoji: "🍕",
            name: "Calabresa",
            options: [{ variant: "Grande", price: 13000 }]
        },
        {
            id: "pizza-fugazzeta",
            emoji: "🍕",
            name: "Fugazzeta",
            options: [{ variant: "Grande", price: 13000 }]
        }
    ],

    sandwiches: [
        {
            id: "sand-milanesa",
            emoji: "🥪",
            name: "Milanesa Completa",
            description: "Con papas fritas.",
            options: [{ variant: "Unidad", price: 8000 }]
        },
        {
            id: "sand-lomo",
            emoji: "🥪",
            name: "Lomo Completo",
            description: "Con papas fritas.",
            options: [{ variant: "Unidad", price: 9000 }]
        },
        {
            id: "sand-hamburguesa",
            emoji: "🥪",
            name: "Hamburguesa Completa",
            description: "Con papas fritas.",
            options: [{ variant: "Unidad", price: 7000 }]
        }
    ],

    postres: [
        {
            id: "postre-flan",
            emoji: "🍮",
            name: "Flan Casero",
            options: [{ variant: "Porción", price: 3000 }]
        },
        {
            id: "postre-budin",
            emoji: "🍮",
            name: "Budín de Pan",
            options: [{ variant: "Porción", price: 3000 }]
        },
        {
            id: "postre-ensalada",
            emoji: "🥗",
            name: "Ensalada de Frutas",
            options: [{ variant: "Porción", price: 3000 }]
        }
    ],

    bebidas: [
        {
            id: "beb-gaseosa",
            emoji: "🥤",
            name: "Gaseosa 1.5L",
            options: [{ variant: "Unidad", price: 3000 }]
        },
        {
            id: "beb-cerveza",
            emoji: "🍺",
            name: "Cerveza 1L",
            options: [{ variant: "Unidad", price: 3500 }]
        },
        {
            id: "beb-agua",
            emoji: "💧",
            name: "Agua Mineral 500ml",
            options: [{ variant: "Unidad", price: 1500 }]
        }
    ]
};

/* ==========================
   STORAGE
========================== */

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

/* ==========================
   HELPERS
========================== */

const formatPrice = value =>
"$" + value.toLocaleString("es-AR");

function saveCart() {
    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
}

function showToast(message) {

    const toast =
    document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

/* ==========================
   RENDER PRODUCTOS
========================== */

function createCard(product) {

    return `
        <div class="product-card">

            <div class="product-image">
                <span class="product-emoji">${product.emoji}</span>
            </div>

            <div class="product-content">

                <div class="product-header">
                    <h3 class="product-title">
                        ${product.name}
                    </h3>
                    ${product.description ?
                    `<p class="product-description">
                        ${product.description}
                    </p>` : ""}
                </div>

                <div class="product-options">
                    ${product.options.map(option => `
                        <div class="product-option">
                            <div class="option-info">
                                <span class="option-variant">${option.variant}</span>
                                <span class="option-price">${formatPrice(option.price)}</span>
                            </div>
                            <button
                                class="add-btn"
                                onclick="addToCart(
                                    '${product.name}',
                                    '${option.variant}',
                                    ${option.price},
                                    '${product.emoji}'
                                )">
                                Agregar
                            </button>
                        </div>
                    `).join("")}
                </div>

            </div>

        </div>
    `;
}

function renderProducts() {
    Object.keys(products).forEach(category => {
        const containerId = `${category}Container`;
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = products[category].map(createCard).join("");
        }
    });
}

/* ==========================
   CARRITO
========================== */

function addToCart(
    name,
    variant,
    price,
    emoji
) {

    const existing =
    cart.find(item =>
        item.name === name &&
        item.variant === variant
    );

    if(existing){

        existing.quantity++;

    } else {

        cart.push({
            name,
            variant,
            price,
            emoji,
            quantity:1
        });

    }

    saveCart();

    renderCart();

    showToast("Producto agregado");
}

function renderCart() {

    const container =
    document.getElementById("cartItems");

    const count =
    document.getElementById("cartCount");

    const totalElement =
    document.getElementById("cartTotal");

    if(cart.length === 0){

        container.innerHTML = `
            <div class="empty-cart">
                <span class="empty-icon">
                    🛒
                </span>
                <p>
                    Tu carrito está vacío
                </p>
            </div>
        `;

        count.textContent = "0";
        totalElement.textContent = "$0";

        return;
    }

    let total = 0;

    container.innerHTML =
    cart.map((item,index)=>{

        const subtotal =
        item.price * item.quantity;

        total += subtotal;

        return `
            <div class="cart-item">
                <h4>${item.emoji} ${item.name}</h4>
                <div class="cart-item-details">
                    <span>${item.variant}</span>
                    <strong>${formatPrice(subtotal)}</strong>
                </div>
                <div class="cart-item-actions">
                    <button class="qty-btn" onclick="changeQty(${index},-1)">-</button>
                    <span class="qty-num">${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQty(${index},1)">+</button>
                    <button class="remove-btn" onclick="removeItem(${index})">Eliminar</button>
                </div>
            </div>
        `;
    }).join("");

    count.textContent =
    cart.reduce(
        (sum,item)=>
        sum + item.quantity,
        0
    );

    totalElement.textContent =
    formatPrice(total);
}

function changeQty(index,value){

    cart[index].quantity += value;

    if(cart[index].quantity <= 0){

        cart.splice(index,1);

    }

    saveCart();

    renderCart();
}

function removeItem(index){

    cart.splice(index,1);

    saveCart();

    renderCart();
}

function clearCart(){

    if(!confirm(
        "¿Vaciar carrito?"
    )) return;

    cart = [];

    saveCart();

    renderCart();
}

/* ==========================
   MODAL
========================== */

const modal =
document.getElementById("cartModal");

cartButton.onclick = () =>
modal.classList.add("active");

closeModal.onclick = () =>
modal.classList.remove("active");

modal.onclick = e => {

    if(e.target === modal){

        modal.classList.remove("active");
    }
};

/* ==========================
   FORM STORAGE
========================== */

[
    "customerName",
    "customerPhone",
    "customerAddress",
    "customerNotes"
]
.forEach(id => {

    const input =
    document.getElementById(id);

    input.value =
    localStorage.getItem(id) || "";

    input.addEventListener(
        "input",
        () => {
            localStorage.setItem(
                id,
                input.value
            );
        }
    );

});

/* ==========================
   WHATSAPP
========================== */

function sendOrder(){

    if(cart.length === 0){

        alert(
            "El carrito está vacío."
        );

        return;
    }

    const name =
    customerName.value.trim();

    const phone =
    customerPhone.value.trim();

    const address =
    customerAddress.value.trim();

    const notes =
    customerNotes.value.trim();

    if(
        !name ||
        !phone ||
        !address
    ){

        alert(
            "Completá todos los datos."
        );

        return;
    }

    let total = 0;

    let productsText = "";

    cart.forEach(item => {

        const subtotal =
        item.price *
        item.quantity;

        total += subtotal;

        productsText +=
`• ${item.quantity}x ${item.name} (${item.variant}) - ${formatPrice(subtotal)}
`;
    });

    const message =

`Hola, quiero realizar el siguiente pedido:

🛒 PEDIDO

${productsText}

TOTAL: ${formatPrice(total)}

👤 DATOS DEL CLIENTE

Nombre:
${name}

Teléfono:
${phone}

Dirección:
${address}

Observaciones:
${notes || "Sin observaciones"}

Gracias.`;

    const url =
`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(
        url,
        "_blank"
    );
}

/* ==========================
   EVENTOS
========================== */

document
.getElementById("sendOrderBtn")
.addEventListener(
    "click",
    sendOrder
);

document
.getElementById("clearCartBtn")
.addEventListener(
    "click",
    clearCart
);

/* ==========================
   CATEGORÍAS
========================== */

document
.querySelectorAll(".category-btn")
.forEach(btn => {

    btn.addEventListener(
        "click",
        () => {

            document
            .querySelectorAll(".category-btn")
            .forEach(b =>
                b.classList.remove("active")
            );

            btn.classList.add("active");

            document
            .getElementById(
                btn.dataset.target
            )
            .scrollIntoView({
                behavior:"smooth"
            });

        }
    );
});

/* ==========================
   INIT
========================== */

renderProducts();
renderCart();