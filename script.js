/* ============================================
   BLUE LOCK GUILD - Premium Arabic Website
   Complete JavaScript
   ============================================ */

// === Global Variables ===
let isLoggedIn = false;
let currentSection = 'home';
let membersData = [];
let ranksData = [];
let newsData = [];
let settings = {};

// === Default Data ===
const defaultRanks = [
    { id: 1, name: 'الإمبراطور', icon: '👑', color: '#FFD700', level: 1, desc: 'أعلى رتبة في النقابة - قائد القادة' },
    { id: 2, name: 'نائب الإمبراطور', icon: '⚜', color: '#C0C0C0', level: 2, desc: 'اليد اليمنى للإمبراطور' },
    { id: 3, name: 'المؤسس', icon: '👑', color: '#E5E4E2', level: 3, desc: 'من أسس النقابة وبناها' },
    { id: 4, name: 'نائب المؤسس', icon: '⭐', color: '#CD7F32', level: 4, desc: 'المساعد الأول للمؤسس' },
    { id: 5, name: 'القائد العام', icon: '⚔', color: '#0B4EFF', level: 5, desc: 'يقود الجيوش ويخطط المعارك' },
    { id: 6, name: 'الدوق', icon: '🛡', color: '#9400D3', level: 6, desc: 'حامي النقابة ومديرها' },
    { id: 7, name: 'النخبة', icon: '💎', color: '#00D4FF', level: 7, desc: 'الأعضاء المميزون والنشطون' },
    { id: 8, name: 'القائد', icon: '🔥', color: '#FF4500', level: 8, desc: 'قائد الفرق والمجموعات' },
    { id: 9, name: 'المخضرم', icon: '🎖', color: '#32CD32', level: 9, desc: 'عضو قديم وذو خبرة' },
    { id: 10, name: 'عضو', icon: '👤', color: '#1E90FF', level: 10, desc: 'عضو فعال في النقابة' },
    { id: 11, name: 'مبتدئ', icon: '🌱', color: '#808080', level: 11, desc: 'عضو جديد في بداية الرحلة' }
];

const defaultMembers = [
    {
        id: 1,
        image: 'https://i.pravatar.cc/150?img=33',
        name: 'Yoichi Isagi',
        rankId: 1,
        rankName: 'الإمبراطور',
        desc: 'الإمبراطور والقائد الأعلى للنقابة - الأسطورة الحية',
        status: 'متصل',
        date: '2024-01-01'
    },
    {
        id: 2,
        image: 'https://i.pravatar.cc/150?img=12',
        name: 'Rin Itoshi',
        rankId: 2,
        rankName: 'نائب الإمبراطور',
        desc: 'المنافس الأقوى - لا يهزم أبداً',
        status: 'متصل',
        date: '2024-01-15'
    },
    {
        id: 3,
        image: 'https://i.pravatar.cc/150?img=68',
        name: 'Meguru Bachira',
        rankId: 7,
        rankName: 'النخبة',
        desc: 'وحش الملعب - يلعب بأسلوب فريد',
        status: 'متصل',
        date: '2024-02-01'
    },
    {
        id: 4,
        image: 'https://i.pravatar.cc/150?img=51',
        name: 'Hyoma Chigiri',
        rankId: 8,
        rankName: 'القائد',
        desc: 'سرعة البرق - أسرع لاعب',
        status: 'مشغول',
        date: '2024-02-15'
    },
    {
        id: 5,
        image: 'https://i.pravatar.cc/150?img=59',
        name: 'Seishiro Nagi',
        rankId: 7,
        rankName: 'النخبة',
        desc: 'عبقري كسول لكن لا يقهر',
        status: 'غير متصل',
        date: '2024-03-01'
    }
];

