// Advanced Blacklist Detective Game - FBI Investigation System

console.log('🎯 game2-advanced.js loaded');
console.log('📍 Current location:', window.location.href);

// Load Blacklisters Database
let blacklistersDatabase = [];
let currentCase = null;
let gameState = {
    collectedEvidence: [],
    boardItems: [],
    connections: [],
    startTime: Date.now(),
    analysisPerformed: false,
    casesCompleted: 0,
    score: 0
};

// Initialize Sound System first
let soundSystem = null;

// Initialize Game - Check if DOM is already loaded
function initializeGame() {
    console.log('🎮 Game 2 - Initializing');
    console.log('📦 Checking libraries...');
    
    // Initialize sound system
    if (typeof SoundSystem !== 'undefined') {
        soundSystem = new SoundSystem();
        console.log('✅ Sound System initialized');
    } else {
        console.warn('⚠️ SoundSystem class not found');
    }
    
    // Check if required libraries are loaded
    console.log('📚 Libraries check:');
    console.log('- GSAP:', typeof gsap !== 'undefined' ? '✅' : '❌');
    console.log('- Anime:', typeof anime !== 'undefined' ? '✅' : '❌');
    console.log('- Chart:', typeof Chart !== 'undefined' ? '✅' : '❌');
    console.log('- Typed:', typeof Typed !== 'undefined' ? '✅' : '❌');
    console.log('- Swal:', typeof Swal !== 'undefined' ? '✅' : '❌');
    console.log('- particlesJS:', typeof particlesJS !== 'undefined' ? '✅' : '❌');
    console.log('- LeaderLine:', typeof LeaderLine !== 'undefined' ? '✅' : '❌');
    console.log('- Sortable:', typeof Sortable !== 'undefined' ? '✅' : '❌');
    
    console.log('🚀 Starting database load...');
    loadBlacklistersDatabase();
}

// Check if DOM is ready, if not wait for it
if (document.readyState === 'loading') {
    console.log('⏳ Waiting for DOMContentLoaded...');
    document.addEventListener('DOMContentLoaded', initializeGame);
} else {
    console.log('✅ DOM already loaded, initializing now...');
    initializeGame();
}

// Load Blacklisters from JSON
async function loadBlacklistersDatabase() {
    console.log('📂 Loading Blacklisters database...');
    
    try {
        // Try loading from root first
        let response = await fetch('blacklisters-database.json');
        console.log('📡 Fetch from root:', response.ok ? '✅' : '❌');
        
        if (!response.ok) {
            // Try loading from data folder
            console.log('📡 Trying data folder...');
            response = await fetch('data/blacklisters-database.json');
            console.log('📡 Fetch from data:', response.ok ? '✅' : '❌');
        }
        
        if (response.ok) {
            blacklistersDatabase = await response.json();
            console.log('✅ تم تحميل قاعدة بيانات Blacklisters:', blacklistersDatabase.length, 'cases');
            simulateLoading();
        } else {
            throw new Error('Failed to load database from both locations');
        }
    } catch (error) {
        console.error('❌ خطأ في تحميل قاعدة البيانات:', error);
        console.log('🔄 Using demo case as fallback');
        // Fallback to demo case
        blacklistersDatabase = createDemoCase();
        simulateLoading();
    }
}

function createDemoCase() {
    return [{
        name: "The Stewmaker",
        number: 161,
        summary: "طبيب أسنان يعمل كخبير في التخلص من الجثث",
        crime_type: "قتل، التخلص من الأدلة",
        clues: ["مواد كيميائية نادرة", "غرف فنادق معدلة", "صور ضوئية للضحايا"],
        motive: "مالي - محترف مأجور",
        difficulty_level: "صعب جداً"
    }];
}

