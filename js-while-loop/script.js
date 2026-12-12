
// Initialize the inventory variables.
let currentInventory = 3;
let targetInventory = 10;

// Display the starting message.
console.log("Restocking Milk...");

// Restock milk until the target inventory is reached.
while (currentInventory < targetInventory) {

    // Increase the inventory by one carton.
    currentInventory++;

    // Display the updated inventory.
    console.log(currentInventory);
}

// Display the completion message.
console.log("Inventory restocking complete!");
