// Tharak Dairy - beginner-friendly JavaScript

const products = [
  { name: "Fresh Milk", description: "Fresh milk for your everyday needs.", price: 60, category: "Daily", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=700&q=80" },
  { name: "Creamy Curd", description: "Thick and creamy curd for every meal.", price: 40, category: "Daily", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=80" },
  { name: "Pure Ghee", description: "A rich aroma for traditional cooking.", price: 160, category: "Special", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80" },
  { name: "Fresh Paneer", description: "Soft paneer for tasty homemade dishes.", price: 90, category: "Special", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80" },
  { name: "Butter", description: "Smooth and delicious table butter.", price: 55, category: "Daily", image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=700&q=80" },
  { name: "Buttermilk", description: "A refreshing drink for a sunny day.", price: 25, category: "Daily", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=700&q=80" },
  { name: "Cheese", description: "A tasty addition to snacks and meals.", price: 110, category: "Special", image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=700&q=80" },
  { name: "Milk Sweets", description: "A little sweetness for special moments.", price: 120, category: "Special", image: "https://www.bing.com/th/id/OIP.mBCaKWzisioU9H5uKZZnOgHaE8?w=196&h=152&c=8&rs=1&qlt=90&o=6&pid=ImgAns&rm=2" }
];

let cart = [];
let currentLanguage = "en";

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const cartMessage = document.getElementById("cartMessage");

function showProducts(filter = "All") {
  productGrid.innerHTML = "";

  // Loop through the product array and create product cards.
  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    if (filter !== "All" && product.category !== filter) continue;

    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom">
          <span class="price">₹${product.price}</span>
          <button class="add-button" type="button" data-index="${i}">Add to Cart +</button>
        </div>
      </div>`;
    productGrid.appendChild(card);
  }
}

function updateCart() {
  cartCount.textContent = cart.length;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = "₹" + total;
}

productGrid.addEventListener("click", function(event) {
  if (event.target.classList.contains("add-button")) {
    const index = Number(event.target.dataset.index);
    cart.push(products[index]);
    updateCart();
    cartMessage.textContent = products[index].name + " added to your cart!";
  }
});

document.getElementById("filterButtons").addEventListener("click", function(event) {
  if (event.target.classList.contains("filter-button")) {
    document.querySelectorAll(".filter-button").forEach(button => button.classList.remove("active"));
    event.target.classList.add("active");
    showProducts(event.target.dataset.filter);
  }
});

// Greeting changes according to the time of day.
const hour = new Date().getHours();
let greeting = "Good evening! Fresh goodness is waiting for you.";
if (hour < 12) greeting = "Good morning! Start your day with fresh dairy.";
else if (hour < 17) greeting = "Good afternoon! Enjoy something fresh today.";
document.getElementById("greeting").textContent = greeting;

// Footer year.
document.getElementById("year").textContent = new Date().getFullYear();

// Light and dark theme.
document.getElementById("themeButton").addEventListener("click", function() {
  document.body.classList.toggle("dark");
  this.textContent = document.body.classList.contains("dark") ? "☀" : "☾";
});

// Mobile navigation.
document.getElementById("menuButton").addEventListener("click", function() {
  document.getElementById("navLinks").classList.toggle("open");
});

// Language labels and speech support.
const translations = {
  en: { greeting: "Welcome to Tharak Dairy. Fresh dairy products for your family.", products: "Our Dairy Products", order: "Place an Order", listen: "Listen" },
  te: { greeting: "థరక్ డెయిరీకి స్వాగతం. మీ కుటుంబం కోసం తాజా పాల ఉత్పత్తులు.", products: "మా పాల ఉత్పత్తులు", order: "ఆర్డర్ చేయండి", listen: "వినండి" },
  hi: { greeting: "थरक डेयरी में आपका स्वागत है। आपके परिवार के लिए ताज़े डेयरी उत्पाद।", products: "हमारे डेयरी उत्पाद", order: "ऑर्डर करें", listen: "सुनें" },
  ta: { greeting: "தரக் டெய்ரிக்கு வரவேற்கிறோம். உங்கள் குடும்பத்திற்கான புதிய பால் பொருட்கள்.", products: "எங்கள் பால் பொருட்கள்", order: "ஆர்டர் செய்யுங்கள்", listen: "கேளுங்கள்" },
  kn: { greeting: "ಥರಕ್ ಡೈರಿಗೆ ಸ್ವಾಗತ. ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕಾಗಿ ತಾಜಾ ಹಾಲಿನ ಉತ್ಪನ್ನಗಳು.", products: "ನಮ್ಮ ಹಾಲಿನ ಉತ್ಪನ್ನಗಳು", order: "ಆರ್ಡರ್ ಮಾಡಿ", listen: "ಕೇಳಿ" }
};

document.getElementById("languageSelect").addEventListener("change", function() {
  currentLanguage = this.value;
  document.getElementById("greeting").textContent = translations[currentLanguage].greeting;
  document.querySelector("#products .section-heading h2").textContent = translations[currentLanguage].products;
  document.querySelector("#order .section-heading h2").textContent = translations[currentLanguage].order;
});

function speak(text) {
  if (!("speechSynthesis" in window)) {
    alert("Audio support is not available in this browser.");
    return;
  }
  const speech = new SpeechSynthesisUtterance(text);
  const languageCodes = { en: "en-IN", te: "te-IN", hi: "hi-IN", ta: "ta-IN", kn: "kn-IN" };
  speech.lang = languageCodes[currentLanguage];
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}

document.getElementById("speakWelcome").addEventListener("click", function() {
  speak(translations[currentLanguage].greeting);
});

// Order form: this is a front-end demonstration, not a real order service.
document.getElementById("orderForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const method = document.querySelector('input[name="receiveMethod"]:checked').value;
  const address = document.getElementById("customerAddress").value.trim();

  if (cart.length === 0) {
    document.getElementById("orderMessage").textContent = "Please add at least one product to your cart.";
    return;
  }
  if (name.length < 3 || !/^[0-9]{10}$/.test(phone)) {
    document.getElementById("orderMessage").textContent = "Please enter a name (at least 3 letters) and a valid 10-digit phone number.";
    return;
  }
  if (method === "Home Delivery" && address.length < 8) {
    document.getElementById("orderMessage").textContent = "Please enter your complete delivery address.";
    return;
  }

  const items = cart.map(item => item.name).join(", ");
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const message = `Thank you ${name}! Demo order received: ${items}. Total ₹${total}. Method: ${method}.`;
  document.getElementById("orderMessage").textContent = message;
  alert(message + "\nThis is a demonstration. The shop owner has not received this order.");
  cart = [];
  updateCart();
  this.reset();
});

// Reviews are stored only in this browser using localStorage.
function displayReviews() {
  const reviews = JSON.parse(localStorage.getItem("tharakReviews") || "[]");
  const reviewList = document.getElementById("reviewList");
  reviewList.innerHTML = reviews.map(review =>
    `<div class="review-item"><b>${review.name}</b> · ${"★".repeat(review.rating)}<p>${review.text}</p></div>`
  ).join("");
}

document.getElementById("reviewForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const review = {
    name: document.getElementById("reviewName").value.trim(),
    rating: Number(document.getElementById("rating").value),
    text: document.getElementById("reviewText").value.trim()
  };
  if (review.name.length < 3 || review.text.length < 5 || !review.rating) {
    document.getElementById("reviewMessage").textContent = "Please complete all review fields.";
    return;
  }
  const reviews = JSON.parse(localStorage.getItem("tharakReviews") || "[]");
  reviews.unshift(review);
  localStorage.setItem("tharakReviews", JSON.stringify(reviews));
  document.getElementById("reviewMessage").textContent = "Thank you! Your review is saved on this device.";
  this.reset();
  displayReviews();
});

// Complaint demo: browser storage only. A backend is needed for owner access.
document.getElementById("complaintForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const name = document.getElementById("complaintName").value.trim();
  const phone = document.getElementById("complaintPhone").value.trim();
  const type = document.getElementById("complaintType").value;
  const details = document.getElementById("complaintText").value.trim();

  if (name.length < 3 || !/^[0-9]{10}$/.test(phone) || details.length < 10 || !type) {
    document.getElementById("complaintMessage").textContent = "Please check your name, phone number and complaint details.";
    return;
  }
  const complaints = JSON.parse(localStorage.getItem("tharakComplaints") || "[]");
  complaints.push({ name, phone, type, details, date: new Date().toLocaleString() });
  localStorage.setItem("tharakComplaints", JSON.stringify(complaints));
  document.getElementById("complaintMessage").textContent = "Your complaint is saved in this browser demo. A real website needs a server to send it to the owner.";
  this.reset();
});

// Back-to-top button appears after scrolling 300 pixels.
window.addEventListener("scroll", function() {
  document.getElementById("backToTop").classList.toggle("show", window.scrollY > 300);
});
document.getElementById("backToTop").addEventListener("click", function() {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Show how many project self-check points have been ticked.
document.querySelectorAll(".checklist-card input").forEach(function(box) {
  box.addEventListener("change", function() {
    const all = document.querySelectorAll(".checklist-card input").length;
    const done = document.querySelectorAll(".checklist-card input:checked").length;
    document.getElementById("checkCount").textContent = done + " of " + all + " checks completed.";
  });
});

// Welcome alert required by the lab task.
window.addEventListener("load", function() {
  setTimeout(function() {
    alert("Welcome to Tharak Dairy! Explore our fresh dairy products.");
  }, 500);
});

showProducts();
updateCart();
displayReviews();
// THARAK DAIRY MUSIC CONTROLS

const dairyMusic = document.getElementById("dairyMusic");
const musicOn = document.getElementById("musicOn");
const musicOff = document.getElementById("musicOff");
const musicMessage = document.getElementById("musicMessage");

// MUSIC ON
musicOn.addEventListener("click", function() {

    dairyMusic.play()
        .then(function() {
            musicMessage.textContent = "Enjoy listening to Tharak Dairy music!";
        })
        .catch(function() {
            musicMessage.textContent = "Unable to play. Please check your audio file.";
        });

});

// MUSIC OFF
musicOff.addEventListener("click", function() {

    dairyMusic.pause();

    musicMessage.textContent = "Music paused.";

});
window.addEventListener("load", function () {
  dairyMusic.play().catch(function () {
    musicMessage.textContent =
      "Tap Music On to start the music.";
  });
});

// LAB 2 JAVASCRIPT DEMONSTRATION

const visitButton = document.getElementById("visitButton");
const nameButton = document.getElementById("nameButton");
const lab2Message = document.getElementById("lab2Message");

// CONFIRM FUNCTION
visitButton.addEventListener("click", function () {

    let answer = confirm("Do you want to explore Tharak Dairy?");

    if (answer) {
        alert("Thank you for visiting Tharak Dairy!");
        lab2Message.textContent = "Enjoy exploring our dairy products!";
    } else {
        lab2Message.textContent = "You can explore whenever you like.";
    }

});

// PROMPT FUNCTION
nameButton.addEventListener("click", function () {

    let visitorName = prompt("Please enter your name:");

    if (visitorName !== null && visitorName.trim() !== "") {

        lab2Message.textContent =
            "Welcome " + visitorName.trim() + "! Thank you for visiting Tharak Dairy.";

    } else if (visitorName !== null) {

        alert("Please enter a valid name.");

    }

});


