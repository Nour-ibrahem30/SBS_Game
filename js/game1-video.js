// تحويل لعبة الحلقة الزمنية إلى لعبة فيديو

class TimeLoopGameEngine {
    constructor(engine) {
        this.engine = engine;
        this.dialogue = new DialogueSystem();
        this.playerCharacter = null;
        this.currentTrackScene = null;
    }
    
    initTrack(trackName) {
        const trackData = gameData[trackName];
        if (!trackData) return;
        
        // تنظيف الشاشة
        if (this.engine) {
            this.engine.characters = [];
            this.engine.objects = [];
        }
        
        // إضافة شخصية اللاعب
        this.playerCharacter = {
            x: 100,
            y: window.innerHeight / 2,
            emoji: trackData.character,
            scale: 1.5
        };
        
        if (this.engine) {
            this.engine.addCharacter(this.playerCharacter);
        }
        
        // إضافة العقبات
        this.createObstacles(trackData.obstacles);
        
        // تغيير خلفية المشهد
        this.setTrackBackground(trackName);
        
        // عرض رسالة ترحيبية
        this.showTrackIntro(trackData);
    }
    
    createObstacles(obstacles) {
        const spacing = (window.innerWidth - 200) / obstacles.length;
        
        obstacles.forEach((obstacle, index) => {
            const obstacleObj = {
                x: 200 + (spacing * index),
                y: window.innerHeight / 2,
                emoji: obstacle,
                size: 60
            };
            
            if (this.engine) {
                this.engine.addObject(obstacleObj);
            }
        });
    }
    
    setTrackBackground(trackName) {
        if (!this.engine) return;
        
        const backgrounds = {
            physics: 'physics',
            history: 'mansion',
            geography: 'garden',
            languages: 'study'
        };
        
        this.currentTrackScene = backgrounds[trackName] || 'mansion';
    }
    
    showTrackIntro(trackData) {
        const messages = {
            physics: 'مرحباً بك في عالم الفيزياء! استعد لاختبار معرفتك بالحركة والطاقة.',
            history: 'ادخل إلى عالم التاريخ! اكتشف الأحداث العظيمة والشخصيات المؤثرة.',
            geography: 'استكشف عالم الجغرافيا! تعلم عن البيئات المختلفة ومهارات البقاء.',
            languages: 'انطلق في رحلة اللغات! أتقن لغات متعددة من حول العالم.'
        };
        
        const trackNames = {
            physics: 'الفيزياء',
            history: 'التاريخ',
            geography: 'الجغرافيا',
            languages: 'اللغات'
        };
        
        const trackKey = Object.keys(gameData).find(key => gameData[key] === trackData);
        
        if (this.dialogue) {
            this.dialogue.show(
                { emoji: trackData.icon, name: trackNames[trackKey] || 'المسار' },
                messages[trackKey] || 'مرحباً بك في المسار!',
                () => {
                    console.log('بدء المسار');
                }
            );
        }
        
        // تأثيرات بصرية
        if (this.engine) {
            this.engine.createParticles(
                window.innerWidth / 2,
                window.innerHeight / 2,
                30,
                '#667eea'
            );
        }
    }
    
    moveToObstacle(obstacleIndex) {
        if (!this.playerCharacter || !this.engine) return;
        
        const spacing = (window.innerWidth - 200) / 5;
        const targetX = 200 + (spacing * obstacleIndex);
        
        // تحريك الشخصية
        this.engine.moveCharacter(0, targetX, this.playerCharacter.y, 1000);
        
        // تأثيرات الحركة
        setTimeout(() => {
            this.engine.createParticles(targetX, this.playerCharacter.y, 15, '#ffd700');
        }, 1000);
    }
    
    showChallenge(challenge, onAnswer) {
        if (!this.dialogue) return;
        
        // عرض السؤال
        this.dialogue.show(
            { emoji: '❓', name: challenge.title },
            challenge.question,
            () => {
                // عرض الخيارات
                this.showChoices(challenge, onAnswer);
            }
        );
        
        // اهتزاز الكاميرا
        if (this.engine) {
            this.engine.shakeCamera(3, 200);
        }
    }
    
    showChoices(challenge, onAnswer) {
        // إنشاء قائمة الخيارات
        let choicesContainer = document.querySelector('.game-choices');
        if (!choicesContainer) {
            choicesContainer = document.createElement('div');
            choicesContainer.className = 'game-choices';
            document.body.appendChild(choicesContainer);
        }
        
        choicesContainer.innerHTML = '';
        choicesContainer.classList.add('active');
        
        challenge.options.forEach((option, index) => {
            const btn = document.createElement('button');
            btn.className = 'game-choice-btn';
            btn.textContent = option;
            btn.addEventListener('click', () => {
                choicesContainer.classList.remove('active');
                onAnswer(index);
            });
            choicesContainer.appendChild(btn);
        });
    }
    
    showCorrectAnswer() {
        // تأثيرات الإجابة الصحيحة
        if (this.engine && this.playerCharacter) {
            this.engine.createParticles(
                this.playerCharacter.x,
                this.playerCharacter.y,
                50,
                '#4CAF50'
            );
        }
        
        // رسالة نجاح
        if (this.dialogue) {
            this.dialogue.show(
                { emoji: '✅', name: 'إجابة صحيحة!' },
                'أحسنت! لقد أجبت بشكل صحيح.',
                () => {
                    console.log('إجابة صحيحة');
                }
            );
        }
    }
    
