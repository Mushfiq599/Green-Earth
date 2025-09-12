let cart = [];

const showLoader = () => {
    document.getElementById("loader").classList.remove("hidden");
};

const hideLoader = () => {
    document.getElementById("loader").classList.add("hidden");
};

const loadAllPlants = () => {
    showLoader();
    fetch("https://openapi.programming-hero.com/api/plants")
        .then((res) => res.json())
        .then((data) => {
            hideLoader();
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

    const allBtn = document.createElement("button");
    allBtn.textContent = "All Trees";
    allBtn.className = "btn bg-[#f0fdf4] hover:bg-[#15803d] text-[#1F2937] category-btn";
    allBtn.onclick = () => {
        setActiveCategory(allBtn)
        loadAllPlants();
    };
    categoryList.appendChild(allBtn);

    categories.forEach((category) => {
        const btn = document.createElement("button");
        btn.textContent = category.category_name;
        btn.className = "btn bg-[#f0fdf4] hover:bg-[#15803d] text-[#1F2937] category-btn";
        btn.onclick = () => {
            setActiveCategory(btn)
            loadCategoryPlants(category.id);
        };
        categoryList.appendChild(btn);
    });

    setActiveCategory(allBtn)
};

const setActiveCategory = (activeBtn) => {
    const buttons = document.querySelectorAll(".category-btn");
    buttons.forEach((btn) => {
        btn.classList.remove("bg-green-600", "text-white"); // remove active style
        btn.classList.add("bg-[#f0fdf4]", "text-[#1F2937]"); // reset style
    });

    // Apply active style to clicked button
    activeBtn.classList.remove("bg-[#f0fdf4]", "text-[#1F2937]");
    activeBtn.classList.add("bg-green-600", "text-white");
};

// ===== Load Plants by Category =====
const loadCategoryPlants = (id) => {
    showLoader()
    fetch(`https://openapi.programming-hero.com/api/category/${id}`)
        .then((res) => res.json())
        .then((data) => {
            hideLoader();
            if (data.plants) {
                displayPlants(data.plants);
            } else {
                console.error("No plants in category:", data);
            }
        })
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
      <h4 onclick="showPlantDetails('${plant.id}')" class="font-bold cursor-pointer text-green-700 hover:underline">
        ${plant.name}
      </h4>
      <p class="text-sm text-gray-600">${plant.description}</p>
      <div class="flex items-center justify-between mt-3">
        <span class="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">${plant.category}</span>
        <span class="font-bold text-[#1F2937]">৳${plant.price}</span>
      </div>
      <button 
  class="w-full mt-3 bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700"
  onclick="addToCart(${plant.id},'${plant.name}', ${plant.price})">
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
        li.className = "items-center px-2 py-1 bg-[#f0fdf4]";

        li.innerHTML = `
        <span>${item.name}</span>
        <div class="flex justify-between">
        <span>৳${item.price}</span>
        <button onclick="removeFromCart(${index})" 
        class=" text-red-500 ml-2 hover:text-red-700">❌</button>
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
    const url = `https://openapi.programming-hero.com/api/plant/${id}`
    // console.log(url)
    const res = await fetch(url)
    const data = await res.json()
    displayPlantDetails(data.plants)
}

const displayPlantDetails = (plants) => {
    console.log(plants)
    const modalContainer = document.getElementById("modal-container")
    modalContainer.innerHTML = `
    <h3 class="font-bold text-lg text-green-700">${plants.name}</h3>
    <img src="${plants.image}" alt="Tree" class="w-full h-48 object-cover rounded my-3">
    <p class="py-2 text-gray-600">${plants.description}</p>
    <p class="mt-2"><span class="font-bold">Category:</span> ${plants.category} </p>
    <p class="mt-1"><span class="font-bold">Price:</span> ৳${plants.price}</p>
    `
    document.getElementById("my_modal_5").showModal();
}

loadAllPlants()
loadCategories();
loadCategoryPlants(); 
