// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const backToTopBtn = document.getElementById('back-to-top');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');
const filterBtns = document.querySelectorAll('.filter-btn');
const skillCards = document.querySelectorAll('.skill-card');
const galleryBtns = document.querySelectorAll('.gallery-btn');
const videoBtns = document.querySelectorAll('.video-btn');
const detailBtns = document.querySelectorAll('.detail-btn');
const closeModalBtns = document.querySelectorAll('.close-modal');
const modals = document.querySelectorAll('.modal');
const contactForm = document.getElementById('contact-form');
const sliderTrack = document.querySelector('.slider-track');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const progressBars = document.querySelectorAll('.progress-fill');
const testimonialsTrack = document.querySelector('.testimonials-track');
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
const prevTestimonialBtn = document.querySelector('.prev-testimonial');
const nextTestimonialBtn = document.querySelector('.next-testimonial');
const testimonialDots = document.querySelector('.testimonial-dots');
const loadingScreen = document.getElementById('loading-screen');
const youtubeModal = document.getElementById('youtube-modal');
const youtubePlayer = document.getElementById('youtube-player');
const youtubeTitle = document.getElementById('youtube-title');
const youtubeDescription = document.getElementById('youtube-description');

// Certificate slider elements
const certificatesTrack = document.querySelector('.certificates-track');
const certificateSlides = document.querySelectorAll('.certificate-slide');
const prevCertificateBtn = document.querySelector('.prev-certificate');
const nextCertificateBtn = document.querySelector('.next-certificate');
const certificateDots = document.querySelector('.certificate-dots');

// Current slide indices
let currentSlide = 0;
let currentTestimonial = 0;
let currentCertificate = 0;
const totalSlides = document.querySelectorAll('.slide').length;
const totalTestimonials = testimonialSlides.length;
const totalCertificates = certificateSlides.length;

// Gallery functionality
let currentGalleryImages = [];
let currentGalleryIndex = 0;
let currentGallerySkill = '';

// Website content for search functionality
const websiteContent = [
    { title: 'Software Development', content: 'HTML CSS JavaScript React MongoDB Django Flask TypeScript', category: 'software', link: '#skills' },
    { title: 'Graphic Design', content: 'Canva Adobe Express branding design social media LLM integration', category: 'design', link: '#skills' },
    { title: 'Spreadsheet Automation', content: 'Microsoft Excel VBA macros automation dashboard reporting', category: 'spreadsheet', link: '#skills' },
    { title: 'AI & Advanced Technology', content: 'Artificial Intelligence React TypeScript Node.js Python LLM prompt engineering AI video generation social media automation Computer Based Test CBT schools Nigeria', category: 'ai', link: '#ai' },
    { title: 'Live Applications', content: 'worktrex.com.ng springreport.com.ng worktrexplatform.vercel.app deployed web apps production', category: 'ai', link: '#ai' },
    { title: 'Worktrex', content: 'worktrex.com.ng work workforce platform teams operations', category: 'ai', link: '#ai' },
    { title: 'Spring Report', content: 'springreport.com.ng reporting platform schools organizations reports', category: 'ai', link: '#ai' },
    { title: 'Worktrex Platform', content: 'worktrexplatform.vercel.app vercel cloud hosted web platform', category: 'ai', link: '#ai' },
    { title: 'E-Commerce Platform', content: 'React Django MongoDB full-stack ecommerce', category: 'software', link: '#projects' },
    { title: 'Brand Identity Package', content: 'Canva Adobe Express logo business cards', category: 'design', link: '#projects' },
    { title: 'Financial Dashboard', content: 'Excel VBA automation financial reporting', category: 'spreadsheet', link: '#projects' },
    { title: 'School Management System', content: 'React Node.js MongoDB school administration', category: 'software', link: '#projects' },
    { title: 'Flyer Design with AI', content: 'Canva LLM integration AI-powered design', category: 'design', link: '#projects' },
    { title: 'Staff Performance Tracker', content: 'Excel VBA KPI tracking automation', category: 'spreadsheet', link: '#projects' },
    { title: 'About Me', content: 'Imaoruen Ikata portfolio experience projects', category: 'about', link: '#about' },
    { title: 'Certificates', content: 'Professional certifications achievements qualifications', category: 'certificates', link: '#certificates' },
    { title: 'Contact', content: 'Get in touch email phone location', category: 'contact', link: '#contact' },
    { title: 'Testimonials', content: 'Client reviews feedback recommendations', category: 'testimonials', link: '#testimonials' }
];

