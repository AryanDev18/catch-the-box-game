let box = document.getElementById("box");
let score = 0;

box.addEventListener("click", function(){

score++;

document.getElementById("score").textContent = score;

let x = Math.random() * 550;
let y = Math.random() * 350;

box.style.left = x + "px";
box.style.top = y + "px";

});