
window.addEventListener("scroll", () => {
    document.querySelector(".navbar")
        .style.background = "rgba(0,0,0,0.9)";
});

// Contact form popup
function sendMessage(event) {
    event.preventDefault();
    alert("✅ Message Sent Successfully!");
}
