const WHATSAPP = '2349044771808';

// render checkout items
function renderCheckout() {
  let checkoutHTML = '';
  let totalPrice = 0;
  let totalItems = 0;

  cart.forEach((cartItem) => {

    // find matching product
    let matchingProduct;
    products.forEach((product) => {
      if (product.id === cartItem.productId) {
        matchingProduct = product;
      }
    });

    if (!matchingProduct) return;

    const subtotal = matchingProduct.price * cartItem.quantity;
    totalPrice += subtotal;
    totalItems += cartItem.quantity;

    checkoutHTML += `
  <div class="checkout-item">
    <img class="checkout-item-img" src="${matchingProduct.image}" alt="${matchingProduct.name}" />
    <div class="checkout-item-info">
      <div class="checkout-item-name">${matchingProduct.name}</div>
      <div class="checkout-item-price">₦${matchingProduct.price.toLocaleString()}</div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="decreaseQty('${cartItem.productId}')">−</button>
        <span class="qty-num">${cartItem.quantity}Kg</span>
        <button class="qty-btn" onclick="increaseQty('${cartItem.productId}')">+</button>
      </div>
      <button class="delete-btn" onclick="deleteItem('${cartItem.productId}')">🗑 Remove</button>
    </div>
    <div class="checkout-item-subtotal">₦${subtotal.toLocaleString()}</div>
  </div>
`;;
  });

  // if cart is empty
  if (cart.length === 0) {
    checkoutHTML = `
      <div class="empty-cart">
        <p>Your cart is empty!</p>
        <br/>
        <a href="index.html">← Go back to shop</a>
      </div>
    `;
  }

  document.querySelector('.js-checkout-items').innerHTML = checkoutHTML;
  document.querySelector('.js-item-count').innerHTML = `Items (${totalItems}):`;
  document.querySelector('.js-summary-total').innerHTML = `₦${totalPrice.toLocaleString()}`;
  document.querySelector('.js-order-total').innerHTML = `₦${totalPrice.toLocaleString()}`;
}

// send order to whatsapp
function sendToWhatsApp() {
  if (cart.length === 0) {
    alert('Your cart is empty! Please add products first.');
    return;
  }

  const name = document.getElementById('customerName').value.trim();
  if (!name) {
    alert('Please enter your name before placing your order.');
    document.getElementById('customerName').focus();
    return;
  }

  const address = document.getElementById('customerAddress').value.trim();
  const instructions = document.getElementById('specialInstructions').value.trim();

  // generate unique order ID
  const orderId = 'DCF' + Date.now().toString().slice(-6).toUpperCase();

  // get current date and time
  const now = new Date();
  const orderDate = now.toLocaleDateString('en-NG', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  const orderTime = now.toLocaleTimeString('en-NG', {
    hour: '2-digit',
    minute: '2-digit'
  });

  let totalPrice = 0;
  let totalKg = 0;
  let orderLines = '';

  cart.forEach((cartItem) => {
    let matchingProduct;
    products.forEach((product) => {
      if (product.id === cartItem.productId) {
        matchingProduct = product;
      }
    });

    if (!matchingProduct) return;

    const subtotal = matchingProduct.price * cartItem.quantity;
    totalPrice += subtotal;
    totalKg += cartItem.quantity;
    orderLines += `▪️ ${matchingProduct.name}\n`;
    orderLines += `   ${cartItem.quantity}kg × ₦${matchingProduct.price.toLocaleString()} = ₦${subtotal.toLocaleString()}\n\n`;
  });

  let message = '';

  message += `🟢 *DCHOICE FARMS FOODS*\n`;
  message += `_Your Assured Plug for Healthy Meat_\n`;
  message += `▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬\n\n`;

  message += `📋 *NEW ORDER RECEIVED*\n\n`;

  message += `🔖 *Order ID:* #${orderId}\n`;
  message += `📅 *Date:* ${orderDate}\n`;
  message += `🕐 *Time:* ${orderTime}\n\n`;

  message += `▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬\n`;
  message += `👤 *CUSTOMER INFO*\n`;
  message += `▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬\n`;
  message += `Name: ${name}\n`;
  if (address) message += `Address: ${address}\n`;
  if (instructions) message += `Instructions: ${instructions}\n`;

  message += `\n▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬\n`;
  message += `🥩 *ORDER ITEMS*\n`;
  message += `▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬\n\n`;
  message += orderLines;

  message += `▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬\n`;
  message += `⚖️ Total Weight: *${totalKg}kg*\n`;
  message += `💰 Total Amount: *₦${totalPrice.toLocaleString()}*\n`;
  message += `▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬\n\n`;

  message += `_Kindly confirm this order and provide estimated delivery time._\n\n`;
  message += `Thank you for choosing Dchoice Farms Foods! 🙏`;

  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

renderCheckout();

function increaseQty(productId) {
  cart.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      cartItem.quantity += 1;
    }
  });
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCheckout();
}

function decreaseQty(productId) {
  cart.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      cartItem.quantity -= 1;
    }
  });
  // remove item if quantity reaches 0
  const updatedCart = cart.filter((cartItem) => cartItem.quantity > 0);
  cart.length = 0;
  updatedCart.forEach((item) => cart.push(item));
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCheckout();
}

function deleteItem(productId) {
  const updatedCart = cart.filter((cartItem) => cartItem.productId !== productId);
  cart.length = 0;
  updatedCart.forEach((item) => cart.push(item));
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCheckout();
}
