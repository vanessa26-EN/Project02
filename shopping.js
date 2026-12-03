// shopping cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];
// Add item to cart
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
        let name = button.dataset.name;
        let price = Number(button.dataset.price);
        let item = cart.find(item => item.name === name);
        if (item) {
            item.quantity++;
        } else {
            cart.push({ name, price, quantity: 1 });
        }
        saveCart();
        cart.push({ name, price, quantity: 1 });
        
        alert(name + ' added to your cart!');
    });
});
//Save cart
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
   let count = document.getElementById('cart-count');
   if (count) {
       count.textContent = cart.reduce((total, item) => total + item.quantity, 0);
   }
}   