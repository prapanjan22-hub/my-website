

// Global variables
let currentLanguages = {};
let currentTheme = localStorage.getItem('theme') || 'light';
let homeFeatures = [];
let platformStats = {};
let userProgress = {};
let currentUser = null;
let videoPlayer = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    checkAuthentication();
    loadLanguages();
    loadHomeFeatures();
    loadPlatformStats();
    setupEventListeners();
    initializeParticles();
    animateCounters();
    createTechCarousel();
    setupAuthModal();
});

// Theme management
function initializeTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon();
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
    
    // Add animation effect
    document.body.style.transition = 'all 0.3s ease';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 300);
}

function updateThemeIcon() {
    const themeIcon = document.querySelector('.theme-toggle i');
    themeIcon.className = currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// Load programming languages
async function loadLanguages() {
    try {
        showLoading();
        const response = await fetch('/api/languages');
        currentLanguages = await response.json();
        displayLanguages(currentLanguages);
        hideLoading();
    } catch (error) {
        console.error('Error loading languages:', error);
        hideLoading();
    }
}

// Load home page features
async function loadHomeFeatures() {
    try {
        const response = await fetch('/api/home-features');
        homeFeatures = await response.json();
        displayHomeFeatures();
    } catch (error) {
        console.error('Error loading home features:', error);
    }
}

// Load platform statistics
async function loadPlatformStats() {
    try {
        const response = await fetch('/api/stats');
        platformStats = await response.json();
        displayPlatformStats();
    } catch (error) {
        console.error('Error loading platform stats:', error);
    }
}

// Display home features
function displayHomeFeatures() {
    const featuresGrid = document.getElementById('featuresGrid');
    if (!featuresGrid) return;
    
    featuresGrid.innerHTML = homeFeatures.map((feature, index) => `
        <div class="feature-card" style="animation-delay: ${index * 0.1}s" data-animation="${feature.animation}">
            <span class="feature-icon" style="color: ${feature.color}">${feature.icon}</span>
            <h3 class="feature-title">${feature.title}</h3>
            <p class="feature-description">${feature.description}</p>
        </div>
    `).join('');
    
    // Add special animations to feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const animation = card.dataset.animation;
            const icon = card.querySelector('.feature-icon');
            
            switch(animation) {
                case 'rocket':
                    icon.style.animation = 'bounce 0.5s ease-in-out';
                    break;
                case 'target':
                    icon.style.animation = 'pulse 0.5s ease-in-out';
                    break;
                case 'star':
                    icon.style.animation = 'wiggle 0.5s ease-in-out';
                    break;
                case 'fire':
                    icon.style.animation = 'vibrate 0.5s ease-in-out';
                    break;
                case 'diamond':
                    icon.style.animation = 'rainbow 1s ease-in-out';
                    break;
                case 'lightning':
                    icon.style.animation = 'glitch 0.5s ease-in-out';
                    break;
            }
            
            setTimeout(() => {
                icon.style.animation = 'float 3s ease-in-out infinite';
            }, 500);
        });
    });
}

// Display platform statistics
function displayPlatformStats() {
    const statsContainer = document.getElementById('platformStats');
    if (!statsContainer) return;
    
    const statsArray = [
        { name: 'Languages', value: platformStats.total_languages },
        { name: 'Tutorials', value: platformStats.total_tutorials },
        { name: 'Videos', value: platformStats.total_videos },
        { name: 'Rating', value: platformStats.average_rating }
    ];
    
    statsContainer.innerHTML = statsArray.map(stat => `
        <div class="stat-box">
            <span class="stat-value">${stat.value}</span>
            <span class="stat-name">${stat.name}</span>
        </div>
    `).join('');
}

// Animate counter numbers
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.dataset.count);
        const duration = 2000;
        const start = Date.now();
        
        const updateCounter = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(progress * target);
            
            if (target > 1000) {
                counter.textContent = (current / 1000).toFixed(0) + 'K+';
            } else {
                counter.textContent = current;
            }
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };
        
        requestAnimationFrame(updateCounter);
    };
    
    // Use Intersection Observer to trigger animation when visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

// Create tech carousel
function createTechCarousel() {
    const techTrack = document.getElementById('techTrack');
    if (!techTrack) return;
    
    const technologies = [
        { name: 'React', icon: '⚛️' },
        { name: 'Vue', icon: '🔧' },
        { name: 'Angular', icon: '🅰️' },
        { name: 'Node.js', icon: '🟢' },
        { name: 'Python', icon: '🐍' },
        { name: 'JavaScript', icon: '⚡' },
        { name: 'TypeScript', icon: '🔷' },
        { name: 'Rust', icon: '🦀' },
        { name: 'Go', icon: '🐹' },
        { name: 'Swift', icon: '🦄' },
        { name: 'Kotlin', icon: '🤖' },
        { name: 'Flutter', icon: '🎯' }
    ];
    
    // Duplicate for seamless loop
    const allTechs = [...technologies, ...technologies];
    
    techTrack.innerHTML = allTechs.map(tech => `
        <div class="tech-item" title="${tech.name}">
            <span>${tech.icon}</span>
        </div>
    `).join('');
}

// Display languages in sidebar
function displayLanguages(languages) {
    const languagesList = document.getElementById('languagesList');
    languagesList.innerHTML = '';
    
    Object.entries(languages).forEach(([langId, langData], index) => {
        const languageItem = createLanguageItem(langId, langData, index);
        languagesList.appendChild(languageItem);
    });
}

