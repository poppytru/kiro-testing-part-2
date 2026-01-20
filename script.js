function updateCountdown() {
    const targetDate = new Date('2026-07-06T00:00:00');
    const now = new Date();
    
    const diffTime = targetDate - now;
    
    if (diffTime <= 0) {
        document.getElementById('months').textContent = '0';
        document.getElementById('days').textContent = '0';
        return;
    }
    
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const months = Math.floor(diffDays / 30);
    const days = diffDays % 30;
    
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = days;
}

updateCountdown();
setInterval(updateCountdown, 1000 * 60 * 60);
