// Category descriptions for main page
const categoryDescriptions = {
    'all': '실제 전환을 만들어낸 프로젝트들을 확인해보세요',
    '애니메이션': '브랜드 철학과 스토리를 미니어처·판타지·일상 등 다양한 무드로 구현하고, 캐릭터·제품의 일관된 비주얼 톤을 유지해 시리즈형 콘텐츠로 확장합니다.',
    '3D': '실제 촬영이 어렵거나 복잡한 제조·기술 과정을 3D·모션그래픽으로 재현하여 소비자의 이해도와 신뢰도를 동시에 높입니다.',
    '실사 기반': '제품의 핵심 포인트(기능·효과·텍스처 등)를 시각화하여, 광고·상세페이지·SNS에 모두 활용 가능한 영상을 제작합니다.',
    '상세페이지': '프로모션 섹션과 효과적인 옵션 구성까지 포함해, 전환에 최적화된 퍼포먼스형 상세페이지(PDP)를 제작합니다.'
};

// Update category description for main page
function updateMainCategoryDescription(category) {
    const descriptionElement = document.getElementById('mainCategoryDescription');
    if (!descriptionElement) return;
    
    const description = categoryDescriptions[category] || '';
    
    if (description) {
        descriptionElement.textContent = description;
        descriptionElement.style.display = 'block';
    } else {
        descriptionElement.style.display = 'none';
    }
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking on a link
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Scroll Effect - Always Transparent
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > lastScroll && currentScroll > 100) {
        // Scrolling down
        navbar.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// Add transition to navbar (keep transparent)
navbar.style.transition = 'transform 0.3s ease';

// Fade-in Animation on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections and cards
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('section > div, .hover-lift, .timeline-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
});

// Testimonial Slider - Auto Infinite Loop
const testimonialSlider = document.getElementById('testimonialSlider');
if (testimonialSlider) {
    let currentPosition = 0;
    const slideSpeed = 0.5; // pixels per frame
    
    function autoSlide() {
        const slideWidth = testimonialSlider.children[0].offsetWidth + 24; // card width + gap
        const totalWidth = slideWidth * 4; // 4 original cards
        
        currentPosition += slideSpeed;
        
        // Reset position when we've scrolled through all original cards
        if (currentPosition >= totalWidth) {
            currentPosition = 0;
        }
        
        testimonialSlider.style.transform = `translateX(-${currentPosition}px)`;
        requestAnimationFrame(autoSlide);
    }
    
    // Start auto-sliding
    autoSlide();
}

// Active Navigation Link
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('text-primary', 'font-semibold');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('text-primary', 'font-semibold');
        }
    });
});

// Portfolio Card Hover Effect
const portfolioCards = document.querySelectorAll('#portfolio .hover-lift');
portfolioCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-12px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Removed parallax effect for cleaner section transitions

// Counter Animation for Stats (if needed in future)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = Math.ceil(target);
            clearInterval(timer);
        } else {
            element.textContent = Math.ceil(start);
        }
    }, 16);
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Floating Contact Button
const floatingBtn = document.getElementById('floating-contact-btn');
if (floatingBtn) {
    floatingBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            const offsetTop = contactSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
    
    // Show/hide button on scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            floatingBtn.style.opacity = '1';
            floatingBtn.style.pointerEvents = 'auto';
        } else {
            floatingBtn.style.opacity = '0';
            floatingBtn.style.pointerEvents = 'none';
        }
    });
    
    // Initial state
    floatingBtn.style.opacity = '0';
    floatingBtn.style.pointerEvents = 'none';
    floatingBtn.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
}

