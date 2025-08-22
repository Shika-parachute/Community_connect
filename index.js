// Global state
let posts = [
    {
        id: 1,
        title: "Welcome to Community Connect!",
        content: "We're excited to launch this new platform for our community. Share your thoughts, stay updated with notices, and let's build stronger connections together!",
        author: "Admin",
        timestamp: "2 hours ago",
        likes: 15,
        comments: 3
    },
    {
        id: 2,
        title: "Neighborhood Watch Program",
        content: "I'd like to start a neighborhood watch program for our area. Who would be interested in participating? We could meet monthly to discuss safety concerns and coordinate efforts.",
        author: "Sarah Johnson",
        timestamp: "1 day ago",
        likes: 8,
        comments: 7
    },
    {
        id: 3,
        title: "Community Garden Update",
        content: "The community garden is looking great this season! Thanks to everyone who has been helping with maintenance. We have fresh vegetables available for pickup on weekends.",
        author: "Mike Chen",
        timestamp: "3 days ago",
        likes: 12,
        comments: 2
    }
];

let currentPage = 'home';

// Navigation functions
function navigateTo(page) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => p.classList.remove('active'));
    
    // Show target page
    const targetPage = document.getElementById(page);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Update navigation active states
    updateNavigationState(page);
    
    // Close mobile menu if open
    closeMobileMenu();
    
    currentPage = page;
    
    // Load page-specific content
    if (page === 'posts') {
        renderPosts();
    }
}

function updateNavigationState(activePage) {
    // Update desktop navigation
    const desktopButtons = document.querySelectorAll('.nav-btn');
    desktopButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.page === activePage) {
            btn.classList.add('active');
        }
    });
    
    // Update mobile navigation
    const mobileButtons = document.querySelectorAll('.nav-btn-mobile');
    mobileButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.page === activePage) {
            btn.classList.add('active');
        }
    });
}

// Mobile menu functions
function toggleMobileMenu() {
    const mobileNav = document.querySelector('.nav-mobile');
    const menuBtn = document.querySelector('.mobile-menu-btn i');
    
    mobileNav.classList.toggle('active');
    
    if (mobileNav.classList.contains('active')) {
        menuBtn.className = 'fas fa-times';
    } else {
        menuBtn.className = 'fas fa-bars';
    }
}

function closeMobileMenu() {
    const mobileNav = document.querySelector('.nav-mobile');
    const menuBtn = document.querySelector('.mobile-menu-btn i');
    
    mobileNav.classList.remove('active');
    menuBtn.className = 'fas fa-bars';
}

// Posts functions
function toggleCreatePost() {
    const createPostForm = document.getElementById('create-post');
    createPostForm.classList.toggle('hidden');
    
    if (!createPostForm.classList.contains('hidden')) {
        document.getElementById('post-title').focus();
    }
}

function renderPosts() {
    const postsContainer = document.getElementById('posts-list');
    
    if (posts.length === 0) {
        postsContainer.innerHTML = `
            <div style="text-align: center; padding: 60px 20px; color: #6b7280;">
                <i class="fas fa-comments" style="font-size: 3em; margin-bottom: 20px; opacity: 0.5;"></i>
                <h3>No posts yet</h3>
                <p>Be the first to start a discussion in our community!</p>
            </div>
        `;
        return;
    }
    
    postsContainer.innerHTML = posts.map(post => `
        <div class="post-item">
            <div class="post-header">
                <div>
                    <h3 class="post-title">${post.title}</h3>
                    <div class="post-meta">By ${post.author} • ${post.timestamp}</div>
                </div>
            </div>
            <div class="post-content">${post.content}</div>
            <div class="post-actions">
                <div class="post-action" onclick="likePost(${post.id})">
                    <i class="fas fa-heart"></i>
                    <span>${post.likes}</span>
                </div>
                <div class="post-action" onclick="showComments(${post.id})">
                    <i class="fas fa-comment"></i>
                    <span>${post.comments}</span>
                </div>
                <div class="post-action" onclick="sharePost(${post.id})">
                    <i class="fas fa-share"></i>
                    <span>Share</span>
                </div>
            </div>
        </div>
    `).join('');
}

