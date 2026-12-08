import { renderClock } from './modules/clock.js';
import { updateThemeAndGreeting } from './modules/theme.js';
import { renderTiles } from './modules/tiles.js';

function tick() {
    const now = new Date();
    renderClock(now);
    updateThemeAndGreeting(now);
}

function init() {
    renderTiles();
    tick();
    setInterval(tick, 1000);
}

init();
