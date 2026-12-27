  // Contact Form Functionality

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || subject === "" || message === "") {
            alert("Please fill all the fields!");
            return;
        }

        const feedback = {
            name: name,
            email: email,
            subject: subject,
            message: message
        };

        let feedbackList = JSON.parse(localStorage.getItem("feedbackList")) || [];

        feedbackList.push(feedback);

        localStorage.setItem("feedbackList", JSON.stringify(feedbackList));

        document.getElementById("formMessage").textContent =
            "Thank you! Your message has been saved successfully.";

        contactForm.reset();
    });
}