import {
    padZero,
    format12Hour,
    getTimeSuffix,
    formatFullDate
} from '../utils/timeUtils.js';

const elements = {
    hour: document.getElementById('hour'),
    minute: document.getElementById('minute'),
    suffix: document.getElementById('timeSuffix'),
    date: document.getElementById('date')
};

export function renderClock(now) {
    const hours = now.getHours();
    const minutes = padZero(now.getMinutes());

    elements.hour.textContent = format12Hour(hours);
    elements.minute.textContent = `:${minutes}`;
    elements.suffix.textContent = getTimeSuffix(hours);
    elements.date.textContent = formatFullDate(now);
}
