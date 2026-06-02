const API_URL = 'https://dragonball-api.com/api/characters?limit=50';
let characters = [];

document.addEventListener('DOMContentLoaded', async () => {
    await loadCharacters();
    setupFilters();
});

async function loadCharacters() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        // Guardamos la lista desde la propiedad 'items' que provee la API
        characters = data.items || data; 
        
        renderCharacters(characters);
        populateRaceFilter(characters);
    } catch (error) {
        console.error("Error al obtener los personajes:", error);
    }
}

function renderCharacters(list) {
    const container = document.getElementById('characters-container');
    container.innerHTML = '';

    list.forEach(char => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-img-top">
                <img src="${char.image}" alt="${char.name}">
            </div>
            <div class="card-content">
                <h3 class="card-title">${char.name}</h3>
                <p class="card-text"><strong>Raza:</strong> ${char.race || 'Unknown'}</p>
                <p class="card-text"><strong>Género:</strong> ${char.gender || 'Unknown'}</p>
                <p class="card-text"><strong>Base KI:</strong> ${char.ki}</p>
                <p class="card-text"><strong>Total KI:</strong> ${char.maxKi}</p>
                <a href="html/personaje.html?id=${char.id}" class="btn-yellow">Ver detalle</a>
            </div>
        `;
        container.appendChild(card);
    });
}

function populateRaceFilter(list) {
    const filter = document.getElementById('race-filter');
    const races = [...new Set(list.map(char => char.race))];
    races.forEach(race => {
        if (race) {
            const option = document.createElement('option');
            option.value = race;
            option.textContent = race;
            filter.appendChild(option);
        }
    });
}

function setupFilters() {
    const searchInput = document.getElementById('search-input');
    const raceFilter = document.getElementById('race-filter');

    const filterData = () => {
        const query = searchInput.value.toLowerCase();
        const selectedRace = raceFilter.value;

        const filtered = characters.filter(char => {
            const matchesName = char.name.toLowerCase().includes(query);
            const matchesRace = selectedRace === 'all' || char.race === selectedRace;
            return matchesName && matchesRace;
        });
        renderCharacters(filtered);
    };

    searchInput.addEventListener('input', filterData);
    raceFilter.addEventListener('change', filterData);
}