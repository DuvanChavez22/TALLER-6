document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const planetId = params.get('id');

    if (planetId) {
        await loadPlanetDetail(planetId);
    } else {
        window.location.href = '../index.html';
    }
});

async function loadPlanetDetail(id) {
    try {
        const response = await fetch(`https://dragonball-api.com/api/planets/${id}`);
        const planet = await response.json();

        renderPlanet(planet);
        renderPlanetCharacters(planet.characters || []);
    } catch (error) {
        console.error("Error cargando los detalles del planeta:", error);
    }
}

function renderPlanet(planet) {
    const container = document.getElementById('planet-card-container');
    const isDestroyed = planet.isDestroyed;
    const statusText = isDestroyed ? 'Planeta destruido' : 'Planeta activo';
    const statusColor = isDestroyed ? '#ef4444' : '#22c55e'; // Rojo o verde exacto según estado

    container.innerHTML = `
        <div style="background: var(--bg-card); display: flex; border-radius: 16px; overflow: hidden; padding: 35px; gap: 40px; align-items: center;">
            <div style="width: 40%; border-radius: 12px; overflow: hidden; height: 220px; display: flex; justify-content: center; align-items: center; background: #000;">
                <img src="${planet.image}" alt="${planet.name}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div style="flex-grow: 1; width: 60%;">
                <h1 style="margin: 0 0 8px 0; font-size: 2.8rem; font-weight: bold;">${planet.name}</h1>
                <p style="color: ${statusColor}; font-weight: bold; margin: 0 0 20px 0; font-size: 0.95rem; text-transform: capitalize;">${statusText}</p>
                <p style="line-height: 1.7; color: #cbd5e1; margin: 0; font-size: 0.95rem; text-align: justify;">${planet.description || 'Sin descripción disponible para este planeta.'}</p>
            </div>
        </div>
    `;
}

function renderPlanetCharacters(charactersList) {
    const container = document.getElementById('planet-characters-container');
    container.innerHTML = '';

    if (charactersList.length === 0) {
        container.innerHTML = '<p style="color: var(--text-gray); padding-left: 5px;">No hay personajes registrados originarios de este planeta.</p>';
        return;
    }

    charactersList.forEach(char => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-img-top">
                <img src="${char.image}" alt="${char.name}">
            </div>
            <div class="card-content">
                <h3 class="card-title">${char.name}</h3>
                <p class="card-text"><strong>Raza:</strong> ${char.race || 'Unknown'}</p>
                <p class="card-text"><strong>Ki:</strong> ${char.ki}</p>
                <a href="personaje.html?id=${char.id}" class="btn-yellow">Ver detalle</a>
            </div>
        `;
        container.appendChild(card);
    });
}