function createPost(event) {
    event.preventDefault();
    
    const title = document.getElementById('post-title').value.trim();
    const content = document.getElementById('post-content').value.trim();
    
    if (!title || !content) {
        showNotification('Please fill in both title and content.', 'error');
        return;
    }
    
    const newPost = {
        id: Date.now(),
        title: title,
        content: content,
        author: "Current User",
        timestamp: "Just now",
        likes: 0,
        comments: 0
    };
    
    posts.unshift(newPost);
    
    // Clear form
    document.getElementById('post-title').value = '';
    document.getElementById('post-content').value = '';
    
    // Hide form
    toggleCreatePost();
    
    // Re-render posts
    renderPosts();
    
    // Show success message
    showNotification('Post created successfully!', 'success');
}

function likePost(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.likes++;
        renderPosts();
        showNotification('Post liked!', 'success');
    }
}

function showComments(postId) {
    showNotification('Comments feature coming soon!', 'info');
}

function sharePost(postId) {
    if (navigator.share) {
        navigator.share({
            title: 'Community Connect Post',
            text: 'Check out this post from our community!',
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        navigator.clipboard.writeText(window.location.href).then(() => {
            showNotification('Link copied to clipboard!', 'success');
        }).catch(() => {
            showNotification('Unable to copy link', 'error');
        });
    }
}

// Contact form functions
function submitContactForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all fields.', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address.', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        
        // Clear form
        document.getElementById('contact-name').value = '';
        document.getElementById('contact-email').value = '';
        document.getElementById('contact-subject').value = '';
        document.getElementById('contact-message').value = '';
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Admin functions
function showAdminModal(action) {
    let message = '';
    
    switch(action) {
        case 'add-notice':
            message = 'Add Notice feature would open here. This would allow admins to create new community notices.';
            break;
        case 'manage-users':
            message = 'User management panel would open here. This would show user statistics and moderation tools.';
            break;
        case 'settings':
            message = 'Settings panel would open here. This would allow configuration of community preferences.';
            break;
        default:
            message = 'Admin feature coming soon!';
    }
    
    showNotification(message, 'info');
}

// Search functionality
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            if (currentPage === 'posts') {
                filterPosts(searchTerm);
            }
        });
    }
}

