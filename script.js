document.addEventListener("DOMContentLoaded", () => {
    const alertButton = document.getElementById("alertButton");
    
    if (alertButton) {
        alertButton.addEventListener("click", () => {
            alert("Hello! This is an interactive alert message triggered by JavaScript.");
        });
    }
});
