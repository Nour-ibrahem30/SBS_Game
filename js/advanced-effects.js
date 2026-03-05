// تأثيرات متقدمة لألعاب الفيديو

// نظام الإضاءة الديناميكية
class LightingSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.lights = [];
    }
    
    addLight(x, y, radius, color, intensity = 1) {
        this.lights.push({ x, y, radius, color, intensity });
    }
    
    render() {
        this.lights.forEach(light => {
            const gradient = this.ctx.createRadialGradient(
                light.x, light.y, 0,
                light.x, light.y, light.radius
            );
            
            gradient.addColorStop(0, `rgba(${this.hexToRgb(light.color)}, ${light.intensity})`);
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
            
            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        });
    }
    
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? 
            `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : 
            '255, 255, 255';
    }
}

// نظام الصوت (محاكاة بصرية)
class SoundSystem {
    playSound(type) {
        const soundEffects = {
            'click': () => this.createSoundWave('#667eea'),
            'success': () => this.createSoundBurst('#4CAF50'),
            'error': () => this.createSoundShake('#f44336'),
            'collect': () => this.createSoundSparkle('#ffd700'),
            'dialogue': () => this.createSoundPulse('#3498db')
        };
        
        if (soundEffects[type]) {
            soundEffects[type]();
        }
    }
    
    createSoundWave(color) {
        const wave = document.createElement('div');
        wave.style.cssText = `
            position: fixed;
            left: 50%;
            top: 50%;
            width: 20px;
            height: 20px;
            border: 3px solid ${color};
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            animation: soundWaveExpand 0.8s ease-out forwards;
        `;
        document.body.appendChild(wave);
        setTimeout(() => wave.remove(), 800);
    }
    
    createSoundBurst(color) {
        for (let i = 0; i < 8; i++) {
            const burst = document.createElement('div');
            const angle = (i / 8) * Math.PI * 2;
            burst.style.cssText = `
                position: fixed;
                left: 50%;
                top: 50%;
                width: 4px;
                height: 20px;
                background: ${color};
                pointer-events: none;
                z-index: 9999;
                transform-origin: center;
                transform: rotate(${angle}rad);
                animation: burstExpand 0.6s ease-out forwards;
            `;
            document.body.appendChild(burst);
            setTimeout(() => burst.remove(), 600);
        }
    }
    
    createSoundShake(color) {
        document.body.style.animation = 'soundShake 0.3s ease';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 300);
    }
    
    createSoundSparkle(color) {
        for (let i = 0; i < 12; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.textContent = '✨';
                sparkle.style.cssText = `
                    position: fixed;
                    left: ${Math.random() * 100}%;
                    top: ${Math.random() * 100}%;
                    font-size: 2rem;
                    pointer-events: none;
                    z-index: 9999;
                    animation: sparkleFloat 1s ease-out forwards;
                `;
                document.body.appendChild(sparkle);
                setTimeout(() => sparkle.remove(), 1000);
            }, i * 50);
        }
    }
    
    createSoundPulse(color) {
        const pulse = document.createElement('div');
        pulse.style.cssText = `
            position: fixed;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background: ${color};
            opacity: 0;
            pointer-events: none;
            z-index: 9998;
            animation: soundPulse 0.5s ease;
        `;
        document.body.appendChild(pulse);
        setTimeout(() => pulse.remove(), 500);
    }
}

// نظام الكاميرا السينمائية
class CinematicCamera {
    constructor(engine) {
        this.engine = engine;
        this.effects = [];
    }
    
    panTo(x, y, duration = 1000) {
        const startX = this.engine.camera.x;
        const startY = this.engine.camera.y;
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = this.easeInOutCubic(progress);
            
            this.engine.camera.x = startX + (x - startX) * eased;
            this.engine.camera.y = startY + (y - startY) * eased;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        animate();
    }
    
    zoomTo(targetZoom, duration = 1000) {
        const startZoom = this.engine.camera.zoom;
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = this.easeInOutCubic(progress);
            
            this.engine.camera.zoom = startZoom + (targetZoom - startZoom) * eased;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        animate();
    }
    
    shake(intensity = 10, duration = 500) {
        this.engine.shakeCamera(intensity, duration);
    }
    
    flash(color = '#ffffff', duration = 300) {
        const flash = document.createElement('div');
        flash.style.cssText = `
            position: fixed;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background: ${color};
            pointer-events: none;
            z-index: 9999;
            animation: cameraFlash ${duration}ms ease;
        `;
        document.body.appendChild(flash);
        setTimeout(() => flash.remove(), duration);
    }
    
    easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }
}

// نظام الجسيمات المتقدم
class AdvancedParticleSystem {
    constructor(engine) {
        this.engine = engine;
    }
    
    createExplosion(x, y, count = 30) {
        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2;
            const speed = 2 + Math.random() * 3;
            this.engine.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 1,
                color: ['#ff6b6b', '#ffd700', '#4ecdc4', '#45b7d1'][Math.floor(Math.random() * 4)],
                size: 3 + Math.random() * 3
            });
        }
    }
    
    createTrail(x, y, color = '#667eea') {
        this.engine.particles.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            life: 0.8,
            color: color,
            size: 2
        });
    }
    
    createFireworks(x, y) {
        // انفجار أولي
        setTimeout(() => {
            this.createExplosion(x, y, 50);
            
            // انفجارات ثانوية
            for (let i = 0; i < 5; i++) {
                setTimeout(() => {
                    const offsetX = (Math.random() - 0.5) * 100;
                    const offsetY = (Math.random() - 0.5) * 100;
                    this.createExplosion(x + offsetX, y + offsetY, 20);
                }, i * 200);
            }
        }, 500);
    }
}

// إضافة الأنماط المطلوبة
const advancedStyles = document.createElement('style');
advancedStyles.textContent = `
    @keyframes burstExpand {
        0% { transform: scale(0) rotate(var(--angle)); opacity: 1; }
        100% { transform: scale(3) rotate(var(--angle)); opacity: 0; }
    }
    
    @keyframes soundShake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes sparkleFloat {
        0% { transform: translateY(0) scale(0); opacity: 0; }
        50% { opacity: 1; }
        100% { transform: translateY(-50px) scale(1); opacity: 0; }
    }
    
    @keyframes soundPulse {
        0%, 100% { opacity: 0; }
        50% { opacity: 0.3; }
    }
    
    @keyframes cameraFlash {
        0% { opacity: 1; }
        100% { opacity: 0; }
    }
`;
document.head.appendChild(advancedStyles);

// تصدير الأنظمة
window.SoundSystem = SoundSystem;
window.CinematicCamera = CinematicCamera;
window.AdvancedParticleSystem = AdvancedParticleSystem;
window.LightingSystem = LightingSystem;

// تهيئة الأنظمة
let soundSystem, cinematicCamera, particleSystem, lightingSystem;

window.addEventListener('DOMContentLoaded', () => {
    soundSystem = new SoundSystem();
    
    if (typeof gameEngine !== 'undefined') {
        cinematicCamera = new CinematicCamera(gameEngine);
        particleSystem = new AdvancedParticleSystem(gameEngine);
        
        const canvas = document.getElementById('gameCanvas');
        if (canvas) {
            lightingSystem = new LightingSystem(canvas);
            
            // إضافة أضواء افتراضية
            lightingSystem.addLight(window.innerWidth / 2, window.innerHeight / 2, 300, '#667eea', 0.3);
        }
    }
});
