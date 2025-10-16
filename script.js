// Update the timestamp with current time in milliseconds
function updateTimestamp() {
    const timestampElement = document.querySelector('[data-testid="test-user-time"]');
    if (timestampElement) {
        timestampElement.textContent = Date.now();
        // Update on next animation frame for smoother updates
        requestAnimationFrame(updateTimestamp);
    }
}

// Handle avatar upload
function setupAvatarUpload() {
    const avatarImage = document.getElementById('avatar-image');
    const fileInput = document.getElementById('avatar-upload');
    
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file && file.type.match('image.*')) {
            const reader = new FileReader();
            
            reader.onload = (event) => {
                avatarImage.src = event.target.result;
                // Store the image in localStorage for persistence
                localStorage.setItem('userAvatar', event.target.result);
            };
            
            reader.readAsDataURL(file);
        }
    });
    
    // Load saved avatar if exists
    const savedAvatar = localStorage.getItem('userAvatar');
    if (savedAvatar) {
        avatarImage.src = savedAvatar;
    }
}

// Initialize the profile card
function initProfileCard() {
    // Start the timestamp updates
    updateTimestamp();
    
    // Setup avatar upload
    setupAvatarUpload();
    
    // Handle social links
    const socialLinks = document.querySelectorAll('[data-testid^="test-user-social-"]');
    
    socialLinks.forEach(link => {
        // Add keyboard navigation
        link.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                link.click();
            }
        });
        
        // Add hover/focus effects
        link.addEventListener('mouseenter', () => {
            link.style.transform = 'translateY(-3px)';
        });
        
        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateY(0)';
        });
        
        link.addEventListener('focus', () => {
            link.style.transform = 'translateY(-3px)';
        });
        
        link.addEventListener('blur', () => {
            link.style.transform = 'translateY(0)';
        });
    });
    
    // Add animation on load
    const profileCard = document.querySelector('[data-testid="test-profile-card"]');
    if (profileCard) {
        profileCard.style.opacity = '0';
        profileCard.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            profileCard.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            profileCard.style.opacity = '1';
            profileCard.style.transform = 'translateY(0)';
        }, 100);
    }
}

// Initialize when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProfileCard);
} else {
    initProfileCard();
}

// Handle window resize for responsive adjustments
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Any responsive adjustments can go here
    }, 250);
});

// Handle print styles
window.matchMedia('print').addListener((mql) => {
    if (mql.matches) {
        // Before print actions
        console.log('Printing profile card...');
    } else {
        // After print actions
    }
});
