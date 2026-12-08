export async function renderTiles(dataPath = './src/data/tiles.json') {
    const container = document.getElementById('tile-list');
    if (!container) return;

    try {
        const response = await fetch(dataPath);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const tiles = await response.json();

        const fragment = document.createDocumentFragment();

        tiles.forEach(({ name, url, icon }) => {
            const li = document.createElement('li');
            const link = document.createElement('a');
            const iconEl = document.createElement('i');
            const labelEl = document.createElement('span');

            link.href = url;
            link.title = name;

            iconEl.className = icon;
            iconEl.setAttribute('aria-hidden', 'true');

            labelEl.className = 'tile-label';
            labelEl.textContent = name;

            link.append(iconEl, labelEl);
            li.appendChild(link);
            fragment.appendChild(li);
        });

        container.replaceChildren(fragment);
    } catch (error) {
        console.error('Failed to load tiles:', error);
    }
}