// Create individual language item
function createLanguageItem(langId, langData, index) {
    const item = document.createElement('div');
    item.className = 'language-item';
    item.setAttribute('data-lang', langId);
    
    // Add staggered animation
    item.style.animationDelay = `${index * 0.1}s`;
    item.style.animation = 'pop 0.6s ease-out forwards';
    item.style.opacity = '0';
    
    const hasLogo = langData.logo;
    const iconContent = hasLogo 
        ? `<span class="language-emoji">${langData.logo}</span>`
        : langData.name.substring(0, 2).toUpperCase();
    
    item.innerHTML = `
        <div class="language-icon" style="background-color: ${hasLogo ? 'transparent' : langData.color}">
            ${iconContent}
        </div>
        <div class="language-info">
            <h4>${langData.name}</h4>
            <p>${langData.description}</p>
            <div class="language-stats">
                <span>${langData.popularity || '⭐⭐⭐'}</span>
                <span class="difficulty-badge">${langData.difficulty || 'Intermediate'}</span>
            </div>
        </div>
    `;
    
    item.addEventListener('click', () => selectLanguage(langId, langData));
    
    // Add smooth hover effects
    item.addEventListener('mouseenter', () => {
        item.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
        item.style.opacity = '1';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        item.style.opacity = '1';
    });
    
    return item;
}

