
// FEATURE 1: Mobile navigation menu.
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", function () {
    mainNav.classList.toggle("show");
  });
}

// FEATURE 2: Style helper. It uses a variable, a function, if/else and changes page content.
const styleButton = document.getElementById("styleButton");
const occasion = document.getElementById("occasion");
const styleResult = document.getElementById("styleResult");

function suggestStyle(selectedOccasion) {
  let suggestion = "";

  if (selectedOccasion === "work") {
    suggestion = "Consider a neat, comfortable and smart outfit suitable for work or school.";
  } else if (selectedOccasion === "party") {
    suggestion = "Consider an outfit with a special colour or detail that suits the celebration.";
  } else if (selectedOccasion === "casual") {
    suggestion = "Consider relaxed clothing that is comfortable for your day out.";
  } else if (selectedOccasion === "ceremony") {
    suggestion = "Consider a polished outfit that matches the formality of the ceremony.";
  } else {
    suggestion = "Please select an occasion first so we can suggest a style direction.";
  }

  return suggestion;
}

if (styleButton && occasion && styleResult) {
  styleButton.addEventListener("click", function () {
    const selectedOccasion = occasion.value;
    const message = suggestStyle(selectedOccasion);
    styleResult.textContent = message;
  });
}

const BUSINESS_WHATSAPP_NUMBER = "256743145780";
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const type = document.getElementById("messageType").value;
    const message = document.getElementById("customerMessage").value.trim();
    const status = document.getElementById("formStatus");

    if (name === "" || message === "") {
      status.textContent = "Please enter your name and message.";
    } else if (BUSINESS_WHATSAPP_NUMBER.includes("X")) {
      status.textContent = "The business owner must add the correct WhatsApp number in js/script.js before this feature can send a message.";
    } else {
      const fullMessage = "Hello Jackline's Fashion and Design. My name is " + name +
        ". My phone: " + phone + ". Enquiry: " + type + ". Message: " + message;
      const whatsappLink = "https://wa.me/" + BUSINESS_WHATSAPP_NUMBER +
        "?text=" + encodeURIComponent(fullMessage);
      window.open(whatsappLink, "_blank");
      status.textContent = "WhatsApp opened. Press Send in WhatsApp to deliver your enquiry.";
    }
  });
}
