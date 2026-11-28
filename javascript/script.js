var orderType = document.getElementById("type");
var quantity = document.getElementById("quantity");
var total = document.getElementById("total");
var button = document.getElementById("orderBtn");
var message = document.getElementById("message");

function getTotal() {
  var qty = quantity.value;

  if (orderType.value === "piece") {
    return qty * 10;
  } else if (orderType.value === "bundle") {
    return qty * 100;
  } else {
    return qty * 150;
  }
}

function updateTotal() {
  total.textContent = "₱" + getTotal();
}
orderType.addEventListener("change", updateTotal);
quantity.addEventListener("input", updateTotal);

button.addEventListener("click", function () {

  var name = document.getElementById("name").value;
  var place = document.getElementById("place").value;
  var time = document.getElementById("time").value;

  if (name === "" || place === "" || time === "") {
    alert("Please fill in your name, location, and preferred time.");
    return;
  }

  var code = "SP-" + Math.floor(1000 + Math.random() * 9000);

  message.textContent = "Your order code is " + code + ". Send it to us on Messenger.";

  window.open("https://m.me/andrewportugueskualalumpur6789", "_blank");
});
