/* ============================================
   BLUE LOCK GUILD - Premium Arabic Website
   Complete JavaScript - Updated Version
   ============================================ */

// === Global Variables ===
let isLoggedIn = false;
let currentSection = 'home';
let membersData = [];
let ranksData = [];
let newsData = [];
let settings = {};

// === Default Data - EMPTY (Admin will add data) ===
const defaultRanks = [];

const defaultMembers = [];

const defaultNews = [];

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
    initMouseGlow();
    updateLastUpdateTime();
    
    // Render all content (will show empty states)
    renderAllContent();
    updateAllStats();
    
    // Hide loading screen after everything is ready
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
    }, 2200);
});

// === Loading Screen ===
function initLoadingScreen() {
    // Handled by CSS animation
}

// === Data Management (LocalStorage) ===
function loadData() {
    try {
        // Load Members - default to empty array
        const savedMembers = localStorage.getItem('blueLock_members');
        membersData = savedMembers ? JSON.parse(savedMembers) : [...defaultMembers];
        
        // Load Ranks - default to empty array  
        const savedRanks = localStorage.getItem('blueLock_ranks');
        ranksData = savedRanks ? JSON.parse(savedRanks) : [...defaultRanks];
        
        // Load News - default to empty array
        const savedNews = localStorage.getItem('blueLock_news');
        newsData = savedNews ? JSON.parse(savedNews) : [...defaultNews];
        
        // Load Settings
        const savedSettings = localStorage.getItem('blueLock_settings');
        settings = savedSettings ? JSON.parse(savedSettings) : getDefaultSettings();
        
        // Apply loaded settings to UI
        applySettingsToUI();
    } catch (e) {
        console.error('Error loading data:', e);
        membersData = [];
        ranksData = [];
        newsData = [];
        settings = getDefaultSettings();
    }
}

function saveData() {
    try {
        localStorage.setItem('blueLock_members', JSON.stringify(membersData));
        localStorage.setItem('blueLock_ranks', JSON.stringify(ranksData));
        localStorage.setItem('blueLock_news', JSON.stringify(newsData));
        localStorage.setItem('blueLock_settings', JSON.stringify(settings));
    } catch (e) {
        console.error('Error saving data:', e);
        showNotification('error', 'حدث خطأ في حفظ البيانات');
    }
}

function getDefaultSettings() {
    return {
        guildName: 'BLUE LOCK',
        guildDesc: 'انضم إلينا في رحلة نحو القمة، حيث يصنع الأبطال أساطيرهم ويحققون المجد.',
        guildStory: 'نقابة BLUE LOCK هي تجمع للأبطال الطموحين الذين يسعون لتحقيق التميز والتفوق. انطلقت رحلتنا من شغف واحد وهو بناء مجتمع قوي ومتماسك يجمع بين المهارة والإخلاص.',
        primaryColor: '#0B4EFF',
        secondaryColor: '#00D4FF',
        year: 2024,
        leadersCount: 0,
        particles: true,
        hoverEffects: true
    };
}

function applySettingsToUI() {
    // Update guild name in various places
    if (settings.guildName) {
        const elements = document.querySelectorAll('#about-guild-name, #footer-guild-name');
        elements.forEach(el => {
            if (el) el.textContent = settings.guildName;
        });
    }
    
    // Update description
    if (settings.guildDesc) {
        const descEl = document.getElementById('guild-desc-text');
        if (descEl) descEl.textContent = settings.guildDesc;
    }
    
    // Update story
    if (settings.guildStory) {
        const storyEl = document.getElementById('about-story-text');
        if (storyEl) storyEl.textContent = settings.guildStory;
    }
    
    // Update year
    if (settings.year) {
        const yearEl = document.getElementById('about-year');
        if (yearEl) yearEl.textContent = settings.year;
    }
    
    // Apply colors if set
    if (settings.primaryColor) {
        document.documentElement.style.setProperty('--primary', settings.primaryColor);
    }
    if (settings.secondaryColor) {
        document.documentElement.style.setProperty('--secondary', settings.secondaryColor);
    }
}

