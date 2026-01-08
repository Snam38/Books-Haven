const products = [
    {id: 1, name: "Sapiens", price: 84.00, image:"img1.png"},
    {id: 2, name: "The power of habit", price: 105.00, image:"img2.png"},
    {id: 3, name: "In a sunburned country", price: 48.00, image:"img3.png"},
    {id: 4, name: "Thinking, fast and slow", price: 38.00, image:"img4.png"},
    {id: 5, name: "The devil in the white city", price: 50.00, image:"img5.png"},
    {id: 6, name: "A short history of nearly everything", price: 65.00, image:"img6.png"},
    {id: 7, name: "Educated", price: 19.99, image:"img7.png"},
    {id: 8, name: "The way of the superior man", price: 90.00, image:"img8.png"},
    {id: 9, name: "The immortal life of Henrietta Lacks", price: 20.00, image:"img9.png"},
    {id: 10, name: "Stamped from the beginning", price: 38.00, image:"img10.png"},
    {id: 11, name: "The life and times of Grigorii Rasputin", price: 67.00, image:"img11.jpeg"},
    {id: 11, name: "Pride and Prejudice", price: 170.00, image:"img12.jpeg"}
];

let cart = [];

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

function renderProduct(){
    const productContainer = document.getElementById("products");
    productContainer.innerHTML = "";

    products.forEach(product => {
        const productCard = `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>GHC ${product.price.toFixed(2)}</p>
            <button onclick="addToCart(${product.id})">Add to cart</button>
        </div>`;
        productContainer.innerHTML += productCard;
    });
}

function addToCart(productId){
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartDisplay();
}

function updateCartDisplay(){
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        cartItems.innerHTML += `
        <p>
            ${item.name} - GHC ${item.price.toFixed(2)}
            <button onclick="removeFromCart(${item.id})">Remove</button>
        </p>`;
        total += item.price;
    });

    cartTotal.textContent = `GHC ${total.toFixed(2)}`;
}

function removeFromCart(productId){
    const index = cart.findIndex(item => item.id === productId);
    if(index !== -1){
        cart.splice(index, 1);
        updateCartDisplay();
    }
}

document.getElementById("checkoutBtn").addEventListener("click", () => {
    if(cart.length === 0){
        alert("Your cart is empty!");
        return;
    }
    alert(`Proceeding to checkout. Total: ${cartTotal.textContent}`);
    cart = [];
    updateCartDisplay();
});

renderProduct();