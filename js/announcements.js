// Announcements Page JavaScript
let allAnnouncements = [];

// Static Announcements Data (fallback)
const STATIC_ANNOUNCEMENTS = [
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

// Load all announcements
async function loadAllAnnouncements() {
    try {
        const response = await fetch('tables/announcements?sort=-is_pinned,-created_at&limit=100');
        const data = await response.json();
        
        console.log('Announcements data loaded:', data);
        
        const announcementsList = document.getElementById('announcementsList');
        
        if (data.data && data.data.length > 0) {
            allAnnouncements = data.data.filter(a => a.is_visible);
            
            if (allAnnouncements.length === 0) {
                showEmptyState();
                return;
            }
            
            announcementsList.innerHTML = allAnnouncements.map(announcement => {
                const date = new Date(announcement.created_at);
                const formattedDate = date.toLocaleDateString('ko-KR', { 
                    year: 'numeric',
                    month: 'long', 
                    day: 'numeric' 
                });
                
                const categoryColor = announcement.category === '공지' ? 'bg-primary text-gray-900' : 
                                     announcement.category === '이벤트' ? 'bg-blue-500 text-white' : 
                                     'bg-gray-500 text-white';
                
                const pinnedBadge = announcement.is_pinned ? 
                    '<span class="inline-flex items-center gap-1 px-2 py-1 bg-red-500/20 text-red-400 rounded text-xs font-semibold"><i class="fas fa-thumbtack"></i> 고정됨</span>' : '';
                
                return `
                    <div class="dark-card rounded-xl border hover:border-primary/40 transition cursor-pointer announcement-item hover-lift" 
                         data-id="${announcement.id}">
                        <div class="p-6">
                            <div class="flex items-center gap-2 mb-3 flex-wrap">
                                ${pinnedBadge}
                                <span class="px-3 py-1 ${categoryColor} rounded-full text-xs font-bold">${announcement.category}</span>
                                <span class="text-gray-400 text-sm">${formattedDate}</span>
                            </div>
                            <h3 class="text-xl font-bold mb-3 text-gray-100">${announcement.title}</h3>
                            <div class="announcement-content text-gray-300 text-sm leading-relaxed line-clamp-3">
                                ${announcement.content.replace(/<[^>]*>/g, '')}
                            </div>
                            <div class="mt-4 pt-4 border-t border-gray-700">
                                <span class="text-primary text-sm font-semibold inline-flex items-center gap-2">
                                    자세히 보기 <i class="fas fa-arrow-right"></i>
                                </span>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
            
            // Add click event listeners
            document.querySelectorAll('.announcement-item').forEach(item => {
                item.addEventListener('click', () => {
                    const announcementId = item.dataset.id;
                    showAnnouncementModal(announcementId);
                });
            });
        } else {
            showEmptyState();
        }
    } catch (error) {
        console.log('API not available, loading from localStorage');
        
        // Load from localStorage
        const saved = localStorage.getItem('selfishailab_announcements');
        if (saved) {
            allAnnouncements = JSON.parse(saved).filter(a => a.is_visible);
            console.log('✅ Loaded announcements from localStorage:', allAnnouncements.length);
        } else {
            // Use static data as fallback
            allAnnouncements = STATIC_ANNOUNCEMENTS;
            console.log('Using static announcements data as fallback');
        }
        
        if (allAnnouncements.length === 0) {
            showEmptyState();
            return;
        }
        const announcementsList = document.getElementById('announcementsList');
        
        announcementsList.innerHTML = allAnnouncements.map(announcement => {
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
                '<span class="inline-flex items-center gap-1 px-2 py-1 bg-red-500/20 text-red-400 rounded text-xs font-semibold"><i class="fas fa-thumbtack"></i> 고정됨</span>' : '';
            
            return `
                <div class="dark-card rounded-xl border hover:border-primary/40 transition cursor-pointer announcement-item hover-lift" 
                     data-id="${announcement.id}">
                    <div class="p-6">
                        <div class="flex items-center gap-2 mb-3 flex-wrap">
                            ${pinnedBadge}
                            <span class="px-3 py-1 ${categoryColor} rounded-full text-xs font-bold">${announcement.category}</span>
                            <span class="text-gray-400 text-sm">${formattedDate}</span>
                        </div>
                        <h3 class="text-xl font-bold mb-3 text-gray-100">${announcement.title}</h3>
                        <div class="announcement-content text-gray-300 text-sm leading-relaxed line-clamp-3">
                            ${announcement.content.replace(/<[^>]*>/g, '')}
                        </div>
                        <div class="mt-4 pt-4 border-t border-gray-700">
                            <span class="text-primary text-sm font-semibold inline-flex items-center gap-2">
                                자세히 보기 <i class="fas fa-arrow-right"></i>
                            </span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        // Add click event listeners
        document.querySelectorAll('.announcement-item').forEach(item => {
            item.addEventListener('click', () => {
                const announcementId = item.dataset.id;
                showAnnouncementModal(announcementId);
            });
        });
    }
}

// Show announcement modal
function showAnnouncementModal(id) {
    const announcement = allAnnouncements.find(a => a.id === id);
    if (!announcement) return;
    
    const date = new Date(announcement.created_at);
    const formattedDate = date.toLocaleDateString('ko-KR', { 
        year: 'numeric',
        month: 'long', 
        day: 'numeric' 
    });
    
    const categoryColor = announcement.category === '공지' ? 'bg-primary text-gray-900' : 
                         announcement.category === '이벤트' ? 'bg-blue-500 text-white' : 
                         'bg-gray-500 text-white';
    
    const pinnedBadge = announcement.is_pinned ? 
        '<span class="inline-flex items-center gap-1 px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-xs font-bold"><i class="fas fa-thumbtack"></i> 고정됨</span>' : '';
    
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <div class="space-y-4">
            <div class="flex items-center gap-2 flex-wrap">
                ${pinnedBadge}
                <span class="px-3 py-1 ${categoryColor} rounded-full text-xs font-bold">${announcement.category}</span>
                <span class="text-gray-400 text-sm">${formattedDate}</span>
            </div>
            <h2 class="text-2xl font-bold text-gray-100">${announcement.title}</h2>
            <div class="announcement-content text-gray-300 leading-relaxed whitespace-pre-wrap">
                ${announcement.content}
            </div>
        </div>
    `;
    
    document.getElementById('announcementModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close announcement modal
function closeAnnouncementModal() {
    document.getElementById('announcementModal').classList.remove('active');
    document.body.style.overflow = '';
}

// Show empty state
function showEmptyState() {
    document.getElementById('announcementsList').innerHTML = `
        <div class="text-center py-12 text-gray-400">
            <i class="fas fa-inbox text-6xl mb-4 opacity-50"></i>
            <p class="text-lg">등록된 공지사항이 없습니다.</p>
        </div>
    `;
}

// Show error state
function showErrorState() {
    document.getElementById('announcementsList').innerHTML = `
        <div class="text-center py-12 text-red-400">
            <i class="fas fa-exclamation-triangle text-6xl mb-4"></i>
            <p class="text-lg">공지사항을 불러오는데 실패했습니다.</p>
        </div>
    `;
}

// Close modal on ESC key or click outside
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAnnouncementModal();
    }
});

document.addEventListener('click', (e) => {
    const modal = document.getElementById('announcementModal');
    if (e.target === modal) {
        closeAnnouncementModal();
    }
});

// Load announcements on page load
document.addEventListener('DOMContentLoaded', () => {
    loadAllAnnouncements();
});
