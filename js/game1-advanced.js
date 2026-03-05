// Advanced Time Loop Challenge - Video Game Style

// Initialize Sound System
let soundSystem = null;

// Game State
const advancedGameState = {
    currentTrack: null,
    timeLoops: 5,
    score: 0,
    currentObstacle: 0,
    solutionViewed: false,
    dialogueQueue: [],
    isDialoguePlaying: false
};

// Dialogue System
const dialogues = {
    intro: {
        physics: [
            { character: 'Professor', name: 'البروفيسور', text: 'مرحباً بك في مختبر الفيزياء! أنا البروفيسور وسأكون مرشدك في هذه الرحلة العلمية.' },
            { character: 'Professor', name: 'البروفيسور', text: 'ستواجه 5 تحديات في الفيزياء. استخدم الحلقات الزمنية بحكمة!' },
            { character: 'Player', name: 'أنت', text: 'مستعد للتحدي! 🚀' }
        ],
        history: [
            { character: 'Historian', name: 'المؤرخ', text: 'أهلاً بك في آلة الزمن! سنسافر عبر التاريخ معاً.' },
            { character: 'Historian', name: 'المؤرخ', text: 'ستزور 5 حقب تاريخية مهمة. هل أنت مستعد؟' },
            { character: 'Player', name: 'أنت', text: 'لنبدأ الرحلة! ⚔️' }
        ],
        geography: [
            { character: 'Explorer', name: 'المستكشف', text: 'مرحباً أيها المغامر! أنا دليلك في هذه الرحلة حول العالم.' },
            { character: 'Explorer', name: 'المستكشف', text: 'سنزور 5 بيئات مختلفة. البقاء هو المفتاح!' },
            { character: 'Player', name: 'أنت', text: 'مستعد للمغامرة! 🧭' }
        ],
        languages: [
            { character: 'Linguist', name: 'اللغوي', text: 'Bonjour! مرحباً! Hello! أنا خبير اللغات.' },
            { character: 'Linguist', name: 'اللغوي', text: 'سنتعلم 5 لغات مختلفة. هل أنت مستعد؟' },
            { character: 'Player', name: 'أنت', text: 'نعم! دعنا نبدأ! 📚' }
        ]
    },
    correct: [
        { character: 'Guide', name: 'المرشد', text: 'ممتاز! إجابة صحيحة! ⭐' },
        { character: 'Guide', name: 'المرشد', text: 'رائع! أنت تتقدم بشكل جيد! 🎯' },
        { character: 'Guide', name: 'المرشد', text: 'عمل رائع! استمر هكذا! 🌟' }
    ],
    wrong: [
        { character: 'Guide', name: 'المرشد', text: 'للأسف، هذه ليست الإجابة الصحيحة. حاول مرة أخرى!' },
        { character: 'Guide', name: 'المرشد', text: 'خطأ! لكن لا تقلق، يمكنك المحاولة مرة أخرى.' }
    ],
    victory: [
        { character: 'Guide', name: 'المرشد', text: 'تهانينا! لقد أكملت جميع التحديات بنجاح! 🎉' },
        { character: 'Guide', name: 'المرشد', text: 'أنت بطل حقيقي! نقاطك النهائية: ' }
    ],
    defeat: [
        { character: 'Guide', name: 'المرشد', text: 'للأسف، نفدت الحلقات الزمنية. 😔' },
        { character: 'Guide', name: 'المرشد', text: 'لا تستسلم! حاول مرة أخرى وستنجح! 💪' }
    ]
};

// Character Portraits
const characterPortraits = {
    Professor: '👨‍🔬',
    Historian: '👨‍🏫',
    Explorer: '🧑‍✈️',
    Linguist: '👨‍💼',
    Guide: '🎓',
    Player: '😊'
};

// Initialize Advanced Features
window.addEventListener('DOMContentLoaded', () => {
    // Initialize sound system
    if (typeof SoundSystem !== 'undefined') {
        soundSystem = new SoundSystem();
    }
    
    // Setup dialogue system
    setupDialogueSystem();
    
    // Add particle effects
    createParticleBackground();
    
    // Setup track selection with animations
    setupTrackSelection();
});

function setupDialogueSystem() {
    const continueBtn = document.getElementById('continueBtn');
    if (continueBtn) {
        continueBtn.addEventListener('click', () => {
            if (soundSystem) soundSystem.play('click');
            nextDialogue();
        });
    }
}

