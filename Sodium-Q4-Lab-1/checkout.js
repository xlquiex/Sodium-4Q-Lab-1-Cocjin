const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {
    let name = PARAMS.get("name");
    document.getElementById("Greetings").innerText = `Greetings, ${name}!`;

    let item1 = PARAMS.get("item1");
    let item2 = PARAMS.get("item2");
    let Payment = PARAMS.get("Payment");
    let totalCost = (item1 * 67) + (item2 * 100);
    document.getElementById("totalCost").innerText = `Your total cost is  Php ${totalCost}.`;

    let totalChange = Payment - totalCost;

    if (Payment > totalCost) {
        document.getElementById("totalChange").innerText = `Your change is: ${totalChange}.`;
    }else {
        document.getElementById("totalChange").innerText = `You don't have enough money. Please try again when you have sufficient balance.`;
    }
}