// Loading Screen
window.addEventListener('load', () => {
    setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);
});

// Theme Toggle
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    
    // Update icon
    const icon = themeToggle.querySelector('i');
    icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    
    // Save theme preference to localStorage
    localStorage.setItem('theme', newTheme);
});

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    const icon = themeToggle.querySelector('i');
    icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Back to Top Button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Search Functionality
searchBtn.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// Create search results container
const searchResults = document.createElement('div');
searchResults.className = 'search-results';
document.querySelector('.search-container').appendChild(searchResults);

function performSearch() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    if (searchTerm) {
        // Filter content based on search term
        const results = websiteContent.filter(item => 
            item.title.toLowerCase().includes(searchTerm) || 
            item.content.toLowerCase().includes(searchTerm)
        );
        
        // Display results
        displaySearchResults(results);
    } else {
        // Hide results if search is empty
        searchResults.style.display = 'none';
    }
}

function displaySearchResults(results) {
    searchResults.innerHTML = '';
    
    if (results.length > 0) {
        results.forEach(result => {
            const resultItem = document.createElement('div');
            resultItem.className = 'search-result-item';
            resultItem.innerHTML = `
                <h4>${result.title}</h4>
                <p>${result.content.substring(0, 100)}...</p>
            `;
            
            resultItem.addEventListener('click', () => {
                window.location.href = result.link;
                searchResults.style.display = 'none';
                searchInput.value = '';
            });
            
            searchResults.appendChild(resultItem);
        });
        
        searchResults.style.display = 'block';
    } else {
        const noResults = document.createElement('div');
        noResults.className = 'search-result-item';
        noResults.innerHTML = '<p>No results found</p>';
        searchResults.appendChild(noResults);
        searchResults.style.display = 'block';
    }
}

// Hide search results when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
        searchResults.style.display = 'none';
    }
});

// Skills Filter
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        skillCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Clean up gallery viewer if it's open
    if (modalId === 'gallery-viewer-modal') {
        cleanupGalleryViewer();
    }
}

// Close Modal when clicking on X
closeModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const modal = btn.closest('.modal');
        closeModal(modal.id);
    });
});

// Close Modal when clicking outside content
modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal.id);
        }
    });
});

// Gallery Button Click
galleryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const skill = btn.getAttribute('data-skill');
        loadGalleryContent(skill);
        openModal('gallery-modal');
    });
});

// Video Button Click
videoBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const skill = btn.getAttribute('data-skill');
        loadVideoContent(skill);
        openModal('video-modal');
    });
});

// Detail Button Click
detailBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const skill = btn.getAttribute('data-skill');
        loadDetailContent(skill);
        openModal('detail-modal');
    });
});

// Load Gallery Content
function loadGalleryContent(skill) {
    const galleryContainer = document.querySelector('.gallery-container');
    galleryContainer.innerHTML = '';
    
    // Get gallery content from hidden HTML
    const galleryContent = document.getElementById('gallery-content');
    const skillGallery = galleryContent.querySelector(`[data-category="${skill}"]`);
    
    if (skillGallery) {
        // Store current gallery data
        currentGallerySkill = skill;
        currentGalleryImages = Array.from(skillGallery.querySelectorAll('.gallery-item'));
        currentGalleryIndex = 0;
        
        // Create grid layout for gallery
        const galleryGrid = document.createElement('div');
        galleryGrid.className = 'gallery-grid';
        
        currentGalleryImages.forEach((item, index) => {
            const gridItem = document.createElement('div');
            gridItem.className = 'gallery-grid-item';
            gridItem.setAttribute('data-index', index);
            
            const img = item.querySelector('img').cloneNode(true);
            img.className = 'gallery-grid-image';
            
            const info = document.createElement('div');
            info.className = 'gallery-grid-info';
            info.innerHTML = item.querySelector('.gallery-info').innerHTML;
            
            gridItem.appendChild(img);
            gridItem.appendChild(info);
            
            gridItem.addEventListener('click', () => {
                openGalleryImageViewer(index);
            });
            
            galleryGrid.appendChild(gridItem);
        });
        
        galleryContainer.appendChild(galleryGrid);
    } else {
        galleryContainer.innerHTML = '<p style="text-align: center; padding: 40px; color: var(--text-light);">No gallery items found for this skill.</p>';
    }
}

