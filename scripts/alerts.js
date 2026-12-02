
const footerForm = document.getElementById("footer-form");
const enquiryForm = document.getElementById("enquire-form");

footerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    Swal.fire({
        title: "Welcome aboard!",
        text: `Thank you for subscribing, ${name}!`,
        icon: "success",
        confirmButtonText: "Awesome!",
        confirmButtonColor: "#152532",
        background: "#ffffff",
        color: "#152532",
    });

    footerForm.reset();
});

if (enquiryForm) {
    enquiryForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const firstName = document.getElementById("first-name").value.trim();

        Swal.fire({
            title: "Thank you for your enquiry!",
            text: `Thanks, ${firstName}. Our team will be in touch soon.`,
            icon: "success",
            confirmButtonText: "OK",
            confirmButtonColor: "#152532",
            background: "#ffffff",
            color: "#152532",
        }).then(function() {
            enquiryForm.reset();
        });
    });
}