const BASE_URL = "https://open.er-api.com/v6/latest";

const copyBtn = document.querySelector("#copyBtn");
const dropdowns = document.querySelectorAll("select");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");

const amount = document.querySelector(".amount input");
const msg = document.querySelector(".msg");

const btn = document.querySelector("form button");
const swapBtn = document.querySelector(".swap-btn");

// ---------------------------
// Populate Dropdowns
// ---------------------------

for (let select of dropdowns) {

    for (let currCode in countryList) {

        let option = document.createElement("option");

        option.value = currCode;
        option.innerText = currCode;

        if (select.name === "from" && currCode === "USD") {
            option.selected = true;
        }

        if (select.name === "to" && currCode === "INR") {
            option.selected = true;
        }

        select.appendChild(option);
    }

    updateFlag(select);

    select.addEventListener("change", (evt) => {

        updateFlag(evt.target);

        updateExchangeRate();

    });

}

// ---------------------------
// Update Flag
// ---------------------------

function updateFlag(element) {

    let currCode = element.value;

    let countryCode = countryList[currCode];

    let img = element.parentElement.querySelector("img");

    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;

}

// ---------------------------
// Fetch Exchange Rate
// ---------------------------

let copiedResult = "";

const updateExchangeRate = async () => {

    let amtVal = amount.value;

    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = 1;
    }

    msg.innerHTML = "⏳ Converting...";
    msg.style.opacity = "0.5";

    try {

        const response = await fetch(`${BASE_URL}/${fromCurr.value}`);

        const data = await response.json();

        const rate = data.rates[toCurr.value];

        const finalAmount = (amtVal * rate).toFixed(2);

        copiedResult = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;

        setTimeout(() => {

            msg.innerHTML = `
                ${amtVal} ${fromCurr.value}
                <br>
                =
                <br>
                ${Number(finalAmount).toLocaleString()} ${toCurr.value}
            `;

            msg.style.opacity = "1";

        }, 300);

    } catch (error) {

        msg.innerHTML = "❌ Unable to fetch exchange rate.";
        msg.style.opacity = "1";
    }

};

// ---------------------------
// Convert Button
// ---------------------------

btn.addEventListener("click", (e) => {

    e.preventDefault();

    updateExchangeRate();

});

// ---------------------------
// Swap Button
// ---------------------------

swapBtn.addEventListener("click", () => {

    let temp = fromCurr.value;

    fromCurr.value = toCurr.value;

    toCurr.value = temp;

    updateFlag(fromCurr);

    updateFlag(toCurr);

    updateExchangeRate();

});

// ---------------------------
// Auto Convert on Amount Change
// ---------------------------

amount.addEventListener("input", () => {

    if (amount.value !== "") {

        updateExchangeRate();

    }

});

// ---------------------------
// On Load
// ---------------------------

window.addEventListener("load", () => {

    updateExchangeRate();

});

copyBtn.addEventListener("click", async () => {

    try{

        await navigator.clipboard.writeText(copiedResult);

        const oldText = copyBtn.innerHTML;

        copyBtn.innerHTML = "✅ Copied!";

        setTimeout(() => {

            copyBtn.innerHTML = oldText;

        }, 2000);

    }

    catch(error){

        alert("Unable to copy!");

    }

});