// Checkout Management
let selectedPaymentMethod = "card";

// Initialize checkout page
document.addEventListener("DOMContentLoaded", () => {
  cart.init();
  loadCheckoutSummary();
  setupCardFormatting();
});

// Load cart items into checkout summary
function loadCheckoutSummary() {
  const summaryContainer = document.getElementById("checkoutSummary");

  if (cart.items.length === 0) {
    window.location.href = "cart.html";
    return;
  }

  const hotelItem = cart.items.find((item) => item.type === "hotel");

  const nights = cart.calculateNights(hotelItem.checkIn, hotelItem.checkOut);
  const roomTotal = hotelItem.price * nights;
  const mealTotal = (hotelItem.mealPrice || 0) * nights;
  const subtotal = cart.getTotal();
  const serviceFee = cart.items.length * 50;
  const tax = Math.round((subtotal + serviceFee) * 0.14);
  const total = subtotal + serviceFee + tax;
  const checkInDate = hotelItem.checkIn
    ? new Date(hotelItem.checkIn).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Not set";
  const checkOutDate = hotelItem.checkOut
    ? new Date(hotelItem.checkOut).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Not set";

  // Update Hotel Info in right column
  const hotelImageContainer = document.querySelector(
    ".lg\\:col-span-1 .bg-white img"
  );
  const hotelNameElement = document.querySelector(
    ".lg\\:col-span-1 .bg-white h4"
  );
  const hotelLocationElement = document.querySelector(
    ".lg\\:col-span-1 .bg-white p.text-sm.text-gray-600.mt-1"
  );

  if (hotelImageContainer) hotelImageContainer.src = hotelItem.image;
  if (hotelNameElement) hotelNameElement.textContent = hotelItem.name;
  if (hotelLocationElement) {
    hotelLocationElement.innerHTML = `<i class="fas fa-map-marker-alt text-[#0047AB] mr-1"></i>${hotelItem.location}`;
  }

  // Update star rating
  const starContainer = document.querySelector(
    ".lg\\:col-span-1 .bg-white .flex.items-center.mt-1"
  );
  if (starContainer) {
    const rating = hotelItem.rating || 5;
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;
    let starsHTML = "";

    for (let i = 0; i < fullStars; i++) {
      starsHTML += '<i class="fas fa-star text-yellow-400 text-sm"></i>';
    }
    if (hasHalf) {
      starsHTML +=
        '<i class="fas fa-star-half-alt text-yellow-400 text-sm"></i>';
    }
    for (let i = Math.ceil(rating); i < 5; i++) {
      starsHTML += '<i class="far fa-star text-yellow-400 text-sm"></i>';
    }
    starsHTML += `<span class="ml-2 text-sm text-gray-600">${rating.toFixed(
      1
    )}</span>`;
    starContainer.innerHTML = starsHTML;
  }

  // Update Booking Details
  const bookingDetailsItems = document.querySelectorAll(
    ".space-y-3.mb-6.pb-6.border-b .flex.justify-between.items-center"
  );
  if (bookingDetailsItems.length >= 6) {
    // Check-in
    bookingDetailsItems[0].querySelector(".font-semibold").textContent =
      checkInDate;
    // Check-out
    bookingDetailsItems[1].querySelector(".font-semibold").textContent =
      checkOutDate;
    // Duration
    bookingDetailsItems[2].querySelector(
      ".font-semibold"
    ).textContent = `${nights} Night${nights > 1 ? "s" : ""}`;
    // Guests
    bookingDetailsItems[3].querySelector(".font-semibold").textContent = `${
      hotelItem.guests || 1
    } ${hotelItem.guests > 1 ? "Adults" : "Adult"}`;
    // Room Type
    bookingDetailsItems[4].querySelector(".font-semibold").textContent =
      hotelItem.roomType || "Standard Room";
    // Meal Plan
    bookingDetailsItems[5].querySelector(".font-semibold").textContent =
      hotelItem.mealOptions || "Room Only";
  }

  // Update Price Details
  const priceDetailsSection = document.querySelectorAll(
    ".space-y-3.mb-6.pb-6.border-b"
  )[1];
  if (priceDetailsSection) {
    const priceItems = priceDetailsSection.querySelectorAll(
      ".flex.justify-between.items-center"
    );
    if (priceItems.length >= 4) {
      // Room price
      priceItems[0].querySelector(
        "span:first-child"
      ).textContent = `Room (${nights} night${nights > 1 ? "s" : ""})`;
      priceItems[0].querySelector(
        ".font-semibold"
      ).textContent = `$${roomTotal.toLocaleString()}`;

      // Meal plan
      if (
        hotelItem.mealOptions &&
        hotelItem.mealOptions !== "Room Only" &&
        mealTotal > 0
      ) {
        priceItems[1].querySelector(
          "span:first-child"
        ).textContent = `${hotelItem.mealOptions} Plan`;
        priceItems[1].querySelector(
          ".font-semibold"
        ).textContent = `$${mealTotal.toLocaleString()}`;
        priceItems[1].style.display = "flex";
      } else {
        priceItems[1].style.display = "none";
      }

      // Service Fee
      priceItems[2].querySelector(
        ".font-semibold"
      ).textContent = `$${serviceFee}`;

      // Taxes
      priceItems[3].querySelector(
        ".font-semibold"
      ).textContent = `$${tax.toLocaleString()}`;
    }
  }

  // Update Total
  const totalElement = document.querySelector(
    ".flex.justify-between.items-center.mb-6 .text-3xl.font-bold"
  );
  if (totalElement) {
    totalElement.textContent = `$${total.toLocaleString()}`;
  }

  // Display cart items
  summaryContainer.innerHTML = cart.items
    .map((item) => {
      const nights = cart.calculateNights(item.checkIn, item.checkOut);
      const itemTotal = item.price * nights;

      return `
      <div class="border-b pb-4">
        <div class="flex gap-3">
          <img src="${item.image}" alt="${
        item.name
      }" class="w-20 h-16 object-cover rounded">
          <div class="flex-1">
            <h4 class="font-semibold text-gray-900 text-sm">${item.name}</h4>
            <p class="text-xs text-gray-600">${item.location}</p>
            <p class="text-xs text-gray-600">${nights} night${
        nights > 1 ? "s" : ""
      }</p>
            <p class="text-sm font-semibold text-blue-600 mt-1">$${itemTotal.toLocaleString()}</p>
          </div>
        </div>
      </div>
    `;
    })
    .join("");

  const subtotalElement = document.getElementById("subtotalAmount");
  const serviceFeeElement = document.getElementById("serviceFeeAmount");
  const taxElement = document.getElementById("taxAmount");
  const totalAmountElement = document.getElementById("totalAmount");

  if (subtotalElement)
    subtotalElement.textContent = `$${subtotal.toLocaleString()}`;
  if (serviceFeeElement) serviceFeeElement.textContent = `$${serviceFee}`;
  if (taxElement) taxElement.textContent = `$${tax.toLocaleString()}`;
  if (totalAmountElement)
    totalAmountElement.textContent = `$${total.toLocaleString()}`;
  window.bookingTotals = {
    subtotal,
    serviceFee,
    tax,
    total,
    nights,
    roomTotal,
    mealTotal,
  };
}

