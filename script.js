
// Charging station sample data
// These are demonstration records, not live station listings.

const stations = [
    {
        id: 1,
        name: "Green Energy Hub",
        city: "Chennai",
        address: "Anna Salai, Chennai",
        connector: "CCS2",
        speed: 60,
        type: "DC",
        hours: "24 Hours",
        rate: 18
    },
    {
        id: 2,
        name: "Eco Charge Point",
        city: "Coimbatore",
        address: "RS Puram, Coimbatore",
        connector: "Type 2",
        speed: 22,
        type: "AC",
        hours: "8 AM - 10 PM",
        rate: 15
    },
    {
        id: 3,
        name: "EV Power Station",
        city: "Chennai",
        address: "Velachery, Chennai",
        connector: "CHAdeMO",
        speed: 50,
        type: "DC",
        hours: "24 Hours",
        rate: 20
    },
    {
        id: 4,
        name: "Smart EV Charging",
        city: "Madurai",
        address: "KK Nagar, Madurai",
        connector: "CCS2",
        speed: 30,
        type: "DC",
        hours: "9 AM - 9 PM",
        rate: 17
    },
    {
        id: 5,
        name: "City EV Station",
        city: "Chennai",
        address: "Tambaram, Chennai",
        connector: "Type 2",
        speed: 7,
        type: "AC",
        hours: "6 AM - 11 PM",
        rate: 14
    }
];

// Load saved favourites
let favourites = JSON.parse(
    localStorage.getItem("evFavourites")
) || [];

// Display stations
function displayStations(list, containerId, showFavouriteButton) {

    const container = document.getElementById(containerId);

    if (list.length === 0) {
        container.innerHTML =
            '<p class="empty-message">No stations found.</p>';
        return;
    }

    container.innerHTML = list.map(station => `
        <div class="station-card">
            <h3>⚡ ${station.name}</h3>

            <p>📍 ${station.address}</p>
            <p>🔌 Connector: ${station.connector}</p>
            <p>⚡ Speed: ${station.speed} kW (${station.type})</p>
            <p>🕒 Hours: ${station.hours}</p>
            <p>💰 Rate: ₹${station.rate}/kWh</p>

            <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(station.address)}"
               target="_blank" rel="noopener noreferrer">
               View Location
            </a>
            <br>

            ${showFavouriteButton ? `
                <button onclick="toggleFavourite(${station.id})">
                    ${favourites.includes(station.id)
                        ? "❤️ Remove Favourite"
                        : "♡ Add Favourite"}
                </button>
            ` : ""}
        </div>
    `).join("");
}

// Search and filter stations
function filterStations() {

    const searchValue =
        document.getElementById("search").value.toLowerCase();

    const connectorValue =
        document.getElementById("connectorFilter").value;

    const speedValue =
        document.getElementById("speedFilter").value;

    const filtered = stations.filter(station => {

        const matchesSearch =
            station.name.toLowerCase().includes(searchValue) ||
            station.city.toLowerCase().includes(searchValue) ||
            station.address.toLowerCase().includes(searchValue);

        const matchesConnector =
            connectorValue === "all" ||
            station.connector === connectorValue;

        const matchesSpeed =
            speedValue === "all" ||
            station.type === speedValue;

        return matchesSearch && matchesConnector && matchesSpeed;
    });

    displayStations(filtered, "stationList", true);
}

// Add or remove favourites
function toggleFavourite(id) {

    if (favourites.includes(id)) {
        favourites = favourites.filter(item => item !== id);
    } else {
        favourites.push(id);
    }

    localStorage.setItem(
        "evFavourites",
        JSON.stringify(favourites)
    );

    filterStations();
    displayFavourites();
}

// Display favourite stations
function displayFavourites() {

    const favouriteStations = stations.filter(
        station => favourites.includes(station.id)
    );

    displayStations(
        favouriteStations,
        "favouriteList",
        false
    );
}

// Calculate charging cost
function calculateCost() {

    const units = Number(document.getElementById("units").value);
    const rate = Number(document.getElementById("rate").value);

    const result = document.getElementById("result");

    if (!Number.isFinite(units) || !Number.isFinite(rate) ||
        units <= 0 || rate <= 0) {

        result.textContent =
            "Please enter valid positive values.";

        return;
    }

    const total = units * rate;

    result.textContent =
        "Estimated Cost: ₹" + total.toFixed(2);
}

// Event listeners
document.getElementById("search")
    .addEventListener("input", filterStations);

document.getElementById("connectorFilter")
    .addEventListener("change", filterStations);

document.getElementById("speedFilter")
    .addEventListener("change", filterStations);

// Initial display
filterStations();
displayFavourites();
