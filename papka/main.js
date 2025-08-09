const getRate = async (from, to) => {
  const res = await fetch(`https://v6.exchangerate-api.com/v6/f4ba81c6a8e8b2b3602f6608/latest/${from}`);
  const data = await res.json();
  return data.conversion_rates[to];
};

const historyList = document.getElementById("history");

const addToHistory = (from, to, amountFrom, amountTo, rate) => {
  const li = document.createElement("li");
  li.textContent = `${amountFrom} ${from} = ${amountTo} ${to} (по курсу ${rate.toFixed(4)})`;
  historyList.appendChild(li);
};

const convert = async (direction = "forward") => {
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const amount1 = parseFloat(document.getElementById("amount1").value);
  const amount2 = parseFloat(document.getElementById("amount2").value);
  const rateInfo = document.getElementById("rateInfo");

  let rate = await getRate(from, to);

  if (direction === "forward") {
    if (!isNaN(amount1)) {
      const converted = (amount1 * rate).toFixed(2);
      document.getElementById("amount2").value = converted;
      rateInfo.innerText = `1 ${from} = ${rate.toFixed(4)} ${to}`;
      addToHistory(from, to, amount1, converted, rate);
    }
  } else {
    if (!isNaN(amount2)) {
      const converted = (amount2 / rate).toFixed(2);
      document.getElementById("amount1").value = converted;
      rateInfo.innerText = `1 ${from} = ${rate.toFixed(4)} ${to}`;
      addToHistory(to, from, amount2, converted, 1 / rate);
    }
  }
};

document
  .getElementById("convert1")
  .addEventListener("click", () => convert("forward"));

document
  .getElementById("convert2")
  .addEventListener("click", () => convert("backward"));
