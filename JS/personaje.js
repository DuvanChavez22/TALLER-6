document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const charId = params.get('id');

    if (charId) {
        await loadCharacterDetail(charId);
    } else {
        window.location.href = '../index.html';
    }
});

async function loadCharacterDetail(id) {
    try {
        const response = await fetch(`https://dragonball-api.com/api/characters/${id}`);
        const char = await response.json();

        renderDetail(char);
        renderTransformations(char.transformations || []);
    } catch (error) {
        console.error("Error cargando detalles del personaje:", error);
    }
}

function renderDetail(char) {
    const container = document.getElementById('detail-card-container');
    const planetId = char.originPlanet ? char.originPlanet.id : '';

    container.innerHTML = `
        <div style="background: var(--bg-card); display: flex; border-radius: 16px; overflow: hidden; padding: 35px; gap: 40px; align-items: center;">
            <div style="background: #232d3f; padding: 20px; border-radius: 12px; width: 35%; display: flex; justify-content: center; align-items: center; min-height: 380px;">
                <img src="${char.image}" alt="${char.name}" style="max-width: 100%; max-height: 360px; object-fit: contain;">
            </div>
            
            <div style="flex-grow: 1; width: 65%;">
                <h1 style="margin: 0 0 5px 0; font-size: 3rem; font-weight: bold;">${char.name}</h1>
                <p style="color: var(--text-gray); margin-bottom: 25px; font-size: 1.1rem;">${char.race} - ${char.gender} - ${char.affiliation || 'Z Fighter'}</p>
                
                <div style="display: flex; gap: 20px; margin-bottom: 30px;">
                    <div style="background: #0b111e; padding: 12px 25px; border-radius: 8px; min-width: 100px;">
                        <span style="font-size: 0.75rem; color: var(--text-gray); display: block; margin-bottom: 4px;">Base Ki</span>
                        <strong style="color: var(--accent-yellow); font-size: 1.1rem;">${char.ki}</strong>
                    </div>
                    <div style="background: #0b111e; padding: 12px 25px; border-radius: 8px; min-width: 100px;">
                        <span style="font-size: 0.75rem; color: var(--text-gray); display: block; margin-bottom: 4px;">Max Ki</span>
                        <strong style="color: var(--accent-yellow); font-size: 1.1rem;">${char.maxKi}</strong>
                    </div>
                    <div style="background: #0b111e; padding: 12px 25px; border-radius: 8px;">
                        <span style="font-size: 0.75rem; color: var(--text-gray); display: block; margin-bottom: 4px;">ID</span>
                        <strong style="color: var(--accent-yellow); font-size: 1.1rem;">${char.id}</strong>
                    </div>
                </div>

                <p style="line-height: 1.7; color: #cbd5e1; margin-bottom: 25px; font-size: 0.95rem; text-align: justify;">${char.description || 'Sin descripción disponible.'}</p>
                
                ${planetId ? `<a href="planeta.html?id=${planetId}" class="btn-cyan">Ver planeta: ${char.originPlanet.name}</a>` : ''}
            </div>
        </div>
    `;
}

function renderTransformations(transformations) {
    const container = document.getElementById('transformations-container');
    if (transformations.length === 0) {
        container.innerHTML = '<p style="color: var(--text-gray); padding-left: 5px;">Este personaje no posee transformaciones registradas.</p>';
        return;
    }

    transformations.forEach(trans => {
        const card = document.createElement('div');
        card.className = 'card';
        // En las transformaciones la imagen no lleva contenedor blanco de fondo de acuerdo al layout
        card.innerHTML = `
            <div style="height: 220px; display: flex; justify-content: center; align-items: center; padding: 20px 10px 10px 10px;">
                <img src="${trans.image}" alt="${trans.name}" style="max-height: 100%; max-width: 100%; object-fit: contain;">
            </div>
            <div class="card-content" style="text-align: center; padding-top: 10px;">
                <h4 style="color: var(--text-white); font-size: 1.1rem; margin: 0 0 5px 0;">${trans.name}</h4>
                <p class="card-text" style="font-size: 0.8rem;">Ki: ${trans.ki}</p>
            </div>
        `;
        container.appendChild(card);
    });
}
