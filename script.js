// Dark mode toggle
const themeBtn = document.getElementById('theme-btn');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// Form submit alert
document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    alert('Mesaj trimis cu succes!');
});
