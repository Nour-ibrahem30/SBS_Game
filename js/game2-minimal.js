// Minimal Game 2 - Direct Execution
console.log('🎯 game2-minimal.js loaded at:', new Date().toLocaleTimeString());

// Use existing variables if already declared, otherwise create new ones
if (typeof blacklistersDatabase === 'undefined') {
    var blacklistersDatabase = [];
}
if (typeof soundSystem === 'undefined') {
    var soundSystem = null;
}

// Start immediately - don't wait for DOMContentLoaded
(function initGame() {
    console.log('🚀 Initializing game immediately...');
    
    // Check if DOM is ready
    if (document.readyState === 'loading') {
        console.log('⏳ DOM still loading, waiting...');
        document.addEventListener('DOMContentLoaded', startGame);
    } else {
        console.log('✅ DOM already loaded, starting now...');
        startGame();
    }
})();

function startGame() {
    console.log('🎮 startGame() called');
    console.log('📍 Location:', window.location.href);
    
    // Initialize sound system
    if (typeof SoundSystem !== 'undefined') {
        try {
            soundSystem = new SoundSystem();
            console.log('✅ Sound System initialized');
        } catch (e) {
            console.warn('⚠️ Sound System error:', e.message);
        }
    } else {
        console.warn('⚠️ SoundSystem class not found');
    }
    
    // Check libraries
    console.log('📚 Libraries:');
    const libs = {
        'GSAP': typeof gsap,
        'Anime': typeof anime,
        'Chart': typeof Chart,
        'Typed': typeof Typed,
        'Swal': typeof Swal,
        'particlesJS': typeof particlesJS,
        'LeaderLine': typeof LeaderLine,
        'Sortable': typeof Sortable
    };
    
    for (const [name, type] of Object.entries(libs)) {
        console.log(`  - ${name}: ${type !== 'undefined' ? '✅' : '❌'}`);
    }
    
    // Load database
    console.log('🚀 Loading database...');
    loadDatabase();
}

async function loadDatabase() {
    console.log('📂 loadDatabase() called');
    
    try {
        console.log('📡 Fetching blacklisters-database.json...');
        const response = await fetch('blacklisters-database.json');
        console.log('📡 Response status:', response.status, response.statusText);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        
        blacklistersDatabase = await response.json();
        console.log('✅ Database loaded:', blacklistersDatabase.length, 'cases');
        console.log('📝 First case:', blacklistersDatabase[0]?.name);
        
        startLoading();
        
    } catch (error) {
        console.error('❌ Database error:', error);
        console.log('🔄 Using fallback data...');
        
        // Fallback data
        blacklistersDatabase = [{
            name: "The Stewmaker",
            number: 161,
            summary: "طبيب أسنان يعمل كخبير في التخلص من الجثث",
            crime_type: "قتل، التخلص من الأدلة",
            clues: ["مواد كيميائية نادرة"],
            motive: "مالي",
            difficulty_level: "صعب جداً"
        }];
        
        console.log('✅ Fallback data ready');
        startLoading();
    }
}

function startLoading() {
    console.log('⏱️ startLoading() called');
    
    const progress = document.getElementById('loadingProgress');
    const text = document.getElementById('loadingText');
    const dbCount = document.getElementById('dbCount');
    const caseCount = document.getElementById('caseCount');
    
    if (!progress) {
        console.error('❌ loadingProgress element not found!');
        return;
    }
    
    console.log('✅ Loading elements found');
    
    let currentProgress = 0;
    let currentDb = 0;
    
    const messages = [
        'الاتصال بقاعدة بيانات FBI...',
        'فك تشفير الملفات السرية...',
        'تحميل ملفات Blacklist...',
        'تحليل الأنماط الإجرامية...',
        'تهيئة نظام التحقيق المتقدم...',
        'جاهز للمهمة!'
    ];
    
    let messageIndex = 0;
    
    console.log('⏱️ Starting progress interval...');
    
    const interval = setInterval(() => {
        currentProgress += Math.random() * 15 + 5;
        if (currentProgress > 100) currentProgress = 100;
        
        progress.style.width = currentProgress + '%';
        
        // Update counts
        if (currentDb < blacklistersDatabase.length) {
            currentDb++;
            if (dbCount) dbCount.textContent = currentDb;
            if (caseCount) caseCount.textContent = currentDb;
        }
        
        // Update message
        if (currentProgress >= (messageIndex + 1) * 16.6 && messageIndex < messages.length) {
            if (text) text.textContent = messages[messageIndex];
            messageIndex++;
        }
        
        // Complete
        if (currentProgress >= 100) {
            console.log('✅ Loading complete!');
            clearInterval(interval);
            
            setTimeout(() => {
                console.log('🎭 Transitioning to case selection...');
                transitionToCases();
            }, 500);
        }
    }, 80);
}