function simulateLoading() {
    const progress = document.getElementById('loadingProgress');
    const text = document.getElementById('loadingText');
    const dbCount = document.getElementById('dbCount');
    const caseCount = document.getElementById('caseCount');
    const loadingTitle = document.getElementById('loadingTitle');
    
    console.log('🎬 simulateLoading started');
    console.log('📊 Database size:', blacklistersDatabase.length);
    
    const messages = [
        'الاتصال بقاعدة بيانات FBI...',
        'فك تشفير الملفات السرية...',
        'تحميل ملفات Blacklist...',
        'تحليل الأنماط الإجرامية...',
        'تهيئة نظام التحقيق المتقدم...',
        'جاهز للمهمة!'
    ];
    
    let currentProgress = 0;
    let messageIndex = 0;
    let currentDb = 0;
    
    // Typed.js effect for loading title (optional)
    if (typeof Typed !== 'undefined' && loadingTitle) {
        try {
            loadingTitle.textContent = ''; // Clear existing text
            new Typed('#loadingTitle', {
                strings: ['جاري تهيئة نظام التحقيق...', 'FBI Investigation System Loading...'],
                typeSpeed: 50,
                backSpeed: 30,
                loop: true
            });
            console.log('✅ Typed.js initialized');
        } catch (error) {
            console.warn('⚠️ Typed.js error:', error);
            loadingTitle.textContent = 'جاري تهيئة نظام التحقيق...';
        }
    } else {
        console.log('⚠️ Typed.js not available or element not found');
        if (loadingTitle) loadingTitle.textContent = 'جاري تهيئة نظام التحقيق...';
    }
    
    console.log('⏱️ Starting progress interval...');
    const interval = setInterval(() => {
        currentProgress += Math.random() * 15 + 5;
        if (currentProgress > 100) currentProgress = 100;
        
        if (progress) progress.style.width = currentProgress + '%';
        
        // Update database count with animation
        if (currentDb < blacklistersDatabase.length) {
            currentDb++;
            if (typeof anime !== 'undefined') {
                anime({
                    targets: '#dbCount',
                    innerHTML: [0, currentDb],
                    easing: 'linear',
                    round: 1,
                    duration: 100
                });
            } else {
                if (dbCount) dbCount.textContent = currentDb;
            }
        }
        
        // Update case count
        if (typeof anime !== 'undefined') {
            anime({
                targets: '#caseCount',
                innerHTML: [0, currentDb],
                easing: 'linear',
                round: 1,
                duration: 100
            });
        } else {
            if (caseCount) caseCount.textContent = currentDb;
        }
        
        if (currentProgress >= (messageIndex + 1) * 16.6 && messageIndex < messages.length) {
            if (text) text.textContent = messages[messageIndex];
            messageIndex++;
            if (soundSystem) soundSystem.play('collect');
        }
        
        if (currentProgress >= 100) {
            console.log('✅ Loading complete! Progress: 100%');
            clearInterval(interval);
            if (soundSystem) soundSystem.play('success');
            
            console.log('🎭 Starting transition to case selection...');
            
            // Fade out loading screen with anime.js
            if (typeof anime !== 'undefined') {
                console.log('🎨 Using anime.js for transition');
                anime({
                    targets: '#loadingScreen',
                    opacity: [1, 0],
                    duration: 1000,
                    easing: 'easeOutQuad',
                    complete: () => {
                        console.log('✅ Transition complete, hiding loading screen');
                        const loadingScreen = document.getElementById('loadingScreen');
                        if (loadingScreen) loadingScreen.style.display = 'none';
                        console.log('🎯 Calling showCaseSelection...');
                        showCaseSelection();
                    }
                });
            } else {
                console.log('⚠️ anime.js not available, using direct transition');
                const loadingScreen = document.getElementById('loadingScreen');
                if (loadingScreen) loadingScreen.style.display = 'none';
                console.log('🎯 Calling showCaseSelection...');
                showCaseSelection();
            }
        }
    }, 80);
}

function showCaseSelection() {
    console.log('🎬 showCaseSelection called');
    console.log('📊 Available cases:', blacklistersDatabase.length);
    
    const container = document.getElementById('mainContainer');
    if (!container) {
        console.error('❌ mainContainer not found!');
        return;
    }
    
    console.log('✅ mainContainer found, displaying...');
    container.style.display = 'block';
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
                    <i class="fas fa-check-circle"></i>
                    <span>القضايا المحلولة: <strong>${gameState.casesCompleted}</strong></span>
                </div>
                <div class="stat-item">
                    <i class="fas fa-star"></i>
                    <span>النقاط: <strong>${gameState.score}</strong></span>
                </div>
            </div>
        </div>
    `;
    
    renderCaseSelection();
}

function renderCaseSelection() {
    console.log('🎨 renderCaseSelection called');
    const grid = document.getElementById('casesGrid');
    
    if (!grid) {
        console.error('❌ casesGrid element not found!');
        return;
    }
    
    console.log('✅ casesGrid found, rendering', blacklistersDatabase.length, 'cases');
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
            <button class="btn-investigate" onclick="showCasePreview(${index})">
                <i class="fas fa-search"></i>
                بدء التحقيق
            </button>
        `;
        grid.appendChild(card);
        
        // Animate with anime.js
        if (typeof anime !== 'undefined') {
            anime({
                targets: card,
                translateY: [50, 0],
                opacity: [0, 1],
                duration: 800,
                delay: index * 100,
                easing: 'easeOutExpo'
            });
        }
    });
    
    console.log('✅ All cases rendered successfully');
}