// Select and display language content
function selectLanguage(langId, langData) {
    // Update active state
    document.querySelectorAll('.language-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-lang="${langId}"]`).classList.add('active');
    
    // Update content
    updateContent(langData, langId);
}

// Update main content area with YouTube integration
async function updateContent(langData, langId) {
    const contentBody = document.getElementById('contentBody');
    
    // Load YouTube videos for this language
    let videos = [];
    try {
        const response = await fetch(`/api/videos/${langId}`);
        videos = await response.json();
    } catch (error) {
        console.error('Error loading videos:', error);
    }
    
    // Update body content with videos
    contentBody.innerHTML = `
        <div class="language-content">
            <div class="language-header">
                <div class="language-hero">
                    <div class="language-icon-large" style="background-color: ${langData.logo ? 'transparent' : langData.color}">
                        ${langData.logo ? `<span class="language-emoji">${langData.logo}</span>` : langData.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div class="language-details">
                        <h1>${langData.name}</h1>
                        <p class="language-description">${langData.description}</p>
                        <div class="language-badges">
                            <span class="popularity-badge">${langData.popularity || '⭐⭐⭐'}</span>
                            <span class="difficulty-badge">${langData.difficulty || 'Intermediate'}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            ${videos.length > 0 ? `
            <div class="videos-section">
                <h2><i class="fab fa-youtube"></i> Video Tutorials</h2>
                <div class="videos-grid">
                    ${videos.map(video => `
                        <div class="video-card" onclick="openVideoModal('${video.url}', '${encodeURIComponent(video.title)}', '${video.channel}', '${langId}')">
                            <div class="video-thumbnail" style="background-image: url('${video.thumbnail || `https://img.youtube.com/vi/${video.video_id}/maxresdefault.jpg`}')">
                                <div class="play-button">
                                    <i class="fas fa-play"></i>
                                </div>
                                <div class="video-duration">${video.duration}</div>
                            </div>
                            <div class="video-info">
                                <h3>${video.title}</h3>
                                <p class="video-channel"><i class="fab fa-youtube"></i> ${video.channel}</p>
                                <p class="video-description">${video.description || ''}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}
            
            <div class="tutorials-section">
                <h2><i class="fas fa-graduation-cap"></i> Interactive Tutorials</h2>
                <div class="tutorials-grid">
                    ${langData.tutorials.map((tutorial, index) => {
                        const isCompleted = userProgress[langId]?.[tutorial.id]?.completed || false;
                        const progress = userProgress[langId]?.[tutorial.id]?.progress_percentage || 0;
                        
                        return `
                        <div class="tutorial-card ${isCompleted ? 'completed' : ''}" style="animation-delay: ${index * 0.1}s" onclick="openTutorial('${encodeURIComponent(tutorial.title)}', '${encodeURIComponent(tutorial.content)}', '${langId}', '${tutorial.id}')">
                            <div class="tutorial-header">
                                <div class="tutorial-icon" style="background-color: ${langData.color}">
                                    <i class="fas fa-${isCompleted ? 'check-circle' : 'book-open'}"></i>
                                </div>
                                <h3>${tutorial.title}</h3>
                                ${isCompleted ? '<span class="completed-badge">✅</span>' : ''}
                            </div>
                            <p>${tutorial.content}</p>
                            ${progress > 0 ? `
                                <div class="tutorial-progress">
                                    <div class="progress-bar">
                                        <div class="progress-fill" style="width: ${progress}%"></div>
                                    </div>
                                    <span class="progress-text">${progress}%</span>
                                </div>
                            ` : ''}
                            <div class="tutorial-footer">
                                <span class="tutorial-action">
                                    <i class="fas fa-${isCompleted ? 'redo' : 'play-circle'}"></i> 
                                    ${isCompleted ? 'Review' : 'Start Learning'}
                                </span>
                                <span class="tutorial-xp">
                                    <i class="fas fa-star"></i> ${tutorial.xp || 100} XP
                                </span>
                            </div>
                        </div>
                        `;
                    }).join('')}
                </div>
            </div>
        </div>
    `;
}

// Video modal functions
function openVideoModal(url, title, channel) {
    const modal = document.getElementById('videoModal');
    const videoFrame = document.getElementById('videoFrame');
    const videoTitle = document.getElementById('videoTitle');
    const videoChannel = document.getElementById('videoChannel');
    
    if (!modal || !videoFrame || !videoTitle || !videoChannel) {
        console.error('Video modal elements not found');
        return;
    }
    
    // Convert YouTube URL to embed format
    let videoId = '';
    if (url.includes('v=')) {
        videoId = url.split('v=')[1]?.split('&')[0];
    } else if (url.includes('youtu.be/')) {
        videoId = url.split('youtu.be/')[1]?.split('?')[0];
    }
    
    if (!videoId) {
        console.error('Invalid YouTube URL:', url);
        return;
    }
    
    const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
    
    videoFrame.src = embedUrl;
    videoTitle.textContent = title;
    videoChannel.textContent = `By ${channel}`;
    
    // Show modal with animation
    modal.style.display = 'flex';
    modal.style.alignItems = 'center';
    modal.style.justifyContent = 'center';
    document.body.style.overflow = 'hidden';
    
    // Add fade-in animation
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const videoFrame = document.getElementById('videoFrame');
    
    if (!modal || !videoFrame) return;
    
    // Add fade-out animation
    modal.style.opacity = '0';
    
    setTimeout(() => {
        modal.style.display = 'none';
        videoFrame.src = '';
        document.body.style.overflow = 'auto';
    }, 300);
}

// Hero section interactions
function startCodingJourney() {
    try {
        // Hide hero section and show languages page
        const heroSection = document.querySelector('.hero-section');
        const welcomeScreen = document.querySelector('.welcome-screen');
        
        if (heroSection) heroSection.style.display = 'none';
        if (welcomeScreen) welcomeScreen.style.display = 'none';
        
        // Show languages content
        showLanguagesPage();
        
        // Update header
        updateContentHeader('Start Your Coding Journey', 'Choose a programming language to begin your learning adventure');
        
        // Add smooth scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
        console.error('Error starting coding journey:', error);
    }
}

function exploreTech() {
    try {
        // Hide hero section and show languages page  
        const heroSection = document.querySelector('.hero-section');
        const welcomeScreen = document.querySelector('.welcome-screen');
        
        if (heroSection) heroSection.style.display = 'none';
        if (welcomeScreen) welcomeScreen.style.display = 'none';
        
        // Show languages content
        showLanguagesPage();
        
        // Update header
        updateContentHeader('Explore Technologies', 'Discover 20+ programming languages with interactive tutorials');
        
        // Add smooth scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
        console.error('Error exploring tech:', error);
    }
}

function showLanguagesPage() {
    const contentBody = document.getElementById('contentBody');
    contentBody.innerHTML = `
        <div class="languages-page">
            <div class="languages-grid">
                <!-- Languages will be populated here -->
            </div>
        </div>
    `;
    
    // Populate languages grid
    displayLanguagesGrid();
}

function updateContentHeader(title, subtitle) {
    const contentHeader = document.querySelector('.content-header');
    if (!contentHeader) {
        // Create header if it doesn't exist
        const mainContent = document.querySelector('.main-content');
        const headerHTML = `
            <div class="content-header">
                <h1>${title}</h1>
                <p>${subtitle}</p>
            </div>
        `;
        mainContent.insertAdjacentHTML('afterbegin', headerHTML);
    } else {
        contentHeader.innerHTML = `
            <h1>${title}</h1>
            <p>${subtitle}</p>
        `;
    }
}

function displayLanguagesGrid() {
    const languagesGrid = document.querySelector('.languages-grid');
    if (!languagesGrid || !currentLanguages) return;
    
    languagesGrid.innerHTML = Object.entries(currentLanguages).map(([langId, langData], index) => `
        <div class="language-card" style="animation-delay: ${index * 0.1}s" onclick="selectLanguageFromGrid('${langId}')">
            <div class="language-card-header">
                <div class="language-icon-large" style="background-color: ${langData.logo ? 'transparent' : langData.color}">
                    ${langData.logo ? `<span class="language-emoji">${langData.logo}</span>` : langData.name.substring(0, 2).toUpperCase()}
                </div>
                <div class="language-card-info">
                    <h3>${langData.name}</h3>
                    <p>${langData.description}</p>
                </div>
            </div>
            <div class="language-stats">
                <span class="popularity-badge">${langData.popularity || '⭐⭐⭐'}</span>
                <span class="difficulty-badge">${langData.difficulty || 'Intermediate'}</span>
            </div>
            <div class="tutorial-count">
                <i class="fas fa-book-open"></i>
                <span>${langData.tutorials ? langData.tutorials.length : 0} tutorials</span>
            </div>
        </div>
    `).join('');
}

function selectLanguageFromGrid(langId) {
    const langData = currentLanguages[langId];
    if (!langData) return;
    
    // Hide languages grid and show individual language content
    document.querySelector('.languages-page').style.display = 'none';
    
    // Update content with selected language
    updateContent(langData, langId);
    
    // Update header
    updateContentHeader(langData.name, langData.description);
    
    // Update sidebar selection
    document.querySelectorAll('.language-item').forEach(item => {
        item.classList.remove('active');
    });
    const sidebarItem = document.querySelector(`[data-lang="${langId}"]`);
    if (sidebarItem) {
        sidebarItem.classList.add('active');
    }
}

// Particle system
function initializeParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 1,
            alpha: Math.random() * 0.5 + 0.1
        };
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
            
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(99, 102, 241, ${particle.alpha})`;
            ctx.fill();
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    // Initialize
    resizeCanvas();
    for (let i = 0; i < 50; i++) {
        particles.push(createParticle());
    }
    
    window.addEventListener('resize', resizeCanvas);
    animateParticles();
}

// Open tutorial (enhanced)
function openTutorial(title, content) {
    // Add visual feedback first
    const button = event.target.closest('.tutorial-card');
    if (button) {
        button.style.transform = 'scale(0.95)';
        button.style.filter = 'brightness(1.1)';
        
        setTimeout(() => {
            button.style.transform = '';
            button.style.filter = '';
        }, 200);
    }
    
    // Create enhanced tutorial modal
    const modal = createTutorialModal(title, content);
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Show with animation
    setTimeout(() => {
        modal.style.opacity = '1';
        modal.querySelector('.tutorial-modal-content').style.transform = 'scale(1)';
    }, 10);
}

function createTutorialModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'tutorial-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(20px);
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div class="tutorial-modal-content" style="
            background: linear-gradient(135deg, var(--surface-color), rgba(255, 255, 255, 0.05));
            padding: 3rem;
            border-radius: 24px;
            max-width: 600px;
            width: 90%;
            text-align: center;
            border: 1px solid var(--border-color);
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
            transform: scale(0.9);
            transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        ">
            <div style="
                font-size: 4rem;
                margin-bottom: 1.5rem;
                background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            ">🚀</div>
            <h2 style="
                font-size: 2rem;
                font-weight: 700;
                margin-bottom: 1rem;
                color: var(--text-primary);
                font-family: 'Clash Display', sans-serif;
            ">${title}</h2>
            <p style="
                font-size: 1.1rem;
                color: var(--text-secondary);
                margin-bottom: 2rem;
                line-height: 1.6;
            ">${content}</p>
            <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                <button onclick="startTutorial('${title}')" style="
                    padding: 1rem 2rem;
                    background: linear-gradient(135deg, #ff6b6b, #4ecdc4);
                    color: white;
                    border: none;
                    border-radius: 50px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                " onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 10px 30px rgba(255, 107, 107, 0.4)'" 
                   onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='none'">
                    <i class="fas fa-play"></i>
                    Start Learning
                </button>
                <button onclick="closeTutorialModal(this)" style="
                    padding: 1rem 2rem;
                    background: transparent;
                    color: var(--text-primary);
                    border: 2px solid var(--border-color);
                    border-radius: 50px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                " onmouseover="this.style.borderColor='var(--primary-color)'; this.style.transform='scale(1.05)'" 
                   onmouseout="this.style.borderColor='var(--border-color)'; this.style.transform='scale(1)'">
                    Maybe Later
                </button>
            </div>
        </div>
    `;
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeTutorialModal(modal.querySelector('button'));
        }
    });
    
    return modal;
}

function startTutorial(title) {
    // Add tutorial start logic here
    alert(`🎯 Starting "${title}" tutorial!\n\nThis would launch the interactive tutorial in a real application.`);
    closeTutorialModal(event.target);
}

function closeTutorialModal(element) {
    const modal = element.closest('.tutorial-modal');
    modal.style.opacity = '0';
    modal.querySelector('.tutorial-modal-content').style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        modal.remove();
        document.body.style.overflow = 'auto';
    }, 300);
}

// Search functionality (enhanced)
function searchLanguages() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (query === '') {
        displayLanguages(currentLanguages);
        return;
    }
    
    // Show loading state with animation
    document.getElementById('languagesList').innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Searching the universe...</p>
        </div>
    `;
    
    // Simulate API delay for better UX
    setTimeout(async () => {
        try {
            const response = await fetch(`/api/search/${encodeURIComponent(query)}`);
            const results = await response.json();
            displayLanguages(results);
            
            // Show no results message if needed
            if (Object.keys(results).length === 0) {
                document.getElementById('languagesList').innerHTML = `
                    <div class="no-results">
                        <i class="fas fa-search"></i>
                        <h3>No languages found</h3>
                        <p>Try searching for "${query}" with different keywords</p>
                    </div>
                `;
            }
        } catch (error) {
            console.error('Error searching languages:', error);
            document.getElementById('languagesList').innerHTML = `
                <div class="error-state">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h3>Search Error</h3>
                    <p>Something went wrong. Please try again.</p>
                </div>
            `;
        }
    }, 300);
}

// Navigation functions
function goBackToHome() {
    try {
        // Show hero section and welcome screen
        const heroSection = document.querySelector('.hero-section');
        const welcomeScreen = document.querySelector('.welcome-screen');
        
        if (heroSection) heroSection.style.display = 'grid';
        if (welcomeScreen) welcomeScreen.style.display = 'block';
        
        // Hide languages page and individual content
        const languagesPage = document.querySelector('.languages-page');
        if (languagesPage) {
            languagesPage.style.display = 'none';
        }
        
        // Remove content header if it exists
        const contentHeader = document.querySelector('.content-header');
        if (contentHeader) {
            contentHeader.remove();
        }
        
        // Clear sidebar selection
        document.querySelectorAll('.language-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Reset content body to welcome screen
        const contentBody = document.getElementById('contentBody');
        if (contentBody && !contentBody.querySelector('.welcome-screen')) {
            location.reload(); // Refresh to restore original state
        }
        
        // Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
        console.error('Error going back to home:', error);
        // Fallback: just reload the page
        location.reload();
    }
}

// Authentication functions
async function checkAuthentication() {
    try {
        const response = await fetch('/api/user-info');
        const userData = await response.json();
        
        if (userData.authenticated) {
            currentUser = userData;
            showAuthenticatedUI();
            loadUserProgress();
        } else {
            showUnauthenticatedUI();
        }
    } catch (error) {
        console.error('Error checking authentication:', error);
        showUnauthenticatedUI();
    }
}

function showAuthenticatedUI() {
    const authButton = document.getElementById('authButton');
    if (authButton) {
        authButton.innerHTML = `
            <div class="user-profile">
                <span class="user-avatar">${currentUser.profile_picture}</span>
                <span class="user-name">${currentUser.username}</span>
                <div class="user-dropdown">
                    <div class="dropdown-item" onclick="showProfile()">
                        <i class="fas fa-user"></i> Profile
                    </div>
                    <div class="dropdown-item" onclick="showDashboard()">
                        <i class="fas fa-chart-line"></i> Dashboard
                    </div>
                    <div class="dropdown-item" onclick="logout()">
                        <i class="fas fa-sign-out-alt"></i> Logout
                    </div>
                </div>
            </div>
        `;
    }
    
    // Update sidebar with progress indicators
    updateSidebarWithProgress();
}

function showUnauthenticatedUI() {
    const authButton = document.getElementById('authButton');
    if (authButton) {
        authButton.innerHTML = `
            <button class="login-btn" onclick="showAuthModal()">
                <i class="fas fa-user"></i> Login
            </button>
        `;
    }
}

async function loadUserProgress() {
    if (!currentUser) return;
    
    try {
        const response = await fetch('/api/user-progress');
        userProgress = await response.json();
        updateProgressIndicators();
    } catch (error) {
        console.error('Error loading user progress:', error);
    }
}

function setupAuthModal() {
    const authModalHTML = `
        <div id="authModal" class="auth-modal" style="display: none;">
            <div class="auth-modal-content">
                <span class="auth-close" onclick="closeAuthModal()">&times;</span>
                <div class="auth-tabs">
                    <button class="auth-tab active" onclick="showLoginForm()">Login</button>
                    <button class="auth-tab" onclick="showRegisterForm()">Register</button>
                </div>
                
                <div id="loginForm" class="auth-form">
                    <h3>Welcome Back!</h3>
                    <input type="text" id="loginUsername" placeholder="Username" required>
                    <input type="password" id="loginPassword" placeholder="Password" required>
                    <button onclick="login()" class="auth-submit-btn">Login</button>
                </div>
                
                <div id="registerForm" class="auth-form" style="display: none;">
                    <h3>Join CodeHub</h3>
                    <input type="text" id="registerUsername" placeholder="Username" required>
                    <input type="email" id="registerEmail" placeholder="Email" required>
                    <input type="password" id="registerPassword" placeholder="Password" required>
                    <button onclick="register()" class="auth-submit-btn">Register</button>
                </div>
                
                <div id="authMessage" class="auth-message"></div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', authModalHTML);
}

function showAuthModal() {
    document.getElementById('authModal').style.display = 'flex';
}

function closeAuthModal() {
    document.getElementById('authModal').style.display = 'none';
    clearAuthForms();
}

function showLoginForm() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.querySelectorAll('.auth-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
}

function showRegisterForm() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.querySelectorAll('.auth-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
}

async function login() {
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    const messageDiv = document.getElementById('authMessage');
    
    if (!username || !password) {
        messageDiv.innerHTML = '<div class="error">Please fill in all fields</div>';
        return;
    }
    
    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password })
        });
        
        const result = await response.json();
        
        if (result.success) {
            messageDiv.innerHTML = '<div class="success">Login successful!</div>';
            setTimeout(() => {
                closeAuthModal();
                checkAuthentication();
            }, 1000);
        } else {
            messageDiv.innerHTML = `<div class="error">${result.message}</div>`;
        }
    } catch (error) {
        messageDiv.innerHTML = '<div class="error">Login failed. Please try again.</div>';
    }
}

async function register() {
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const messageDiv = document.getElementById('authMessage');
    
    if (!username || !email || !password) {
        messageDiv.innerHTML = '<div class="error">Please fill in all fields</div>';
        return;
    }
    
    try {
        const response = await fetch('/api/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, email, password })
        });
        
        const result = await response.json();
        
        if (result.success) {
            messageDiv.innerHTML = '<div class="success">Registration successful!</div>';
            setTimeout(() => {
                closeAuthModal();
                checkAuthentication();
            }, 1000);
        } else {
            messageDiv.innerHTML = `<div class="error">${result.message}</div>`;
        }
    } catch (error) {
        messageDiv.innerHTML = '<div class="error">Registration failed. Please try again.</div>';
    }
}

async function logout() {
    try {
        await fetch('/api/logout', { method: 'POST' });
        currentUser = null;
        userProgress = {};
        showUnauthenticatedUI();
        location.reload();
    } catch (error) {
        console.error('Logout error:', error);
    }
}

function clearAuthForms() {
    document.getElementById('loginUsername').value = '';
    document.getElementById('loginPassword').value = '';
    document.getElementById('registerUsername').value = '';
    document.getElementById('registerEmail').value = '';
    document.getElementById('registerPassword').value = '';
    document.getElementById('authMessage').innerHTML = '';
}

function showProfile() {
    // Show user profile modal
    const profileModal = createProfileModal();
    document.body.appendChild(profileModal);
}

function showDashboard() {
    // Show user dashboard
    const dashboardModal = createDashboardModal();
    document.body.appendChild(dashboardModal);
}

function createProfileModal() {
    const modal = document.createElement('div');
    modal.className = 'profile-modal';
    modal.innerHTML = `
        <div class="profile-modal-content">
            <span class="close" onclick="this.closest('.profile-modal').remove()">&times;</span>
            <div class="profile-header">
                <div class="profile-avatar">${currentUser.profile_picture}</div>
                <div class="profile-info">
                    <h2>${currentUser.username}</h2>
                    <p>Level ${currentUser.level} • ${currentUser.total_xp} XP</p>
                    <p>Member since ${new Date(currentUser.member_since).toLocaleDateString()}</p>
                </div>
            </div>
            <div class="profile-stats">
                <div class="stat-item">
                    <i class="fas fa-trophy"></i>
                    <span>Level ${currentUser.level}</span>
                </div>
                <div class="stat-item">
                    <i class="fas fa-star"></i>
                    <span>${currentUser.total_xp} XP</span>
                </div>
            </div>
        </div>
    `;
    modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0,0,0,0.8); backdrop-filter: blur(10px);
        display: flex; align-items: center; justify-content: center; z-index: 1000;
    `;
    return modal;
}

async function createDashboardModal() {
    const modal = document.createElement('div');
    modal.className = 'dashboard-modal';
    
    // Fetch dashboard stats
    try {
        const response = await fetch('/api/dashboard-stats');
        const stats = await response.json();
        
        modal.innerHTML = `
            <div class="dashboard-modal-content">
                <span class="close" onclick="this.closest('.dashboard-modal').remove()">&times;</span>
                <h2><i class="fas fa-chart-line"></i> Your Learning Dashboard</h2>
                <div class="dashboard-stats">
                    <div class="dashboard-stat">
                        <div class="stat-icon"><i class="fas fa-graduation-cap"></i></div>
                        <div class="stat-info">
                            <span class="stat-value">${stats.completed_tutorials}</span>
                            <span class="stat-label">Completed Tutorials</span>
                        </div>
                    </div>
                    <div class="dashboard-stat">
                        <div class="stat-icon"><i class="fas fa-clock"></i></div>
                        <div class="stat-info">
                            <span class="stat-value">${Math.round(stats.total_time_minutes)} min</span>
                            <span class="stat-label">Learning Time</span>
                        </div>
                    </div>
                    <div class="dashboard-stat">
                        <div class="stat-icon"><i class="fas fa-code"></i></div>
                        <div class="stat-info">
                            <span class="stat-value">${stats.languages_started}</span>
                            <span class="stat-label">Languages Started</span>
                        </div>
                    </div>
                    <div class="dashboard-stat">
                        <div class="stat-icon"><i class="fas fa-fire"></i></div>
                        <div class="stat-info">
                            <span class="stat-value">${stats.current_streak}</span>
                            <span class="stat-label">Day Streak</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } catch (error) {
        modal.innerHTML = `
            <div class="dashboard-modal-content">
                <span class="close" onclick="this.closest('.dashboard-modal').remove()">&times;</span>
                <h2>Dashboard</h2>
                <p>Error loading dashboard data.</p>
            </div>
        `;
    }
    
    modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0,0,0,0.8); backdrop-filter: blur(10px);
        display: flex; align-items: center; justify-content: center; z-index: 1000;
    `;
    return modal;
}

// Enhanced video functionality
function openVideoModal(url, title, channel, language) {
    const modal = document.getElementById('videoModal');
    const videoFrame = document.getElementById('videoFrame');
    const videoTitle = document.getElementById('videoTitle');
    const videoChannel = document.getElementById('videoChannel');
    
    if (!modal || !videoFrame || !videoTitle || !videoChannel) {
        console.error('Video modal elements not found');
        return;
    }
    
    try {
        // Extract video ID from URL
        let videoId = '';
        if (url.includes('v=')) {
            videoId = url.split('v=')[1]?.split('&')[0];
        } else if (url.includes('youtu.be/')) {
            videoId = url.split('youtu.be/')[1]?.split('?')[0];
        }
        
        if (!videoId) {
            console.error('Invalid YouTube URL:', url);
            return;
        }
        
        // Enhanced embed URL with more parameters
        const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`;
        
        videoFrame.src = embedUrl;
        videoTitle.textContent = decodeURIComponent(title);
        videoChannel.textContent = `By ${channel}`;
        
        // Store current video info for progress tracking
        window.currentVideo = {
            url: url,
            language: language || 'unknown',
            videoId: videoId,
            startTime: Date.now()
        };
        
        // Show modal with animation
        modal.style.display = 'flex';
        modal.style.alignItems = 'center';
        modal.style.justifyContent = 'center';
        document.body.style.overflow = 'hidden';
        
        // Add fade-in animation
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
        
        // Start tracking watch time
        startVideoTracking();
    } catch (error) {
        console.error('Error opening video modal:', error);
    }
}

function startVideoTracking() {
    if (!currentUser || !window.currentVideo) return;
    
    // Track video progress every 30 seconds
    window.videoTrackingInterval = setInterval(() => {
        if (window.currentVideo) {
            const watchTime = Math.round((Date.now() - window.currentVideo.startTime) / 1000);
            updateVideoProgress(window.currentVideo.language, window.currentVideo.url, watchTime);
        }
    }, 30000);
}

async function updateVideoProgress(language, videoUrl, watchTime, completed = false) {
    if (!currentUser) return;
    
    try {
        await fetch('/api/update-video-progress', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                language: language,
                video_url: videoUrl,
                watch_time: watchTime,
                completed: completed
            })
        });
    } catch (error) {
        console.error('Error updating video progress:', error);
    }
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const videoFrame = document.getElementById('videoFrame');
    
    if (!modal || !videoFrame) return;
    
    // Stop video tracking
    if (window.videoTrackingInterval) {
        clearInterval(window.videoTrackingInterval);
        
        // Final progress update
        if (window.currentVideo && currentUser) {
            const watchTime = Math.round((Date.now() - window.currentVideo.startTime) / 1000);
            updateVideoProgress(window.currentVideo.language, window.currentVideo.url, watchTime);
        }
    }
    
    // Add fade-out animation
    modal.style.opacity = '0';
    
    setTimeout(() => {
        modal.style.display = 'none';
        videoFrame.src = '';
        document.body.style.overflow = 'auto';
        window.currentVideo = null;
    }, 300);
}

// Enhanced tutorial progress tracking
async function updateTutorialProgress(language, tutorialId, progressPercentage, timeSpent, completed = false) {
    if (!currentUser) {
        // Show login prompt
        showAuthModal();
        return;
    }
    
    try {
        await fetch('/api/update-progress', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                language: language,
                tutorial_id: tutorialId,
                progress_percentage: progressPercentage,
                time_spent: timeSpent,
                completed: completed
            })
        });
        
        // Reload progress to update UI
        loadUserProgress();
    } catch (error) {
        console.error('Error updating tutorial progress:', error);
    }
}

function updateProgressIndicators() {
    // Update sidebar language items with progress
    document.querySelectorAll('.language-item').forEach(item => {
        const langId = item.dataset.lang;
        if (userProgress[langId]) {
            const langProgress = userProgress[langId];
            const completedTutorials = Object.values(langProgress).filter(p => p.completed).length;
            const totalTutorials = currentLanguages[langId]?.tutorials?.length || 0;
            
            if (completedTutorials > 0) {
                const progressBar = document.createElement('div');
                progressBar.className = 'progress-bar';
                progressBar.innerHTML = `
                    <div class="progress-fill" style="width: ${(completedTutorials / totalTutorials) * 100}%"></div>
                    <span class="progress-text">${completedTutorials}/${totalTutorials}</span>
                `;
                
                const existingProgress = item.querySelector('.progress-bar');
                if (existingProgress) {
                    existingProgress.replaceWith(progressBar);
                } else {
                    item.appendChild(progressBar);
                }
            }
        }
    });
}

// Enhanced tutorial opening with progress tracking
function openTutorial(title, content, language, tutorialId) {
    try {
        const startTime = Date.now();
        
        // Decode parameters if they're encoded
        const decodedTitle = decodeURIComponent(title || 'Tutorial');
        const decodedContent = decodeURIComponent(content || 'No description available');
        const safeLangId = language || 'unknown';
        const safeTutorialId = tutorialId || 'default';
        
        // Add visual feedback first
        if (window.event && window.event.target) {
            const button = window.event.target.closest('.tutorial-card');
            if (button) {
                button.style.transform = 'scale(0.95)';
                button.style.filter = 'brightness(1.1)';
                
                setTimeout(() => {
                    button.style.transform = '';
                    button.style.filter = '';
                }, 200);
            }
        }
        
        // Create enhanced tutorial modal with progress tracking
        const modal = createEnhancedTutorialModal(decodedTitle, decodedContent, safeLangId, safeTutorialId, startTime);
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Show with animation
        setTimeout(() => {
            modal.style.opacity = '1';
            const content = modal.querySelector('.tutorial-modal-content');
            if (content) {
                content.style.transform = 'scale(1)';
            }
        }, 10);
    } catch (error) {
        console.error('Error opening tutorial:', error);
        alert('Sorry, there was an error opening this tutorial. Please try again.');
    }
}

function createEnhancedTutorialModal(title, content, language, tutorialId, startTime) {
    const modal = document.createElement('div');
    modal.className = 'tutorial-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(20px);
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const isCompleted = userProgress[language]?.[tutorialId]?.completed || false;
    const currentProgress = userProgress[language]?.[tutorialId]?.progress_percentage || 0;
    
    modal.innerHTML = `
        <div class="tutorial-modal-content" style="
            background: linear-gradient(135deg, var(--surface-color), rgba(255, 255, 255, 0.05));
            padding: 3rem;
            border-radius: 24px;
            max-width: 700px;
            width: 90%;
            text-align: center;
            border: 1px solid var(--border-color);
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
            transform: scale(0.9);
            transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
        ">
            <div style="position: absolute; top: 1rem; right: 1rem;">
                <button onclick="closeTutorialModal(this)" style="
                    background: none; border: none; color: var(--text-secondary);
                    font-size: 1.5rem; cursor: pointer; padding: 0.5rem;
                ">&times;</button>
            </div>
            
            <div style="
                font-size: 4rem;
                margin-bottom: 1.5rem;
                background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            ">${isCompleted ? '🏆' : '🚀'}</div>
            
            <h2 style="
                font-size: 2rem;
                font-weight: 700;
                margin-bottom: 1rem;
                color: var(--text-primary);
                font-family: 'Clash Display', sans-serif;
            ">${title}</h2>
            
            <p style="
                font-size: 1.1rem;
                color: var(--text-secondary);
                margin-bottom: 2rem;
                line-height: 1.6;
            ">${content}</p>
            
            ${currentProgress > 0 ? `
                <div style="margin-bottom: 2rem;">
                    <div style="
                        background: var(--border-color);
                        height: 8px;
                        border-radius: 4px;
                        overflow: hidden;
                        margin-bottom: 0.5rem;
                    ">
                        <div style="
                            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
                            height: 100%;
                            width: ${currentProgress}%;
                            transition: width 0.3s ease;
                        "></div>
                    </div>
                    <p style="color: var(--text-secondary); font-size: 0.9rem;">
                        Progress: ${currentProgress}% ${isCompleted ? '✅ Completed' : ''}
                    </p>
                </div>
            ` : ''}
            
            <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                <button onclick="startTutorial('${title}', '${language}', '${tutorialId}', ${startTime})" style="
                    padding: 1rem 2rem;
                    background: linear-gradient(135deg, #ff6b6b, #4ecdc4);
                    color: white;
                    border: none;
                    border-radius: 50px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                " onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 10px 30px rgba(255, 107, 107, 0.4)'" 
                   onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='none'">
                    <i class="fas fa-play"></i>
                    ${isCompleted ? 'Review Tutorial' : 'Start Learning'}
                </button>
                <button onclick="closeTutorialModal(this)" style="
                    padding: 1rem 2rem;
                    background: transparent;
                    color: var(--text-primary);
                    border: 2px solid var(--border-color);
                    border-radius: 50px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                " onmouseover="this.style.borderColor='var(--primary-color)'; this.style.transform='scale(1.05)'" 
                   onmouseout="this.style.borderColor='var(--border-color)'; this.style.transform='scale(1)'">
                    Maybe Later
                </button>
            </div>
        </div>
    `;
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeTutorialModal(modal.querySelector('button'));
        }
    });
    
    return modal;
}

function startTutorial(title, language, tutorialId, startTime) {
    try {
        // Simulate tutorial completion and update progress
        const timeSpent = Math.round((Date.now() - (startTime || Date.now())) / 1000);
        
        if (currentUser) {
            // Mark tutorial as started (25% progress)
            updateTutorialProgress(language, tutorialId, 25, timeSpent);
            
            // Show tutorial simulation
            alert(`🎯 Starting "${title}" tutorial!\n\nThis simulates tutorial completion. In a real app, this would open the interactive tutorial.`);
            
            // Simulate completion after a delay
            setTimeout(() => {
                updateTutorialProgress(language, tutorialId, 100, timeSpent + 300, true);
                alert('🏆 Tutorial completed! You earned XP!');
                // Reload the current content to show updated progress
                if (window.currentLanguages && language) {
                    const langData = window.currentLanguages[language];
                    if (langData) {
                        updateContent(langData, language);
                    }
                }
            }, 2000);
        } else {
            showAuthModal();
        }
        
        // Close modal safely
        if (window.event && window.event.target) {
            closeTutorialModal(window.event.target);
        } else {
            // Find and close any open tutorial modal
            const modal = document.querySelector('.tutorial-modal');
            if (modal) {
                modal.remove();
                document.body.style.overflow = 'auto';
            }
        }
    } catch (error) {
        console.error('Error starting tutorial:', error);
        alert('Sorry, there was an error starting the tutorial. Please try again.');
    }
}

// Setup event listeners
function setupEventListeners() {
    // Search input with debouncing
    let searchTimeout;
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(searchLanguages, 300);
        });
    }
    
    // Close video modal when clicking outside
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('videoModal');
        if (event.target === modal) {
            closeVideoModal();
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.getElementById('searchInput');
            if (searchInput) searchInput.focus();
        }
        
        // Escape to close modals or go back
        if (e.key === 'Escape') {
            closeVideoModal();
            const languagesPage = document.querySelector('.languages-page');
            const contentHeader = document.querySelector('.content-header');
            if (languagesPage && languagesPage.style.display !== 'none') {
                goBackToHome();
            } else if (contentHeader) {
                goBackToHome();
            }
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.value = '';
                searchLanguages();
            }
        }
        
        // Ctrl/Cmd + D to toggle theme
        if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
            e.preventDefault();
            toggleTheme();
        }
    });
    
    // Smooth scroll for anchor links
    document.addEventListener('click', function(e) {
        if (e.target.matches('a[href^="#"]')) {
            e.preventDefault();
            const target = document.querySelector(e.target.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
    
    // Logo click to go back to home
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', goBackToHome);
    }
}

// Utility functions
function showLoading() {
    document.getElementById('languagesList').innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Loading languages...</p>
        </div>
    `;
}

function hideLoading() {
    // Loading will be hidden when content is displayed
}

// Enhanced error handling
window.addEventListener('error', function(e) {
    console.error('Application error:', e.error);
});

// Performance optimization
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const intersectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.feature-card, .tutorial-card, .video-card');
    animatedElements.forEach(el => intersectionObserver.observe(el));
});
