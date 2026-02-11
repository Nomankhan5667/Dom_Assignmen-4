// Select elements

const para = document.getElementById("myPara");

const addBtn = document.getElementById("addBtn");
const removeBtn = document.getElementById("removeBtn");
const toggleBtn = document.getElementById("toggleBtn");
const checkBtn = document.getElementById("checkBtn");

const buyBtn = document.getElementById("buyBtn");
const darkBtn = document.getElementById("darkBtn");


// Add Class

addBtn.addEventListener("click", function() {
    para.classList.add("highlight");
});


// Remove Class

removeBtn.addEventListener("click", function() {
    para.classList.remove("highlight");
});


// Toggle Class

toggleBtn.addEventListener("click", function() {
    para.classList.toggle("highlight");
});


// Check Class Exists

checkBtn.addEventListener("click", function() {
    if (para.classList.contains("highlight")) {
        alert("Class exists");
    } else {
        alert("Class not exists");
    }
});


// Button Active State

buyBtn.addEventListener("click", function() {
    buyBtn.classList.toggle("active-btn");
});


// Dark Mode

darkBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});