function showCasePreview(caseIndex) {
    console.log('🔍 showCasePreview called for case:', caseIndex);
    const blacklister = blacklistersDatabase[caseIndex];
    
    if (!blacklister) {
        console.error('❌ Blacklister not found at index:', caseIndex);
        return;
    }
    
    console.log('✅ Showing preview for:', blacklister.name);
    
    if (typeof Swal === 'undefined') {
        console.error('❌ SweetAlert2 not loaded!');
        alert('خطأ: مكتبة SweetAlert2 غير محملة');
        return;
    }
    
    Swal.fire({
        title: `<strong>${blacklister.name}</strong>`,
        html: `
            <div style="text-align: right; padding: 20px;">
                <div style="background: rgba(0, 212, 255, 0.1); padding: 15px; border-radius: 10px; margin-bottom: 15px;">
                    <h4 style="color: #00d4ff; margin-bottom: 10px;">📋 ملخص القضية</h4>
                    <p style="line-height: 1.8;">${blacklister.summary}</p>
                </div>
                
                <div style="background: rgba(255, 71, 87, 0.1); padding: 15px; border-radius: 10px; margin-bottom: 15px;">
                    <h4 style="color: #ff4757; margin-bottom: 10px;">⚠️ نوع الجريمة</h4>
                    <p>${blacklister.crime_type}</p>
                </div>
                
                <div style="background: rgba(255, 215, 0, 0.1); padding: 15px; border-radius: 10px; margin-bottom: 15px;">
                    <h4 style="color: #ffd700; margin-bottom: 10px;">🎯 مستوى الصعوبة</h4>
                    <p>${blacklister.difficulty_level}</p>
                </div>
                
                <div style="background: rgba(46, 213, 115, 0.1); padding: 15px; border-radius: 10px;">
                    <h4 style="color: #2ed573; margin-bottom: 10px;">💡 الدافع</h4>
                    <p>${blacklister.motive}</p>
                </div>
            </div>
        `,
        icon: 'info',
        iconColor: '#00d4ff',
        background: '#1a1f3a',
        color: '#e4e4e4',
        showCancelButton: true,
        confirmButtonText: '<i class="fas fa-play"></i> بدء التحقيق',
        cancelButtonText: '<i class="fas fa-times"></i> إلغاء',
        confirmButtonColor: '#00d4ff',
        cancelButtonColor: '#ff4757',
        width: '600px',
        backdrop: `
            rgba(0,0,0,0.8)
            left top
            no-repeat
        `,
        showClass: {
            popup: 'animate__animated animate__zoomIn'
        },
        hideClass: {
            popup: 'animate__animated animate__zoomOut'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            startCase(caseIndex);
        }
    });
}

function startCase(caseIndex) {
    currentCase = blacklistersDatabase[caseIndex];
    if (soundSystem) soundSystem.play('dramatic');
    
    // Generate case data
    generateCaseData(currentCase);
    
    // Show investigation board
    showInvestigationBoard();
}

function generateCaseData(blacklister) {
    // Generate suspects based on the case
    currentCase.suspects = generateSuspects(blacklister);
    currentCase.evidence = generateEvidence(blacklister);
    currentCase.timeline = generateTimeline(blacklister);
}

function generateSuspects(blacklister) {
    const suspectTemplates = [
        { emoji: '👨‍💼', role: 'رجل أعمال' },
        { emoji: '👩‍⚕️', role: 'طبيبة' },
        { emoji: '👨‍🔬', role: 'عالم' },
        { emoji: '👩‍💻', role: 'مخترقة' },
        { emoji: '👨‍✈️', role: 'طيار' },
        { emoji: '👩‍🏫', role: 'معلمة' }
    ];
    
    const suspects = [];
    const numSuspects = 4;
    
    for (let i = 0; i < numSuspects; i++) {
        const template = suspectTemplates[i % suspectTemplates.length];
        const isKiller = i === 0; // First suspect is the Blacklister
        
        suspects.push({
            id: `suspect_${i}`,
            name: isKiller ? blacklister.name : `مشتبه به ${i + 1}`,
            emoji: template.emoji,
            role: template.role,
            motive: isKiller ? blacklister.motive : 'دافع غير واضح',
            suspicionLevel: isKiller ? 85 : Math.floor(Math.random() * 40) + 30,
            isKiller: isKiller,
            connections: []
        });
    }
    
    return suspects;
}


function generateEvidence(blacklister) {
    const evidenceIcons = ['🔍', '📄', '💉', '🔪', '📱', '💊', '🗝️', '📸'];
    const evidence = [];
    
    blacklister.clues.forEach((clue, index) => {
        evidence.push({
            id: `evidence_${index}`,
            name: clue,
            icon: evidenceIcons[index % evidenceIcons.length],
            description: `دليل متعلق بـ ${blacklister.name}`,
            relatedTo: ['suspect_0'], // Related to the killer
            importance: Math.floor(Math.random() * 30) + 70
        });
    });
    
    return evidence;
}

