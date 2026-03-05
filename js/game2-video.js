// تحويل لعبة المحقق إلى لعبة فيديو

// نظام الحوار
class DialogueSystem {
    constructor() {
        this.dialogueBox = document.getElementById('dialogueBox');
        this.characterPortrait = document.getElementById('characterPortrait');
        this.characterName = document.getElementById('characterName');
        this.dialogueText = document.getElementById('dialogueText');
        this.continueBtn = document.getElementById('continueBtn');
        
        this.currentDialogue = null;
        this.onComplete = null;
        
        if (this.continueBtn) {
            this.continueBtn.addEventListener('click', () => this.next());
        }
    }
    
    show(character, text, onComplete) {
        this.currentDialogue = { character, text };
        this.onComplete = onComplete;
        
        if (this.characterPortrait) {
            this.characterPortrait.textContent = character.emoji;
        }
        if (this.characterName) {
            this.characterName.textContent = character.name;
        }
        if (this.dialogueText) {
            this.dialogueText.textContent = '';
            this.typeText(text);
        }
        
        if (this.dialogueBox) {
            this.dialogueBox.classList.add('active');
        }
        
        // تأثير صوتي بصري
        this.createSoundWave();
    }
    
    typeText(text, index = 0) {
        if (index < text.length) {
            this.dialogueText.textContent += text[index];
            setTimeout(() => this.typeText(text, index + 1), 30);
        }
    }
    
    hide() {
        if (this.dialogueBox) {
            this.dialogueBox.classList.remove('active');
        }
    }
    
    next() {
        this.hide();
        if (this.onComplete) {
            this.onComplete();
        }
    }
    
    createSoundWave() {
        const wave = document.createElement('div');
        wave.className = 'sound-wave';
        wave.style.left = '50%';
        wave.style.top = '50%';
        document.body.appendChild(wave);
        
        setTimeout(() => wave.remove(), 1000);
    }
}

// نظام المشاهد السينمائية
class CinematicScene {
    constructor(engine) {
        this.engine = engine;
        this.dialogue = new DialogueSystem();
    }
    
    playIntro(onComplete) {
        // مشهد افتتاحي
        const transition = document.createElement('div');
        transition.className = 'scene-transition active';
        transition.textContent = '🏛️ القصر الكبير - ليلة الجريمة';
        document.body.appendChild(transition);
        
        setTimeout(() => {
            transition.remove();
            this.showCrimeScene(onComplete);
        }, 3000);
    }
    
    showCrimeScene(onComplete) {
        // إضافة مؤثرات المطر
        this.createRainEffect();
        
        // عرض حوار المحقق
        this.dialogue.show(
            { emoji: '🕵️', name: 'المحقق' },
            'لقد وقعت جريمة قتل في هذا القصر. يجب علي التحقيق وكشف الحقيقة.',
            () => {
                if (onComplete) onComplete();
            }
        );
        
        // تحريك الكاميرا
        if (this.engine) {
            this.engine.shakeCamera(5, 300);
        }
    }
    
    createRainEffect() {
        const weatherEffect = document.createElement('div');
        weatherEffect.className = 'weather-effect';
        weatherEffect.id = 'rainEffect';
        
        for (let i = 0; i < 50; i++) {
            const drop = document.createElement('div');
            drop.className = 'rain-drop';
            drop.style.left = Math.random() * 100 + '%';
            drop.style.animationDelay = Math.random() * 2 + 's';
            drop.style.animationDuration = (Math.random() * 0.5 + 0.5) + 's';
            weatherEffect.appendChild(drop);
        }
        
        document.body.appendChild(weatherEffect);
    }
    
    showSuspectInterview(suspect, onComplete) {
        // تحريك الشخصية للمركز
        if (this.engine && this.engine.characters.length > 0) {
            this.engine.moveCharacter(0, window.innerWidth / 2, window.innerHeight / 2, 800);
        }
        
        // عرض حوار المشتبه به
        setTimeout(() => {
            this.dialogue.show(
                suspect,
                suspect.dialogue || 'أنا بريء من هذه الجريمة!',
                onComplete
            );
        }, 900);
        
        // إضافة جسيمات
        if (this.engine) {
            this.engine.createParticles(
                window.innerWidth / 2,
                window.innerHeight / 2,
                20,
                '#3498db'
            );
        }
    }
    
    showClueDiscovered(clue, onComplete) {
        // تأثير اكتشاف دليل
        const clueEffect = document.createElement('div');
        clueEffect.className = 'particle-effect';
        clueEffect.style.left = '50%';
        clueEffect.style.top = '50%';
        
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = '0';
            particle.style.top = '0';
            particle.style.animationDelay = (i * 0.05) + 's';
            clueEffect.appendChild(particle);
        }
        
        document.body.appendChild(clueEffect);
        
        setTimeout(() => clueEffect.remove(), 2000);
        
        // عرض الدليل
        this.dialogue.show(
            { emoji: '🔍', name: 'دليل جديد' },
            '✨ ' + clue,
            onComplete
        );
        
        // اهتزاز الكاميرا
        if (this.engine) {
            this.engine.shakeCamera(3, 200);
        }
    }
}

// تهيئة نظام اللعبة
let cinematicScene;
window.addEventListener('DOMContentLoaded', () => {
    if (typeof gameEngine !== 'undefined') {
        cinematicScene = new CinematicScene(gameEngine);
        
        // تشغيل المشهد الافتتاحي
        setTimeout(() => {
            if (cinematicScene) {
                cinematicScene.playIntro(() => {
                    console.log('المشهد الافتتاحي انتهى');
                });
            }
        }, 1000);
    }
});

// دمج مع نظام اللعبة الأصلي
if (typeof loadScene !== 'undefined') {
    const originalLoadScene = loadScene;
    loadScene = function(sceneId) {
        // تشغيل المشهد السينمائي أولاً
        if (cinematicScene) {
            const scene = mysteryData.scenes[sceneId];
            if (scene && scene.clue) {
                cinematicScene.showClueDiscovered(scene.clue, () => {
                    originalLoadScene(sceneId);
                });
                return;
            }
        }
        originalLoadScene(sceneId);
    };
}