const defaultNews = [
    {
        id: 1,
        title: '🏆 فوز تاريخي في البطولة الكبرى!',
        content: 'حققت نقابتنا الفوز الكبير في البطولة الكبرى بعد أداء استثنائي من جميع الأعضاء. هذا الفوز يضاف إلى سجلنا المليء بالإنجازات.',
        date: '2024-12-20',
        pinned: true
    },
    {
        id: 2,
        title: '🎉 ترقيات جديدة للأعضاء المميزين',
        content: 'تمت ترقية مجموعة من الأعضاء المميزين تقديراً لجهودهم وإنجازاتهم خلال الفترة الماضية. تهانينا للجميع!',
        date: '2024-12-18',
        pinned: false
    },
    {
        id: 3,
        title: '📢 انضمام أعضاء جدد للنقابة',
        content: 'يسرنا الإعلان عن انضمام أعضاء جدد مميزين لصفوفنا. مرحباً بالجميع في عائلة Blue Lock!',
        date: '2024-12-15',
        pinned: false
    },
    {
        id: 4,
        title: '🔧 تحديثات جديدة على النظام',
        content: 'تم تحديث نظام النقابة بإضافة ميزات جديدة وتحسينات على واجهة المستخدم.',
        date: '2024-12-10',
        pinned: false
    }
];

// === Initialize Application ===
document.addEventListener('DOMContentLoaded', function() {
    initLoadingScreen();
    loadData();
    initParticles();
    initNavigation();
    initHeader();
    initModals();
    initForms();
    initSearchAndFilter();
    initTypingAnimation();
    initStatsCounter();
    initMouseGlow();
    updateLastUpdateTime();
    renderAllContent();
    
    // Hide loading screen after everything is ready
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
    }, 2500);
});

// === Loading Screen ===
function initLoadingScreen() {
    // Loading screen animation is handled by CSS
}

// === Data Management (LocalStorage) ===
function loadData() {
    // Load Members
    const savedMembers = localStorage.getItem('blueLock_members');
    membersData = savedMembers ? JSON.parse(savedMembers) : defaultMembers;
    
    // Load Ranks
    const savedRanks = localStorage.getItem('blueLock_ranks');
    ranksData = savedRanks ? JSON.parse(savedRanks) : defaultRanks;
    
    // Load News
    const savedNews = localStorage.getItem('blueLock_news');
    newsData = savedNews ? JSON.parse(savedNews) : defaultNews;
    
    // Load Settings
    const savedSettings = localStorage.getItem('blueLock_settings');
    settings = savedSettings ? JSON.parse(savedSettings) : getDefaultSettings();
}

function saveData() {
    localStorage.setItem('blueLock_members', JSON.stringify(membersData));
    localStorage.setItem('blueLock_ranks', JSON.stringify(ranksData));
    localStorage.setItem('blueLock_news', JSON.stringify(newsData));
    localStorage.setItem('blueLock_settings', JSON.stringify(settings));
}

function getDefaultSettings() {
    return {
        guildName: '꧁❥❥ 𝐁𝐋𝐔𝐄 𝐋𝐎𝐂𝐊 ❀❀꧂',
        guildDesc: 'نقابة النخبة - فقط الأقوى يستحق العرش',
        primaryColor: '#0B4EFF',
        secondaryColor: '#00D4FF',
        opacity: 80,
        autoMusic: false,
        particles: true,
        hoverEffects: true
    };
}

