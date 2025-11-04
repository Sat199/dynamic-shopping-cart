
I used JavaScript functions like document.createElement() to build new list items for each product. When a user adds a product, I created elements such as the product name, price, quantity input, and a remove button, then added them to the <ul> cart using appendChild(). This way, every new product shows up instantly on the page without reloading.

I wrote a recalculateTotal() function that goes through all the items in the cart, multiplies each product’s unit price by its quantity, and adds them together. Every time the quantity changes or an item is removed, this function runs again so the total price always stays correct and up to date.

Before adding a product, I checked if the name field was empty or if the price was zero, negative, or not a number. If any of these happened, an alert message popped up telling the user to enter a valid name or price, and the product wouldn’t be added until the input was correct.

At first, removing an item didn’t update the total price correctly. I fixed it by calling the recalculateTotal() function again inside the remove button’s event listener. After that, the total adjusted automatically whenever an item was deleted from the cart.