// === Particles System ===
function initParticles() {
    const container = document.getElementById('particles-container');
    if (!container || !settings.particles) return;
    
    // Clear existing particles
    container.innerHTML = '';
    
    const particleCount = window.innerWidth < 600 ? 20 : 40;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(container);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const size = Math.random() * 3 + 1.5;
    const left = Math.random() * 100;
    const duration = Math.random() * 12 + 8;
    const delay = Math.random() * 12;
    const opacity = Math.random() * 0.4 + 0.2;
    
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
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            closeMobileMenu();
        });
    });
    
    // Mobile navigation
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            const section = link.dataset.section;
            navigateTo(section);
            mobileNavLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            closeMobileMenu();
        });
    });
    
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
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
    
    // Scroll to top smoothly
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
    const btn = document.getElementById('mobile-menu-btn');
    if (menu && btn) {
        menu.classList.toggle('active');
        btn.classList.toggle('active');
    }
}

function closeMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const btn = document.getElementById('mobile-menu-btn');
    if (menu) menu.classList.remove('active');
    if (btn) btn.classList.remove('active');
}

// === Header Effects ===
function initHeader() {
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }, { passive: true });
    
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
    const errorEl = document.getElementById('login-error');
    if (errorEl) errorEl.classList.remove('show');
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
        
        const opacitySlider = document.getElementById('setting-opacity');
        if (opacitySlider) {
            opacitySlider.addEventListener('input', (e) => {
                const valDisplay = document.getElementById('opacity-value');
                if (valDisplay) valDisplay.textContent = e.target.value;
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
            
            // Close sidebar on mobile
            if (window.innerWidth < 1024) {
                closeSidebar();
            }
        });
    });
    
    // Sidebar toggle (mobile)
    const sidebarToggle = document.getElementById('sidebar-toggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }
    
    // Sidebar close button
    const sidebarClose = document.getElementById('sidebar-close');
    if (sidebarClose) {
        sidebarClose.addEventListener('click', closeSidebar);
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorEl = document.getElementById('login-error');
    
    // Check credentials
    if (username === 'sonic' && password === '123sonic456') {
        isLoggedIn = true;
        closeModal('login-modal');
        openAdminPanel();
        showNotification('success', 'تم تسجيل الدخول بنجاح! 🎉');
        document.getElementById('login-form').reset();
    } else {
        // Error
        if (errorEl) {
            errorEl.textContent = '❌ اسم المستخدم أو كلمة المرور غير صحيحة';
            errorEl.classList.add('show');
            
            // Reset animation
            errorEl.style.animation = 'none';
            void errorEl.offsetWidth; // Trigger reflow
            errorEl.style.animation = 'shake 0.5s ease';
        }
    }
}

function handleLogout() {
    isLoggedIn = false;
    closeAdminPanel();
    showNotification('info', 'تم تسجيل الخروج 👋');
}

// === Admin Panel ===
function openAdminPanel() {
    const panel = document.getElementById('admin-panel');
    if (panel) {
        panel.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Open sidebar on desktop
        if (window.innerWidth >= 1024) {
            const sidebar = document.getElementById('admin-sidebar');
            if (sidebar) sidebar.classList.add('open');
        }
        
        updateDashboardStats();
    }
}

function closeAdminPanel() {
    const panel = document.getElementById('admin-panel');
    if (panel) {
        panel.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function toggleSidebar() {
    const sidebar = document.getElementById('admin-sidebar');
    if (sidebar) {
        sidebar.classList.toggle('open');
    }
}

function closeSidebar() {
    const sidebar = document.getElementById('admin-sidebar');
    if (sidebar) {
        sidebar.classList.remove('open');
    }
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
    // Update dashboard numbers based on actual data
    const dashMembers = document.getElementById('dash-members');
    const dashNews = document.getElementById('dash-news');
    const dashRanks = document.getElementById('dash-ranks');
    const dashOnline = document.getElementById('dash-online');
    
    if (dashMembers) dashMembers.textContent = membersData.length;
    if (dashNews) dashNews.textContent = newsData.length;
    if (dashRanks) dashRanks.textContent = ranksData.length;
    if (dashOnline) dashOnline.textContent = membersData.filter(m => m.status === 'متصل').length;
}

// === Update All Stats (for main page) ===
function updateAllStats() {
    // Main page stats
    const statMembers = document.getElementById('stat-members');
    const statLeaders = document.getElementById('stat-leaders');
    const statRanks = document.getElementById('stat-ranks');
    const statNews = document.getElementById('stat-news');
    
    if (statMembers) statMembers.textContent = membersData.length;
    if (statLeaders) statLeaders.textContent = settings.leadersCount || 0;
    if (statRanks) statRanks.textContent = ranksData.length;
    if (statNews) statNews.textContent = newsData.length;
    
    // Update data-target attributes for counter animation
    if (statMembers) statMembers.setAttribute('data-target', membersData.length);
    if (statLeaders) statLeaders.setAttribute('data-target', settings.leadersCount || 0);
    if (statRanks) statRanks.setAttribute('data-target', ranksData.length);
    if (statNews) statNews.setAttribute('data-target', newsData.length);
}

// === Member Management ===
function openAddMemberModal(editId = null) {
    const modalTitle = document.getElementById('member-modal-title');
    const form = document.getElementById('member-form');
    const rankSelect = document.getElementById('member-rank');
    
    // Populate rank select with existing ranks
    if (rankSelect && ranksData.length > 0) {
        rankSelect.innerHTML = '<option value="">اختر الرتبة</option>' + 
            ranksData.map(rank => 
                `<option value="${rank.id}">${rank.icon} ${rank.name}</option>`
            ).join('');
    } else if (rankSelect) {
        rankSelect.innerHTML = '<option value="">لا توجد رتب - أضف رتبة أولاً</option>';
    }
    
    if (editId) {
        // Edit mode
        const member = membersData.find(m => m.id === editId);
        if (member) {
            if (modalTitle) modalTitle.textContent = 'تعديل العضو';
            document.getElementById('member-id').value = member.id;
            document.getElementById('member-image').value = member.image || '';
            document.getElementById('member-name').value = member.name || '';
            if (rankSelect) rankSelect.value = member.rankId || '';
            document.getElementById('member-desc').value = member.desc || '';
            document.getElementById('member-status').value = member.status || 'متصل';
            document.getElementById('member-date').value = member.date || '';
            previewMemberImage();
        }
    } else {
        // Add mode
        if (modalTitle) modalTitle.textContent = 'إضافة عضو جديد';
        form.reset();
        document.getElementById('member-id').value = '';
        document.getElementById('member-date').value = new Date().toISOString().split('T')[0];
        const preview = document.getElementById('member-image-preview');
        if (preview) preview.style.display = 'none';
    }
    
    openModal('add-member-modal');
}

function previewMemberImage() {
    const url = document.getElementById('member-image')?.value;
    const preview = document.getElementById('member-image-preview');
    
    if (preview) {
        if (url) {
            preview.innerHTML = `<img src="${url}" alt="Preview" onerror="this.parentElement.style.display='none'">`;
            preview.style.display = 'block';
        } else {
            preview.style.display = 'none';
        }
    }
}

function handleMemberSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('member-id')?.value;
    const rankId = parseInt(document.getElementById('member-rank')?.value);
    const rank = ranksData.find(r => r.id === rankId);
    
    if (!rankId || !rank) {
        showNotification('error', 'يرجى اختيار رتبة صالحة');
        return;
    }
    
    const memberData = {
        id: id ? parseInt(id) : Date.now(),
        image: document.getElementById('member-image')?.value || '',
        name: document.getElementById('member-name')?.value?.trim(),
        rankId: rankId,
        rankName: rank.name,
        desc: document.getElementById('member-desc')?.value?.trim(),
        status: document.getElementById('member-status')?.value || 'متصل',
        date: document.getElementById('member-date')?.value || new Date().toISOString().split('T')[0]
    };
    
    if (!memberData.name) {
        showNotification('error', 'يرجى إدخال اسم العضو');
        return;
    }
    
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
    renderAllContent();
    updateAllStats();
    
    // If admin panel is open, update it too
    if (isLoggedIn) {
        updateDashboardStats();
        renderMembersTable();
    }
}

function deleteMember(id) {
    if (confirm('هل أنت متأكد من حذف هذا العضو؟')) {
        membersData = membersData.filter(m => m.id !== id);
        saveData();
        renderAllContent();
        updateAllStats();
        
        if (isLoggedIn) {
            updateDashboardStats();
            renderMembersTable();
        }
        
        showNotification('success', 'تم حذف العضو 🗑️');
    }
}

// === Rank Management ===
function openAddRankModal(editId = null) {
    const modalTitle = document.getElementById('rank-modal-title');
    const form = document.getElementById('rank-form');
    
    if (editId) {
        const rank = ranksData.find(r => r.id === editId);
        if (rank) {
            if (modalTitle) modalTitle.textContent = 'تعديل الرتبة';
            document.getElementById('rank-id').value = rank.id;
            document.getElementById('rank-name').value = rank.name || '';
            document.getElementById('rank-icon').value = rank.icon || '👑';
            document.getElementById('rank-color').value = rank.color || '#0B4EFF';
            document.getElementById('rank-level').value = rank.level || 1;
            document.getElementById('rank-desc').value = rank.desc || '';
        }
    } else {
        if (modalTitle) modalTitle.textContent = 'إضافة رتبة جديدة';
        form.reset();
        document.getElementById('rank-id').value = '';
        document.getElementById('rank-color').value = '#0B4EFF';
        document.getElementById('rank-level').value = ranksData.length + 1;
    }
    
    openModal('add-rank-modal');
}

function handleRankSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('rank-id')?.value;
    const name = document.getElementById('rank-name')?.value?.trim();
    
    if (!name) {
        showNotification('error', 'يرجى إدخال اسم الرتبة');
        return;
    }
    
    const rankData = {
        id: id ? parseInt(id) : Date.now(),
        name: name,
        icon: document.getElementById('rank-icon')?.value || '👑',
        color: document.getElementById('rank-color')?.value || '#0B4EFF',
        level: parseInt(document.getElementById('rank-level')?.value) || 1,
        desc: document.getElementById('rank-desc')?.value?.trim()
    };
    
    if (id) {
        const index = ranksData.findIndex(r => r.id === parseInt(id));
        if (index !== -1) {
            ranksData[index] = rankData;
        }
        showNotification('success', 'تم تحديث الرتبة ✅');
    } else {
        ranksData.push(rankData);
        showNotification('success', 'تمت إضافة الرتبة 🎉');
    }
    
    saveData();
    closeModal('add-rank-modal');
    renderAllContent();
    updateAllStats();
    populateRankFilter();
    
    if (isLoggedIn) {
        updateDashboardStats();
        renderRanksAdminList();
    }
}

function deleteRank(id) {
    // Check if there are members with this rank
    const membersWithRank = membersData.filter(m => m.rankId === id);
    if (membersWithRank.length > 0) {
        if (!confirm(`هذه الرتبة تحتوي على ${membersWithRank.length} عضو. هل تريد حذفها anyway؟`)) {
            return;
        }
    }
    
    if (confirm('هل أنت متأكد من حذف هذه الرتبة؟')) {
        ranksData = ranksData.filter(r => r.id !== id);
        saveData();
        renderAllContent();
        updateAllStats();
        populateRankFilter();
        
        if (isLoggedIn) {
            updateDashboardStats();
            renderRanksAdminList();
        }
        
        showNotification('success', 'تم حذف الرتبة 🗑️');
    }
}

// === News Management ===
function openAddNewsModal(editId = null) {
    const modalTitle = document.getElementById('news-modal-title');
    const form = document.getElementById('news-form');
    
    if (editId) {
        const news = newsData.find(n => n.id === editId);
        if (news) {
            if (modalTitle) modalTitle.textContent = 'تعديل الخبر';
            document.getElementById('news-id').value = news.id;
            document.getElementById('news-title').value = news.title || '';
            document.getElementById('news-content').value = news.content || '';
            document.getElementById('news-date').value = news.date || '';
            document.getElementById('news-pinned').checked = news.pinned || false;
        }
    } else {
        if (modalTitle) modalTitle.textContent = 'إضافة خبر جديد';
        form.reset();
        document.getElementById('news-id').value = '';
        document.getElementById('news-date').value = new Date().toISOString().split('T')[0];
    }
    
    openModal('add-news-modal');
}

function handleNewsSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('news-id')?.value;
    const title = document.getElementById('news-title')?.value?.trim();
    const content = document.getElementById('news-content')?.value?.trim();
    
    if (!title) {
        showNotification('error', 'يرجى إدخال عنوان الخبر');
        return;
    }
    
    if (!content) {
        showNotification('error', 'يرجى إدخال محتوى الخبر');
        return;
    }
    
    const newsItem = {
        id: id ? parseInt(id) : Date.now(),
        title: title,
        content: content,
        date: document.getElementById('news-date')?.value || new Date().toISOString().split('T')[0],
        pinned: document.getElementById('news-pinned')?.checked || false
    };
    
    if (id) {
        const index = newsData.findIndex(n => n.id === parseInt(id));
        if (index !== -1) {
            newsData[index] = newsItem;
        }
        showNotification('success', 'تم تحديث الخبر ✅');
    } else {
        newsData.push(newsItem);
        showNotification('success', 'تمت إضافة الخبر 🎉');
    }
    
    saveData();
    closeModal('add-news-modal');
    renderAllContent();
    updateAllStats();
    
    if (isLoggedIn) {
        updateDashboardStats();
        renderNewsAdminList();
    }
}

