
let prodcutsHTML = '' ;

products.forEach((product) => {
  prodcutsHTML += `
    <div class="product1">
        <img class="product-img" src="${product.image}">
        <h3>${product.name}</h3>
        <p>₦${product.price.toLocaleString()}</p>
      <div class="weight-control">
        <button class="qty-btn minus">-</button>
        <span class="weight-value" data-weight="1">1kg</span>
        <button class="qty-btn plus">+</button>
      </div>
        <button class="js-add-to-cart" data-product-id="${product.id}">Add to Cart</button>
      </div>`
});

document.querySelector('.js-product-grid').innerHTML = prodcutsHTML;

function setupWeightControls() {
  const controls = document.querySelectorAll('.weight-control');

  controls.forEach((control) => {
    const minusBtn = control.querySelector('.minus');
    const plusBtn = control.querySelector('.plus');
    const weightValue = control.querySelector('.weight-value');

    let weight = 1;

    plusBtn.addEventListener('click', () => {
      weight++;
      weightValue.innerHTML = `${weight}kg`;
      weightValue.dataset.weight = weight;
    });

    minusBtn.addEventListener('click', () => {
      if (weight > 1) {
        weight--;
        weightValue.innerHTML = `${weight}kg`;
        weightValue.dataset.weight = weight;
      }
    });
  });
}

setupWeightControls();



function addTocart(productId, selectedWeight){
      let matchingItem;

    cart.forEach((cartItem) => {
      if (productId === cartItem.productId){
        matchingItem = cartItem;
      }
    });

    if(matchingItem){
      matchingItem.quantity += selectedWeight
    } else{
          cart.push({
          productId: productId,
          quantity: selectedWeight
    });
    }
     localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartquantity(){
  
    let cartQuantity = 0;
    cart.forEach((cartItem) => {
      cartQuantity += cartItem.quantity
    });
    document.querySelector('.js-cart-count').innerHTML = cartQuantity
}

document.querySelectorAll('.js-add-to-cart').forEach((button) => {
  button.addEventListener('click', () => {
    const productId = button.dataset.productId;

    const productCard = button.closest('.product1');
    const weightElement = productCard.querySelector('.weight-value');
    const selectedWeight = Number(weightElement.dataset.weight);

    addTocart(productId,selectedWeight);
    updateCartquantity();


     button.innerText = 'Added ✓';
     
     setTimeout(() => {
      button.innerText = 'Add to Cart';
     }, 2000);
    
  });
});
// update cart count when page loads
updateCartquantity();