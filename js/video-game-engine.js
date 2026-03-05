// محرك ألعاب الفيديو
class VideoGameEngine {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        
        this.characters = [];
        this.objects = [];
        this.particles = [];
        this.camera = { x: 0, y: 0, zoom: 1 };
        
        this.init();
    }
    
    init() {
        window.addEventListener('resize', () => this.resize());
        this.animate();
    }
    
    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }
    
    clear() {
        this.ctx.clearRect(0, 0, this.width, this.height);
    }
    
    drawBackground(scene) {
        // رسم الخلفية حسب المشهد
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
        
        switch(scene) {
            case 'mansion':
                gradient.addColorStop(0, '#2c3e50');
                gradient.addColorStop(1, '#34495e');
                break;
            case 'study':
                gradient.addColorStop(0, '#1a1a2e');
                gradient.addColorStop(1, '#16213e');
                break;
            case 'garden':
                gradient.addColorStop(0, '#0f2027');
                gradient.addColorStop(1, '#203a43');
                break;
            default:
                gradient.addColorStop(0, '#1e3c72');
                gradient.addColorStop(1, '#2a5298');
        }
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // رسم نجوم في الخلفية
        this.drawStars();
    }
    
    drawStars() {
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        for (let i = 0; i < 100; i++) {
            const x = Math.random() * this.width;
            const y = Math.random() * this.height;
            const size = Math.random() * 2;
            this.ctx.beginPath();
            this.ctx.arc(x, y, size, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }
    
    drawCharacter(character) {
        const { x, y, emoji, scale = 1 } = character;
        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.scale(scale, scale);
        this.ctx.font = '60px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        
        // ظل الشخصية
        this.ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        this.ctx.shadowBlur = 10;
        this.ctx.shadowOffsetY = 5;
        
        this.ctx.fillText(emoji, 0, 0);
        this.ctx.restore();
    }
    
    drawObject(obj) {
        const { x, y, emoji, size = 40 } = obj;
        this.ctx.font = `${size}px Arial`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(emoji, x, y);
    }
    
    createParticles(x, y, count = 10, color = '#ffd700') {
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 5,
                vy: (Math.random() - 0.5) * 5 - 2,
                life: 1,
                color: color
            });
        }
    }
    
    updateParticles() {
        this.particles = this.particles.filter(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // جاذبية
            p.life -= 0.02;
            return p.life > 0;
        });
    }
    
    drawParticles() {
        this.particles.forEach(p => {
            this.ctx.globalAlpha = p.life;
            this.ctx.fillStyle = p.color;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            this.ctx.fill();
        });
        this.ctx.globalAlpha = 1;
    }
    
    animate() {
        this.clear();
        this.drawBackground('mansion');
        
        // رسم الكائنات
        this.objects.forEach(obj => this.drawObject(obj));
        
        // رسم الشخصيات
        this.characters.forEach(char => this.drawCharacter(char));
        
        // تحديث ورسم الجسيمات
        this.updateParticles();
        this.drawParticles();
        
        requestAnimationFrame(() => this.animate());
    }
    
    addCharacter(character) {
        this.characters.push(character);
    }
    
    addObject(object) {
        this.objects.push(object);
    }
    
    moveCharacter(index, targetX, targetY, duration = 1000) {
        const char = this.characters[index];
        if (!char) return;
        
        const startX = char.x;
        const startY = char.y;
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeProgress = progress < 0.5 
                ? 2 * progress * progress 
                : 1 - Math.pow(-2 * progress + 2, 2) / 2;
            
            char.x = startX + (targetX - startX) * easeProgress;
            char.y = startY + (targetY - startY) * easeProgress;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        animate();
    }
    
    shakeCamera(intensity = 10, duration = 500) {
        const startTime = Date.now();
        const originalX = this.camera.x;
        const originalY = this.camera.y;
        
        const shake = () => {
            const elapsed = Date.now() - startTime;
            if (elapsed < duration) {
                this.camera.x = originalX + (Math.random() - 0.5) * intensity;
                this.camera.y = originalY + (Math.random() - 0.5) * intensity;
                requestAnimationFrame(shake);
            } else {
                this.camera.x = originalX;
                this.camera.y = originalY;
            }
        };
        
        shake();
    }
}

// تهيئة المحرك عند تحميل الصفحة
let gameEngine;
window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    if (canvas) {
        gameEngine = new VideoGameEngine('gameCanvas');
        
        // إضافة شخصيات ابتدائية
        gameEngine.addCharacter({
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
            emoji: '🕵️',
            scale: 1.5
        });
        
        // إضافة كائنات البيئة
        gameEngine.addObject({
            x: 200,
            y: 300,
            emoji: '🏛️',
            size: 80
        });
        
        gameEngine.addObject({
            x: window.innerWidth - 200,
            y: 300,
            emoji: '🌳',
            size: 60
        });
    }
});
