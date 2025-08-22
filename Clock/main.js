const hour = document.getElementById('hour');
const minute = document.getElementById('minute');
const second = document.getElementById('second');
const day = document.getElementById('day');

const monthName = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
];

function updateClock() {
    const now = new Date();
    const d = now.getDate();
    const m = now.getMonth();
    const y = now.getFullYear();
    const h = now.getHours().toString().padStart(2, '0');
    const min = now.getMinutes().toString().padStart(2, '0');
    const sec = now.getSeconds().toString().padStart(2, '0');

    day.textContent = `${d} ${monthName[m]} ${y}`;
    hour.textContent = h;
    minute.textContent = min;
    second.textContent = sec;
}

// Initial call
updateClock();
// Update every second
setInterval(updateClock, 1000);
