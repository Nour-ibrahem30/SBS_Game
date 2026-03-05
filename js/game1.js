const gameData = {
    physics: {
        icon: '⚛️',
        character: '🚀',
        obstacles: ['🌊', '⛰️', '🌪️', '⚡', '🔥'],
        challenges: [
            {
                title: 'تحدي الحركة',
                question: 'سيارة تتسارع من 0 إلى 60 كم/ساعة في 5 ثوانٍ. ما هو تسارعها؟',
                options: ['10 كم/ساعة/ث', '12 كم/ساعة/ث', '15 كم/ساعة/ث', '20 كم/ساعة/ث'],
                correct: 1,
                solution: 'التسارع = التغير في السرعة / الزمن = (60 - 0) / 5 = 12 كم/ساعة/ث'
            },
            {
                title: 'تحدي الطاقة',
                question: 'أي شكل من أشكال الطاقة يمتلكه شريط مطاطي ممدود؟',
                options: ['طاقة حركية', 'طاقة كامنة', 'طاقة حرارية', 'طاقة كيميائية'],
                correct: 1,
                solution: 'الشريط المطاطي الممدود يخزن طاقة كامنة مرنة، والتي يمكن تحويلها إلى طاقة حركية عند إطلاقها.'
            },
            {
                title: 'تحدي القوة',
                question: 'ما هو قانون نيوتن الأول للحركة؟',
                options: ['القوة = الكتلة × التسارع', 'الجسم الساكن يبقى ساكناً ما لم تؤثر عليه قوة', 'لكل فعل رد فعل مساوٍ', 'الطاقة = الكتلة × مربع السرعة'],
                correct: 1,
                solution: 'ينص قانون نيوتن الأول على أن الجسم الساكن يبقى ساكناً، والجسم المتحرك يبقى متحركاً ما لم تؤثر عليه قوة خارجية.'
            },
            {
                title: 'تحدي الجاذبية',
                question: 'على أي كوكب سيكون وزنك الأكبر؟',
                options: ['المريخ', 'المشتري', 'الزهرة', 'عطارد'],
                correct: 1,
                solution: 'المشتري لديه أقوى جاذبية بين جميع كواكب المجموعة الشمسية، لذا سيكون وزنك الأكبر هناك.'
            },
            {
                title: 'تحدي الموجات',
                question: 'ما هي سرعة الضوء في الفراغ؟',
                options: ['300,000 كم/ث', '150,000 كم/ث', '450,000 كم/ث', '600,000 كم/ث'],
                correct: 0,
                solution: 'سرعة الضوء في الفراغ تقريباً 300,000 كيلومتر في الثانية (أو 3 × 10⁸ م/ث).'
            }
        ]
    },
    history: {
        icon: '🏛️',
        character: '⚔️',
        obstacles: ['🛡️', '🏰', '⚓', '🗡️', '👑'],
        challenges: [
            {
                title: 'روما القديمة',
                question: 'من كان أول إمبراطور روماني؟',
                options: ['يوليوس قيصر', 'أغسطس', 'نيرون', 'قسطنطين'],
                correct: 1,
                solution: 'أصبح أغسطس (أوكتافيان) أول إمبراطور روماني عام 27 قبل الميلاد بعد هزيمة مارك أنطوني وكليوباترا.'
            }
,
            {
                title: 'الحرب العالمية الثانية',
                question: 'في أي عام انتهت الحرب العالمية الثانية؟',
                options: ['1943', '1944', '1945', '1946'],
                correct: 2,
                solution: 'انتهت الحرب العالمية الثانية عام 1945 باستسلام ألمانيا في مايو واليابان في سبتمبر بعد القنابل الذرية.'
            },
            {
                title: 'عصر النهضة',
                question: 'من رسم لوحة الموناليزا؟',
                options: ['مايكل أنجلو', 'ليوناردو دافنشي', 'رافائيل', 'دوناتيلو'],
                correct: 1,
                solution: 'رسم ليوناردو دافنشي لوحة الموناليزا بين عامي 1503-1519 خلال عصر النهضة الإيطالية.'
            },
            {
                title: 'الثورة الأمريكية',
                question: 'متى تم التوقيع على إعلان الاستقلال؟',
                options: ['1774', '1775', '1776', '1777'],
                correct: 2,
                solution: 'تم التوقيع على إعلان الاستقلال في 4 يوليو 1776، مما يمثل استقلال أمريكا عن بريطانيا.'
            },
            {
                title: 'مصر القديمة',
                question: 'ما كان الغرض الأساسي من الأهرامات؟',
                options: ['معابد', 'مقابر للفراعنة', 'مراصد فلكية', 'حصون'],
                correct: 1,
                solution: 'بُنيت الأهرامات كمقابر فخمة للفراعنة وزوجاتهم، تحتوي على كنوز للحياة الآخرة.'
            }
        ]
    },
    geography: {
        icon: '🌍',
        character: '🧭',
        obstacles: ['🏔️', '🌊', '🏜️', '🌲', '❄️'],
        challenges: [
            {
                title: 'غابات الأمازون',
                question: 'ماذا يجب أن تفعل إذا ضللت الطريق في غابات الأمازون؟',
                options: ['اتبع الماء نحو المصب', 'تسلق أطول شجرة', 'امشِ في دوائر', 'ابقَ في مكان واحد'],
                correct: 0,
                solution: 'اتباع الماء نحو المصب في الأمازون عادة يؤدي إلى الحضارة، حيث تُبنى المستوطنات بالقرب من الأنهار.'
            },
            {
                title: 'البقاء في الصحراء',
                question: 'ما هي أكبر صحراء حارة في العالم؟',
                options: ['صحراء جوبي', 'الصحراء الكبرى', 'الصحراء العربية', 'صحراء كالاهاري'],
                correct: 1,
                solution: 'الصحراء الكبرى في أفريقيا هي أكبر صحراء حارة، تغطي حوالي 9 ملايين كيلومتر مربع.'
            },
            {
                title: 'التضاريس الجبلية',
                question: 'ما هو أعلى جبل في العالم؟',
                options: ['كي 2', 'كانغشينجونغا', 'جبل إيفرست', 'لوتسي'],
                correct: 2,
                solution: 'جبل إيفرست هو الأعلى بارتفاع 8,849 متر (29,032 قدم) فوق مستوى سطح البحر.'
            },
            {
                title: 'الملاحة البحرية',
                question: 'أي محيط هو الأكبر؟',
                options: ['المحيط الأطلسي', 'المحيط الهندي', 'المحيط المتجمد الشمالي', 'المحيط الهادئ'],
                correct: 3,
                solution: 'المحيط الهادئ هو الأكبر، يغطي أكثر من 63 مليون ميل مربع.'
            },
            {
                title: 'البقاء في القطب الشمالي',
                question: 'ما لون الملابس الأفضل للظهور في الثلج؟',
                options: ['أبيض', 'أزرق', 'أحمر/برتقالي', 'أخضر'],
                correct: 2,
                solution: 'الملابس الحمراء أو البرتقالية توفر أفضل تباين مع الثلج الأبيض، مما يجعلك أكثر وضوحاً للإنقاذ.'
            }
        ]
    },
    languages: {
        icon: '💬',
        character: '📚',
        obstacles: ['🇬🇧', '🇪🇸', '🇩🇪', '🇮🇹', '🇫🇷'],
        challenges: [
            {
                title: 'قواعد اللغة الإنجليزية',
                question: 'أي جملة صحيحة نحوياً؟',
                options: ['She don\'t like apples', 'She doesn\'t likes apples', 'She doesn\'t like apples', 'She not like apples'],
                correct: 2,
                solution: 'الشكل الصحيح يستخدم "doesn\'t" (does not) مع الشكل الأساسي للفعل "like".'
            },
            {
                title: 'أساسيات الإسبانية',
                question: 'ماذا تعني "Buenos días" بالعربية؟',
                options: ['مساء الخير', 'صباح الخير', 'بعد الظهر', 'وداعاً'],
                correct: 1,
                solution: '"Buenos días" تعني "صباح الخير" بالعربية.'
            },
            {
                title: 'مفردات الألمانية',
                question: 'ما هي "شكراً" بالألمانية؟',
                options: ['Bitte', 'Danke', 'Guten Tag', 'Auf Wiedersehen'],
                correct: 1,
                solution: '"Danke" تعني "شكراً" بالألمانية. "Bitte" تعني "من فضلك" أو "عفواً".'
            },
            {
                title: 'عبارات إيطالية',
                question: 'كيف تقول "مرحباً" بالإيطالية؟',
                options: ['Grazie', 'Ciao', 'Prego', 'Arrivederci'],
                correct: 1,
                solution: '"Ciao" هي الطريقة غير الرسمية لقول "مرحباً" أو "وداعاً" بالإيطالية.'
            },
            {
                title: 'الأرقام الفرنسية',
                question: 'ما هو "عشرة" بالفرنسية؟',
                options: ['Huit', 'Neuf', 'Dix', 'Onze'],
                correct: 2,
                solution: '"Dix" هي الكلمة الفرنسية لـ "عشرة". (Huit=8, Neuf=9, Onze=11)'
            }
        ]
    }
};

