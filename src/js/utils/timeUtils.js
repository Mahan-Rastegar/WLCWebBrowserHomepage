const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

export function padZero(value) {
    return String(value).padStart(2, '0');
}

export function format12Hour(hour24) {
    const converted = hour24 % 12;
    return converted === 0 ? 12 : converted;
}

export function getTimeSuffix(hour24) {
    return hour24 >= 12 ? 'PM' : 'AM';
}

export function getOrdinalSuffix(day) {
    if (day > 3 && day < 21) return 'th';
    switch (day % 10) {
        case 1: return 'st';
        case 2: return 'nd';
        case 3: return 'rd';
        default: return 'th';
    }
}

export function formatFullDate(date) {
    const day = date.getDate();
    const month = MONTH_NAMES[date.getMonth()];
    const year = date.getFullYear();
    return `Today is the ${day}${getOrdinalSuffix(day)} of ${month} ${year}`;
}

export function getTimePhase(hour24) {
    if (hour24 < 5 || hour24 >= 22) {
        return { greeting: 'Late Night?', themeClass: 'theme-late-night' };
    }
    if (hour24 < 12) {
        return { greeting: 'Good Morning', themeClass: 'theme-morning' };
    }
    if (hour24 < 15) {
        return { greeting: 'Good Afternoon', themeClass: 'theme-afternoon' };
    }
    return { greeting: 'Good Evening', themeClass: 'theme-evening' };
}
