// تأثيرات صوتية بصرية
function createVisualEffect(type, x, y) {
    const effect = document.createElement('div');
    effect.className = `visual-effect ${type}`;
    effect.style.left = x + 'px';
    effect.style.top = y + 'px';
    document.body.appendChild(effect);
    
    setTimeout(() => {
        effect.remove();
    }, 1000);
}

// إضافة تأثيرات النقر
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('option-btn') || 
        e.target.classList.contains('choice-btn') ||
        e.target.classList.contains('track-card')) {
        createRipple(e.clientX, e.clientY);
    }
});

function createRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.className = 'ripple-effect';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// إضافة نجوم عند الإجابة الصحيحة
function createStars(element) {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const star = document.createElement('div');
            star.className = 'star-particle';
            star.textContent = '⭐';
            const rect = element.getBoundingClientRect();
            star.style.left = (rect.left + rect.width / 2) + 'px';
            star.style.top = (rect.top + rect.height / 2) + 'px';
            document.body.appendChild(star);
            
            setTimeout(() => {
                star.remove();
            }, 1000);
        }, i * 100);
    }
}

// إضافة تأثير اهتزاز عند الإجابة الخاطئة
function shakeElement(element) {
    element.classList.add('shake-animation');
    setTimeout(() => {
        element.classList.remove('shake-animation');
    }, 500);
}
