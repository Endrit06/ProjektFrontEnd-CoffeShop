// Main application JavaScript

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Check authentication
    checkAuth();
});

// Check if user is logged in
function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentPath = window.location.pathname;
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    const isIndexPage = currentFile === 'index.html' || currentFile === '' || currentPath.endsWith('/');
    
    // If not on login page and not logged in, redirect to login
    if (!isLoggedIn && !isIndexPage) {
        window.location.href = 'index.html';
    }
    
    // If on login page and already logged in, redirect to home
    if (isLoggedIn && isIndexPage) {
        window.location.href = 'home.html';
    }
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }
}

