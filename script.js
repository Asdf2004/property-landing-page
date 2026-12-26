// 1. FAQ Accordion

const question = document.querySelectorAll(".faq-question");

question.forEach(function(button) {

    button.addEventListener("click", function() {

        const faqItem = button.parentElement;

        faqItem.classList.toggle("active");

    });

});


// 2. Select Form Elements

const form = document.querySelector("#enquiryForm");

const phoneInput = document.querySelector("#phone");

const phoneMessage = document.querySelector("#phoneMessage");

const formMessage = document.querySelector("#formMessage");


// 3. Phone Number Validation Pattern

const phonePattern = /^[6-9]\d{9}$/;


// 4. Validate Phone Number While Typing

phoneInput.addEventListener("input", function() {

    const phone = phoneInput.value.trim();

    if (phone === "") {

        phoneMessage.textContent = "";

    }

    else if (!phonePattern.test(phone)) {

        phoneMessage.textContent = "Enter a valid 10-digit Indian mobile number.";

        phoneMessage.style.color = "red";

    }

    else {

        phoneMessage.textContent = "Valid mobile number!";

        phoneMessage.style.color = "green";

    }

});


// 5. Validate Complete Form During Submission

form.addEventListener("submit", function(event) {

    const name = document.querySelector("#name").value.trim();

    const phone = phoneInput.value.trim();

    const budget = document.querySelector("#budget").value;


    // Check Empty Fields

    if (name === "" || phone === "" || budget === "") {

        event.preventDefault();

        formMessage.textContent = "Please fill all fields.";

        formMessage.style.color = "red";

        return;

    }


    // Validate Phone Number

    if (!phonePattern.test(phone)) {

        event.preventDefault();

        formMessage.textContent = "Please enter a valid 10-digit mobile number.";

        formMessage.style.color = "red";

        return;

    }


    // Allow Netlify Form Submission

    formMessage.textContent = "Submitting your enquiry...";

    formMessage.style.color = "green";

});


// 6. Capture UTM Tracking Parameters

const params = new URLSearchParams(window.location.search);

const trackingFields = [

    "utm_source",

    "utm_campaign",

    "utm_content",

    "fbclid"

];


trackingFields.forEach(function(field) {

    document.getElementById(field).value = params.get(field) || "";

});