function deleteNews(id) {
    if (confirm('هل أنت متأكد من حذف هذا الخبر؟')) {
        newsData = newsData.filter(n => n.id !== id);
        saveData();
        renderAllContent();
        updateAllStats();
        
        if (isLoggedIn) {
            updateDashboardStats();
            renderNewsAdminList();
        }
        
        showNotification('success', 'تم حذف الخبر 🗑️');
    }
}

// === Settings Management ===
function loadSettings() {
    if (document.getElementById('setting-guild-name')) 
        document.getElementById('setting-guild-name').value = settings.guildName || 'BLUE LOCK';
    if (document.getElementById('setting-guild-desc')) 
        document.getElementById('setting-guild-desc').value = settings.guildDesc || '';
    if (document.getElementById('setting-guild-story')) 
        document.getElementById('setting-guild-story').value = settings.guildStory || '';
    if (document.getElementById('setting-year')) 
        document.getElementById('setting-year').value = settings.year || 2024;
    if (document.getElementById('setting-leaders')) 
        document.getElementById('setting-leaders').value = settings.leadersCount || 0;
    if (document.getElementById('setting-primary-color')) 
        document.getElementById('setting-primary-color').value = settings.primaryColor || '#0B4EFF';
    if (document.getElementById('setting-secondary-color')) 
        document.getElementById('setting-secondary-color').value = settings.secondaryColor || '#00D4FF';
    if (document.getElementById('setting-particles')) 
        document.getElementById('setting-particles').checked = settings.particles !== false;
    if (document.getElementById('setting-hover-effects')) 
        document.getElementById('setting-hover-effects').checked = settings.hoverEffects !== false;
}