// === Particles System ===
function initParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(container);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random properties
    const size = Math.random() * 4 + 2;
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 15;
    const opacity = Math.random() * 0.5 + 0.3;
    
    particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${left}%;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
        opacity: ${opacity};
    `;
    
    container.appendChild(particle);
}

// === Navigation System ===
function initNavigation() {
    // Desktop navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const section = link.dataset.section;
            navigateTo(section);
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Mobile navigation
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            const section = link.dataset.section;
            navigateTo(section);
            closeMobileMenu();
            
            mobileNavLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
}

function navigateTo(sectionId) {
    currentSection = sectionId;
    
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(s => s.classList.remove('active'));
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Update nav active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.section === sectionId);
    });
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.section === sectionId);
    });
}

function scrollToSection(sectionId) {
    navigateTo(sectionId);
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const btn = document.querySelector('.mobile-menu-btn');
    menu.classList.toggle('active');
    btn.classList.toggle('active');
}

function closeMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const btn = document.querySelector('.mobile-menu-btn');
    menu.classList.remove('active');
    btn.classList.remove('active');
}

// === Header Effects ===
function initHeader() {
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Login button
    const loginBtn = document.getElementById('login-btn');
    const mobileLoginBtn = document.getElementById('mobile-login-btn');
    
    if (loginBtn) loginBtn.addEventListener('click', openLoginModal);
    if (mobileLoginBtn) mobileLoginBtn.addEventListener('click', openLoginModal);
    
    // Music toggle
    const musicToggle = document.getElementById('music-toggle');
    if (musicToggle) {
        musicToggle.addEventListener('click', toggleMusic);
    }
}

// === Modal System ===
function initModals() {
    // Close modal on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', closeAllModals);
    });
    
    // Close button
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeAllModals);
    });
    
    // Escape key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
    document.body.style.overflow = '';
}

// === Login System ===
function openLoginModal() {
    openModal('login-modal');
    document.getElementById('login-error').classList.remove('show');
}

function initForms() {
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Member form
    const memberForm = document.getElementById('member-form');
    if (memberForm) {
        memberForm.addEventListener('submit', handleMemberSubmit);
        
        // Image preview
        const memberImageInput = document.getElementById('member-image');
        if (memberImageInput) {
            memberImageInput.addEventListener('input', previewMemberImage);
        }
    }
    
    // Rank form
    const rankForm = document.getElementById('rank-form');
    if (rankForm) {
        rankForm.addEventListener('submit', handleRankSubmit);
    }
    
    // News form
    const newsForm = document.getElementById('news-form');
    if (newsForm) {
        newsForm.addEventListener('submit', handleNewsSubmit);
    }
    
    // Settings form
    const settingsForm = document.getElementById('settings-form');
    if (settingsForm) {
        settingsForm.addEventListener('submit', handleSettingsSubmit);
        
        // Opacity slider
        const opacitySlider = document.getElementById('setting-opacity');
        if (opacitySlider) {
            opacitySlider.addEventListener('input', (e) => {
                document.getElementById('opacity-value').textContent = e.target.value;
            });
        }
    }
    
    // Logout button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Sidebar navigation
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            const panel = link.dataset.panel;
            openPanel(panel);
            
            sidebarLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorEl = document.getElementById('login-error');
    
    // Check credentials
    if (username === 'sonic' && password === '123sonic456') {
        // Success
        isLoggedIn = true;
        closeModal('login-modal');
        openAdminPanel();
        showNotification('success', 'تم تسجيل الدخول بنجاح! 🎉');
        document.getElementById('login-form').reset();
    } else {
        // Error
        errorEl.textContent = '❌ اسم المستخدم أو كلمة المرور غير صحيحة';
        errorEl.classList.add('show');
        
        // Shake animation reset
        errorEl.style.animation = 'none';
        setTimeout(() => {
            errorEl.style.animation = 'shake 0.5s ease';
        }, 10);
    }
}

function handleLogout() {
    isLoggedIn = false;
    closeAdminPanel();
    showNotification('info', 'تم تسجيل الخروج بنجاح 👋');
}

// === Admin Panel ===
function openAdminPanel() {
    const panel = document.getElementById('admin-panel');
    panel.classList.add('active');
    document.body.style.overflow = 'hidden';
    updateDashboardStats();
}

function closeAdminPanel() {
    const panel = document.getElementById('admin-panel');
    panel.classList.remove('active');
    document.body.style.overflow = '';
}

function openPanel(panelId) {
    document.querySelectorAll('.panel-content').forEach(p => p.classList.remove('active'));
    const targetPanel = document.getElementById(`panel-${panelId}`);
    if (targetPanel) {
        targetPanel.classList.add('active');
    }
    
    // Refresh data based on panel
    switch(panelId) {
        case 'dashboard':
            updateDashboardStats();
            break;
        case 'manage-members':
            renderMembersTable();
            break;
        case 'manage-ranks':
            renderRanksAdminList();
            break;
        case 'manage-news':
            renderNewsAdminList();
            break;
        case 'settings':
            loadSettings();
            break;
        case 'admin-stats':
            renderAdminStats();
            break;
    }
}

function updateDashboardStats() {
    document.getElementById('dash-members').textContent = membersData.length;
    document.getElementById('dash-news').textContent = newsData.length;
    document.getElementById('dash-ranks').textContent = ranksData.length;
    document.getElementById('dash-online').textContent = membersData.filter(m => m.status === 'متصل').length;
}

// === Member Management ===
function openAddMemberModal(editId = null) {
    const modalTitle = document.getElementById('member-modal-title');
    const form = document.getElementById('member-form');
    const rankSelect = document.getElementById('member-rank');
    
    // Populate rank select
    rankSelect.innerHTML = ranksData.map(rank => 
        `<option value="${rank.id}">${rank.icon} ${rank.name}</option>`
    ).join('');
    
    if (editId) {
        // Edit mode
        const member = membersData.find(m => m.id === editId);
        if (member) {
            modalTitle.textContent = 'تعديل العضو';
            document.getElementById('member-id').value = member.id;
            document.getElementById('member-image').value = member.image;
            document.getElementById('member-name').value = member.name;
            document.getElementById('member-rank').value = member.rankId;
            document.getElementById('member-desc').value = member.desc || '';
            document.getElementById('member-status').value = member.status;
            document.getElementById('member-date').value = member.date;
            previewMemberImage();
        }
    } else {
        // Add mode
        modalTitle.textContent = 'إضافة عضو جديد';
        form.reset();
        document.getElementById('member-id').value = '';
        document.getElementById('member-date').value = new Date().toISOString().split('T')[0];
        document.getElementById('member-image-preview').style.display = 'none';
    }
    
    openModal('add-member-modal');
}

function previewMemberImage() {
    const url = document.getElementById('member-image').value;
    const preview = document.getElementById('member-image-preview');
    
    if (url) {
        preview.innerHTML = `<img src="${url}" alt="Preview">`;
        preview.style.display = 'block';
    } else {
        preview.style.display = 'none';
    }
}

function handleMemberSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('member-id').value;
    const rankId = parseInt(document.getElementById('member-rank').value);
    const rank = ranksData.find(r => r.id === rankId);
    
    const memberData = {
        id: id ? parseInt(id) : Date.now(),
        image: document.getElementById('member-image').value,
        name: document.getElementById('member-name').value,
        rankId: rankId,
        rankName: rank ? rank.name : 'عضو',
        desc: document.getElementById('member-desc').value,
        status: document.getElementById('member-status').value,
        date: document.getElementById('member-date').value
    };
    
    if (id) {
        // Edit existing
        const index = membersData.findIndex(m => m.id === parseInt(id));
        if (index !== -1) {
            membersData[index] = memberData;
        }
        showNotification('success', 'تم تحديث العضو بنجاح ✅');
    } else {
        // Add new
        membersData.push(memberData);
        showNotification('success', 'تمت إضافة العضو بنجاح 🎉');
    }
    
    saveData();
    closeModal('add-member-modal');
    renderMembersGrid();
    renderMembersTable();
    updateDashboardStats();
}

function deleteMember(id) {
    if (confirm('هل أنت متأكد من حذف هذا العضو؟')) {
        membersData = membersData.filter(m => m.id !== id);
        saveData();
        renderMembersGrid();
        renderMembersTable();
        updateDashboardStats();
        showNotification('success', 'تم حذف العضو بنجاح 🗑️');
    }
}

// === Rank Management ===
function openAddRankModal(editId = null) {
    const modalTitle = document.getElementById('rank-modal-title');
    const form = document.getElementById('rank-form');
    
    if (editId) {
        const rank = ranksData.find(r => r.id === editId);
        if (rank) {
            modalTitle.textContent = 'تعديل الرتبة';
            document.getElementById('rank-id').value = rank.id;
            document.getElementById('rank-name').value = rank.name;
            document.getElementById('rank-icon').value = rank.icon;
            document.getElementById('rank-color').value = rank.color;
            document.getElementById('rank-level').value = rank.level;
            document.getElementById('rank-desc').value = rank.desc || '';
        }
    } else {
        modalTitle.textContent = 'إضافة رتبة جديدة';
        form.reset();
        document.getElementById('rank-id').value = '';
    }
    
    openModal('add-rank-modal');
}

function handleRankSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('rank-id').value;
    
    const rankData = {
        id: id ? parseInt(id) : Date.now(),
        name: document.getElementById('rank-name').value,
        icon: document.getElementById('rank-icon').value,
        color: document.getElementById('rank-color').value,
        level: parseInt(document.getElementById('rank-level').value),
        desc: document.getElementById('rank-desc').value
    };
    
    if (id) {
        const index = ranksData.findIndex(r => r.id === parseInt(id));
        if (index !== -1) {
            ranksData[index] = rankData;
        }
        showNotification('success', 'تم تحديث الرتبة بنجاح ✅');
    } else {
        ranksData.push(rankData);
        showNotification('success', 'تمت إضافة الرتبة بنجاح 🎉');
    }
    
    saveData();
    closeModal('add-rank-modal');
    renderRanksContainer();
    renderRanksAdminList();
    populateRankFilter();
    updateDashboardStats();
}

function deleteRank(id) {
    if (confirm('هل أنت متأكد من حذف هذه الرتبة؟')) {
        ranksData = ranksData.filter(r => r.id !== id);
        saveData();
        renderRanksContainer();
        renderRanksAdminList();
        populateRankFilter();
        updateDashboardStats();
        showNotification('success', 'تم حذف الرتبة بنجاح 🗑️');
    }
}

// === News Management ===
function openAddNewsModal(editId = null) {
    const modalTitle = document.getElementById('news-modal-title');
    const form = document.getElementById('news-form');
    
    if (editId) {
        const news = newsData.find(n => n.id === editId);
        if (news) {
            modalTitle.textContent = 'تعديل الخبر';
            document.getElementById('news-id').value = news.id;
            document.getElementById('news-title').value = news.title;
            document.getElementById('news-content').value = news.content;
            document.getElementById('news-date').value = news.date;
            document.getElementById('news-pinned').checked = news.pinned;
        }
    } else {
        modalTitle.textContent = 'إضافة خبر جديد';
        form.reset();
        document.getElementById('news-id').value = '';
        document.getElementById('news-date').value = new Date().toISOString().split('T')[0];
    }
    
    openModal('add-news-modal');
}

function handleNewsSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('news-id').value;
    
    const newsItem = {
        id: id ? parseInt(id) : Date.now(),
        title: document.getElementById('news-title').value,
        content: document.getElementById('news-content').value,
        date: document.getElementById('news-date').value,
        pinned: document.getElementById('news-pinned').checked
    };
    
    if (id) {
        const index = newsData.findIndex(n => n.id === parseInt(id));
        if (index !== -1) {
            newsData[index] = newsItem;
        }
        showNotification('success', 'تم تحديث الخبر بنجاح ✅');
    } else {
        newsData.push(newsItem);
        showNotification('success', 'تمت إضافة الخبر بنجاح 🎉');
    }
    
    saveData();
    closeModal('add-news-modal');
    renderNewsContainer();
    renderNewsAdminList();
    updateDashboardStats();
}

function deleteNews(id) {
    if (confirm('هل أنت متأكد من حذف هذا الخبر؟')) {
        newsData = newsData.filter(n => n.id !== id);
        saveData();
        renderNewsContainer();
        renderNewsAdminList();
        updateDashboardStats();
        showNotification('success', 'تم حذف الخبر بنجاح 🗑️');
    }
}

// === Settings Management ===
function loadSettings() {
    document.getElementById('setting-guild-name').value = settings.guildName;
    document.getElementById('setting-guild-desc').value = settings.guildDesc;
    document.getElementById('setting-primary-color').value = settings.primaryColor;
    document.getElementById('setting-secondary-color').value = settings.secondaryColor;
    document.getElementById('setting-opacity').value = settings.opacity;
    document.getElementById('opacity-value').textContent = settings.opacity;
    document.getElementById('setting-auto-music').checked = settings.autoMusic;
    document.getElementById('setting-particles').checked = settings.particles;
    document.getElementById('setting-hover-effects').checked = settings.hoverEffects;
}

function handleSettingsSubmit(e) {
    e.preventDefault();
    
    settings.guildName = document.getElementById('setting-guild-name').value;
    settings.guildDesc = document.getElementById('setting-guild-desc').value;
    settings.primaryColor = document.getElementById('setting-primary-color').value;
    settings.secondaryColor = document.getElementById('setting-secondary-color').value;
    settings.opacity = parseInt(document.getElementById('setting-opacity').value);
    settings.autoMusic = document.getElementById('setting-auto-music').checked;
    settings.particles = document.getElementById('setting-particles').checked;
    settings.hoverEffects = document.getElementById('setting-hover-effects').checked;
    
    saveData();
    applySettings();
    showNotification('success', 'تم حفظ الإعدادات بنجاح 💾');
}

function applySettings() {
    // Apply colors
    document.documentElement.style.setProperty('--primary', settings.primaryColor);
    document.documentElement.style.setProperty('--secondary', settings.secondaryColor);
    
    // Particles visibility
    const particlesContainer = document.getElementById('particles-container');
    if (particlesContainer) {
        particlesContainer.style.display = settings.particles ? 'block' : 'none';
    }
}

// === Search and Filter ===
function initSearchAndFilter() {
    const searchInput = document.getElementById('member-search');
    const filterSelect = document.getElementById('rank-filter');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterMembers);
    }
    
    if (filterSelect) {
        filterSelect.addEventListener('change', filterMembers);
    }
    
    populateRankFilter();
}

function populateRankFilter() {
    const filterSelect = document.getElementById('rank-filter');
    if (filterSelect) {
        filterSelect.innerHTML = '<option value="all">جميع الرتب</option>' + 
            ranksData.map(rank => 
                `<option value="${rank.id}">${rank.icon} ${rank.name}</option>`
            ).join('');
    }
    
    // Also update member form rank select if it exists
    const memberRankSelect = document.getElementById('member-rank');
    if (memberRankSelect) {
        memberRankSelect.innerHTML = ranksData.map(rank => 
            `<option value="${rank.id}">${rank.icon} ${rank.name}</option>`
        ).join('');
    }
}

function filterMembers() {
    const searchTerm = document.getElementById('member-search')?.value.toLowerCase() || '';
    const rankFilter = document.getElementById('rank-filter')?.value || 'all';
    
    let filtered = membersData.filter(member => {
        const matchesSearch = member.name.toLowerCase().includes(searchTerm) ||
                             (member.desc && member.desc.toLowerCase().includes(searchTerm));
        const matchesRank = rankFilter === 'all' || member.rankId == rankFilter;
        return matchesSearch && matchesRank;
    });
    
    renderMembersGrid(filtered);
}

// === Render Functions ===
function renderAllContent() {
    renderMembersGrid();
    renderRanksContainer();
    renderNewsContainer();
    populateRankFilter();
}

function renderMembersGrid(members = membersData) {
    const grid = document.getElementById('members-grid');
    if (!grid) return;
    
    if (members.length === 0) {
        grid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1; text-align: center; padding: 60px;">
                <div style="font-size: 4rem; margin-bottom: 20px;">👥</div>
                <h3 style="color: var(--text-primary); margin-bottom: 10px;">لا يوجد أعضاء</h3>
                <p style="color: var(--text-secondary);">قم بإضافة أعضاء جدد من لوحة التحكم</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = members.map((member, index) => {
        const rank = ranksData.find(r => r.id === member.rankId);
        const rankColor = rank ? rank.color : '#1E90FF';
        const statusClass = member.status === 'متصل' ? 'status-online' : 
                           member.status === 'مشغول' ? 'status-busy' : 'status-offline';
        const statusIcon = member.status === 'متصل' ? '🟢' : 
                          member.status === 'مشغول' ? '🟡' : '⚫';
        
        return `
            <div class="member-card" style="--card-color: ${rankColor}; animation-delay: ${index * 0.1}s;">
                <div class="member-image">
                    <img src="${member.image}" alt="${member.name}" onerror="this.src='https://via.placeholder.com/100x100/1a1a2e/0B4EFF?text=${encodeURIComponent(member.name.charAt(0))}'">
                </div>
                <div class="member-info">
                    <h3 class="member-name">${member.name}</h3>
                    <span class="member-rank" style="--card-color: ${rankColor};">
                        ${rank ? rank.icon : '👤'} ${member.rankName}
                    </span>
                    <p class="member-desc">${member.desc || 'لا يوجد وصف'}</p>
                    <span class="member-status ${statusClass}">
                        ${statusIcon} ${member.status}
                    </span>
                    <p class="member-date">📅 انضم: ${formatDate(member.date)}</p>
                </div>
            </div>
        `;
    }).join('');
}

function renderMembersTable() {
    const tbody = document.getElementById('members-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = membersData.map(member => {
        const rank = ranksData.find(r => r.id === member.rankId);
        return `
            <tr>
                <td><img src="${member.image}" alt="${member.name}"></td>
                <td>${member.name}</td>
                <td>${rank ? `${rank.icon} ${rank.name}` : member.rankName}</td>
                <td>${member.status}</td>
                <td>${formatDate(member.date)}</td>
                <td class="table-actions">
                    <button class="table-btn btn-edit" onclick="openAddMemberModal(${member.id})">تعديل</button>
                    <button class="table-btn btn-delete" onclick="deleteMember(${member.id})">حذف</button>
                </td>
            </tr>
        `;
    }).join('');
}

function renderRanksContainer() {
    const container = document.getElementById('ranks-container');
    if (!container) return;
    
    container.innerHTML = ranksData.sort((a, b) => a.level - b.level).map(rank => {
        const memberCount = membersData.filter(m => m.rankId === rank.id).length;
        return `
            <div class="rank-card" style="--rank-color: ${rank.color};">
                <div class="rank-header">
                    <span class="rank-icon">${rank.icon}</span>
                    <div>
                        <h3 class="rank-name" style="--rank-color: ${rank.color};">${rank.name}</h3>
                        <span class="rank-level">المستوى ${rank.level}</span>
                    </div>
                </div>
                <p class="rank-desc">${rank.desc || 'لا يوجد وصف لهذه الرتبة'}</p>
                <div class="rank-members-count">
                    👥 عدد الأعضاء: ${memberCount}
                </div>
            </div>
        `;
    }).join('');
}

function renderRanksAdminList() {
    const list = document.getElementById('ranks-admin-list');
    if (!list) return;
    
    list.innerHTML = ranksData.map(rank => `
        <div class="admin-list-item">
            <div class="list-item-info">
                <span class="list-item-icon">${rank.icon}</span>
                <div>
                    <div class="list-item-name" style="color: ${rank.color};">${rank.name}</div>
                    <div class="list-item-desc">المستوى ${rank.level} - ${membersData.filter(m => m.rankId === rank.id).length} عضو</div>
                </div>
            </div>
            <div class="list-item-actions">
                <button class="table-btn btn-edit" onclick="openAddRankModal(${rank.id})">تعديل</button>
                <button class="table-btn btn-delete" onclick="deleteRank(${rank.id})">حذف</button>
            </div>
        </div>
    `).join('');
}

function renderNewsContainer() {
    const container = document.getElementById('news-container');
    if (!container) return;
    
    // Sort: pinned first, then by date
    const sortedNews = [...newsData].sort((a, b) => {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
        return new Date(b.date) - new Date(a.date);
    });
    
    if (sortedNews.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1; text-align: center; padding: 60px;">
                <div style="font-size: 4rem; margin-bottom: 20px;">📰</div>
                <h3 style="color: var(--text-primary); margin-bottom: 10px;">لا توجد أخبار</h3>
                <p style="color: var(--text-secondary);">قم بإضافة أخبار جديدة من لوحة التحكم</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = sortedNews.map(news => `
        <div class="news-card ${news.pinned ? 'pinned' : ''}">
            <div class="news-date">📅 ${formatDate(news.date)}</div>
            <h3 class="news-title">${news.title}</h3>
            <p class="news-content">${news.content}</p>
        </div>
    `).join('');
}

function renderNewsAdminList() {
    const list = document.getElementById('news-admin-list');
    if (!list) return;
    
    list.innerHTML = newsData.map(news => `
        <div class="admin-list-item">
            <div class="list-item-info">
                <span class="list-item-icon">${news.pinned ? '📌' : '📰'}</span>
                <div>
                    <div class="list-item-name">${news.title}</div>
                    <div class="list-item-desc">${formatDate(news.date)}${news.pinned ? ' - مثبت' : ''}</div>
                </div>
            </div>
            <div class="list-item-actions">
                <button class="table-btn btn-edit" onclick="openAddNewsModal(${news.id})">تعديل</button>
                <button class="table-btn btn-delete" onclick="deleteNews(${news.id})">حذف</button>
            </div>
        </div>
    `).join('');
}

function renderAdminStats() {
    const chartContainer = document.getElementById('rank-distribution-chart');
    const activityList = document.getElementById('activity-list');
    
    if (chartContainer) {
        // Create a simple bar chart representation
        const distribution = ranksData.map(rank => ({
            name: rank.name,
            icon: rank.icon,
            count: membersData.filter(m => m.rankId === rank.id).length,
            color: rank.color
        })).sort((a, b) => b.count - a.count);
        
        const maxCount = Math.max(...distribution.map(d => d.count), 1);
        
        chartContainer.innerHTML = distribution.map(item => `
            <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 12px;">
                <span style="min-width: 120px; font-weight: 600;">${item.icon} ${item.name}</span>
                <div style="flex: 1; height: 25px; background: rgba(255,255,255,0.1); border-radius: 5px; overflow: hidden;">
                    <div style="width: ${(item.count / maxCount) * 100}%; height: 100%; background: linear-gradient(90deg, ${item.color}, ${item.color}88); border-radius: 5px; transition: width 0.5s ease;"></div>
                </div>
                <span style="min-width: 30px; font-weight: 700; color: ${item.color};">${item.count}</span>
            </div>
        `).join('');
    }
    
    if (activityList) {
        const activities = [
            { text: `إجمالي الأعضاء: ${membersData.length}`, type: 'online' },
            { text: `المتصلين الآن: ${membersData.filter(m => m.status === 'متصل').length}`, type: 'online' },
            { text: `آخر أخبار: ${newsData.length > 0 ? newsData[0].title.substring(0, 30) + '...' : 'لا يوجد'}`, type: 'busy' },
            { text: `إجمالي الرتب: ${ranksData.length}`, type: 'offline' }
        ];
        
        activityList.innerHTML = activities.map(act => `
            <div class="activity-item">
                <div class="activity-dot" style="background: ${act.type === 'online' ? '#00ff88' : act.type === 'busy' ? '#ffaa00' : '#666'};"></div>
                <span class="activity-text">${act.text}</span>
            </div>
        `).join('');
    }
}

// === Typing Animation ===
function initTypingAnimation() {
    const typingElement = document.querySelector('.typing-animation');
    if (!typingElement) return;
    
    const texts = [
        'فقط الأقوى يستحق العرش.',
        'كن الأفضل أو لا تكن شيئاً.',
 'الطموح لا حدود له.',
        'النجاح يبدأ بخطوة واحدة.'
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 50 : 100;
        
        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }
        
        setTimeout(type, typeSpeed);
    }
    
    type();
}

// === Stats Counter Animation ===
function initStatsCounter() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// === Mouse Glow Effect ===
function initMouseGlow() {
    const glow = document.createElement('div');
    glow.className = 'mouse-glow';
    document.body.appendChild(glow);
    
    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });
}

// === Music Control ===
function toggleMusic() {
    const btn = document.getElementById('music-toggle');
    const audio = document.getElementById('bg-music');
    
    if (btn.classList.contains('playing')) {
        btn.classList.remove('playing');
        audio.pause();
        showNotification('info', 'تم إيقاف الموسيقى 🔇');
    } else {
        btn.classList.add('playing');
        // Note: Add actual audio source in production
        // audio.play();
        showNotification('info', 'الموسيقى تعمل الآن 🎵');
    }
}

// === Notification System ===
function showNotification(type, message) {
    const container = document.getElementById('notification-container');
    
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️'
    };
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span class="notif-icon">${icons[type]}</span>
        <span class="notif-message">${message}</span>
        <button class="notif-close">&times;</button>
    `;
    
    container.appendChild(notification);
    
    // Close button handler
    notification.querySelector('.notif-close').addEventListener('click', () => {
        hideNotification(notification);
    });
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        hideNotification(notification);
    }, 4000);
}

