// Add to cart functionality
const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total");
let total = 0;

// Add to cart buttons
document.querySelectorAll(".add-btn").forEach(btn => {
    btn.addEventListener("click", function () {
        const parent = this.parentElement;
        const itemName = parent.textContent.replace("Add", "").trim();
        const price = parseInt(parent.getAttribute("data-price"));

        // Add item to cart
        const li = document.createElement("li");
        li.textContent = `${itemName}`;
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "❌";
        removeBtn.style.marginLeft = "10px";
        removeBtn.addEventListener("click", function () {
            cartItems.removeChild(li);
            total -= price;
            updateTotal();
        });
        li.appendChild(removeBtn);
        cartItems.appendChild(li);

        // Update total
        total += price;
        updateTotal();
    });
});

// Update total function
function updateTotal() {
    totalDisplay.textContent = `Total: ₹${total}`;
}

// Owner add dish
document.getElementById("addDish").addEventListener("click", function () {
    const name = document.getElementById("dishName").value.trim();
    const price = document.getElementById("dishPrice").value.trim();

    if (name && price) {
        const menuList = document.getElementById("menu-list");
        const div = document.createElement("div");
        div.classList.add("menu-item");
        div.setAttribute("data-price", price);
        div.innerHTML = `${name} – ₹${price} <button class="add-btn">Add</button>`;

        // Add functionality for new button
        div.querySelector(".add-btn").addEventListener("click", function () {
            const itemName = name;
            const itemPrice = parseInt(price);

            const li = document.createElement("li");
            li.textContent = `${itemName}`;
            const removeBtn = document.createElement("button");
            removeBtn.textContent = "❌";
            removeBtn.style.marginLeft = "10px";
            removeBtn.addEventListener("click", function () {
                cartItems.removeChild(li);
                total -= itemPrice;
                updateTotal();
            });
            li.appendChild(removeBtn);
            cartItems.appendChild(li);

            total += itemPrice;
            updateTotal();
        });

        menuList.appendChild(div);

        document.getElementById("dishName").value = "";
        document.getElementById("dishPrice").value = "";
    }
});








// Owner authentication on page load
window.addEventListener("DOMContentLoaded", function () {
    const ownerControls = document.querySelector(".owner-controls");
    const password = prompt("Enter password to edit list as owner. If you are a customer, click Cancel.");

    // Replace '12345' with your actual password
    if (password === "12345") {
        alert("Welcome, Owner! You can now add dishes.");
        ownerControls.style.display = "flex"; // show owner controls
    } else {
        if (password === null) {
            alert("You chose to continue as a customer.");
        } else {
            alert("Incorrect password. Continuing as customer.");
        }
        ownerControls.style.display = "none"; // hide owner controls
    }
});



let lastScrollTop = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', function () {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop) {
        // scroll down → hide header
        header.style.top = "-80px";
    } else {
        // scroll up → show header
        header.style.top = "0";
    }

    lastScrollTop = scrollTop;
});