function handleSettingsSubmit(e) {
    e.preventDefault();
    
    settings.guildName = document.getElementById('setting-guild-name')?.value?.trim() || 'BLUE LOCK';
    settings.guildDesc = document.getElementById('setting-guild-desc')?.value?.trim() || '';
    settings.guildStory = document.getElementById('setting-guild-story')?.value?.trim() || '';
    settings.year = parseInt(document.getElementById('setting-year')?.value) || 2024;
    settings.leadersCount = parseInt(document.getElementById('setting-leaders')?.value) || 0;
    settings.primaryColor = document.getElementById('setting-primary-color')?.value || '#0B4EFF';
    settings.secondaryColor = document.getElementById('setting-secondary-color')?.value || '#00D4FF';
    settings.particles = document.getElementById('setting-particles')?.checked !== false;
    settings.hoverEffects = document.getElementById('setting-hover-effects')?.checked !== false;
    
    saveData();
    applySettingsToUI();
    updateAllStats();
    initParticles(); // Reinitialize particles based on setting
    
    showNotification('success', 'تم حفظ الإعدادات 💾');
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
}

function filterMembers() {
    const searchTerm = document.getElementById('member-search')?.value?.toLowerCase() || '';
    const rankFilter = document.getElementById('rank-filter')?.value || 'all';
    
    let filtered = membersData.filter(member => {
        const matchesSearch = member.name?.toLowerCase().includes(searchTerm) ||
                             member.desc?.toLowerCase().includes(searchTerm);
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
    checkEmptyStates();
}

function checkEmptyStates() {
    // Members empty state
    const membersGrid = document.getElementById('members-grid');
    const membersEmpty = document.getElementById('members-empty');
    if (membersEmpty) {
        membersEmpty.style.display = membersData.length === 0 ? 'block' : 'none';
    }
    if (membersGrid) {
        membersGrid.style.display = membersData.length === 0 ? 'none' : 'grid';
    }
    
    // Ranks empty state
    const ranksContainer = document.getElementById('ranks-container');
    const ranksEmpty = document.getElementById('ranks-empty');
    if (ranksEmpty) {
        ranksEmpty.style.display = ranksData.length === 0 ? 'block' : 'none';
    }
    if (ranksContainer) {
        ranksContainer.style.display = ranksData.length === 0 ? 'none' : 'flex';
    }
    
    // News empty state
    const newsContainer = document.getElementById('news-container');
    const newsEmpty = document.getElementById('news-empty');
    if (newsEmpty) {
        newsEmpty.style.display = newsData.length === 0 ? 'block' : 'none';
    }
    if (newsContainer) {
        newsContainer.style.display = newsData.length === 0 ? 'none' : 'flex';
    }
}

function renderMembersGrid(members = membersData) {
    const grid = document.getElementById('members-grid');
    if (!grid) return;
    
    if (members.length === 0) {
        grid.innerHTML = '';
        return;
    }
    
    grid.innerHTML = members.map((member, index) => {
        const rank = ranksData.find(r => r.id === member.rankId);
        const rankColor = rank?.color || '#1E90FF';
        const statusClass = member.status === 'متصل' ? 'status-online' : 
                           member.status === 'مشغول' ? 'status-busy' : 'status-offline';
        const statusIcon = member.status === 'متصل' ? '🟢' : 
                          member.status === 'مشغول' ? '🟡' : '⚫';
        
        return `
            <div class="member-card" style="--card-color: ${rankColor}; animation-delay: ${index * 0.08}s;">
                <div class="member-image">
                    <img src="${member.image || `https://via.placeholder.com/75x75/1a1a2e/${encodeURIComponent(rankColor.replace('#',''))}?text=${encodeURIComponent(member.name?.charAt(0) || '?')}`}" 
                         alt="${member.name}"
                         onerror="this.src='https://via.placeholder.com/75x75/1a1a2e/0B4EFF?text=?'">
                </div>
                <div class="member-info">
                    <h3 class="member-name">${escapeHtml(member.name)}</h3>
                    <span class="member-rank" style="--card-color: ${rankColor};">
                        ${rank?.icon || '👤'} ${escapeHtml(member.rankName || 'عضو')}
                    </span>
                    <p class="member-desc">${escapeHtml(member.desc) || 'لا يوجد وصف'}</p>
                    <span class="member-status ${statusClass}">
                        ${statusIcon} ${escapeHtml(member.status)}
                    </span>
                    <p class="member-date">📅 انضم: ${formatDate(member.date)}</p>
                </div>
            </div>
        `;
    }).join('');
}

function renderMembersTable() {
    const tbody = document.getElementById('members-table-body');
    const emptyState = document.getElementById('members-table-empty');
    
    if (!tbody) return;
    
    if (membersData.length === 0) {
        tbody.innerHTML = '';
        if (emptyState) emptyState.style.display = 'block';
        return;
    }
    
    if (emptyState) emptyState.style.display = 'none';
    
    tbody.innerHTML = membersData.map(member => {
        const rank = ranksData.find(r => r.id === member.rankId);
        return `
            <tr>
                <td><img src="${member.image || 'https://via.placeholder.com/38'}" alt="${escapeHtml(member.name)}" onerror="this.src='https://via.placeholder.com/38'"></td>
                <td>${escapeHtml(member.name)}</td>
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

// === RANKS WITH MEMBERS UNDER EACH RANK ===
function renderRanksContainer() {
    const container = document.getElementById('ranks-container');
    if (!container) return;
    
    if (ranksData.length === 0) {
        container.innerHTML = '';
        return;
    }
    
    // Sort by level (ascending - lower number = higher rank)
    const sortedRanks = [...ranksData].sort((a, b) => (a.level || 99) - (b.level || 99));
    
    container.innerHTML = sortedRanks.map(rank => {
        // Find members with this rank
        const rankMembers = membersData.filter(m => m.rankId === rank.id);
        
        let membersHTML = '';
        if (rankMembers.length > 0) {
            membersHTML = `
                <div class="rank-members-list">
                    <div class="rank-members-title">👥 الأعضاء (${rankMembers.length})</div>
                    ${rankMembers.map(member => `
                        <div class="rank-member-item" style="--rank-color: ${rank.color};">
                            <div class="rank-member-avatar">
                                <img src="${member.image || `https://via.placeholder.com/42x42/1a1a2e/${encodeURIComponent(rank.color.replace('#',''))}?text=${encodeURIComponent(member.name?.charAt(0) || '?')}`}" 
                                     alt="${member.name}"
                                     onerror="this.src='https://via.placeholder.com/42x42?text=?'">
                            </div>
                            <div class="rank-member-info">
                                <div class="rank-member-name">${escapeHtml(member.name)}</div>
                                <div class="rank-member-status">${member.status === 'متصل' ? '🟢' : member.status === 'مشغول' ? '🟡' : '⚫'} ${member.status}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        } else {
            membersHTML = `
                <div class="rank-members-count">لا يوجد أعضاء في هذه الرتبة حالياً</div>
            `;
        }
        
        return `
            <div class="rank-card" style="--rank-color: ${rank.color};">
                <div class="rank-header">
                    <span class="rank-icon">${rank.icon || '👑'}</span>
                    <div>
                        <h3 class="rank-name" style="--rank-color: ${rank.color};">${escapeHtml(rank.name)}</h3>
                        <span class="rank-level">المستوى ${rank.level || 1}</span>
                    </div>
                </div>
                <p class="rank-desc">${escapeHtml(rank.desc) || 'لا يوجد وصف لهذه الرتبة'}</p>
                ${membersHTML}
            </div>
        `;
    }).join('');
}

function renderRanksAdminList() {
    const list = document.getElementById('ranks-admin-list');
    const emptyState = document.getElementById('ranks-table-empty');
    
    if (!list) return;
    
    if (ranksData.length === 0) {
        list.innerHTML = '';
        if (emptyState) emptyState.style.display = 'block';
        return;
    }
    
    if (emptyState) emptyState.style.display = 'none';
    
    list.innerHTML = ranksData.map(rank => {
        const memberCount = membersData.filter(m => m.rankId === rank.id).length;
        return `
            <div class="admin-list-item">
                <div class="list-item-info">
                    <span class="list-item-icon">${rank.icon || '👑'}</span>
                    <div>
                        <div class="list-item-name" style="color: ${rank.color};">${escapeHtml(rank.name)}</div>
                        <div class="list-item-desc">المستوى ${rank.level || 1} • ${memberCount} عضو</div>
                    </div>
                </div>
                <div class="list-item-actions">
                    <button class="table-btn btn-edit" onclick="openAddRankModal(${rank.id})">تعديل</button>
                    <button class="table-btn btn-delete" onclick="deleteRank(${rank.id})">حذف</button>
                </div>
            </div>
        `;
    }).join('');
}

function renderNewsContainer() {
    const container = document.getElementById('news-container');
    if (!container) return;
    
    if (newsData.length === 0) {
        container.innerHTML = '';
        return;
    }
    
    // Sort: pinned first, then by date (newest first)
    const sortedNews = [...newsData].sort((a, b) => {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
        return new Date(b.date || 0) - new Date(a.date || 0);
    });
    
    container.innerHTML = sortedNews.map(news => `
        <div class="news-card ${news.pinned ? 'pinned' : ''}">
            <div class="news-date">📅 ${formatDate(news.date)}</div>
            <h3 class="news-title">${escapeHtml(news.title)}</h3>
            <p class="news-content">${escapeHtml(news.content)}</p>
        </div>
    `).join('');
}

function renderNewsAdminList() {
    const list = document.getElementById('news-admin-list');
    const emptyState = document.getElementById('news-table-empty');
    
    if (!list) return;
    
    if (newsData.length === 0) {
        list.innerHTML = '';
        if (emptyState) emptyState.style.display = 'block';
        return;
    }
    
    if (emptyState) emptyState.style.display = 'none';
    
    list.innerHTML = newsData.map(news => `
        <div class="admin-list-item">
            <div class="list-item-info">
                <span class="list-item-icon">${news.pinned ? '📌' : '📰'}</span>
                <div>
                    <div class="list-item-name">${escapeHtml(news.title)}</div>
                    <div class="list-item-desc">${formatDate(news.date)}${news.pinned ? ' • مثبت' : ''}</div>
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
    
    if (chartContainer && ranksData.length > 0) {
        const distribution = ranksData.map(rank => ({
            name: rank.name,
            icon: rank.icon,
            count: membersData.filter(m => m.rankId === rank.id).length,
            color: rank.color
        })).sort((a, b) => b.count - a.count);
        
        const maxCount = Math.max(...distribution.map(d => d.count), 1);
        
        chartContainer.innerHTML = distribution.map(item => `
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 10px;">
                <span style="min-width: 100px; font-size: 0.85rem; font-weight: 600;">${item.icon} ${item.name}</span>
                <div style="flex: 1; height: 22px; background: rgba(255,255,255,0.08); border-radius: 4px; overflow: hidden;">
                    <div style="width: ${(item.count / maxCount) * 100}%; height: 100%; background: linear-gradient(90deg, ${item.color}, ${item.color}88); border-radius: 4px; transition: width 0.5s ease;"></div>
                </div>
                <span style="min-width: 25px; font-size: 0.85rem; font-weight: 700; color: ${item.color};">${item.count}</span>
            </div>
        `).join('');
    } else if (chartContainer) {
        chartContainer.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 20px;">لا توجد بيانات للعرض</p>';
    }
    
    if (activityList) {
        const activities = [
            { text: `إجمالي الأعضاء: ${membersData.length}`, type: 'online' },
            { text: `المتصلين الآن: ${membersData.filter(m => m.status === 'متصل').length}`, type: 'online' },
            { text: `إجمالي الرتب: ${ranksData.length}`, type: 'busy' },
            { text: `إجمالي الأخبار: ${newsData.length}`, type: 'offline' },
            { text: `آخر تحديث: ${new Date().toLocaleDateString('ar-SA')}`, type: 'offline' }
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
    const typingElement = document.getElementById('typing-text');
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
        
        let typeSpeed = isDeleting ? 40 : 80;
        
        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 400;
        }
        
        setTimeout(type, typeSpeed);
    }
    
    // Start typing after a short delay
    setTimeout(type, 500);
}

// === Mouse Glow Effect ===
function initMouseGlow() {
    // Only enable on larger screens
    if (window.innerWidth < 768) return;
    
    const glow = document.createElement('div');
    glow.className = 'mouse-glow';
    document.body.appendChild(glow);
    
    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    }, { passive: true });
}

// === Music Control ===
function toggleMusic() {
    const btn = document.getElementById('music-toggle');
    
    if (btn?.classList.contains('playing')) {
        btn.classList.remove('playing');
        showNotification('info', 'تم إيقاف الموسيقى 🔇');
    } else {
        btn?.classList.add('playing');
        showNotification('info', 'الموسيقى تعمل الآن 🎵');
    }
}

// === Notification System ===
function showNotification(type, message) {
    const container = document.getElementById('notification-container');
    if (!container) return;
    
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️'
    };
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span class="notif-icon">${icons[type] || 'ℹ️'}</span>
        <span class="notif-message">${message}</span>
        <button class="notif-close">&times;</button>
    `;
    
    container.appendChild(notification);
    
    notification.querySelector('.notif-close').addEventListener('click', () => {
        hideNotification(notification);
    });
    
    // Auto remove after 3.5 seconds
    setTimeout(() => hideNotification(notification), 3500);
}

function hideNotification(notification) {
    if (notification && notification.parentNode) {
        notification.classList.add('hide');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }
}

// === Utility Functions ===
function formatDate(dateString) {
    if (!dateString) return 'غير محدد';
    try {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('ar-SA', options);
    } catch {
        return dateString;
    }
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function updateLastUpdateTime() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
    const dateStr = now.toLocaleDateString('ar-SA', { day: 'numeric', month: 'short' });
    const timeElement = document.getElementById('update-time');
    if (timeElement) {
        timeElement.textContent = `${timeStr} - ${dateStr}`;
    }
}

// === Ripple Effect ===
document.addEventListener('click', function(e) {
    const button = e.target.closest('.btn-hero, .btn-glass, .btn-submit, .action-btn, .btn-add, .btn-save-settings');
    if (!button) return;
    
    const ripple = document.createElement('span');
    ripple.style.cssText = `
        position: absolute;
        background: rgba(255, 255, 255, 0.25);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple-effect 0.5s ease-out;
        pointer-events: none;
    `;
    
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 500);
});

// Add ripple keyframes
if (!document.querySelector('#ripple-styles')) {
    const style = document.createElement('style');
    style.id = 'ripple-styles';
    style.textContent = `
        @keyframes ripple-effect {
            to { transform: scale(4); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// === Console Welcome Message ===
console.log('%c ⚡ BLUE LOCK GUILD ⚡ ', 'background: linear-gradient(135deg, #0B4EFF, #00D4FF); color: white; font-size: 18px; padding: 8px 16px; border-radius: 4px; font-weight: bold;');
console.log('%c فقط الأقوى يستحق العرش ', 'color: #00D4FF; font-size: 12px;');
console.log('%c Developed with ❤️ ', 'color: #666; font-size: 11px;');