// Open Gallery Image Viewer
function openGalleryImageViewer(index) {
    currentGalleryIndex = index;
    updateGalleryImageViewer();
    
    // Create gallery viewer modal if it doesn't exist
    let galleryViewer = document.getElementById('gallery-viewer-modal');
    if (!galleryViewer) {
        galleryViewer = document.createElement('div');
        galleryViewer.id = 'gallery-viewer-modal';
        galleryViewer.className = 'modal';
        galleryViewer.innerHTML = `
            <div class="modal-content">
                <div class="gallery-viewer-container">
                    <div class="gallery-viewer-header">
                        <h2 class="gallery-viewer-title">Project Gallery - ${currentGallerySkill.charAt(0).toUpperCase() + currentGallerySkill.slice(1)}</h2>
                        <button class="gallery-viewer-close">&times;</button>
                    </div>
                    <div class="gallery-viewer-content">
                        <div class="gallery-counter"></div>
                        <img class="gallery-main-image" src="" alt="">
                        <div class="gallery-navigation">
                            <button class="gallery-nav-btn prev-gallery-btn">
                                <i class="fas fa-chevron-left"></i>
                            </button>
                            <button class="gallery-nav-btn next-gallery-btn">
                                <i class="fas fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>
                    <div class="gallery-thumbnails">
                        <div class="gallery-thumbnails-container"></div>
                    </div>
                    <div class="gallery-info">
                        <h3></h3>
                        <p></p>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(galleryViewer);
        
        // Add event listeners for gallery viewer
        const closeBtn = galleryViewer.querySelector('.gallery-viewer-close');
        const prevBtn = galleryViewer.querySelector('.prev-gallery-btn');
        const nextBtn = galleryViewer.querySelector('.next-gallery-btn');
        
        closeBtn.addEventListener('click', () => {
            closeModal('gallery-viewer-modal');
        });
        
        prevBtn.addEventListener('click', () => {
            navigateGallery(-1);
        });
        
        nextBtn.addEventListener('click', () => {
            navigateGallery(1);
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', handleGalleryKeyboardNav);
        
        // Close when clicking outside
        galleryViewer.addEventListener('click', (e) => {
            if (e.target === galleryViewer) {
                closeModal('gallery-viewer-modal');
            }
        });
    }
    
    openModal('gallery-viewer-modal');
}

// Update Gallery Image Viewer
function updateGalleryImageViewer() {
    const galleryViewer = document.getElementById('gallery-viewer-modal');
    if (!galleryViewer || currentGalleryImages.length === 0) return;
    
    const currentImage = currentGalleryImages[currentGalleryIndex];
    const imgSrc = currentImage.querySelector('img').src;
    const title = currentImage.querySelector('h3').textContent;
    const description = currentImage.querySelector('p').textContent;
    
    // Update main image
    const mainImg = galleryViewer.querySelector('.gallery-main-image');
    mainImg.src = imgSrc;
    mainImg.alt = title;
    
    // Update info
    galleryViewer.querySelector('.gallery-info h3').textContent = title;
    galleryViewer.querySelector('.gallery-info p').textContent = description;
    
    // Update counter
    galleryViewer.querySelector('.gallery-counter').textContent = `${currentGalleryIndex + 1} / ${currentGalleryImages.length}`;
    
    // Update navigation buttons
    galleryViewer.querySelector('.prev-gallery-btn').disabled = currentGalleryIndex === 0;
    galleryViewer.querySelector('.next-gallery-btn').disabled = currentGalleryIndex === currentGalleryImages.length - 1;
    
    // Update thumbnails
    updateGalleryThumbnails();
}

// Update Gallery Thumbnails
function updateGalleryThumbnails() {
    const galleryViewer = document.getElementById('gallery-viewer-modal');
    if (!galleryViewer) return;
    
    const thumbnailsContainer = galleryViewer.querySelector('.gallery-thumbnails-container');
    thumbnailsContainer.innerHTML = '';
    
    currentGalleryImages.forEach((image, index) => {
        const thumbnail = document.createElement('div');
        thumbnail.className = `gallery-thumbnail ${index === currentGalleryIndex ? 'active' : ''}`;
        
        const img = image.querySelector('img').cloneNode(true);
        
        thumbnail.appendChild(img);
        thumbnail.addEventListener('click', () => {
            currentGalleryIndex = index;
            updateGalleryImageViewer();
        });
        
        thumbnailsContainer.appendChild(thumbnail);
    });
}

// Navigate Gallery
function navigateGallery(direction) {
    const newIndex = currentGalleryIndex + direction;
    
    if (newIndex >= 0 && newIndex < currentGalleryImages.length) {
        currentGalleryIndex = newIndex;
        updateGalleryImageViewer();
    }
}

// Handle Gallery Keyboard Navigation
function handleGalleryKeyboardNav(e) {
    const galleryViewer = document.getElementById('gallery-viewer-modal');
    if (!galleryViewer || galleryViewer.style.display !== 'block') return;
    
    switch(e.key) {
        case 'ArrowLeft':
            navigateGallery(-1);
            break;
        case 'ArrowRight':
            navigateGallery(1);
            break;
        case 'Escape':
            closeModal('gallery-viewer-modal');
            break;
    }
}

// Clean up event listeners when gallery viewer closes
function cleanupGalleryViewer() {
    document.removeEventListener('keydown', handleGalleryKeyboardNav);
}

// Load Video Content
function loadVideoContent(skill) {
    const videoContainer = document.querySelector('.video-container');
    videoContainer.innerHTML = '';
    
    // Get video content from hidden HTML
    const videoContent = document.getElementById('video-content');
    const skillVideos = videoContent.querySelector(`[data-category="${skill}"]`);
    
    if (skillVideos) {
        videoContainer.innerHTML = skillVideos.innerHTML;
        
        // Add click event to YouTube thumbnails
        document.querySelectorAll('.youtube-thumb').forEach(thumb => {
            thumb.addEventListener('click', () => {
                const videoItem = thumb.closest('.video-item');
                const youtubeId = videoItem.getAttribute('data-youtube-id');
                const title = videoItem.querySelector('h3').textContent;
                const description = videoItem.querySelector('p').textContent;
                
                playYouTubeVideo(youtubeId, title, description);
            });
        });
    } else {
        videoContainer.innerHTML = '<p>No videos found for this skill.</p>';
    }
}

// Play YouTube Video Function
function playYouTubeVideo(youtubeId, title, description) {
    // Clear previous iframe if exists
    youtubePlayer.innerHTML = '';
    
    if (youtubeId) {
        // Create new iframe
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`;
        iframe.frameBorder = '0';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        iframe.title = title;
        
        youtubePlayer.appendChild(iframe);
        youtubeTitle.textContent = title;
        youtubeDescription.textContent = description;
        
        openModal('youtube-modal');
    } else {
        alert('Invalid YouTube ID. Please check the video configuration.');
    }
}

