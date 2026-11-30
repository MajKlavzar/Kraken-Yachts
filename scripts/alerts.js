
const footerForm = document.getElementById("footer-form");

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