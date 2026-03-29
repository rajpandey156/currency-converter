const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const fromFlag = document.getElementById("fromFlag");
const toFlag = document.getElementById("toFlag");

const currencyMap = {
  USD: "us",
  INR: "in",
  EUR: "eu",
  GBP: "gb",
  JPY: "jp",
  AUD: "au",
  CAD: "ca"
};

const currencies = Object.keys(currencyMap);

currencies.forEach(currency => {
  let option1 = document.createElement("option");
  let option2 = document.createElement("option");

  option1.value = option2.value = currency;
  option1.text = option2.text = currency;

  fromCurrency.add(option1);
  toCurrency.add(option2);
});

fromCurrency.value = "USD";
toCurrency.value = "INR";

function updateFlag(element, currency) {
  element.src = `https://flagcdn.com/48x36/${currencyMap[currency]}.png`;
}

updateFlag(fromFlag, fromCurrency.value);
updateFlag(toFlag, toCurrency.value);

fromCurrency.addEventListener("change", () => {
  updateFlag(fromFlag, fromCurrency.value);
});

toCurrency.addEventListener("change", () => {
  updateFlag(toFlag, toCurrency.value);
});

async function convertCurrency() {
  const amount = document.getElementById("amount").value;
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (amount === "" || amount <= 0) {
    alert("Enter valid amount");
    return;
  }

  try {
    const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    const data = await response.json();
    const rate = data.rates[to];
    const result = (amount * rate).toFixed(2);

    document.getElementById("result").innerText =
      `${amount} ${from} = ${result} ${to}`;
  } catch {
    document.getElementById("result").innerText = "Error fetching data";
  }
}
