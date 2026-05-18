const savedCart = localStorage.getItem('cart');
const cart = savedCart ? JSON.parse(savedCart) : [];