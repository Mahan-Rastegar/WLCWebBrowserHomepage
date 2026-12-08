import { getTimePhase } from '../utils/timeUtils.js';

const THEME_CLASSES = [
    'theme-late-night',
    'theme-morning',
    'theme-afternoon',
    'theme-evening'
];

const greetingEl = document.getElementById('greeting');
let activeTheme = null;

export function updateThemeAndGreeting(now) {
    const { greeting, themeClass } = getTimePhase(now.getHours());

    if (greetingEl.textContent !== greeting) {
        greetingEl.textContent = greeting;
    }

    if (activeTheme !== themeClass) {
        document.body.classList.remove(...THEME_CLASSES);
        document.body.classList.add(themeClass);
        activeTheme = themeClass;
    }
}
