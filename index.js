// Global cart array
let cart = [];

const loadAllPlants = () => {
    fetch("https://openapi.programming-hero.com/api/plants")
        .then((res) => res.json())
        .then((data) => {
            if (data.plants) {
                displayPlants(data.plants);
            } else {
                console.error("No plants found:", data);
            }
        })
        .catch((err) => console.error("Error loading plants:", err));
};


// ===== Load Categories =====
const loadCategories = async () => {
    const res = await fetch("https://openapi.programming-hero.com/api/categories");
    const data = await res.json();
    displayCategories(data.categories);
};

// ===== Display Categories =====
const displayCategories = (categories) => {
    const categoryList = document.getElementById("category-list");
    categoryList.innerHTML = "";

    // Add "All Trees" button first
    const allBtn = document.createElement("button");
    allBtn.textContent = "All Trees";
    allBtn.className = "btn btn-sm btn-block bg-green-100 text-green-700";
    allBtn.onclick = () => loadAllPlants();
    categoryList.appendChild(allBtn);

    // Loop through categories
    categories.forEach((category) => {
        const btn = document.createElement("button");
        btn.textContent = category.category_name;
        btn.className = "btn btn-sm btn-block";
        btn.onclick = () => loadCategoryPlants(category.id);
        categoryList.appendChild(btn);
    });
};


// ===== Load Plants by Category =====
const loadCategoryPlants = (id) => {
    fetch(`https://openapi.programming-hero.com/api/category/${id}`)
        .then((res) => res.json())
        .then((data) => {
            if (data.plants) {
                displayPlants(data.plants);
            } else {
                console.error("No plants in category:", data);
            }
        })
        .catch((err) => console.error("Error loading category plants:", err));
};


// ===== Display Plants =====
const displayPlants = (plants) => {
    const cardContainer = document.getElementById("tree-cards");
    cardContainer.innerHTML = "";

    plants.forEach((plant) => {
        const card = document.createElement("div");
        card.className = "bg-white rounded-lg shadow p-4";

        card.innerHTML = `
      <div class="w-full h-48 bg-gray-200 rounded mb-3 flex items-center justify-center overflow-hidden">
        <img src="${plant.image}" alt="${plant.name}" class="object-cover h-full w-full">
      </div>
      <h4 class="font-bold cursor-pointer text-green-700 hover:underline" onclick="showPlantDetails(${plant.id})">
        ${plant.name}
      </h4>
      <p class="text-sm text-gray-600">${plant.description.slice(0, 80)}...</p>
      <div class="flex items-center justify-between mt-3">
        <span class="px-3 py-1 text-xs bg-green-100 text-green-700 rounded">${plant.category}</span>
        <span class="font-bold">৳${plant.price}</span>
      </div>
      <button 
  class="w-full mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
  onclick="addToCart('${plant.id}', '${plant.name}', ${plant.price})">
  Add to Cart
</button>

    `;

        cardContainer.appendChild(card);
    });
};

// ===== Add to Cart =====
const addToCart = (id, name, price) => {
    cart.push({ id, name, price });
    updateCart();
};

// ===== Update Cart =====
const updateCart = () => {
    const cartContainer = document.getElementById("cart-list");
    cartContainer.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        const li = document.createElement("li");
        li.className = "flex justify-between items-center py-1 border-b";

        li.innerHTML = `
      <span>${item.name}</span>
      <div>
        <span>৳${item.price}</span>
        <button onclick="removeFromCart(${index})" 
          class="text-red-500 ml-2 hover:text-red-700">❌</button>
      </div>
    `;

        cartContainer.appendChild(li);
    });

    document.getElementById("total-price").innerText = "৳" + total;
};

// ===== Remove from Cart =====
const removeFromCart = (index) => {
    cart.splice(index, 1);
    updateCart();
};




// ===== Show Plant Details in Modal =====
const showPlantDetails = async (id) => {
    const res = await fetch(`https://openapi.programming-hero.com/api/plant/${id}`);
    const data = await res.json();
    const plant = data.plant;

    const modalContent = document.getElementById("modal-content");
    modalContent.innerHTML = `
        <img src="${plant.image}" alt="${plant.name}" class="w-full h-48 object-cover rounded mb-3">
        <h2 class="text-xl font-bold mb-2">${plant.name}</h2>
        <p>${plant.description}</p>
        <p class="mt-2 font-bold text-green-700">Category: ${plant.category}</p>
        <p class="font-bold">Price: ৳${plant.price}</p>
    `;
    document.getElementById("plantModal").showModal();
};

// ===== Initialize =====
loadAllPlants()
loadCategories();
loadCategoryPlants(); // load default category