function hideNotification(notification) {
    notification.classList.add('hide');
    setTimeout(() => {
        notification.remove();
    }, 300);
}

// === Utility Functions ===
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ar-SA', options);
}

function updateLastUpdateTime() {
    const now = new Date();
    const options = { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' };
    const timeStr = now.toLocaleDateString('ar-SA', options);
    const timeElement = document.getElementById('update-time');
    if (timeElement) {
        timeElement.textContent = timeStr;
    }
}

// === Ripple Effect for Buttons ===
document.addEventListener('click', function(e) {
    const button = e.target.closest('.btn-hero, .btn-glass, .btn-submit, .action-btn');
    if (!button) return;
    
    const ripple = document.createElement('span');
    ripple.style.cssText = `
        position: absolute;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple-effect 0.6s linear;
        pointer-events: none;
    `;
    
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
});

// Add ripple keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple-effect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// === Smooth Page Transitions ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// === Console Welcome Message ===
console.log('%c ⚡ BLUE LOCK GUILD ⚡ ', 'background: linear-gradient(135deg, #0B4EFF, #00D4FF); color: white; font-size: 20px; padding: 10px 20px; border-radius: 5px; font-weight: bold;');
console.log('%c فقط الأقوى يستحق العرش ', 'color: #00D4FF; font-size: 14px;');
console.log('%c Developed with ❤️ ', 'color: #888; font-size: 12px;');