function transitionToCases() {
    console.log('🎬 transitionToCases() called');
    
    const loadingScreen = document.getElementById('loadingScreen');
    const mainContainer = document.getElementById('mainContainer');
    
    if (!loadingScreen || !mainContainer) {
        console.error('❌ Screen elements not found!');
        return;
    }
    
    // Simple fade out
    loadingScreen.style.transition = 'opacity 1s';
    loadingScreen.style.opacity = '0';
    
    setTimeout(() => {
        loadingScreen.style.display = 'none';
        mainContainer.style.display = 'block';
        console.log('✅ Screens switched');
        showCases();
    }, 1000);
}

function showCases() {
    console.log('🎨 showCases() called');
    console.log('📊 Cases to show:', blacklistersDatabase.length);
    
    const container = document.getElementById('mainContainer');
    
    if (!container) {
        console.error('❌ mainContainer not found!');
        return;
    }
    
    container.innerHTML = `
        <div class="case-selection-screen">
            <header class="detective-header">
                <div class="header-center">
                    <div class="fbi-badge">
                        <i class="fas fa-shield-alt"></i>
                        <span>FBI - Task Force</span>
                    </div>
                    <h1>🔴 The Blacklist - نظام التحقيق</h1>
                    <p class="subtitle">اختر قضية للتحقيق</p>
                </div>
            </header>
            
            <div class="cases-grid" id="casesGrid"></div>
            
            <div class="stats-panel">
                <div class="stat-item">
                    <i class="fas fa-folder-open"></i>
                    <span>${blacklistersDatabase.length} قضايا متاحة</span>
                </div>
            </div>
        </div>
    `;
    
    console.log('✅ Container HTML set');
    renderCases();
}

function renderCases() {
    console.log('🎨 renderCases() called');
    
    const grid = document.getElementById('casesGrid');
    
    if (!grid) {
        console.error('❌ casesGrid not found!');
        return;
    }
    
    grid.innerHTML = '';
    
    blacklistersDatabase.forEach((blacklister, index) => {
        const card = document.createElement('div');
        card.className = 'case-card';
        card.innerHTML = `
            <div class="case-number">رقم ${blacklister.number}</div>
            <div class="case-icon">🎯</div>
            <h3>${blacklister.name}</h3>
            <p class="case-type">${blacklister.crime_type}</p>
            <div class="case-difficulty">
                <i class="fas fa-signal"></i>
                <span>${blacklister.difficulty_level}</span>
            </div>
            <button class="btn-investigate" onclick="showCaseDetails(${index})">
                <i class="fas fa-search"></i>
                بدء التحقيق
            </button>
        `;
        grid.appendChild(card);
    });
    
    console.log('✅ All', blacklistersDatabase.length, 'cases rendered!');
}

function showCaseDetails(index) {
    console.log('🔍 showCaseDetails() called for index:', index);
    const blacklister = blacklistersDatabase[index];
    
    if (!blacklister) {
        console.error('❌ Case not found at index:', index);
        return;
    }
    
    console.log('📝 Case:', blacklister.name);
    
    if (typeof Swal !== 'undefined') {
        Swal.fire({
            title: blacklister.name,
            html: `
                <div style="text-align: right; padding: 20px;">
                    <h4>📋 ملخص القضية</h4>
                    <p>${blacklister.summary}</p>
                    <h4>🔍 نوع الجريمة</h4>
                    <p>${blacklister.crime_type}</p>
                    <h4>📊 مستوى الصعوبة</h4>
                    <p>${blacklister.difficulty_level}</p>
                </div>
            `,
            confirmButtonText: 'بدء التحقيق الآن',
            showCancelButton: true,
            cancelButtonText: 'رجوع'
        }).then((result) => {
            if (result.isConfirmed) {
                console.log('🎯 Starting investigation...');
                alert('سيتم إضافة نظام التحقيق الكامل قريباً!');
            }
        });
    } else {
        alert(`${blacklister.name}\n\n${blacklister.summary}`);
    }
}

console.log('✅ game2-minimal.js fully loaded');