// Select payment method
function selectPaymentMethod(method) {
  selectedPaymentMethod = method;

  // Update button styles
  document.querySelectorAll(".payment-method").forEach((btn) => {
    btn.classList.remove("border-blue-600", "bg-blue-50");
    btn.classList.add("border-gray-300");
  });

  document
    .getElementById(`${method}Method`)
    .classList.remove("border-gray-300");
  document
    .getElementById(`${method}Method`)
    .classList.add("border-blue-600", "bg-blue-50");

  // Show/hide payment forms
  document.getElementById("cardPayment").classList.add("hidden");
  document.getElementById("paypalPayment").classList.add("hidden");
  document.getElementById("cashPayment").classList.add("hidden");

  if (method === "card") {
    document.getElementById("cardPayment").classList.remove("hidden");
  } else if (method === "paypal") {
    document.getElementById("paypalPayment").classList.remove("hidden");
  } else if (method === "cash") {
    document.getElementById("cashPayment").classList.remove("hidden");
  }
}

// Setup card number formatting
function setupCardFormatting() {
  const cardNumber = document.getElementById("cardNumber");
  const cardExpiry = document.getElementById("cardExpiry");
  const cardCvv = document.getElementById("cardCvv");

  if (cardNumber) {
    cardNumber.addEventListener("input", (e) => {
      let value = e.target.value.replace(/\s/g, "");
      let formattedValue = value.match(/.{1,4}/g)?.join(" ") || value;
      e.target.value = formattedValue;
    });
  }

  if (cardExpiry) {
    cardExpiry.addEventListener("input", (e) => {
      let value = e.target.value.replace(/\D/g, "");
      if (value.length >= 2) {
        value = value.slice(0, 2) + "/" + value.slice(2, 4);
      }
      e.target.value = value;
    });
  }

  if (cardCvv) {
    cardCvv.addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/\D/g, "").slice(0, 3);
    });
  }
}