function showDialogue(dialogueArray, callback) {
    advancedGameState.dialogueQueue = [...dialogueArray];
    advancedGameState.isDialoguePlaying = true;
    advancedGameState.dialogueCallback = callback;
    
    const dialogueBox = document.getElementById('dialogueBox');
    dialogueBox.style.display = 'flex';
    
    // Animate dialogue box entrance
    gsap.from(dialogueBox, {
        duration: 0.5,
        y: 100,
        opacity: 0,
        ease: 'back.out(1.7)'
    });
    
    nextDialogue();
}

function nextDialogue() {
    if (advancedGameState.dialogueQueue.length === 0) {
        hideDialogue();
        if (advancedGameState.dialogueCallback) {
            advancedGameState.dialogueCallback();
        }
        return;
    }
    
    const dialogue = advancedGameState.dialogueQueue.shift();
    const portrait = document.getElementById('characterPortrait');
    const name = document.getElementById('characterName');
    const text = document.getElementById('dialogueText');
    
    // Update portrait
    portrait.textContent = characterPortraits[dialogue.character] || '😊';
    portrait.style.animation = 'none';
    setTimeout(() => portrait.style.animation = 'portraitBounce 0.5s ease', 10);
    
    // Update name
    name.textContent = dialogue.name;
    
    // Typewriter effect for text
    text.textContent = '';
    let charIndex = 0;
    const typeInterval = setInterval(() => {
        if (charIndex < dialogue.text.length) {
            text.textContent += dialogue.text[charIndex];
            if (soundSystem) soundSystem.playTypewriter();
            charIndex++;
        } else {
            clearInterval(typeInterval);
        }
    }, 30);
}

function hideDialogue() {
    const dialogueBox = document.getElementById('dialogueBox');
    gsap.to(dialogueBox, {
        duration: 0.3,
        y: 100,
        opacity: 0,
        onComplete: () => {
            dialogueBox.style.display = 'none';
            advancedGameState.isDialoguePlaying = false;
        }
    });
}

function setupTrackSelection() {
    document.querySelectorAll('.track-card').forEach((card, index) => {
        // Add entrance animation
        gsap.from(card, {
            duration: 0.8,
            y: 50,
            opacity: 0,
            delay: index * 0.1,
            ease: 'power3.out'
        });
        
        card.addEventListener('click', () => {
            if (soundSystem) soundSystem.play('click');
            advancedGameState.currentTrack = card.dataset.track;
            
            // Show intro dialogue
            showDialogue(dialogues.intro[advancedGameState.currentTrack], () => {
                startAdvancedGame();
            });
        });
        
        // Add hover sound
        card.addEventListener('mouseenter', () => {
            if (soundSystem) soundSystem.play('hover');
        });
    });
}

function startAdvancedGame() {
    advancedGameState.timeLoops = 5;
    advancedGameState.score = 0;
    advancedGameState.currentObstacle = 0;
    advancedGameState.solutionViewed = false;
    
    // Transition to game screen
    const trackSelection = document.getElementById('track-selection');
    const gameScreen = document.getElementById('game-screen');
    
    gsap.to(trackSelection, {
        duration: 0.5,
        opacity: 0,
        scale: 0.9,
        onComplete: () => {
            trackSelection.classList.remove('active');
            gameScreen.classList.add('active');
            
            gsap.from(gameScreen, {
                duration: 0.5,
                opacity: 0,
                scale: 0.9
            });
            
            // Start the original game
            currentTrack = advancedGameState.currentTrack;
            timeLoops = advancedGameState.timeLoops;
            score = advancedGameState.score;
            currentObstacle = advancedGameState.currentObstacle;
            
            updateHUD();
            renderTrack();
            loadChallenge();
        }
    });
}