// Load Detail Content
function loadDetailContent(skill) {
    const detailContainer = document.querySelector('.detail-container');
    detailContainer.innerHTML = '';
    
    // Get detail content from hidden HTML
    const detailContent = document.getElementById('detail-content');
    const skillDetails = detailContent.querySelector(`[data-category="${skill}"]`);
    
    if (skillDetails) {
        detailContainer.innerHTML = skillDetails.innerHTML;
    } else {
        detailContainer.innerHTML = '<p>No details found for this skill.</p>';
    }
}

// Project Slider
function updateSlider() {
    sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
}

prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
});

nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
});

// Auto slide every 5 seconds
setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
}, 5000);

// Certificate Slider
function updateCertificatesSlider() {
    certificatesTrack.style.transform = `translateX(-${currentCertificate * 100}%)`;
    updateCertificateDots();
}

function updateCertificateDots() {
    // Clear existing dots
    certificateDots.innerHTML = '';
    
    // Create dots based on number of certificates
    for (let i = 0; i < totalCertificates; i++) {
        const dot = document.createElement('div');
        dot.className = `certificate-dot ${i === currentCertificate ? 'active' : ''}`;
        dot.addEventListener('click', () => {
            currentCertificate = i;
            updateCertificatesSlider();
        });
        certificateDots.appendChild(dot);
    }
}