let currentTrack = null;
let timeLoops = 5;
let score = 0;
let currentObstacle = 0;
let solutionViewed = false;

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

document.querySelectorAll('.track-card').forEach(card => {
    card.addEventListener('click', () => {
        currentTrack = card.dataset.track;
        startGame();
    });
});

function startGame() {
    timeLoops = 5;
    score = 0;
    currentObstacle = 0;
    solutionViewed = false;
    
    updateHUD();
    renderTrack();
    showScreen('game-screen');
    loadChallenge();
}

function updateHUD() {
    document.getElementById('loops').textContent = timeLoops;
    document.getElementById('score').textContent = score;
    document.getElementById('obstacle-num').textContent = `${currentObstacle + 1}/${gameData[currentTrack].challenges.length}`;
}

function renderTrack() {
    const character = document.getElementById('character');
    character.textContent = gameData[currentTrack].character;
    
    const container = document.getElementById('obstacles-container');
    container.innerHTML = '';
    
    gameData[currentTrack].obstacles.forEach((obstacle, index) => {
        const div = document.createElement('div');
        div.className = 'obstacle';
        div.textContent = obstacle;
        if (index === currentObstacle) div.classList.add('active');
        if (index < currentObstacle) div.classList.add('completed');
        container.appendChild(div);
    });
}

