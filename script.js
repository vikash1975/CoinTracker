const apiURL = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false';

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const sortMarketCap = document.getElementById('sortMarketCap');
const sortChange = document.getElementById('sortChange');
const cryptoList = document.getElementById('cryptoList');

let cryptoData = [];

async function fetchData() {
    try {
        const response = await fetch(apiURL);
        const data = await response.json();
        cryptoData = data;
        renderCoins(cryptoData);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

function renderCoins(data) {
    cryptoList.innerHTML = '';
    data.forEach(item => {
        const div = document.createElement('div');
        div.classList.add('coin');
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}" />
            <div class="name">${item.name}</div>
            <div class="symbol">${item.symbol.toUpperCase()}</div>
            <div class="price">${item.current_price.toLocaleString()}</div>
            <div class="volume">${item.total_volume.toLocaleString()}</div>
            <div class="percentage ${item.price_change_percentage_24h >= 0 ? 'positive' : 'negative'}">
                ${item.price_change_percentage_24h.toFixed(2)}%
            </div>
            <div class="marketcap">Mkr Cap: ${item.market_cap.toLocaleString()}</div>
        `;
        cryptoList.appendChild(div);
    });
}

function searchCrypto() {
    const query = searchInput.value.toLowerCase();
    const filtered = cryptoData.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.symbol.toLowerCase().includes(query)
    );
    renderCoins(filtered);
}

function sortByMarketCap() {
    const sorted = [...cryptoData].sort((a, b) => b.market_cap - a.market_cap);
    renderCoins(sorted);
}

function sortByChange() {
    const sorted = [...cryptoData].sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h);
    renderCoins(sorted);
}

searchBtn.addEventListener('click', searchCrypto);
sortMarketCap.addEventListener('click', sortByMarketCap);
sortChange.addEventListener('click', sortByChange);

fetchData();