prevCertificateBtn.addEventListener('click', () => {
    currentCertificate = (currentCertificate - 1 + totalCertificates) % totalCertificates;
    updateCertificatesSlider();
});

nextCertificateBtn.addEventListener('click', () => {
    currentCertificate = (currentCertificate + 1) % totalCertificates;
    updateCertificatesSlider();
});

// Auto slide certificates every 6 seconds
setInterval(() => {
    currentCertificate = (currentCertificate + 1) % totalCertificates;
    updateCertificatesSlider();
}, 6000);

// Animate Progress Bars when they come into view
function animateProgressBars() {
    progressBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        // Animate the progress bar
        setTimeout(() => {
            bar.style.width = `${progress}%`;
        }, 300);
    });
}

// Initialize progress bars animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(animateProgressBars, 1000);
});

// Testimonials Slider
function updateTestimonialsSlider() {
    testimonialsTrack.style.transform = `translateX(-${currentTestimonial * 100}%)`;
    updateTestimonialDots();
}

function updateTestimonialDots() {
    // Clear existing dots
    testimonialDots.innerHTML = '';
    
    // Create dots based on number of testimonials
    for (let i = 0; i < totalTestimonials; i++) {
        const dot = document.createElement('div');
        dot.className = `testimonial-dot ${i === currentTestimonial ? 'active' : ''}`;
        dot.addEventListener('click', () => {
            currentTestimonial = i;
            updateTestimonialsSlider();
        });
        testimonialDots.appendChild(dot);
    }
}

prevTestimonialBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
    updateTestimonialsSlider();
});

nextTestimonialBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    updateTestimonialsSlider();
});

// Auto slide testimonials every 6 seconds
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    updateTestimonialsSlider();
}, 6000);

