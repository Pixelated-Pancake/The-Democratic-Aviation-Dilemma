const slider = document.getElementById("priceSlider");

const singaporeText = document.getElementById("singaporePrice");
const americanText = document.getElementById("americanPrice");

function updatePrices() {
let singaporePrice = Number(slider.value);
let americanPrice = singaporePrice * 1.4;
singaporeText.textContent = singaporePrice;
americanText.textContent = americanPrice.toFixed(2);
}

slider.addEventListener("input", updatePrices);


const rankings = [
    {
        year: 2022,
        first: "Qatar Airways",
        second: "Singapore Airlines",
        third: "Emirates"
    },
    {
        year: 2023,
        first: "Singapore Airlines",
        second: "Qatar Airways",
        third: "ANA"
    },
    {
        year: 2024,
        first: "Qatar Airways",
        second: "Singapore Airlines",
        third: "Emirates"
    },
    {
        year: 2025,
        first: "Qatar Airways",
        second: "Singapore Airlines",
        third: "Cathay Pacific"
    },
    {
        year: 2026,
        first: "Singapore Airlines",
        second: "Qatar Airways",
        third: "Cathay Pacific"
    }
];

const slider2 = document.getElementById("yearSlider");

function updateRankings() {
    const selected = rankings[slider2.value];

    document.getElementById("year").textContent = selected.year;
    document.getElementById("first").textContent = selected.first;
    document.getElementById("second").textContent = selected.second;
    document.getElementById("third").textContent = selected.third;
}

slider2.addEventListener("input", updateRankings);

updateRankings();


const fuelSlider = document.getElementById("fuelSlider");

function updateFuel() {

    // Get fuel consumption
    let fuel = Number(fuelSlider.value);

    // Fuel prices per litre
    const emiratesPrice = 0.64;
    const unitedPrice = 0.73;

    // Calculate total costs
    let emiratesCost = fuel * emiratesPrice;
    let unitedCost = fuel * unitedPrice;

    // Update displayed values
    document.getElementById("litres").textContent =
        fuel.toLocaleString("en-US");

    document.getElementById("emiratesCost").textContent =
        emiratesCost.toLocaleString("en-US");

    document.getElementById("unitedCost").textContent =
        unitedCost.toLocaleString("en-US");

    document.getElementById("difference").textContent =
        (unitedCost - emiratesCost).toLocaleString("en-US");
}

fuelSlider.addEventListener("input", updateFuel);

updateFuel();