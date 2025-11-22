// Esperamos a que el contenido cargue
document.addEventListener('DOMContentLoaded', () => {
    
    // Referencias a los elementos
    const toggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const body = document.body;

    // Verificar si el usuario ya tenía una preferencia guardada
    const currentTheme = localStorage.getItem('theme');
    
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        themeIcon.textContent = '☀️'; // Cambiar icono a sol
    }

    // Función al hacer click en el botón
    toggleBtn.addEventListener('click', () => {
        
        // Alternar la clase 'dark-mode' en el body
        body.classList.toggle('dark-mode');

        // Cambiar el icono y guardar preferencia
        if (body.classList.contains('dark-mode')) {
            themeIcon.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.textContent = '🌙';
            localStorage.setItem('theme', 'light');
        }
    });

    // Pequeña animación de entrada para la sección Hero
    const hero = document.querySelector('.hero');
    hero.style.opacity = '0';
    hero.style.transform = 'translateY(20px)';
    hero.style.transition = 'opacity 1s ease, transform 1s ease';

    // Delay pequeño para que se vea suave
    setTimeout(() => {
        hero.style.opacity = '1';
        hero.style.transform = 'translateY(0)';
    }, 100);
});