// Show notification function
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `form-notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(150%);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
        notification.style.color = 'white';
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <i class="fas fa-check-circle"></i>
                <div>
                    <strong>Success!</strong>
                    <div style="font-size: 0.9rem;">${message}</div>
                </div>
            </div>
        `;
    } else {
        notification.style.background = 'linear-gradient(135deg, #f44336, #d32f2f)';
        notification.style.color = 'white';
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <i class="fas fa-exclamation-circle"></i>
                <div>
                    <strong>Error!</strong>
                    <div style="font-size: 0.9rem;">${message}</div>
                </div>
            </div>
        `;
    }
    
    document.body.appendChild(notification);
    
    // Animate notification in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate notification out after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Contact Form Submission with Formspree
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const submitText = submitBtn.querySelector('.btn-text');
    const submitLoading = submitBtn.querySelector('.btn-loading');
    
    submitText.style.display = 'none';
    submitLoading.style.display = 'block';
    submitBtn.disabled = true;
    
    try {
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        
        // Send form data using Formspree
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            // Success notification
            showNotification(`Message sent successfully! I'll get back to you soon, ${name}!`, 'success');
            
            // Reset form
            contactForm.reset();
        } else {
            // Error notification
            const errorData = await response.json();
            const errorMessage = errorData.errors ? errorData.errors.map(err => err.message).join(', ') : 'Sorry, there was an error sending your message.';
            showNotification(errorMessage, 'error');
        }
    } catch (error) {
        // Network error notification
        showNotification('Network error. Please check your connection and try again.', 'error');
        console.error('Form submission error:', error);
    } finally {
        // Reset button state
        submitText.style.display = 'block';
        submitLoading.style.display = 'none';
        submitBtn.disabled = false;
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    // Animate progress bars
    setTimeout(animateProgressBars, 500);
    
    // Initialize testimonial dots
    updateTestimonialDots();
    
    // Initialize certificate dots
    updateCertificateDots();
    
    // Add animation to elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.skill-card, .project-card, .certificate-card, .about-content, .contact-content, .testimonial-card').forEach(el => {
        observer.observe(el);
    });
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .skill-card, .project-card, .certificate-card, .about-content, .contact-content, .testimonial-card {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .skill-card.animate-in, .project-card.animate-in, .certificate-card.animate-in,
        .about-content.animate-in, .contact-content.animate-in,
        .testimonial-card.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .skill-card:nth-child(1) { transition-delay: 0.1s; }
        .skill-card:nth-child(2) { transition-delay: 0.2s; }
        .skill-card:nth-child(3) { transition-delay: 0.3s; }
    `;
    document.head.appendChild(style);
});

// =========================================================
// NEW: AI & Advanced Technology Section Interaction
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    const aiSection = document.getElementById('ai');
    if (!aiSection) return;

    // Animate AI cards, live app cards and timeline items as they scroll into view
    const aiObserverOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px'
    };

    const aiObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('ai-visible');
                aiObserver.unobserve(entry.target);
            }
        });
    }, aiObserverOptions);

    const aiAnimatedEls = aiSection.querySelectorAll(
        '.ai-card, .ai-case-block, .ai-timeline li, .ai-pill, .ai-live-card'
    );

    // Inject reveal styles once
    const aiStyle = document.createElement('style');
    aiStyle.textContent = `
        .ai-card, .ai-case-block, .ai-timeline li, .ai-pill, .ai-live-card {
            opacity: 0;
            transform: translateY(28px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .ai-card.ai-visible, .ai-case-block.ai-visible,
        .ai-timeline li.ai-visible, .ai-pill.ai-visible,
        .ai-live-card.ai-visible {
            opacity: 1;
            transform: translateY(0);
        }
        .ai-capabilities .ai-card:nth-child(1) { transition-delay: 0.05s; }
        .ai-capabilities .ai-card:nth-child(2) { transition-delay: 0.12s; }
        .ai-capabilities .ai-card:nth-child(3) { transition-delay: 0.19s; }
        .ai-capabilities .ai-card:nth-child(4) { transition-delay: 0.26s; }
        .ai-stack .ai-pill:nth-child(odd) { transition-delay: 0.04s; }
        .ai-stack .ai-pill:nth-child(even) { transition-delay: 0.1s; }
        .ai-live-grid .ai-live-card:nth-child(1) { transition-delay: 0.05s; }
        .ai-live-grid .ai-live-card:nth-child(2) { transition-delay: 0.12s; }
        .ai-live-grid .ai-live-card:nth-child(3) { transition-delay: 0.19s; }
    `;
    document.head.appendChild(aiStyle);

    aiAnimatedEls.forEach(el => aiObserver.observe(el));

    // Subtle parallax on the AI orbs
    const orbs = aiSection.querySelectorAll('.ai-orb');
    let rafId = null;

    const handleParallax = () => {
        const rect = aiSection.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        // Only animate while the section is in view
        if (rect.bottom < 0 || rect.top > viewportHeight) {
            rafId = null;
            return;
        }

        const progress = (viewportHeight - rect.top) / (viewportHeight + rect.height);
        const clamped = Math.max(0, Math.min(1, progress));

        orbs.forEach((orb, i) => {
            const depth = (i + 1) * 18;
            const translateY = (clamped - 0.5) * depth * 2;
            orb.style.transform = `translateY(${translateY}px)`;
        });

        rafId = requestAnimationFrame(handleParallax);
    };

    window.addEventListener('scroll', () => {
        if (rafId === null) {
            rafId = requestAnimationFrame(handleParallax);
        }
    }, { passive: true });
});