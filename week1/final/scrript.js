function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById('theme-toggle');
    
    // Toggle the class
    body.classList.toggle('dark-mode');
    
    // Update button icon logic
    if (body.classList.contains('dark-mode')) {
        btn.innerText = "☀️"; // Sun icon for light mode
    } else {
        btn.innerText = "🌙"; // Moon icon for dark mode
    }
}