function generateTimeline(blacklister) {
    return [
        { time: '6:00 PM', event: 'بداية الأحداث' },
        { time: '7:30 PM', event: 'نشاط مشبوه' },
        { time: '8:00 PM', event: 'وقوع الجريمة' },
        { time: '8:30 PM', event: 'اكتشاف الجريمة' },
        { time: '9:00 PM', event: 'وصول فريق التحقيق' }
    ];
}

function showInvestigationBoard() {
    const container = document.getElementById('mainContainer');
    container.innerHTML = `
        <header class="detective-header">
            <div class="header-left">
                <button class="btn-back" onclick="showCaseSelection()">
                    <i class="fas fa-arrow-right"></i>
                    <span>العودة للقضايا</span>
                </button>
            </div>
            <div class="header-center">
                <div class="case-badge">
                    <i class="fas fa-folder-open"></i>
                    <span>Blacklister #${currentCase.number}</span>
                </div>
                <h1>${currentCase.name}</h1>
            </div>
            <div class="header-right">
                <div class="timer">
                    <i class="fas fa-clock"></i>
                    <span id="caseTimer">00:00</span>
                </div>
            </div>
        </header>

        <div class="investigation-board">
            <aside class="left-panel">
                <div class="panel-section evidence-section">
                    <div class="section-header">
                        <i class="fas fa-fingerprint"></i>
                        <h3>الأدلة المجمعة</h3>
                        <span class="badge" id="evidenceCount">0</span>
                    </div>
                    <div class="evidence-grid" id="evidenceGrid">
                        <div class="empty-state">
                            <i class="fas fa-search"></i>
                            <p>جاري جمع الأدلة...</p>
                        </div>
                    </div>
                </div>

                <div class="panel-section suspects-section">
                    <div class="section-header">
                        <i class="fas fa-users"></i>
                        <h3>المشتبه بهم</h3>
                        <span class="badge" id="suspectsCount">${currentCase.suspects.length}</span>
                    </div>
                    <div class="suspects-list" id="suspectsList"></div>
                </div>
            </aside>

            <main class="center-panel">
                <div class="analysis-board" id="analysisBoard">
                    <div class="board-header">
                        <h2>
                            <i class="fas fa-project-diagram"></i>
                            لوحة التحليل الجنائي
                        </h2>
                        <div class="board-tools">
                            <button class="tool-btn" id="clearBoard" title="مسح اللوحة">
                                <i class="fas fa-eraser"></i>
                            </button>
                            <button class="tool-btn" id="autoConnect" title="ربط تلقائي">
                                <i class="fas fa-link"></i>
                            </button>
                            <button class="tool-btn" id="analyzeBtn" title="تحليل">
                                <i class="fas fa-brain"></i>
                            </button>
                        </div>
                    </div>
                    
                    <div class="board-canvas" id="boardCanvas">
                        <div class="drop-zone">
                            <i class="fas fa-hand-pointer"></i>
                            <p>اسحب المشتبه بهم والأدلة هنا لبناء خريطة التحقيق</p>
                        </div>
                    </div>
                </div>

                <div class="analysis-results" id="analysisResults" style="display: none;">
                    <div class="results-header">
                        <h3><i class="fas fa-chart-line"></i> نتائج التحليل</h3>
                        <button class="close-btn" onclick="closeAnalysis()">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="results-content">
                        <canvas id="analysisChart"></canvas>
                        <div class="conclusion" id="conclusionText"></div>
                    </div>
                </div>
            </main>

            <aside class="right-panel">
                <div class="panel-section case-info">
                    <div class="section-header">
                        <i class="fas fa-info-circle"></i>
                        <h3>معلومات القضية</h3>
                    </div>
                    <div class="case-details">
                        <div class="detail-item">
                            <span class="label">Blacklister:</span>
                            <span class="value">#${currentCase.number}</span>
                        </div>
                        <div class="detail-item">
                            <span class="label">نوع الجريمة:</span>
                            <span class="value">${currentCase.crime_type}</span>
                        </div>
                        <div class="detail-item">
                            <span class="label">الصعوبة:</span>
                            <span class="value">${currentCase.difficulty_level}</span>
                        </div>
                        <div class="detail-item">
                            <span class="label">الملخص:</span>
                            <span class="value">${currentCase.summary}</span>
                        </div>
                    </div>
                </div>

                <div class="panel-section timeline-section">
                    <div class="section-header">
                        <i class="fas fa-history"></i>
                        <h3>الجدول الزمني</h3>
                    </div>
                    <div class="timeline" id="timeline"></div>
                </div>

                <div class="panel-section notes-section">
                    <div class="section-header">
                        <i class="fas fa-sticky-note"></i>
                        <h3>ملاحظات المحقق</h3>
                    </div>
                    <textarea class="notes-area" id="notesArea" placeholder="اكتب ملاحظاتك هنا..."></textarea>
                </div>
            </aside>
        </div>

        <div class="modal" id="accusationModal">
            <div class="modal-content accusation-modal">
                <div class="modal-header">
                    <h2><i class="fas fa-gavel"></i> تحديد Blacklister</h2>
                    <button class="close-btn" onclick="closeAccusationModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <p class="warning-text">
                        <i class="fas fa-exclamation-triangle"></i>
                        هذا قرار نهائي! تأكد من جمع كل الأدلة قبل الاتهام.
                    </p>
                    <div class="suspect-selection" id="suspectSelection"></div>
                </div>
            </div>
        </div>

        <button class="fab" id="accuseFab" title="تحديد المجرم">
            <i class="fas fa-gavel"></i>
        </button>
        
        <button class="sound-control" id="soundControl" title="التحكم في الصوت">
            <i class="fas fa-volume-up"></i>
        </button>
    `;
    
    startInvestigation();
}