function filterPosts(searchTerm) {
    const filteredPosts = posts.filter(post => 
        post.title.toLowerCase().includes(searchTerm) ||
        post.content.toLowerCase().includes(searchTerm) ||
        post.author.toLowerCase().includes(searchTerm)
    );
    
    const postsContainer = document.getElementById('posts-list');
    
    if (filteredPosts.length === 0 && searchTerm) {
        postsContainer.innerHTML = `
            <div style="text-align: center; padding: 60px 20px; color: #6b7280;">
                <i class="fas fa-search" style="font-size: 3em; margin-bottom: 20px; opacity: 0.5;"></i>
                <h3>No posts found</h3>
                <p>Try adjusting your search terms or browse all posts.</p>
            </div>
        `;
        return;
    }
    
    const postsToShow = searchTerm ? filteredPosts : posts;
    postsContainer.innerHTML = postsToShow.map(post => `
        <div class="post-item">
            <div class="post-header">
                <div>
                    <h3 class="post-title">${post.title}</h3>
                    <div class="post-meta">By ${post.author} • ${post.timestamp}</div>
                </div>
            </div>
            <div class="post-content">${post.content}</div>
            <div class="post-actions">
                <div class="post-action" onclick="likePost(${post.id})">
                    <i class="fas fa-heart"></i>
                    <span>${post.likes}</span>
                </div>
                <div class="post-action" onclick="showComments(${post.id})">
                    <i class="fas fa-comment"></i>
                    <span>${post.comments}</span>
                </div>
                <div class="post-action" onclick="sharePost(${post.id})">
                    <i class="fas fa-share"></i>
                    <span>Share</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOut 0.3s ease-in forwards';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

// Smooth scrolling for internal links
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Form validation helpers
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
        
        if (input.type === 'email' && input.value && !validateEmail(input.value)) {
            input.classList.add('error');
            isValid = false;
        }
    });
    
    return isValid;
}

// Local storage functions
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.warn('Could not save to localStorage:', error);
    }
}

function loadFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.warn('Could not load from localStorage:', error);
        return null;
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Load saved posts from localStorage
    const savedPosts = loadFromLocalStorage('communityPosts');
    if (savedPosts && savedPosts.length > 0) {
        posts = savedPosts;
    }
    
    // Add navigation event listeners
    const navButtons = document.querySelectorAll('.nav-btn, .nav-btn-mobile');
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const page = this.dataset.page;
            navigateTo(page);
        });
    });
    
    // Add mobile menu toggle listener
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // Add form event listeners
    const postForm = document.getElementById('post-form');
    if (postForm) {
        postForm.addEventListener('submit', createPost);
    }
    
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', submitContactForm);
    }
    
    // Initialize search functionality
    initializeSearch();
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const mobileNav = document.querySelector('.nav-mobile');
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        
        if (mobileNav && mobileNav.classList.contains('active') && 
            !mobileNav.contains(event.target) && 
            !mobileMenuBtn.contains(event.target)) {
            closeMobileMenu();
        }
    });
    
    // Add keyboard navigation support
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeMobileMenu();
            
            // Close create post form if open
            const createPostForm = document.getElementById('create-post');
            if (createPostForm && !createPostForm.classList.contains('hidden')) {
                toggleCreatePost();
            }
        }
    });
    
    // Save posts to localStorage whenever they change
    const originalCreatePost = createPost;
    const originalLikePost = likePost;
    
    window.createPost = function(event) {
        originalCreatePost(event);
        saveToLocalStorage('communityPosts', posts);
    };
    
    window.likePost = function(postId) {
        originalLikePost(postId);
        saveToLocalStorage('communityPosts', posts);
    };
    
    // Initialize with home page
    navigateTo('home');
    
    // Add loading animation
    document.body.classList.add('loaded');
});

// Add notification and loading styles dynamically
const additionalStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        padding: 15px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-width: 300px;
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
        border-left: 4px solid #3b82f6;
    }
    
    .notification-success {
        border-left-color: #10b981;
    }
    
    .notification-error {
        border-left-color: #ef4444;
    }
    
    .notification-warning {
        border-left-color: #f59e0b;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
        flex: 1;
    }
    
    .notification-content i {
        color: #3b82f6;
        font-size: 1.1em;
    }
    
    .notification-success .notification-content i {
        color: #10b981;
    }
    
    .notification-error .notification-content i {
        color: #ef4444;
    }
    
    .notification-warning .notification-content i {
        color: #f59e0b;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: #6b7280;
        cursor: pointer;
        padding: 5px;
        margin-left: 10px;
        border-radius: 4px;
        transition: all 0.2s ease;
    }
    
    .notification-close:hover {
        background: #f3f4f6;
        color: #374151;
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .error {
        border-color: #ef4444 !important;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
    }
    
    body {
        opacity: 0;
        transition: opacity 0.3s ease-in-out;
    }
    
    body.loaded {
        opacity: 1;
    }
    
    @media (max-width: 480px) {
        .notification {
            right: 10px;
            left: 10px;
            min-width: auto;
        }
    }
`;

// Add styles to head
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Export functions for global access
window.navigateTo = navigateTo;
window.toggleCreatePost = toggleCreatePost;
window.createPost = createPost;
window.likePost = likePost;
window.showComments = showComments;
window.sharePost = sharePost;
window.submitContactForm = submitContactForm;
window.showAdminModal = showAdminModal;
window.toggleMobileMenu = toggleMobileMenu;