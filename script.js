// 🌙 Dark Mode Toggle Logic
const toggleBtn = document.getElementById('theme-toggle');

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    
    // Change button text based on theme
    if (document.body.classList.contains('dark-theme')) {
        toggleBtn.textContent = '☀️ Light Mode';
    } else {
        toggleBtn.textContent = '🌙 Switch Theme';
    }
});