function startInvestigation() {
    console.log('🔍 Starting investigation for case:', currentCase.name);
    gameState.startTime = Date.now();
    gameState.collectedEvidence = [];
    gameState.boardItems = [];
    gameState.connections = [];
    gameState.analysisPerformed = false;
    
    renderSuspects();
    renderEvidence();
    renderTimeline();
    startTimer();
    setupDragAndDrop();
    setupEventListeners();
    
    if (typeof gsap !== 'undefined') {
        gsap.from('.panel-section', {
            duration: 0.8,
            y: 30,
            opacity: 0,
            stagger: 0.1,
            ease: 'power3.out'
        });
    }
}

function renderSuspects() {
    const container = document.getElementById('suspectsList');
    container.innerHTML = '';
    
    currentCase.suspects.forEach(suspect => {
        const card = document.createElement('div');
        card.className = 'suspect-card';
        card.draggable = true;
        card.dataset.suspectId = suspect.id;
        card.dataset.type = 'suspect';
        
        card.innerHTML = `
            <div class="suspect-avatar">${suspect.emoji}</div>
            <div class="suspect-info">
                <div class="suspect-name">${suspect.name}</div>
                <div class="suspect-motive">${suspect.motive}</div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

function renderEvidence() {
    const container = document.getElementById('evidenceGrid');
    container.innerHTML = '';
    
    setTimeout(() => {
        currentCase.evidence.forEach((evidence, index) => {
            setTimeout(() => {
                addEvidenceCard(evidence);
                gameState.collectedEvidence.push(evidence.id);
                updateEvidenceCount();
            }, index * 800);
        });
    }, 1000);
}

function addEvidenceCard(evidence) {
    const container = document.getElementById('evidenceGrid');
    const card = document.createElement('div');
    card.className = 'evidence-card fade-in';
    card.draggable = true;
    card.dataset.evidenceId = evidence.id;
    card.dataset.type = 'evidence';
    
    card.innerHTML = `
        <div class="evidence-icon">${evidence.icon}</div>
        <div class="evidence-title">${evidence.name}</div>
    `;
    
    container.appendChild(card);
    if (soundSystem) soundSystem.play('collect');
    
    gsap.from(card, {
        duration: 0.5,
        scale: 0,
        rotation: 180,
        ease: 'back.out(1.7)'
    });
}

function renderTimeline() {
    const container = document.getElementById('timeline');
    container.innerHTML = '';
    
    currentCase.timeline.forEach((item, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-time">${item.time}</div>
            <div class="timeline-content">${item.event}</div>
        `;
        container.appendChild(timelineItem);
        
        gsap.from(timelineItem, {
            duration: 0.5,
            x: 20,
            opacity: 0,
            delay: index * 0.1
        });
    });
}

function updateEvidenceCount() {
    document.getElementById('evidenceCount').textContent = gameState.collectedEvidence.length;
}

