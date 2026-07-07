function showLogin() {
    document.getElementById("screen0").hidden = true;
    document.getElementById("screen1").hidden = false;
}

function valid() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value; 
    
    if ((username === "")||(password === "")){
        alert("Please enter details");
        return false;
    }

    return true;
}


// Enter key (desktop)
window.addEventListener("keydown", (event) => {
    if (event.defaultPrevented) {
        return;
    }
    if (event.key === "Enter") {
        showLogin();
    }
});

// Tap / click (mobile + mouse) — click fires on touch too, no touch events needed
document.getElementById("screen0").addEventListener("click", showLogin);

const button = document.getElementById("continue");
button.addEventListener("click", (event) => {
    if (valid()) {
        window.location.href = "./codelab.html";
    }
})

