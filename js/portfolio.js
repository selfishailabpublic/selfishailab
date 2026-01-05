// Portfolio Page JavaScript - Unified with API/localStorage
let allPortfolios = [];
let currentCategory = 'all';

// Category descriptions
const categoryDescriptions = {
    'all': '실제 전환을 만들어낸 프로젝트들을 확인해보세요',
    '애니메이션': '브랜드 철학과 스토리를 미니어처·판타지·일상 등 다양한 무드로 구현하고, 캐릭터·제품의 일관된 비주얼 톤을 유지해 시리즈형 콘텐츠로 확장합니다.',
    '3D': '실제 촬영이 어렵거나 복잡한 제조·기술 과정을 3D·모션그래픽으로 재현하여 소비자의 이해도와 신뢰도를 동시에 높입니다.',
    '실사 기반': '제품의 핵심 포인트(기능·효과·텍스처 등)를 시각화하여, 광고·상세페이지·SNS에 모두 활용 가능한 영상을 제작합니다.',
    '상세페이지': '프로모션 섹션과 효과적인 옵션 구성까지 포함해, 전환에 최적화된 퍼포먼스형 상세페이지(PDP)를 제작합니다.'
};

// Update category description
function updateCategoryDescription(category) {
    const descriptionElement = document.getElementById('categoryDescription');
    const description = categoryDescriptions[category] || '';
    
    if (description) {
        descriptionElement.textContent = description;
        descriptionElement.style.display = 'block';
    } else {
        descriptionElement.style.display = 'none';
    }
}

// Load Portfolio from API/localStorage (same as main page)
async function loadPortfolio() {
    try {
        console.log('📊 Loading portfolios from API...');
        // Try API first
        const response = await fetch('tables/portfolio?sort=order&limit=1000');
        const data = await response.json();
        
        console.log('✅ API response:', data);
        
        if (data.data && data.data.length > 0) {
            // Filter only visible portfolios
            allPortfolios = data.data.filter(p => p.is_visible);
            console.log(`✅ Loaded ${allPortfolios.length} visible portfolios from API`);
            renderPortfolio();
            return;
        }
    } catch (error) {
        console.log('⚠️ API not available, trying localStorage...', error);
    }
    
    // Fallback to localStorage
    try {
        const saved = localStorage.getItem('selfishailab_portfolios');
        if (saved) {
            const localData = JSON.parse(saved);
            allPortfolios = localData.filter(p => p.is_visible);
            console.log(`✅ Loaded ${allPortfolios.length} visible portfolios from localStorage`);
            renderPortfolio();
            return;
        }
    } catch (error) {
        console.error('❌ Failed to load from localStorage:', error);
    }
    
    // No data available
    console.log('📭 No portfolios available');
    showEmptyState();
}

// Helper function to get thumbnail URL
function getThumbnailUrl(portfolio) {
    // Use thumbnail_url if available (new format)
    if (portfolio.thumbnail_url) {
        return portfolio.thumbnail_url;
    }
    
    // Fallback: extract from video_url (old format)
    if (portfolio.video_url) {
        const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/;
        const match = portfolio.video_url.match(youtubeRegex);
        if (match) {
            return `https://img.youtube.com/vi/${match[1]}/maxresdefault.jpg`;
        }
    }
    
    // Default placeholder
    return 'https://via.placeholder.com/800x450/1a1a1a/DEE331?text=No+Thumbnail';
}

// Render Portfolio (blog-style cards linking to detail page)
function renderPortfolio() {
    const portfolioGrid = document.getElementById('portfolioGrid');
    
    // Filter portfolios by category
    let filteredPortfolios = allPortfolios;
    if (currentCategory !== 'all') {
        filteredPortfolios = allPortfolios.filter(p => {
            // Check category field
            if (p.category === currentCategory) return true;
            // Check tags field
            if (p.tags && p.tags.toLowerCase().includes(currentCategory.toLowerCase())) return true;
            return false;
        });
    }
    
    // Sort by order (display_order) - lower numbers first
    filteredPortfolios.sort((a, b) => {
        const orderA = a.order || a.display_order || 999;
        const orderB = b.order || b.display_order || 999;
        return orderA - orderB;
    });
    
    if (filteredPortfolios.length === 0) {
        portfolioGrid.innerHTML = `
            <div class="col-span-full text-center py-12 text-gray-400">
                <i class="fas fa-inbox text-6xl mb-4 opacity-50"></i>
                <p class="text-lg">선택한 카테고리에 포트폴리오가 없습니다.</p>
            </div>
        `;
        return;
    }
    
    portfolioGrid.innerHTML = filteredPortfolios.map(portfolio => {
        const tags = portfolio.tags ? portfolio.tags.split(',').map(t => t.trim()) : [];
        const thumbnailUrl = getThumbnailUrl(portfolio);
        
        const categoryBadge = portfolio.category ? `
            <span class="absolute top-4 left-4 px-3 py-1 bg-primary/90 text-gray-900 rounded-full text-xs font-bold z-10">
                ${portfolio.category}
            </span>
        ` : '';
        
        return `
            <a href="portfolio-detail.html?id=${portfolio.id}" class="dark-card rounded-2xl shadow-lg overflow-hidden hover-lift border block">
                <div class="relative video-thumbnail bg-black">
                    ${categoryBadge}
                    <img src="${thumbnailUrl}" 
                         class="w-full h-full object-cover" 
                         alt="${portfolio.title}"
                         onerror="this.src='https://via.placeholder.com/800x450/1a1a1a/DEE331?text=No+Image'">
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-bold mb-2 text-gray-100">${portfolio.title}</h3>
                    <p class="text-gray-400 mb-4 text-sm line-clamp-2">${portfolio.description}</p>
                    <div class="flex flex-wrap gap-2">
                        ${tags.map(tag => `<span class="text-sm text-gray-400"><span class="text-primary" style="font-weight: 300;">#</span>${tag}</span>`).join(' ')}
                    </div>
                </div>
            </a>
        `;
    }).join('');
    
    console.log(`✅ Rendered ${filteredPortfolios.length} portfolio cards`);
}

function showEmptyState() {
    document.getElementById('portfolioGrid').innerHTML = `
        <div class="col-span-full text-center py-12 text-gray-400">
            <i class="fas fa-inbox text-6xl mb-4 opacity-50"></i>
            <p class="text-lg">등록된 포트폴리오가 없습니다.</p>
            <a href="/admin.html" class="mt-4 inline-block px-6 py-3 bg-primary text-gray-900 rounded-full font-bold hover:bg-secondary transition">
                Admin에서 포트폴리오 추가하기
            </a>
        </div>
    `;
}

function showErrorState() {
    document.getElementById('portfolioGrid').innerHTML = `
        <div class="col-span-full text-center py-12 text-red-400">
            <i class="fas fa-exclamation-triangle text-6xl mb-4"></i>
            <p class="text-lg">포트폴리오를 불러오는데 실패했습니다.</p>
        </div>
    `;
}

// Category Filter
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Update current category
            currentCategory = this.getAttribute('data-category');
            console.log('📂 Filter changed to:', currentCategory);
            
            // Update category description
            updateCategoryDescription(currentCategory);
            
            // Re-render portfolio
            renderPortfolio();
        });
    });
    
    // Load portfolio on page load
    loadPortfolio();
    
    // Initialize with "all" category (no description)
    updateCategoryDescription('all');
});
