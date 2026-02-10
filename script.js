// element leta hai html se ye
let input = document.getElementById("nameInput");
let output = document.getElementById("showName");

// step 2: page load par localStorage se naam lao
let savedName = localStorage.getItem("username");

if (savedName !== null) {
  output.innerText = savedName;
  input.value = savedName;
}

// jhab user input leta hai
input.addEventListener("input", function () {

  let name = input.value;

  // screen par dikhao
  output.innerText = name;
// 
// save  karta hai brawerser mre
  localStorage.setItem("username", name);
});