function startTimer() {
    setInterval(() => {
        const elapsed = Date.now() - gameState.startTime;
        const minutes = Math.floor(elapsed / 60000);
        const seconds = Math.floor((elapsed % 60000) / 1000);
        document.getElementById('caseTimer').textContent = 
            `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }, 1000);
}


// Drag and Drop System
function setupDragAndDrop() {
    const boardCanvas = document.getElementById('boardCanvas');
    
    document.addEventListener('dragstart', (e) => {
        if (e.target.draggable) {
            e.dataTransfer.effectAllowed = 'copy';
            e.dataTransfer.setData('text/plain', JSON.stringify({
                type: e.target.dataset.type,
                id: e.target.dataset.suspectId || e.target.dataset.evidenceId
            }));
            e.target.style.opacity = '0.5';
        }
    });
    
    document.addEventListener('dragend', (e) => {
        if (e.target.draggable) {
            e.target.style.opacity = '1';
        }
    });
    
    boardCanvas.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
    });
    
    boardCanvas.addEventListener('drop', (e) => {
        e.preventDefault();
        const data = JSON.parse(e.dataTransfer.getData('text/plain'));
        const rect = boardCanvas.getBoundingClientRect();
        const x = e.clientX - rect.left + boardCanvas.scrollLeft;
        const y = e.clientY - rect.top + boardCanvas.scrollTop;
        
        addItemToBoard(data, x, y);
    });
}

function addItemToBoard(data, x, y) {
    const boardCanvas = document.getElementById('boardCanvas');
    const item = document.createElement('div');
    item.className = `board-item ${data.type}-item`;
    item.dataset.type = data.type;
    item.dataset.id = data.id;
    item.style.left = x + 'px';
    item.style.top = y + 'px';
    
    let itemData;
    if (data.type === 'suspect') {
        itemData = currentCase.suspects.find(s => s.id === data.id);
        item.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <div style="font-size: 2rem;">${itemData.emoji}</div>
                <div>
                    <div style="font-weight: 600;">${itemData.name}</div>
                    <div style="font-size: 0.8rem; color: var(--text-muted);">${itemData.motive}</div>
                </div>
            </div>
        `;
    } else {
        itemData = currentCase.evidence.find(e => e.id === data.id);
        item.innerHTML = `
            <div style="text-align: center;">
                <div style="font-size: 2.5rem; margin-bottom: 5px;">${itemData.icon}</div>
                <div style="font-size: 0.9rem; font-weight: 600;">${itemData.name}</div>
            </div>
        `;
    }
    
    boardCanvas.appendChild(item);
    gameState.boardItems.push({ element: item, data: itemData, type: data.type });
    
    if (soundSystem) soundSystem.play('click');
    makeDraggableOnBoard(item);
    
    gsap.from(item, {
        duration: 0.5,
        scale: 0,
        rotation: 360,
        ease: 'back.out(1.7)'
    });
    
    if (gameState.boardItems.length > 0) {
        document.querySelector('.drop-zone').style.display = 'none';
    }
}

function makeDraggableOnBoard(element) {
    let isDragging = false;
    let currentX, currentY, initialX, initialY;
    
    element.addEventListener('mousedown', (e) => {
        isDragging = true;
        initialX = e.clientX - parseInt(element.style.left);
        initialY = e.clientY - parseInt(element.style.top);
        element.style.zIndex = '1000';
    });
    
    document.addEventListener('mousemove', (e) => {
        if (isDragging) {
            e.preventDefault();
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;
            element.style.left = currentX + 'px';
            element.style.top = currentY + 'px';
        }
    });
    
    document.addEventListener('mouseup', () => {
        if (isDragging) {
            isDragging = false;
            element.style.zIndex = '1';
        }
    });
}

function setupEventListeners() {
    document.getElementById('clearBoard').addEventListener('click', clearBoard);
    document.getElementById('autoConnect').addEventListener('click', autoConnect);
    document.getElementById('analyzeBtn').addEventListener('click', analyzeEvidence);
    document.getElementById('accuseFab').addEventListener('click', openAccusationModal);
    
    const soundControl = document.getElementById('soundControl');
    if (soundControl) {
        soundControl.addEventListener('click', () => {
            const isMuted = soundSystem ? soundSystem.toggleMute() : false;
            const icon = soundControl.querySelector('i');
            if (icon) {
                icon.className = isMuted ? 'fas fa-volume-mute' : 'fas fa-volume-up';
            }
            if (soundSystem) soundSystem.play('click');
        });
    }
}

function clearBoard() {
    if (confirm('هل أنت متأكد من مسح اللوحة؟')) {
        const boardCanvas = document.getElementById('boardCanvas');
        gameState.boardItems.forEach(item => item.element.remove());
        gameState.boardItems = [];
        gameState.connections = [];
        document.querySelector('.drop-zone').style.display = 'flex';
        
        if (window.lines) {
            window.lines.forEach(line => line.remove());
            window.lines = [];
        }
    }
}

function autoConnect() {
    if (gameState.boardItems.length < 2) {
        alert('يجب إضافة عنصرين على الأقل للربط التلقائي');
        if (soundSystem) soundSystem.play('error');
        return;
    }
    
    if (soundSystem) soundSystem.play('analyze');
    
    if (window.lines) {
        window.lines.forEach(line => line.remove());
    }
    window.lines = [];
    
    gameState.boardItems.forEach(item1 => {
        if (item1.type === 'evidence') {
            gameState.boardItems.forEach(item2 => {
                if (item2.type === 'suspect' && item1.data.relatedTo.includes(item2.data.id)) {
                    createConnection(item1.element, item2.element);
                }
            });
        }
    });
    
    gsap.from('.leader-line', {
        duration: 0.8,
        opacity: 0,
        stagger: 0.1
    });
}

function createConnection(element1, element2) {
    if (typeof LeaderLine !== 'undefined') {
        const line = new LeaderLine(
            element1,
            element2,
            {
                color: 'rgba(0, 212, 255, 0.6)',
                size: 2,
                path: 'fluid',
                startPlug: 'disc',
                endPlug: 'arrow3',
                gradient: true
            }
        );
        
        if (!window.lines) window.lines = [];
        window.lines.push(line);
    }
}

function analyzeEvidence() {
    if (gameState.boardItems.length === 0) {
        alert('يجب إضافة عناصر على اللوحة أولاً');
        if (soundSystem) soundSystem.play('error');
        return;
    }
    
    if (soundSystem) soundSystem.playSuspense();
    
    const suspicionScores = {};
    currentCase.suspects.forEach(suspect => {
        suspicionScores[suspect.id] = suspect.suspicionLevel;
    });
    
    gameState.boardItems.forEach(item => {
        if (item.type === 'evidence') {
            item.data.relatedTo.forEach(suspectId => {
                if (suspicionScores[suspectId]) {
                    suspicionScores[suspectId] += item.data.importance * 0.1;
                }
            });
        }
    });
    
    setTimeout(() => {
        if (soundSystem) soundSystem.play('reveal');
        showAnalysisResults(suspicionScores);
    }, 2000);
    
    gameState.analysisPerformed = true;
}

function showAnalysisResults(scores) {
    const resultsDiv = document.getElementById('analysisResults');
    resultsDiv.style.display = 'block';
    
    gsap.from(resultsDiv, {
        duration: 0.5,
        y: 30,
        opacity: 0
    });
    
    const ctx = document.getElementById('analysisChart').getContext('2d');
    
    if (window.analysisChart) {
        window.analysisChart.destroy();
    }
    
    const labels = currentCase.suspects.map(s => s.name);
    const data = currentCase.suspects.map(s => scores[s.id]);
    
    window.analysisChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'مستوى الشك (%)',
                data: data,
                backgroundColor: data.map(value => 
                    value > 80 ? 'rgba(255, 71, 87, 0.8)' : 
                    value > 60 ? 'rgba(255, 193, 7, 0.8)' : 
                    'rgba(0, 212, 255, 0.8)'
                ),
                borderColor: data.map(value => 
                    value > 80 ? 'rgba(255, 71, 87, 1)' : 
                    value > 60 ? 'rgba(255, 193, 7, 1)' : 
                    'rgba(0, 212, 255, 1)'
                ),
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#e4e4e4'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#e4e4e4'
                    }
                }
            }
        }
    });
    
    const maxScore = Math.max(...data);
    const topSuspect = currentCase.suspects[data.indexOf(maxScore)];
    
    document.getElementById('conclusionText').innerHTML = `
        <h4><i class="fas fa-lightbulb"></i> الاستنتاج:</h4>
        <p>بناءً على تحليل الأدلة، <strong>${topSuspect.name}</strong> هو المشتبه به الرئيسي بنسبة شك <strong>${Math.round(maxScore)}%</strong>.</p>
        <p style="margin-top: 10px; color: var(--text-muted);">
            ${topSuspect.isKiller ? 
                '<i class="fas fa-check-circle" style="color: var(--success-green);"></i> تحليلك صحيح! هذا هو Blacklister الحقيقي.' : 
                '<i class="fas fa-exclamation-triangle" style="color: var(--danger-red);"></i> قد تحتاج لجمع المزيد من الأدلة.'}
        </p>
    `;
}

