// js/main.js
// ============================================
// PORTFOLIO TEMPLATE - MAIN JAVASCRIPT
// ============================================

// ============ DARK MODE ============
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const button = document.querySelector('.dark-mode-toggle');
    if (document.body.classList.contains('dark-mode')) {
        button.textContent = '☀️';
        localStorage.setItem('darkMode', 'enabled');
        showToast('Dark mode enabled 🌙');
    } else {
        button.textContent = '🌙';
        localStorage.setItem('darkMode', 'disabled');
        showToast('Light mode enabled ☀️');
    }
}

function loadDarkModePreference() {
    const darkMode = localStorage.getItem('darkMode');
    if (darkMode === 'enabled') {
        document.body.classList.add('dark-mode');
        const button = document.querySelector('.dark-mode-toggle');
        if (button) button.textContent = '☀️';
    }
}

// ============ TOAST NOTIFICATIONS ============
function showToast(message, duration = 3000) {
    // Remove any existing toasts to prevent stacking
    const existingToasts = document.querySelectorAll('.toast');
    existingToasts.forEach(toast => toast.remove());
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        if (toast && toast.remove) {
            toast.remove();
        }
    }, duration);
}

// ============ MODAL ============
function showModal(title, content) {
    let modal = document.getElementById('globalModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'globalModal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <button class="close-modal" onclick="closeModal()">&times;</button>
                <h3 id="modalTitle"></h3>
                <div id="modalContent"></div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalContent').innerHTML = content;
    modal.classList.add('active');
    
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('globalModal');
    if (modal) {
        modal.classList.remove('active');
        // Restore body scroll
        document.body.style.overflow = '';
    }
}

// Close modal on outside click
window.onclick = function(event) {
    const modal = document.getElementById('globalModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// ============ PAGE NAVIGATION ============
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || 
            (currentPage === 'index.html' && href === '/') ||
            (currentPage === '' && href === '/') ||
            (currentPage === 'index.html' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ============ LOAD COMPONENTS ============
async function loadComponent(elementId, componentPath) {
    try {
        const response = await fetch(componentPath);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        const html = await response.text();
        document.getElementById(elementId).innerHTML = html;
        
        // After loading header, set active nav and reattach dark mode
        if (elementId === 'header-placeholder') {
            setActiveNavLink();
            loadDarkModePreference();
        }
        if (elementId === 'footer-placeholder') {
            updateFooterYear();
        }
    } catch (error) {
        console.error(`Error loading ${componentPath}:`, error);
        // Fallback content if component fails to load
        if (elementId === 'header-placeholder') {
            document.getElementById(elementId).innerHTML = `
                <header>
                    <div class="container">
                        <nav>
                            <a href="/" class="logo">Portfolio.</a>
                            <div class="nav-links">
                                <a href="/">Home</a>
                                <a href="/about.html">About</a>
                                <a href="/projects.html">Projects</a>
                                <a href="/contact.html">Contact</a>
                                <button class="dark-mode-toggle" onclick="toggleDarkMode()">🌙</button>
                            </div>
                        </nav>
                    </div>
                </header>
            `;
            setActiveNavLink();
            loadDarkModePreference();
        }
        if (elementId === 'footer-placeholder') {
            document.getElementById(elementId).innerHTML = `
                <footer>
                    <div class="container">
                        <p id="footer-year"></p>
                        <p style="margin-top: 0.5rem; font-size: 0.9rem;">Built with 🚀</p>
                    </div>
                </footer>
            `;
            updateFooterYear();
        }
    }
}

function updateFooterYear() {
    const footerYear = document.getElementById('footer-year');
    if (footerYear) {
        footerYear.textContent = `© ${new Date().getFullYear()} {{YOUR_NAME}}. All rights reserved.`;
    }
}

// ============ PROJECT DETAILS ============
function showProjectDetails(title, description, tech) {
    showModal(title, `
        <p style="margin-bottom: 1rem; line-height: 1.6;">${description}</p>
        <p><strong>Technologies:</strong> ${tech}</p>
        <button class="btn" onclick="closeModal()" style="margin-top: 1.5rem;">Close</button>
    `);
}

// ============ CONTACT FUNCTIONS ============
function copyEmail(email) {
    // If no email provided, try to get from placeholder or use default
    if (!email || email === '{{YOUR_EMAIL}}') {
        email = 'your@email.com';
    }
    
    navigator.clipboard.writeText(email).then(() => {
        showToast(`Email copied: ${email}`);
    }).catch(() => {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = email;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(`Email copied: ${email}`);
    });
}

function handleContactForm(event) {
    event.preventDefault();
    const form = event.target;
    const name = form.querySelector('input[placeholder="Your Name"]')?.value || 'Someone';
    
    showToast(`Thanks ${name}! I'll get back to you soon.`);
    form.reset();
}

// ============ SCROLL TO SECTION (for smooth navigation) ============
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ============ BACK TO TOP BUTTON (optional feature) ============
function initBackToTop() {
    // Create back to top button if it doesn't exist
    if (!document.getElementById('backToTop')) {
        const btn = document.createElement('button');
        btn.id = 'backToTop';
        btn.innerHTML = '↑';
        btn.style.cssText = `
            position: fixed;
            bottom: 2rem;
            right: 2rem;
            background: #3b82f6;
            color: white;
            width: 45px;
            height: 45px;
            border-radius: 50%;
            border: none;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            font-size: 1.5rem;
            z-index: 99;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        `;
        btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
        document.body.appendChild(btn);
        
        // Show/hide based on scroll position
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                btn.style.opacity = '1';
                btn.style.visibility = 'visible';
            } else {
                btn.style.opacity = '0';
                btn.style.visibility = 'hidden';
            }
        });
    }
}

// ============ ANIMATE SKILLS TAGS (optional) ============
function initSkillsAnimation() {
    const skillTags = document.querySelectorAll('.skill-tag');
    if (skillTags.length) {
        // Add staggered animation
        skillTags.forEach((tag, index) => {
            tag.style.opacity = '0';
            tag.style.transform = 'translateY(20px)';
            tag.style.transition = 'all 0.3s ease';
            
            setTimeout(() => {
                tag.style.opacity = '1';
                tag.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }
}

// ============ INITIALIZE EVERYTHING ============
document.addEventListener('DOMContentLoaded', () => {
    // Load header and footer components
    if (document.getElementById('header-placeholder')) {
        loadComponent('header-placeholder', 'components/header.html');
    }
    if (document.getElementById('footer-placeholder')) {
        loadComponent('footer-placeholder', 'components/footer.html');
    }
    
    // Initialize optional features
    initBackToTop();
    initSkillsAnimation();
});

// Keyboard shortcut for dark mode (press 'D' key)
document.addEventListener('keydown', (e) => {
    // Don't trigger if typing in input/textarea
    const tagName = e.target.tagName.toLowerCase();
    if (tagName === 'input' || tagName === 'textarea') {
        return;
    }
    if (e.key === 'd' || e.key === 'D') {
        toggleDarkMode();
    }
});

// Handle page visibility (reload preferences when tab becomes active)
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        loadDarkModePreference();
        setActiveNavLink();
    }
});

// Preload dark mode to prevent flash of wrong theme
(function() {
    const darkMode = localStorage.getItem('darkMode');
    if (darkMode === 'enabled') {
        document.documentElement.style.backgroundColor = '#1a1a2e';
    }
})();