// Store all products in one array.
const inventory = ["PS5", "Xbox Series X", "Nintendo Switch", "Gaming Headset", "Controller"];

console.log("Store Inventory:");

// Start at zero because arrays use zero-based indexing.
// Use the array length to display every product.
for (let i = 0; i < inventory.length; i++) {

    // Display the product at the current index.
    console.log(inventory[i]);
}