// Video Modal Functions
function openVideoModal(videoUrl) {
    console.log('🎬 Opening video modal for:', videoUrl);
    const modal = document.getElementById('videoModal');
    
    if (!modal) {
        console.error('❌ Video modal element not found!');
        alert('비디오 모달을 찾을 수 없습니다. 페이지를 새로고침해주세요.');
        return;
    }
    
    const modalContent = modal.querySelector('.video-modal-content');
    
    if (!modalContent) {
        console.error('❌ Modal content element not found!');
        return;
    }
    
    const videoInfo = getVideoInfo(videoUrl);
    
    console.log('📺 Video info:', videoInfo);
    
    let playerHTML = '';
    
    if (videoInfo.type === 'youtube') {
        console.log('▶️ Creating YouTube iframe:', videoInfo.embedUrl);
        playerHTML = `
            <iframe 
                src="${videoInfo.embedUrl}?autoplay=1" 
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen
                style="width: 95vw; height: auto; aspect-ratio: 16/9; max-height: 95vh;">
            </iframe>
        `;
    } else if (videoInfo.type === 'vimeo') {
        playerHTML = `
            <iframe 
                src="${videoInfo.embedUrl}?autoplay=1" 
                frameborder="0" 
                allow="autoplay; fullscreen; picture-in-picture" 
                allowfullscreen
                style="width: 95vw; height: auto; aspect-ratio: 16/9; max-height: 95vh;">
            </iframe>
        `;
    } else {
        playerHTML = `
            <video id="modalVideo" controls autoplay playsinline style="width: 95vw; max-height: 95vh; height: auto;">
                <source src="${videoUrl}" type="video/mp4">
            </video>
        `;
    }
    
    modalContent.innerHTML = `
        <button class="video-modal-close" onclick="closeVideoModal()">
            <i class="fas fa-times"></i>
        </button>
        ${playerHTML}
    `;
    
    modal.classList.add('active');
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const modalContent = modal.querySelector('.video-modal-content');
    
    // Stop video/iframe
    modalContent.innerHTML = '';
    
    modal.classList.remove('active');
    
    // Restore body scroll
    document.body.style.overflow = '';
}

// Close modal on ESC key or click outside
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('videoModal');
    
    // ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeVideoModal();
        }
    });
    
    // Click outside video
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeVideoModal();
        }
    });
});

// Contact Form Submission
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const formError = document.getElementById('formError');
    
    console.log('✅ Contact form handler initialized');
    console.log('📋 Form element:', contactForm);
    
    if (contactForm) {
        console.log('✅ Contact form found!');
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            console.log('🚀 Form submitted!');
            
            // Hide previous messages
            formSuccess.classList.add('hidden');
            formError.classList.add('hidden');
            
            // Get form data
            const formData = new FormData(contactForm);
            console.log('📝 Form data collected');
            
            // Prepare data object
            const data = {
                company: formData.get('company'),
                name: formData.get('name'),
                phone: formData.get('phone'),
                email: formData.get('email'),
                inquiry_type: formData.get('inquiry_type'),
                message: formData.get('message'),
                status: '대기',
                created_at: new Date().toISOString()
            };
            
            // Add ID and timestamp
            data.id = 'inquiry_' + Date.now();
            data.created_at = new Date().toISOString();
            
            console.log('📦 Data to submit:', data);
            
            // Submit to Google Sheets via Apps Script
            try {
                const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwh75Z4I_xHYh-kM-XaqBKPCCOpNzD7VOUo2ZsOwJLWNHJsmcE5uEuM5C8DrQ93QUj4/exec';
                
                console.log('📤 Submitting to Google Sheets via Apps Script...');
                
                // Save to localStorage as backup first
                const inquiries = JSON.parse(localStorage.getItem('selfishailab_inquiries') || '[]');
                console.log('📦 Current inquiries in localStorage:', inquiries.length);
                inquiries.push(data);
                localStorage.setItem('selfishailab_inquiries', JSON.stringify(inquiries));
                console.log('✅ Saved to localStorage (backup)');
                
                // Submit to Apps Script
                console.log('📤 Sending to Apps Script...');
                console.log('📦 Data:', data);
                
                // Apps Script 전송 (no-cors 모드 필수)
                fetch(APPS_SCRIPT_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    cache: 'no-cache',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                }).then(() => {
                    console.log('🎉 Apps Script 전송 완료!');
                    console.log('✅ 구글 시트에 저장 요청이 전송되었습니다.');
                    console.log('📊 총 저장된 신청 건수:', inquiries.length);
                }).catch(error => {
                    console.warn('⚠️ Apps Script 전송 중 에러:', error);
                    console.log('💾 localStorage에는 백업되었습니다.');
                });
                
                formSuccess.classList.remove('hidden');
                contactForm.reset();
                
                // Scroll to success message
                setTimeout(() => {
                    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 100);
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    formSuccess.classList.add('hidden');
                }, 5000);
                
            } catch (error) {
                console.error('Form submission error:', error);
                formError.classList.remove('hidden');
                
                // Scroll to error message
                setTimeout(() => {
                    formError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 100);
                
                // Hide error message after 5 seconds
                setTimeout(() => {
                    formError.classList.add('hidden');
                }, 5000);
            }
        });
    } else {
        console.error('❌ Contact form not found!');
    }
    
    console.log('✅ Contact form handler initialized');
    
    // Load Portfolio on page load
    loadPortfolio();
    
    // Initialize with "all" category (no description)
    updateMainCategoryDescription('all');
    
    // Portfolio Category Filter
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Update current category
            currentCategoryFilter = this.getAttribute('data-category');
            console.log('Filter changed to:', currentCategoryFilter);
            
            // Update category description
            updateMainCategoryDescription(currentCategoryFilter);
            
            // Re-render portfolio
            renderPortfolioGrid();
        });
    });
});

