// adds item to cart and disables the shop button
function addToCartClicked(btn) {
    var item = btn.parentElement.parentElement;
    var title = item.querySelector('.shop-item-title').innerText;
    var price = item.querySelector('.shop-item-price').innerText;
    var image = item.querySelector('.shop-item-image').src;

    // check for duplicates before adding
    var names = document.querySelectorAll('#cartitem_container .cart-item-title');
    for (var i = 0; i < names.length; i++) {
        if (names[i].innerText === title) {
            alert('Item already in cart!');
            return;
        }
    }

    // build the cart row
    var cartRow = document.createElement('div');
    cartRow.classList.add('cart-row');
    cartRow.innerHTML = `
        <div class="cart-item cart-column">
            <img class="cart-item-image" src="${image}" width="100" height="100">
            <span class="cart-item-title">${title}</span>
        </div>
        <span class="cart-price cart-column">${price}</span>
        <div class="cart-quantity cart-column">
            <input class="cart-quantity-input" type="number" value="1" onchange="updateCartTotal()">
            <button class="btn btn-danger" type="button" onclick="removeCartItem(this)">REMOVE</button>
        </div>`;
    
    document.getElementById('cartitem_container').append(cartRow);
    updateCartTotal();
    
    btn.innerText = 'Added';
    btn.disabled = true;
}

// removes item and enables its shop button again
function removeCartItem(btn) {
    var row = btn.parentElement.parentElement;
    var title = row.querySelector('.cart-item-title').innerText;
    row.remove();
    
    // reset the shop button
    var shopBtns = document.querySelectorAll('.shop-item-button');
    for (var i = 0; i < shopBtns.length; i++) {
        var shopTitle = shopBtns[i].parentElement.parentElement.querySelector('.shop-item-title').innerText;
        if (shopTitle === title) {
            shopBtns[i].innerText = 'ADD TO CART';
            shopBtns[i].disabled = false;
            break;
        }
    }

    updateCartTotal();
}

// calculates and updates the total price
function updateCartTotal() {
    var rows = document.querySelectorAll('#cartitem_container .cart-row');
    var total = 0;

    for (var i = 0; i < rows.length; i++) {
        var price = parseFloat(rows[i].querySelector('.cart-price').innerText.replace('$', ''));
        var quantity = rows[i].querySelector('.cart-quantity-input').value;
        total += price * quantity;
    }
    
    document.getElementById('TotalCost').innerText = '$' + total.toFixed(2);
}

// handles the purchase
function purchaseClicked() {
    var cart = document.getElementById('cartitem_container');
    if (cart.childElementCount === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    alert('Thank you for your purchase!');
    cart.innerHTML = '';
    updateCartTotal();
    
    // reset all shop buttons
    var shopBtns = document.querySelectorAll('.shop-item-button');
    for (var i = 0; i < shopBtns.length; i++) {
        shopBtns[i].innerText = 'ADD TO CART';
        shopBtns[i].disabled = false;
    }
}