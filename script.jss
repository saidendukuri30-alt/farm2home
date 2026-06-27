// LOGIN LOGIC
function login() {
    let user = document.getElementById('username').value;
    let pass = document.getElementById('password').value;
    let error = document.getElementById('errorMsg');
    
    if (user === 'farmer' && pass === '1234') {
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('mainContent').style.display = 'block';
        loadData(); // Data load chey
    } else {
        error.style.display = 'block';
    }
}

function logout() {
    document.getElementById('loginPage').style.display = 'flex';
    document.getElementById('mainContent').style.display = 'none';
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    document.getElementById('errorMsg').style.display = 'none';
}

// Enter key tho login
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && document.getElementById('loginPage').style.display !== 'none') {
        login();
    }
});

// DATA - Nee project data ikkada marchukovachu
const products = [
    { name: "Organic Tomatoes", farmer: "Ramesh Anna, Guntur", price: "₹40/kg", img: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400" },
    { name: "Banganapalli Mangoes", farmer: "Lakshmi Akka, Nuzvid", price: "₹120/kg", img: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400" },
    { name: "Sona Masoori Rice", farmer: "Suresh, Godavari", price: "₹55/kg", img: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=400" }
];

const farmers = [
    { name: "Ramesh Anna", loc: "Guntur, AP", speciality: "Organic Vegetables", quote: "20 years experience. No chemicals.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200" },
    { name: "Lakshmi Akka", loc: "Nuzvid, AP", speciality: "Mangoes & Fruits", quote: "Farm fresh fruits directly to your home.", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200" }
];

const deals = [
    { name: "Red Onions", oldPrice: "₹30/kg", newPrice: "₹24/kg", img: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400" },
    { name: "Fresh Potatoes", oldPrice: "₹25/kg", newPrice: "₹20/kg", img: "https://images.unsplash.com/photo-1589923188900-85dae523342b?w=400" }
];

const reviews = [
    { stars: "★★★★★", text: "Vegetables chala fresh ga unnay. Direct farmer nunchi tisukovatam best.", name: "Priya, Hyderabad" },
    { stars: "★★★★★", text: "Price kuda market kanna takkuva. Quality super.", name: "Arjun, Vijayawada" },
    { stars: "★★★★☆", text: "Delivery konchem late ayyindi kaani products bagunnay.", name: "Sneha, Guntur" }
];

// LOAD DATA INTO HTML
function loadData() {
    // Products
    document.getElementById('productsGrid').innerHTML = products.map(p => `
        <div class="product-card">
            <img src="${p.img}" alt="${p.name}">
            <div class="product-info">
                <h3>${p.name}</h3>
                <p>Farmer: ${p.farmer}</p>
                <div class="price">${p.price}</div>
                <button class="buy-btn">Add to Cart</button>
            </div>
        </div>
    `).join('');

    // Farmers
    document.getElementById('farmersGrid').innerHTML = farmers.map(f => `
        <div class="farmer-card">
            <img src="${f.img}" alt="${f.name}">
            <h3>${f.name}</h3>
            <p><b>Location:</b> ${f.loc}</p>
            <p><b>Speciality:</b> ${f.speciality}</p>
            <p>"${f.quote}"</p>
        </div>
    `).join('');

    // Deals
    document.getElementById('dealsGrid').innerHTML = deals.map(d => `
        <div class="product-card">
            <img src="${d.img}" alt="${d.name}">
            <div class="product-info">
                <h3>${d.name}</h3>
                <div class="price"><s>${d.oldPrice}</s> ${d.newPrice}</div>
                <button class="buy-btn">Grab Deal</button>
            </div>
        </div>
    `).join('');

    // Reviews
    document.getElementById('reviewsGrid').innerHTML = reviews.map(r => `
        <div class="review-card">
            <div class="stars">${r.stars}</div>
            <p>"${r.text}"</p>
            <p><b>- ${r.name}</b></p>
        </div>
    `).join('');
}
