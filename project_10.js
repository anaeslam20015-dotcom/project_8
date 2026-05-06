let email = document.getElementById("email");
let prag = document.getElementById("from-p");
let btn = document.getElementById("btn");

btn.addEventListener("click", function () {
  email.style.border = "1px solid black";
  prag.style.display = "none";
  if (email.value === "") {
    email.style.border = "1px solid red";
    prag.style.display = "block";
  } else if (!email.value.includes("@") && !email.value.includes(".")) {
    email.style.border = "1px solid red";
    prag.style.display = "block";
  } else {
    email.style.border = "2px solid green";
  }
});