function closeAnalysis() {
    document.getElementById('analysisResults').style.display = 'none';
}

function openAccusationModal() {
    if (soundSystem) soundSystem.play('dramatic');
    if (soundSystem) soundSystem.playHeartbeat(3000);
    
    const modal = document.getElementById('accusationModal');
    const selection = document.getElementById('suspectSelection');
    selection.innerHTML = '';
    
    currentCase.suspects.forEach(suspect => {
        const option = document.createElement('div');
        option.className = 'suspect-option';
        option.innerHTML = `
            <div class="suspect-option-avatar">${suspect.emoji}</div>
            <div style="font-weight: 600; margin-top: 10px;">${suspect.name}</div>
        `;
        option.onclick = () => makeAccusation(suspect);
        selection.appendChild(option);
    });
    
    modal.classList.add('active');
    
    gsap.from('.modal-content', {
        duration: 0.5,
        scale: 0.8,
        opacity: 0,
        ease: 'back.out(1.7)'
    });
}

function closeAccusationModal() {
    document.getElementById('accusationModal').classList.remove('active');
}

function makeAccusation(suspect) {
    closeAccusationModal();
    
    setTimeout(() => {
        if (suspect.isKiller) {
            showVictoryScreen();
        } else {
            showDefeatScreen(suspect);
        }
    }, 300);
}

