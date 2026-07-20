let total = [];
const add = document.getElementById("addTransaction");
const nameText = document.getElementById("name-text");
const amountText = document.getElementById("amount-text");

const display = document.getElementById("display");
const balance = document.getElementById("balance");
const credit = document.getElementById("credit");
const withdraw = document.getElementById("withdraw");

console.log("hello ujwala", nameText.value, credit.value, withdraw.value);
add.addEventListener("click", (event) => {
	event.preventDefault();
	if (!nameText.value) {
		return;
	}
	total.push({
		name: nameText.value,
		amount: amountText.value,
	});

	nameText.value = "";
	amountText.value = "";
	displayTracker();
});

function displayTracker() {
	display.innerHTML = "";
	credit.innerHTML = "";
	let totalAmount = 0;
	let withdrawAmount = 0;
	total.forEach((item, index) => {
		const li = document.createElement("li");
		li.textContent = `${item.name} ${item.amount}`;
		console.log(item.name, item.amount);
		let initialAmount = Number(item.amount);
		if (initialAmount > 0) {
			totalAmount += Number(item.amount);
		} else {
			withdrawAmount += Math.abs(item.amount);
		}
		display.appendChild(li);
	});
	let totalBalance = totalAmount - withdrawAmount;
	credit.textContent = `$${totalAmount}`;
	withdraw.textContent = `$${withdrawAmount}`;
	balance.textContent = `$${totalBalance}`;
}