    showWrongAnswer() {
        // تأثيرات الإجابة الخاطئة
        if (this.engine) {
            this.engine.shakeCamera(10, 500);
        }
        
        // رسالة خطأ
        if (this.dialogue) {
            this.dialogue.show(
                { emoji: '❌', name: 'إجابة خاطئة' },
                'للأسف، الإجابة غير صحيحة. حاول مرة أخرى!',
                () => {
                    console.log('إجابة خاطئة');
                }
            );
        }
    }
    
    showSolution(solution) {
        if (!this.dialogue) return;
        
        this.dialogue.show(
            { emoji: '💡', name: 'الحل' },
            solution,
            () => {
                console.log('عرض الحل');
            }
        );
        
        // تأثيرات بصرية
        if (this.engine && this.playerCharacter) {
            this.engine.createParticles(
                this.playerCharacter.x,
                this.playerCharacter.y,
                20,
                '#FFC107'
            );
        }
    }
    
    showTimeLoopEffect() {
        // تأثير الحلقة الزمنية
        const overlay = document.getElementById('videoOverlay');
        if (overlay) {
            overlay.style.background = 'radial-gradient(circle, rgba(102, 126, 234, 0.5), transparent)';
            overlay.style.animation = 'timeLoopPulse 1s ease';
            
            setTimeout(() => {
                overlay.style.background = '';
                overlay.style.animation = '';
            }, 1000);
        }
        
        // اهتزاز قوي
        if (this.engine) {
            this.engine.shakeCamera(15, 800);
        }
    }
    
    showVictory(score) {
        // مشهد النصر
        const transition = document.createElement('div');
        transition.className = 'scene-transition active';
        transition.innerHTML = `
            <div style="text-align: center;">
                <div style="font-size: 4rem; margin-bottom: 20px;">🎉</div>
                <div style="font-size: 2rem; margin-bottom: 10px;">فوز!</div>
                <div style="font-size: 1.5rem;">النقاط: ${score}</div>
            </div>
        `;
        document.body.appendChild(transition);
        
        // تأثيرات الاحتفال
        if (this.engine) {
            for (let i = 0; i < 100; i++) {
                setTimeout(() => {
                    this.engine.createParticles(
                        Math.random() * window.innerWidth,
                        Math.random() * window.innerHeight,
                        5,
                        ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1'][Math.floor(Math.random() * 4)]
                    );
                }, i * 50);
            }
        }
        
        setTimeout(() => transition.remove(), 5000);
    }
    
    showGameOver() {
        // مشهد الخسارة
        const transition = document.createElement('div');
        transition.className = 'scene-transition active';
        transition.innerHTML = `
            <div style="text-align: center;">
                <div style="font-size: 4rem; margin-bottom: 20px;">⏰</div>
                <div style="font-size: 2rem; margin-bottom: 10px;">نفدت الحلقات الزمنية</div>
                <div style="font-size: 1.2rem;">حاول مرة أخرى!</div>
            </div>
        `;
        document.body.appendChild(transition);
        
        // تأثير بصري
        if (this.engine) {
            this.engine.shakeCamera(20, 1000);
        }
        
        setTimeout(() => transition.remove(), 4000);
    }
}

// إضافة تأثير الحلقة الزمنية في CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes timeLoopPulse {
        0%, 100% { opacity: 0; }
        50% { opacity: 1; }
    }
`;
document.head.appendChild(style);

// تهيئة محرك اللعبة
let timeLoopEngine;
window.addEventListener('DOMContentLoaded', () => {
    if (typeof gameEngine !== 'undefined') {
        timeLoopEngine = new TimeLoopGameEngine(gameEngine);
    }
});

// دمج مع نظام اللعبة الأصلي
if (typeof startGame !== 'undefined') {
    const originalStartGame = startGame;
    startGame = function() {
        originalStartGame();
        if (timeLoopEngine && currentTrack) {
            timeLoopEngine.initTrack(currentTrack);
        }
    };
}

if (typeof checkAnswer !== 'undefined') {
    const originalCheckAnswer = checkAnswer;
    checkAnswer = function(selectedIndex) {
        const challenge = gameData[currentTrack].challenges[currentObstacle];
        const isCorrect = selectedIndex === challenge.correct;
        
        if (isCorrect && timeLoopEngine) {
            timeLoopEngine.showCorrectAnswer();
            setTimeout(() => {
                originalCheckAnswer(selectedIndex);
                if (timeLoopEngine) {
                    timeLoopEngine.moveToObstacle(currentObstacle + 1);
                }
            }, 2000);
        } else if (!isCorrect && timeLoopEngine) {
            timeLoopEngine.showWrongAnswer();
            timeLoopEngine.showTimeLoopEffect();
            setTimeout(() => {
                originalCheckAnswer(selectedIndex);
            }, 2000);
        } else {
            originalCheckAnswer(selectedIndex);
        }
    };
}

if (typeof endGame !== 'undefined') {
    const originalEndGame = endGame;
    endGame = function(won) {
        if (timeLoopEngine) {
            if (won) {
                timeLoopEngine.showVictory(score);
            } else {
                timeLoopEngine.showGameOver();
            }
        }
        setTimeout(() => {
            originalEndGame(won);
        }, 3000);
    };
}