function showVictoryScreen() {
    if (soundSystem) soundSystem.playVictory();
    
    gameState.casesCompleted++;
    gameState.score += 100;
    
    const modal = document.getElementById('accusationModal');
    const content = modal.querySelector('.modal-content');
    
    content.innerHTML = `
        <div style="padding: 40px; text-align: center;">
            <div style="font-size: 5rem; margin-bottom: 20px;">🎉</div>
            <h2 style="color: var(--success-green); margin-bottom: 20px;">
                <i class="fas fa-check-circle"></i> تم القبض على Blacklister!
            </h2>
            <p style="font-size: 1.2rem; margin-bottom: 30px;">
                أحسنت! لقد حددت ${currentCase.name} بشكل صحيح.
            </p>
            <div style="background: rgba(46, 213, 115, 0.1); padding: 20px; border-radius: 10px; margin-bottom: 30px;">
                <h3 style="margin-bottom: 15px;">ملخص القضية:</h3>
                <p style="text-align: right; line-height: 1.8;">
                    ${currentCase.summary}
                </p>
                <p style="margin-top: 15px; text-align: right;">
                    <strong>الدافع:</strong> ${currentCase.motive}
                </p>
            </div>
            <div style="margin-bottom: 20px;">
                <p><strong>النقاط المكتسبة:</strong> +100</p>
                <p><strong>إجمالي النقاط:</strong> ${gameState.score}</p>
            </div>
            <button class="btn-back" onclick="showCaseSelection()" style="margin-left: 10px;">
                <i class="fas fa-list"></i> قضية جديدة
            </button>
            <button class="btn-back" onclick="location.href='index.html'">
                <i class="fas fa-home"></i> العودة للرئيسية
            </button>
        </div>
    `;
    
    modal.classList.add('active');
    createConfetti();
}

function showDefeatScreen(suspect) {
    if (soundSystem) soundSystem.playDefeat();
    
    const modal = document.getElementById('accusationModal');
    const content = modal.querySelector('.modal-content');
    
    const realKiller = currentCase.suspects.find(s => s.isKiller);
    
    content.innerHTML = `
        <div style="padding: 40px; text-align: center;">
            <div style="font-size: 5rem; margin-bottom: 20px;">❌</div>
            <h2 style="color: var(--danger-red); margin-bottom: 20px;">
                <i class="fas fa-times-circle"></i> اتهام خاطئ
            </h2>
            <p style="font-size: 1.2rem; margin-bottom: 20px;">
                للأسف، ${suspect.name} ليس Blacklister.
            </p>
            <p style="color: var(--text-muted); margin-bottom: 30px;">
                Blacklister الحقيقي هو <strong>${realKiller.name}</strong>.
            </p>
            <button class="btn-back" onclick="showCaseSelection()" style="margin-left: 10px;">
                <i class="fas fa-redo"></i> حاول مرة أخرى
            </button>
            <button class="btn-back" onclick="location.href='index.html'">
                <i class="fas fa-home"></i> العودة للرئيسية
            </button>
        </div>
    `;
    
    modal.classList.add('active');
}

function createConfetti() {
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${['#00d4ff', '#ffd700', '#ff4757', '#2ed573'][Math.floor(Math.random() * 4)]};
                left: ${Math.random() * 100}%;
                top: -20px;
                border-radius: 50%;
                pointer-events: none;
                z-index: 99999;
            `;
            document.body.appendChild(confetti);
            
            gsap.to(confetti, {
                duration: 2 + Math.random() * 2,
                y: window.innerHeight + 100,
                x: (Math.random() - 0.5) * 200,
                rotation: Math.random() * 720,
                opacity: 0,
                ease: 'power1.in',
                onComplete: () => confetti.remove()
            });
        }, i * 30);
    }
}
