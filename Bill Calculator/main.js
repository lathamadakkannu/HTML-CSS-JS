const billInput = document.getElementById("bill-amount");
const tipsInput = document.getElementById("tips");
const tipsRsDisplay = document.getElementById("tips-rs-display");
const totalDisplay = document.getElementById("total-display");
const calculateBtn = document.getElementById("btn");

calculateBtn.addEventListener("click", function(e) {
    e.preventDefault();

    const bill = billInput.value.trim();
    const tipsPercent = tipsInput.value.trim();

    if (bill === "" || tipsPercent === "") {
        alert("Please fill in both fields.");
        return;
    }

    const billNumber = Number(bill);
    const tipsNumber = Number(tipsPercent);

    if (isNaN(billNumber) || isNaN(tipsNumber) || billNumber < 0 || tipsNumber < 0) {
        alert("Please enter valid positive numbers.");
        return;
    }

    const tipsAmount = (billNumber * tipsNumber) / 100;
    const total = billNumber + tipsAmount;

    tipsRsDisplay.textContent = `Tips in Rs: ${tipsAmount.toFixed(2)}`;
    totalDisplay.textContent = `Total: ${total.toFixed(2)}`;
});