function loadChallenge() {
    const challenge = gameData[currentTrack].challenges[currentObstacle];
    document.getElementById('challenge-title').textContent = challenge.title;
    document.getElementById('challenge-question').textContent = challenge.question;
    document.getElementById('solution-display').classList.add('hidden');
    solutionViewed = false;
    
    const optionsContainer = document.getElementById('challenge-options');
    optionsContainer.innerHTML = '';
    
    challenge.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.addEventListener('click', () => checkAnswer(index));
        optionsContainer.appendChild(btn);
    });
}

document.getElementById('view-solution-btn').addEventListener('click', () => {
    if (timeLoops > 0 && !solutionViewed) {
        timeLoops--;
        solutionViewed = true;
        updateHUD();
        
        const challenge = gameData[currentTrack].challenges[currentObstacle];
        const solutionDiv = document.getElementById('solution-display');
        solutionDiv.innerHTML = `<strong>💡 Solution:</strong> ${challenge.solution}`;
        solutionDiv.classList.remove('hidden');
        
        if (timeLoops === 0) {
            setTimeout(() => endGame(false), 2000);
        }
    }
});

function checkAnswer(selectedIndex) {
    const challenge = gameData[currentTrack].challenges[currentObstacle];
    const buttons = document.querySelectorAll('.option-btn');
    
    buttons.forEach(btn => btn.disabled = true);
    
    if (selectedIndex === challenge.correct) {
        buttons[selectedIndex].classList.add('correct');
        
        // إضافة تأثير النجوم
        if (typeof createStars === 'function') {
            createStars(buttons[selectedIndex]);
        }
        
        if (solutionViewed) {
            score += 50;
        } else {
            score += 100;
        }
        
        updateHUD();
        
        setTimeout(() => {
            currentObstacle++;
            if (currentObstacle >= gameData[currentTrack].challenges.length) {
                endGame(true);
            } else {
                moveCharacter();
                renderTrack();
                loadChallenge();
            }
        }, 1500);
    } else {
        buttons[selectedIndex].classList.add('wrong');
        buttons[challenge.correct].classList.add('correct');
        
        // إضافة تأثير الاهتزاز
        if (typeof shakeElement === 'function') {
            shakeElement(buttons[selectedIndex]);
        }
        
        timeLoops--;
        updateHUD();
        
        if (timeLoops <= 0) {
            setTimeout(() => endGame(false), 2000);
        } else {
            setTimeout(() => {
                buttons.forEach(btn => {
                    btn.disabled = false;
                    btn.classList.remove('wrong', 'correct');
                });
            }, 1500);
        }
    }
}

function moveCharacter() {
    const character = document.getElementById('character');
    const progress = (currentObstacle / gameData[currentTrack].challenges.length) * 80;
    character.style.left = `${20 + progress}%`;
}

function endGame(won) {
    showScreen('result-screen');
    
    if (won) {
        document.getElementById('result-title').textContent = '🎉 فوز!';
        document.getElementById('result-message').textContent = 'لقد أكملت جميع التحديات!';
    } else {
        document.getElementById('result-title').textContent = '⏰ نفدت الحلقات الزمنية';
        document.getElementById('result-message').textContent = 'نفدت الحلقات الزمنية. حاول مرة أخرى!';
    }
    
    document.getElementById('final-score').textContent = score;
}
