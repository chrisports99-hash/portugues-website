var pieces = document.getElementById("pieces");
var total = document.getElementById("total");

pieces.addEventListener("input", function () {
  total.textContent = "₱" + pieces.value * 10;
});

var button = document.getElementById("orderBtn");
var message = document.getElementById("message");

button.addEventListener("click", function () {

  var name = document.getElementById("name").value;

  if (name === "") {
    alert("Please type your name first.");
    return;
  }

  var code = "SP-" + Math.floor(1000 + Math.random() * 9000);

  message.textContent = "Your order code is " + code + ". Send it to us on Messenger.";

  window.open("https://m.me/andrewportugueskualalumpur6789", "_blank");
});