function createParticleBackground() {
    const canvas = document.getElementById('gameCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 50;
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 2 - 1;
            this.speedY = Math.random() * 2 - 1;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    animateParticles();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Override original checkAnswer to add dialogue
const originalCheckAnswer = window.checkAnswer;
window.checkAnswer = function(selectedIndex) {
    const challenge = gameData[currentTrack].challenges[currentObstacle];
    const buttons = document.querySelectorAll('.option-btn');
    
    buttons.forEach(btn => btn.disabled = true);
    
    if (selectedIndex === challenge.correct) {
        buttons[selectedIndex].classList.add('correct');
        
        // Play success sound
        if (soundSystem) soundSystem.play('success');
        
        // Show correct dialogue
        const randomCorrect = dialogues.correct[Math.floor(Math.random() * dialogues.correct.length)];
        showDialogue([randomCorrect], () => {
            if (solutionViewed) {
                score += 50;
            } else {
                score += 100;
            }
            
            updateHUD();
            
            setTimeout(() => {
                currentObstacle++;
                if (currentObstacle >= gameData[currentTrack].challenges.length) {
                    endAdvancedGame(true);
                } else {
                    moveCharacter();
                    renderTrack();
                    loadChallenge();
                }
            }, 500);
        });
    } else {
        buttons[selectedIndex].classList.add('wrong');
        buttons[challenge.correct].classList.add('correct');
        
        // Play error sound
        if (soundSystem) soundSystem.play('error');
        
        // Show wrong dialogue
        const randomWrong = dialogues.wrong[Math.floor(Math.random() * dialogues.wrong.length)];
        showDialogue([randomWrong], () => {
            timeLoops--;
            updateHUD();
            
            if (timeLoops <= 0) {
                setTimeout(() => endAdvancedGame(false), 1000);
            } else {
                setTimeout(() => {
                    buttons.forEach(btn => {
                        btn.disabled = false;
                        btn.classList.remove('wrong', 'correct');
                    });
                }, 500);
            }
        });
    }
};

function endAdvancedGame(won) {
    if (won) {
        showDialogue([
            ...dialogues.victory,
            { character: 'Guide', name: 'المرشد', text: `نقاطك النهائية: ${score} 🎉` }
        ], () => {
            showScreen('result-screen');
            document.getElementById('result-title').textContent = '🎉 فوز!';
            document.getElementById('result-message').textContent = 'لقد أكملت جميع التحديات!';
            document.getElementById('final-score').textContent = score;
            
            // Play victory sound
            if (soundSystem) soundSystem.playVictory();
            
            // Create confetti
            createConfetti();
        });
    } else {
        showDialogue(dialogues.defeat, () => {
            showScreen('result-screen');
            document.getElementById('result-title').textContent = '⏰ نفدت الحلقات الزمنية';
            document.getElementById('result-message').textContent = 'نفدت الحلقات الزمنية. حاول مرة أخرى!';
            document.getElementById('final-score').textContent = score;
            
            // Play defeat sound
            if (soundSystem) soundSystem.playDefeat();
        });
    }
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

// Add CSS for dialogue animations
const style = document.createElement('style');
style.textContent = `
@keyframes portraitBounce {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.2); }
}

.dialogue-box {
    position: fixed;
    bottom: 50px;
    left: 50%;
    transform: translateX(-50%);
    width: 90%;
    max-width: 800px;
    background: rgba(0, 0, 0, 0.9);
    backdrop-filter: blur(20px);
    border: 3px solid rgba(0, 212, 255, 0.5);
    border-radius: 20px;
    padding: 30px;
    display: none;
    flex-direction: row;
    gap: 20px;
    z-index: 10000;
    box-shadow: 0 10px 50px rgba(0, 212, 255, 0.3);
}

.character-portrait {
    font-size: 5rem;
    flex-shrink: 0;
    filter: drop-shadow(0 0 20px rgba(0, 212, 255, 0.8));
}

.dialogue-content {
    flex: 1;
}

.character-name {
    font-size: 1.5rem;
    font-weight: bold;
    color: #00d4ff;
    margin-bottom: 10px;
    text-shadow: 0 0 10px rgba(0, 212, 255, 0.8);
}

.dialogue-text {
    font-size: 1.2rem;
    line-height: 1.8;
    color: #fff;
    min-height: 60px;
    margin-bottom: 20px;
}

.continue-btn {
    background: linear-gradient(135deg, #00d4ff, #0099cc);
    border: none;
    color: white;
    padding: 12px 30px;
    border-radius: 10px;
    font-size: 1rem;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 5px 20px rgba(0, 212, 255, 0.3);
}

.continue-btn:hover {
    background: linear-gradient(135deg, #0099cc, #00d4ff);
    transform: scale(1.05);
    box-shadow: 0 10px 40px rgba(0, 212, 255, 0.6);
}

.continue-btn:active {
    transform: scale(0.98);
}

@media (max-width: 768px) {
    .dialogue-box {
        flex-direction: column;
        text-align: center;
    }
    
    .character-portrait {
        font-size: 3rem;
    }
}
`;
document.head.appendChild(style);