// Process payment
async function processPayment() {
  // Validate personal information
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!firstName || !lastName || !email || !phone) {
    alert("Please fill in all required personal information fields.");
    return;
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  // Validate payment method
  if (selectedPaymentMethod === "card") {
    const cardNumber = document
      .getElementById("cardNumber")
      .value.replace(/\s/g, "");
    const cardName = document.getElementById("cardName").value.trim();

    if (!cardNumber || !cardName) {
      alert("Please fill in all card details.");
      return;
    }

    if (cardNumber.length < 13) {
      alert("Please enter a valid card number.");
      return;
    }
  }

  // Generate confirmation number
  const confirmationNumber =
    "HTLA-" +
    new Date().getFullYear() +
    "-" +
    Math.random().toString(36).substr(2, 9).toUpperCase();

  // Get additional details
  const address = document.getElementById("address")?.value || "";
  const city = document.getElementById("city")?.value || "";
  const specialRequests =
    document.getElementById("specialRequests")?.value || "";

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

  const hotelItem = cart.items.find((item) => item.type === "hotel");
  if (!hotelItem) {
    alert("Hotel item not found in cart.");
    return;
  }

  // Recalculate totals to ensure accuracy
  const nights = cart.calculateNights(hotelItem.checkIn, hotelItem.checkOut);
  const roomTotal = hotelItem.price * nights;
  const mealTotal = (hotelItem.mealPrice || 0) * nights;
  const subtotal = cart.getTotal();
  const serviceFee = cart.items.length * 50;
  const tax = Math.round((subtotal + serviceFee) * 0.14);
  const total = subtotal + serviceFee + tax;

  // Use calculated totals or fall back to window.bookingTotals if available
  const totals = window.bookingTotals || {
    subtotal,
    serviceFee,
    tax,
    total,
    nights,
    roomTotal,
    mealTotal,
  };

  const bookingForDatabase = {
    id: Date.now().toString(), // Generate unique ID
    userId: currentUser.id || null,
    confirmationNumber: confirmationNumber,
    firstName: firstName,
    lastName: lastName,
    email: email,
    phone: phone,
    address: address,
    city: city,
    paymentMethod: selectedPaymentMethod,
    specialRequests: specialRequests,
    bookingDate: new Date().toISOString(),
    status: "confirmed",
    cancellationCode: null,
    // Hotel details
    hotelId: hotelItem.id,
    hotelName: hotelItem.name,
    location: hotelItem.location,
    image: hotelItem.image,
    rating: hotelItem.rating,
    roomType: hotelItem.roomType,
    mealOption: hotelItem.mealOption || "Room Only",
    // Booking details
    checkIn: hotelItem.checkIn,
    checkOut: hotelItem.checkOut,
    guests: hotelItem.guests || 1,
    // Financial details
    roomPrice: hotelItem.price,
    mealPrice: hotelItem.mealPrice || 0,
    subtotal: totals.subtotal || subtotal,
    serviceFee: totals.serviceFee || serviceFee,
    tax: totals.tax || tax,
    totalAmount: totals.total || total,
  };

  try {
    const response = await fetch(
      `http://localhost:3001/bookings?userId=${currentUser.id}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingForDatabase),
      }
    );
  } catch (error) {
    showToast("Error processing booking. Please try again.", "error");
  }

  // Store booking details for confirmation page
  const bookingData = {
    confirmationNumber: confirmationNumber,
    firstName: firstName,
    lastName: lastName,
    email: email,
    phone: phone,
    address: address,
    city: city,
    paymentMethod: selectedPaymentMethod,
    specialRequests: specialRequests,
    bookingDate: new Date().toISOString(),
    totals: window.bookingTotals || {},
  };

  // Store cart items before clearing
  const confirmedCart = JSON.parse(JSON.stringify(cart.items));

  // Save to sessionStorage for confirmation page
  sessionStorage.setItem("bookingData", JSON.stringify(bookingData));
  sessionStorage.setItem("confirmedCart", JSON.stringify(confirmedCart));

  // Clear cart
  cart.clear();

  // Redirect to confirmation page
  window.location.href = "confirmation.html";
}