// Marquee Banner Click Handler
document.addEventListener('DOMContentLoaded', () => {
    const marqueeBanner = document.getElementById('marquee-banner-link');
    if (marqueeBanner) {
        marqueeBanner.addEventListener('click', async (e) => {
            e.preventDefault();
            try {
                // Find the announcement with matching title
                const response = await fetch('tables/announcements?sort=-date&limit=50');
                const data = await response.json();
                
                if (data.data && data.data.length > 0) {
                    const targetAnnouncement = data.data.find(a => 
                        a.title && a.title.includes('상세페이지 리뉴얼')
                    );
                    
                    if (targetAnnouncement) {
                        // Scroll to announcements section first
                        const announcementsSection = document.getElementById('announcements');
                        if (announcementsSection) {
                            const offsetTop = announcementsSection.offsetTop - 80;
                            window.scrollTo({
                                top: offsetTop,
                                behavior: 'smooth'
                            });
                        }
                        
                        // Show the modal after a short delay
                        setTimeout(() => {
                            showAnnouncementModal(targetAnnouncement.id, data.data);
                        }, 500);
                    }
                }
            } catch (error) {
                console.error('Failed to load announcement:', error);
            }
        });
    }
});

// Helper function to detect video type and get thumbnail
function getVideoInfo(url) {
    console.log('🔍 Parsing video URL:', url);
    
    // YouTube Shorts
    const shortsRegex = /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/;
    const shortsMatch = url.match(shortsRegex);
    if (shortsMatch) {
        const videoId = shortsMatch[1];
        console.log('✅ YouTube Shorts detected, ID:', videoId);
        return {
            type: 'youtube',
            id: videoId,
            thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
            thumbnailFallback: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
            embedUrl: `https://www.youtube.com/embed/${videoId}`
        };
    }
    
    // YouTube regular videos
    const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const youtubeMatch = url.match(youtubeRegex);
    if (youtubeMatch) {
        const videoId = youtubeMatch[1];
        console.log('✅ YouTube video detected, ID:', videoId);
        return {
            type: 'youtube',
            id: videoId,
            thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
            thumbnailFallback: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
            embedUrl: `https://www.youtube.com/embed/${videoId}`
        };
    }
    
    // Vimeo
    const vimeoRegex = /vimeo\.com\/(\d+)/;
    const vimeoMatch = url.match(vimeoRegex);
    if (vimeoMatch) {
        return {
            type: 'vimeo',
            id: vimeoMatch[1],
            thumbnail: null, // Will need to fetch from API
            embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`
        };
    }
    
    // Direct video file (MP4, etc)
    if (url.match(/\.(mp4|webm|ogg)(\?.*)?$/i)) {
        return {
            type: 'direct',
            url: url,
            thumbnail: null,
            embedUrl: url
        };
    }
    
    // Default fallback
    return {
        type: 'unknown',
        url: url,
        thumbnail: null,
        embedUrl: url
    };
}

// Portfolio data cache
let allPortfoliosCache = [];
let currentCategoryFilter = 'all';

// Load Portfolio from Google Sheets
async function loadPortfolio() {
    try {
        // Try API first
        const response = await fetch('tables/portfolio?sort=order&limit=100');
        const data = await response.json();
        
        console.log('Portfolio data loaded from API:', data);
        
        if (data.data && data.data.length > 0) {
            allPortfoliosCache = data.data.filter(p => p.is_visible);
            console.log('Visible portfolios from API:', allPortfoliosCache);
            renderPortfolioGrid();
            return;
        }
    } catch (error) {
        console.log('API not available, loading from localStorage');
    }
    
    // Load from localStorage as fallback
    try {
        const portfolios = JSON.parse(localStorage.getItem('selfishailab_portfolios') || '[]');
        if (portfolios && portfolios.length > 0) {
            allPortfoliosCache = portfolios.filter(p => p.is_visible);
            console.log('✅ Loaded portfolios from localStorage:', allPortfoliosCache.length);
        } else {
            // No data available
            allPortfoliosCache = [];
            console.log('⚠️ No portfolios available');
        }
        renderPortfolioGrid();
    } catch (error) {
        console.error('❌ Failed to load portfolios:', error);
        // Use empty array on error
        allPortfoliosCache = [];
        renderPortfolioGrid();
    }
}

// Render Portfolio Grid
function renderPortfolioGrid() {
    const portfolioContainer = document.getElementById('portfolioContainer');
    
    // Filter portfolios by category
    let filteredPortfolios = allPortfoliosCache;
    if (currentCategoryFilter !== 'all') {
        filteredPortfolios = allPortfoliosCache.filter(p => {
            // Check category field
            if (p.category === currentCategoryFilter) return true;
            // Check tags field
            if (p.tags && p.tags.toLowerCase().includes(currentCategoryFilter.toLowerCase())) return true;
            return false;
        });
    }
    
    // Sort by order (display_order) - lower numbers first
    filteredPortfolios.sort((a, b) => {
        const orderA = a.order || a.display_order || 999;
        const orderB = b.order || b.display_order || 999;
        return orderA - orderB;
    });
    
    // Limit portfolios: 6 for 'all', 3 for specific categories (메인 페이지 전용)
    const maxItems = currentCategoryFilter === 'all' ? 6 : 3;
    const limitedPortfolios = filteredPortfolios.slice(0, maxItems);
    
    console.log('🎨 Rendering portfolios, total:', filteredPortfolios.length, 'showing:', limitedPortfolios.length);
    
    if (limitedPortfolios.length === 0) {
        portfolioContainer.innerHTML = `
            <div class="col-span-full text-center py-12 text-gray-400">
                <i class="fas fa-inbox text-6xl mb-4 opacity-50"></i>
                <p class="text-lg">선택한 카테고리에 포트폴리오가 없습니다.</p>
            </div>
        `;
        return;
    }
    
    portfolioContainer.innerHTML = limitedPortfolios.map(portfolio => {
                const tags = portfolio.tags ? portfolio.tags.split(',').map(t => t.trim()) : [];
                
                // Use thumbnail_url (new format) or video_url (old format)
                let thumbnailHTML = '';
                if (portfolio.thumbnail_url) {
                    // New format: direct thumbnail URL (image or base64)
                    thumbnailHTML = `
                        <img src="${portfolio.thumbnail_url}" 
                             class="w-full h-full object-cover" 
                             alt="${portfolio.title}"
                             onload="console.log('✅ Thumbnail loaded:', '${portfolio.title}')"
                             onerror="console.error('❌ Thumbnail failed for:', '${portfolio.title}'); this.parentElement.innerHTML='<div class=\\'w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 to-black\\'><i class=\\'fas fa-image text-5xl text-primary opacity-50\\'></i></div>';">
                    `;
                } else if (portfolio.video_url) {
                    // Old format: extract thumbnail from video_url
                    const videoInfo = getVideoInfo(portfolio.video_url);
                    console.log('🎬 Parsing video URL:', portfolio.video_url);
                    
                    if (videoInfo.type === 'youtube' && videoInfo.thumbnail) {
                        console.log('📷 YouTube Thumbnail URL:', videoInfo.thumbnail);
                        const fallbackUrl = videoInfo.thumbnailFallback || videoInfo.thumbnail;
                        thumbnailHTML = `
                            <img src="${videoInfo.thumbnail}" 
                                 class="w-full h-full object-cover youtube-thumbnail" 
                                 alt="${portfolio.title}"
                                 onload="console.log('✅ Thumbnail loaded:', '${portfolio.title}')"
                                 onerror="console.error('❌ Thumbnail failed, trying fallback'); if(this.src !== '${fallbackUrl}') { this.src='${fallbackUrl}'; } else { this.parentElement.innerHTML='<div class=\\'w-full h-full flex items-center justify-center bg-gradient-to-br from-red-900/30 to-black\\' style=\\'position:relative;\\'><div style=\\'position:absolute; inset:0; display:flex; align-items:center; justify-content:center; flex-direction:column; gap:1rem;\\'><i class=\\'fas fa-play-circle text-6xl text-primary\\'></i><span class=\\'text-white text-sm\\'>클릭하여 재생</span></div></div>'; }">
                        `;
                    } else if (videoInfo.type === 'direct') {
                        thumbnailHTML = `
                            <video 
                                class="w-full h-full object-cover"
                                muted
                                playsinline
                                preload="metadata">
                                <source src="${videoInfo.url}#t=0.1" type="video/mp4">
                            </video>
                        `;
                    } else {
                        thumbnailHTML = `
                            <div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">
                                <i class="fas fa-video text-5xl text-primary opacity-50"></i>
                            </div>
                        `;
                    }
                } else {
                    // No thumbnail or video URL
                    thumbnailHTML = `
                        <div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">
                            <i class="fas fa-image text-5xl text-primary opacity-50"></i>
                        </div>
                    `;
                }
                
                const categoryBadge = portfolio.category ? `
                    <span class="absolute top-4 left-4 px-3 py-1 bg-primary/90 text-gray-900 rounded-full text-xs font-bold z-10">
                        ${portfolio.category}
                    </span>
                ` : '';
                
                const html = `
                    <div class="dark-card rounded-2xl shadow-lg overflow-hidden hover-lift border cursor-pointer" onclick="window.location.href='portfolio-detail.html?id=${portfolio.id}'">
                        <div class="relative video-thumbnail bg-black">
                            ${categoryBadge}
                            ${thumbnailHTML}
                        </div>
                        <div class="p-6">
                            <h3 class="text-xl font-bold mb-2 text-gray-100">${portfolio.title}</h3>
                            <p class="text-gray-400 mb-4 text-sm line-clamp-2">${portfolio.description}</p>
                            <div class="flex flex-wrap gap-2">
                                ${tags.map(tag => `<span class="text-sm text-gray-400"><span class="text-primary" style="font-weight: 300;">#</span>${tag}</span>`).join(' ')}
                            </div>
                        </div>
                    </div>
                `;
                console.log('📦 Generated HTML for:', portfolio.title);
                return html;
            }).join('');
            
            console.log('✅ Portfolio HTML updated');
}

function showEmptyPortfolio() {
    document.getElementById('portfolioContainer').innerHTML = `
        <div class="col-span-full text-center py-12 text-gray-400">
            <i class="fas fa-inbox text-6xl mb-4 opacity-50"></i>
            <p class="text-lg">등록된 포트폴리오가 없습니다.</p>
        </div>
    `;
}

function showErrorPortfolio() {
    document.getElementById('portfolioContainer').innerHTML = `
        <div class="col-span-full text-center py-12 text-red-400">
            <i class="fas fa-exclamation-triangle text-6xl mb-4"></i>
            <p class="text-lg">포트폴리오를 불러오는데 실패했습니다.</p>
        </div>
    `;
}

// Static Announcements Data (fallback when API is not available)
const STATIC_ANNOUNCEMENTS_DATA = [
    {
        id: "1",
        title: "SELFISH AI LAB 공식 출범 안내",
        content: "2026년 1월, SELFISH AI LAB이 공식적으로 출범합니다. 셀피쉬클럽 AI Hunters가 그동안 축적한 실전 노하우를 응집하여 정식 팀으로 새롭게 시작합니다.",
        category: "공지",
        is_pinned: true,
        is_visible: true,
        created_at: new Date().toISOString()
    },
    {
        id: "2",
        title: "상세페이지 무료 리뉴얼 이벤트",
        content: "공식 출범을 기념하여 두 팀을 선정하여 상세페이지를 무료로 리뉴얼해드립니다. 자세한 내용은 메인 페이지의 공식 출범 이벤트 섹션을 확인해주세요.",
        category: "이벤트",
        is_pinned: true,
        is_visible: true,
        created_at: new Date().toISOString()
    }
];

// Load Announcements
async function loadAnnouncements() {
    // 섹션 다시 보이게 (이전에 숨겨졌을 수 있음)
    const announcementsSection = document.getElementById('announcements');
    if (announcementsSection) {
        announcementsSection.style.display = 'block';
    }
    
    try {
        const response = await fetch('tables/announcements?sort=-is_pinned,-created_at&limit=10');
        const data = await response.json();
        
        const announcementsList = document.getElementById('announcements-list');
        
        // Clear localStorage if API data is available (successful response)
        console.log('✅ API 응답 성공 - localStorage 정리');
        localStorage.removeItem('selfishailab_announcements');
        
        // Filter visible announcements ONLY (is_visible = true)
        const visibleData = (data.data || []).filter(a => a.is_visible === true);
        
        console.log('📊 총 공지사항:', data.data?.length, '/ 표시 가능:', visibleData.length);
        
        if (visibleData.length === 0) {
            // 공지사항 0개일 때 섹션 숨기기
            console.log('📭 공지사항 0개 - 섹션 숨김');
            const announcementsSection = document.getElementById('announcements');
            if (announcementsSection) {
                announcementsSection.style.display = 'none';
            }
            return;
        }
        
        const limitedData = visibleData.slice(0, 1); // Show only 1 announcement
        
        // Always single column for compact view (full width on PC)
        const gridClass = 'grid grid-cols-1';
        
        announcementsList.innerHTML = `
            <div class="${gridClass} gap-6">
                ${limitedData.map(announcement => {
                    const date = new Date(announcement.created_at);
                    const formattedDate = date.toLocaleDateString('ko-KR', { 
                        month: 'long', 
                        day: 'numeric' 
                    });
                    
                    const categoryColor = announcement.category === '공지' ? 'bg-primary text-gray-900' : 
                                         announcement.category === '이벤트' ? 'bg-blue-100 text-blue-700' : 
                                         'bg-gray-100 text-gray-700';
                    
                    const pinnedIcon = announcement.is_pinned ? 
                        '<i class="fas fa-thumbtack text-red-400 mr-2"></i>' : '';
                    
                    return `
                        <div class="dark-card rounded-xl border overflow-hidden hover:border-primary/40 transition cursor-pointer announcement-item" data-id="${announcement.id}">
                            <div class="p-6">
                                <div class="flex items-center gap-2 mb-3">
                                    ${pinnedIcon}
                                    <span class="px-2 py-1 ${categoryColor} rounded text-xs font-semibold">${announcement.category}</span>
                                    <span class="text-gray-400 text-xs">${formattedDate}</span>
                                </div>
                                <h3 class="text-lg font-bold mb-2 text-gray-100 line-clamp-2">${announcement.title}</h3>
                                <div class="announcement-content text-gray-300 text-sm leading-relaxed line-clamp-2">
                                    ${announcement.content.replace(/<[^>]*>/g, '')}
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
        
        // Add click event listeners
        document.querySelectorAll('.view-details').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const announcementId = btn.dataset.id;
                showAnnouncementModal(announcementId, data.data);
            });
        });
        
        document.querySelectorAll('.announcement-item').forEach(item => {
            item.addEventListener('click', () => {
                const announcementId = item.dataset.id;
                showAnnouncementModal(announcementId, data.data);
            });
        });
    } catch (error) {
        console.log('API not available, loading from localStorage');
        
        // Load from localStorage
        const saved = localStorage.getItem('selfishailab_announcements');
        let announcements = [];
        
        if (saved) {
            announcements = JSON.parse(saved);
            console.log('✅ Loaded announcements from localStorage:', announcements.length);
        } else {
            // Use static data as fallback
            announcements = [
                {
                    id: "1",
                    title: "SELFISH AI LAB 공식 출범 안내",
                    content: "2026년 1월, SELFISH AI LAB이 공식적으로 출범합니다.",
                    category: "공지",
                    is_pinned: true,
                    is_visible: true,
                    created_at: new Date().getTime()
                },
                {
                    id: "2",
                    title: "상세페이지 무료 리뉴얼 이벤트",
                    content: "공식 출범을 기념하여 두 팀을 선정하여 상세페이지를 무료로 리뉴얼해드립니다.",
                    category: "이벤트",
                    is_pinned: true,
                    is_visible: true,
                    created_at: new Date().getTime()
                }
            ];
            console.log('Using static announcements data as fallback');
        }
        
        const announcementsList = document.getElementById('announcements-list');
        // Filter visible announcements ONLY (is_visible = true)
        const visibleData = announcements.filter(a => a.is_visible === true);
        
        // 공지사항 0개일 때 섹션 숨기기
        if (visibleData.length === 0) {
            const announcementsSection = document.getElementById('announcements');
            if (announcementsSection) {
                announcementsSection.style.display = 'none';
            }
            return;
        }
        
        const limitedData = visibleData.slice(0, 1); // Show only 1 announcement
        
        // Always single column for compact view (full width on PC)
        const gridClass = 'grid grid-cols-1';
        
        announcementsList.innerHTML = `
            <div class="${gridClass} gap-6">
                ${limitedData.map(announcement => {
                    const date = new Date(announcement.created_at);
                    const formattedDate = date.toLocaleDateString('ko-KR', { 
                        month: 'long', 
                        day: 'numeric' 
                    });
                    
                    const categoryColor = announcement.category === '공지' ? 'bg-primary text-gray-900' : 
                                         announcement.category === '이벤트' ? 'bg-blue-100 text-blue-700' : 
                                         'bg-gray-100 text-gray-700';
                    
                    const pinnedIcon = announcement.is_pinned ? 
                        '<i class="fas fa-thumbtack text-red-400 mr-2"></i>' : '';
                    
                    return `
                        <div class="dark-card rounded-xl border overflow-hidden hover:border-primary/40 transition cursor-pointer announcement-item" data-id="${announcement.id}">
                            <div class="p-6">
                                <div class="flex items-center gap-2 mb-3">
                                    ${pinnedIcon}
                                    <span class="px-2 py-1 ${categoryColor} rounded text-xs font-semibold">${announcement.category}</span>
                                    <span class="text-gray-400 text-xs">${formattedDate}</span>
                                </div>
                                <h3 class="text-lg font-bold mb-2 text-gray-100 line-clamp-2">${announcement.title}</h3>
                                <div class="announcement-content text-gray-300 text-sm leading-relaxed line-clamp-2">
                                    ${announcement.content.replace(/<[^>]*>/g, '')}
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
        
        document.querySelectorAll('.announcement-item').forEach(item => {
            item.addEventListener('click', () => {
                const announcementId = item.dataset.id;
                showAnnouncementModal(announcementId, announcements);
            });
        });
    }
}

// Show Announcement Modal
function showAnnouncementModal(announcementId, announcements) {
    const announcement = announcements.find(a => a.id === announcementId);
    if (!announcement) return;
    
    const date = new Date(announcement.created_at);
    const formattedDate = date.toLocaleDateString('ko-KR', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    const categoryColor = announcement.category === '공지' ? 'bg-primary text-gray-900' : 
                         announcement.category === '이벤트' ? 'bg-blue-100 text-blue-700' : 
                         'bg-gray-100 text-gray-700';
    
    const pinnedBadge = announcement.is_pinned ? 
        '<span class="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold ml-2"><i class="fas fa-thumbtack"></i> 고정</span>' : '';
    
    // Increment view count
    fetch(`tables/announcements/${announcementId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ views: (announcement.views || 0) + 1 })
    }).catch(error => console.error('Failed to update views:', error));
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black bg-opacity-80';
    modal.innerHTML = `
        <div class="dark-card rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border">
            <div class="sticky top-0 dark-card border-b border-primary/20 p-6 flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <span class="px-3 py-1 ${categoryColor} rounded-full text-sm font-semibold">${announcement.category}</span>
                    ${pinnedBadge}
                </div>
                <button class="text-gray-400 hover:text-gray-200 text-2xl" onclick="this.closest('.fixed').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="p-8">
                <h2 class="text-3xl font-bold mb-4 text-gray-100">${announcement.title}</h2>
                <div class="flex items-center gap-4 text-sm text-gray-400 mb-6 pb-6 border-b border-primary/20">
                    <span><i class="fas fa-calendar mr-1"></i> ${formattedDate}</span>
                    <span><i class="fas fa-eye mr-1"></i> 조회수 ${(announcement.views || 0) + 1}</span>
                </div>
                <div class="announcement-modal-content prose prose-lg max-w-none text-gray-300 leading-relaxed whitespace-pre-wrap">
                    ${announcement.content}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Hero Video Controls
function initHeroVideo() {
    const video = document.getElementById('heroVideo');
    if (!video) {
        console.error('❌ Hero video element not found');
        return;
    }
    
    console.log('🎬 Initializing hero video:', video.src);
    
    // Set attributes explicitly
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    
    // Listen for video events
    video.addEventListener('loadeddata', () => {
        console.log('✅ Hero video loaded');
    });
    
    video.addEventListener('error', (e) => {
        console.error('❌ Hero video error:', e);
    });
    
    video.addEventListener('playing', () => {
        console.log('▶️ Hero video is playing');
    });
    
    // Try to play immediately
    const playPromise = video.play();
    
    if (playPromise !== undefined) {
        playPromise
            .then(() => {
                console.log('✅ Hero video autoplay successful');
            })
            .catch(error => {
                console.log('⚠️ Video autoplay prevented:', error);
                // If autoplay is blocked, try to play on user interaction
                document.addEventListener('click', () => {
                    video.play().then(() => {
                        console.log('✅ Hero video playing after user interaction');
                    });
                }, { once: true });
            });
    }
    
    // Pause video when not in viewport (performance optimization)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                video.play();
            } else {
                video.pause();
            }
        });
    }, { threshold: 0.1 });
    
    observer.observe(video);
}

// Load Featured Portfolios
async function loadFeaturedPortfolios() {
    try {
        console.log('🔍 Loading featured portfolios...');
        const response = await fetch('tables/portfolio?sort=order&limit=6');
        const data = await response.json();
        
        console.log('📊 Portfolio API Response:', data);
        
        if (data.data && data.data.length > 0) {
            const visiblePortfolios = data.data.filter(p => p.is_visible);
            console.log('👁️ Visible portfolios:', visiblePortfolios.length);
            renderFeaturedPortfolios(visiblePortfolios);
        } else {
            console.warn('⚠️ No portfolio data found');
            showNoPortfolioState();
        }
    } catch (error) {
        console.error('❌ Failed to load portfolios:', error);
        showNoPortfolioState();
    }
}

// Render Featured Portfolios
function renderFeaturedPortfolios(portfolios) {
    const portfolioContainer = document.getElementById('portfolioContainer');
    
    if (portfolios.length === 0) {
        showNoPortfolioState();
        return;
    }
    
    portfolioContainer.innerHTML = portfolios.map(portfolio => {
        const thumbnail = portfolio.thumbnail_url || portfolio.video_url || 'https://via.placeholder.com/600x400/1a1a1a/DEE331?text=Portfolio';
        const isVideo = portfolio.video_url && portfolio.video_url.trim() !== '';
        
        return `
            <div class="dark-card rounded-2xl overflow-hidden border border-gray-800 hover:border-primary/40 transition cursor-pointer group" onclick="window.location.href='portfolio-detail.html?id=${portfolio.id}'">
                <div class="aspect-video bg-gray-900 overflow-hidden relative">
                    ${isVideo ? `
                        <video class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" muted loop playsinline>
                            <source src="${portfolio.video_url}" type="video/mp4">
                        </video>
                    ` : `
                        <img src="${thumbnail}" alt="${portfolio.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
                    `}
                    ${portfolio.category ? `
                        <span class="absolute top-4 left-4 px-3 py-1 bg-primary/90 text-gray-900 rounded-full text-xs font-semibold">
                            ${portfolio.category}
                        </span>
                    ` : ''}
                </div>
                <div class="p-6">
                    <h3 class="text-lg font-bold mb-2 text-gray-100 line-clamp-2 group-hover:text-primary transition">
                        ${portfolio.title}
                    </h3>
                    ${portfolio.description ? `
                        <p class="text-gray-400 text-sm line-clamp-2">
                            ${portfolio.description}
                        </p>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
}

// Show No Portfolio State
function showNoPortfolioState() {
    const portfolioContainer = document.getElementById('portfolioContainer');
    portfolioContainer.innerHTML = `
        <div class="col-span-full text-center py-12">
            <i class="fas fa-briefcase text-4xl text-gray-600 mb-3"></i>
            <p class="text-gray-400">포트폴리오를 준비중입니다.</p>
        </div>
    `;
}

// ==================== Instagram Feed ====================

// Load Instagram Posts
async function loadInstagramPosts() {
    console.log('🔍 Loading Instagram posts...');
    
    // Try API first
    try {
        const response = await fetch('tables/instagram?sort=order&limit=6');
        if (response.ok) {
            const data = await response.json();
            console.log('📊 Instagram API Response:', data);
            
            if (data && data.data && data.data.length > 0) {
                const visiblePosts = data.data.filter(post => post.is_visible);
                console.log('✅ Loaded from API:', visiblePosts.length, 'visible posts');
                renderInstagramPosts(visiblePosts);
                return;
            }
        }
    } catch (error) {
        console.warn('⚠️ API failed, trying localStorage:', error);
    }
    
    // Fallback to localStorage
    try {
        const stored = localStorage.getItem('selfishailab_instagrams');
        if (stored) {
            const posts = JSON.parse(stored);
            const visiblePosts = posts.filter(post => post.is_visible).slice(0, 6);
            console.log('✅ Loaded from localStorage:', visiblePosts.length, 'visible posts');
            
            if (visiblePosts.length > 0) {
                renderInstagramPosts(visiblePosts);
                return;
            }
        }
    } catch (error) {
        console.error('❌ localStorage load failed:', error);
    }
    
    console.warn('⚠️ No Instagram posts found');
    showNoInstagramState();
}

// Render Instagram Posts
function renderInstagramPosts(posts) {
    const instagramFeed = document.getElementById('instagramFeed');
    
    if (posts.length === 0) {
        showNoInstagramState();
        return;
    }
    
    instagramFeed.innerHTML = posts.map(post => {
        return post.embed_code;
    }).join('');
    
    // Reload Instagram embed script
    if (window.instgrm) {
        window.instgrm.Embeds.process();
    }
}

// Show no Instagram state
function showNoInstagramState() {
    const instagramFeed = document.getElementById('instagramFeed');
    instagramFeed.innerHTML = `
        <div class="col-span-full text-center py-12">
            <i class="fab fa-instagram text-6xl mb-4" style="color: #E4405F;"></i>
            <p class="text-gray-600 text-lg">인스타그램 포스트를 준비중입니다.</p>
        </div>
    `;
}

// Load page
document.addEventListener('DOMContentLoaded', () => {
    initHeroVideo();
    loadFeaturedPortfolios();
    loadInstagramPosts();
});

// Console message
console.log('%c Selfish AI Lab ', 'background: #DEE331; color: #1a1a1a; font-size: 24px; font-weight: bold; padding: 10px 20px; border-radius: 5px;');
console.log('%c 전환을 설계하는 전략형 AI 팀 ', 'font-size: 14px; color: #DEE331; font-weight: bold;');
console.log('Website developed with ❤️ by Selfish AI Lab');
