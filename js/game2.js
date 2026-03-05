const mysteryData = {
    suspects: [
        { name: 'الليدي فيكتوريا', emoji: '👩‍🦰', motive: 'نزاع على الميراث', investigated: false },
        { name: 'الخادم جيمس', emoji: '🤵', motive: 'أجور غير مدفوعة', investigated: false },
        { name: 'الدكتور هاريسون', emoji: '👨‍⚕️', motive: 'إخفاء خطأ طبي', investigated: false },
        { name: 'الطاهي مارسيل', emoji: '👨‍🍳', motive: 'منافسة مهنية', investigated: false }
    ],
    
    scenes: {
        intro: {
            title: 'القصر الكبير - مسرح الجريمة',
            description: 'تم العثور على اللورد بلاكوود ميتاً في مكتبه. كان الباب مقفلاً من الداخل، وهناك علامات صراع. يجب عليك التحقيق مع المشتبه بهم وجمع الأدلة لحل هذا اللغز.',
            emoji: '🏛️',
            choices: [
                { text: 'فحص مسرح الجريمة', next: 'crime_scene' },
                { text: 'مقابلة الليدي فيكتوريا', next: 'victoria_1' },
                { text: 'استجواب الخادم', next: 'butler_1' }
            ]
        },
        
        crime_scene: {
            title: 'فحص المكتب',
            description: 'تلاحظ كأساً مكسوراً على الأرض، ورسالة محترقة جزئياً في المدفأة، وعلامات غريبة على مزلاج النافذة. خزنة الضحية مفتوحة وفارغة.',
            emoji: '🔍',
            clue: 'كأس مكسور مع آثار مهدئ',
            choices: [
                { text: 'تحليل الرسالة المحترقة', next: 'letter_clue' },
                { text: 'فحص النافذة', next: 'window_clue' },
                { text: 'مقابلة المشتبه بهم', next: 'suspect_choice' }
            ]
        },
        
        letter_clue: {
            title: 'الرسالة المحترقة',
            description: 'تستعيد أجزاء من الرسالة. تذكر "ديناً يجب دفعه" وموقعة بالحرف الأول "ه". قد يكون هذا مهماً.',
            emoji: '📜',
            clue: 'رسالة تذكر ديناً، موقعة بـ "ه"',
            choices: [
                { text: 'مواجهة الدكتور هاريسون بشأن الرسالة', next: 'harrison_confrontation' },
                { text: 'متابعة التحقيق', next: 'suspect_choice' }
            ]
        },
        
        window_clue: {
            title: 'التحقيق في النافذة',
            description: 'يظهر مزلاج النافذة علامات كسر من الخارج، لكن لا توجد آثار أقدام في الحديقة أدناه. يبدو هذا مفتعلاً.',
            emoji: '🪟',
            clue: 'دليل على اقتحام مزيف',
            choices: [
                { text: 'سؤال الخادم عن الوصول', next: 'butler_2' },
                { text: 'العودة لمقابلات المشتبه بهم', next: 'suspect_choice' }
            ]
        },
        
        victoria_1: {
            title: 'مقابلة: الليدي فيكتوريا',
            description: 'تبدو الليدي فيكتوريا هادئة لكن متوترة. تدعي أنها كانت في غرفتها طوال المساء. ترتجف يداها قليلاً عندما تذكر الميراث.',
            emoji: '👩‍🦰',
            clue: 'فيكتوريا متوترة بشأن الميراث',
            choices: [
                { text: 'الضغط عليها بشأن الميراث', next: 'victoria_2' },
                { text: 'السؤال عن علاقتها بالضحية', next: 'victoria_relationship' },
                { text: 'مقابلة شخص آخر', next: 'suspect_choice' }
            ]
        }
,
        
        victoria_2: {
            title: 'Victoria Under Pressure',
            description: 'She admits she needed money desperately, but insists she would never harm her uncle. She mentions seeing Dr. Harrison leaving the study earlier that evening.',
            emoji: '👩‍🦰',
            clue: 'Victoria saw Dr. Harrison at the study',
            choices: [
                { text: 'Investigate Dr. Harrison', next: 'harrison_1' },
                { text: 'Continue questioning Victoria', next: 'victoria_relationship' }
            ]
        },
        
        victoria_relationship: {
            title: 'Family Dynamics',
            description: 'Victoria reveals that Lord Blackwood was planning to change his will. She seems genuinely upset about his death.',
            emoji: '👩‍🦰',
            clue: 'Will was about to be changed',
            choices: [
                { text: 'Ask who else knew about the will', next: 'will_knowledge' },
                { text: 'Interview other suspects', next: 'suspect_choice' }
            ]
        },
        
        butler_1: {
            title: 'Interview: Butler James',
            description: 'The butler maintains his composure. He states he served Lord Blackwood dinner at 7 PM and didn\'t see him again. His alibi seems solid.',
            emoji: '🤵',
            clue: 'Butler served dinner at 7 PM',
            choices: [
                { text: 'Ask about his wages dispute', next: 'butler_2' },
                { text: 'Question his access to the study', next: 'butler_access' },
                { text: 'Interview someone else', next: 'suspect_choice' }
            ]
        },
        
        butler_2: {
            title: 'The Wages Dispute',
            description: 'James admits Lord Blackwood owed him six months of wages. He appears bitter but claims he was in the kitchen all evening with Chef Marcel.',
            emoji: '🤵',
            clue: 'Butler has alibi with Chef Marcel',
            choices: [
                { text: 'Verify alibi with Chef Marcel', next: 'chef_1' },
                { text: 'Continue investigation', next: 'suspect_choice' }
            ]
        },
        
        butler_access: {
            title: 'Keys to the Estate',
            description: 'The butler admits he has keys to every room, including the study. However, he insists the study was locked when he tried to enter at 9 PM.',
            emoji: '🔑',
            clue: 'Butler has master keys',
            choices: [
                { text: 'Ask who else has keys', next: 'key_holders' },
                { text: 'Interview other suspects', next: 'suspect_choice' }
            ]
        },
        
        harrison_1: {
            title: 'Interview: Dr. Harrison',
            description: 'Dr. Harrison is defensive. He admits visiting Lord Blackwood that evening to discuss a "private medical matter" but left before 8 PM.',
            emoji: '👨‍⚕️',
            clue: 'Harrison visited before 8 PM',
            choices: [
                { text: 'Press him about the medical matter', next: 'harrison_medical' },
                { text: 'Ask about the letter signed "H"', next: 'harrison_confrontation' },
                { text: 'Interview someone else', next: 'suspect_choice' }
            ]
        },
        
        harrison_medical: {
            title: 'Medical Secrets',
            description: 'Dr. Harrison reluctantly reveals that Lord Blackwood discovered he had been prescribing unnecessary treatments to wealthy patients. Blackwood threatened to report him.',
            emoji: '💊',
            clue: 'Harrison faced professional ruin',
            choices: [
                { text: 'This gives him strong motive!', next: 'harrison_motive' },
                { text: 'Continue gathering evidence', next: 'suspect_choice' }
            ]
        },
        
        harrison_confrontation: {
            title: 'The Letter Evidence',
            description: 'When shown the letter fragment, Dr. Harrison\'s face goes pale. He admits writing it, begging Lord Blackwood not to destroy his career. He claims he left peacefully after their discussion.',
            emoji: '📜',
            clue: 'Harrison wrote the threatening letter',
            choices: [
                { text: 'Accuse Dr. Harrison', next: 'accuse_harrison' },
                { text: 'Gather more evidence first', next: 'suspect_choice' }
            ]
        },
        
        harrison_motive: {
            title: 'Strong Motive Discovered',
            description: 'Dr. Harrison had everything to lose. His career, reputation, and freedom were at stake. But did he act on it?',
            emoji: '⚖️',
            clue: 'Harrison\'s career was threatened',
            choices: [
                { text: 'Accuse Dr. Harrison now', next: 'accuse_harrison' },
                { text: 'Investigate further', next: 'suspect_choice' }
            ]
        },
        
        chef_1: {
            title: 'Interview: Chef Marcel',
            description: 'Chef Marcel is agitated. He mentions that Lord Blackwood criticized his cooking publicly, damaging his reputation. He claims he was in the kitchen with the butler all evening.',
            emoji: '👨‍🍳',
            clue: 'Chef confirms butler\'s alibi',
            choices: [
                { text: 'Ask about the dinner he prepared', next: 'chef_dinner' },
                { text: 'Question the alibi timing', next: 'chef_alibi' },
                { text: 'Interview others', next: 'suspect_choice' }
            ]
        },
        
        chef_dinner: {
            title: 'The Last Meal',
            description: 'Marcel prepared Lord Blackwood\'s favorite meal. He mentions adding a special wine from the cellar. When asked, he becomes defensive about his professional skills.',
            emoji: '🍷',
            clue: 'Special wine served with dinner',
            choices: [
                { text: 'Investigate the wine', next: 'wine_clue' },
                { text: 'Continue questioning', next: 'chef_alibi' }
            ]
        },
        
        chef_alibi: {
            title: 'Verifying the Timeline',
            description: 'Marcel insists he was with James from 7:30 PM onwards. However, you notice he seems uncertain about specific times.',
            emoji: '⏰',
            clue: 'Chef\'s timeline is vague',
            choices: [
                { text: 'Press for exact times', next: 'timeline_pressure' },
                { text: 'Interview other suspects', next: 'suspect_choice' }
            ]
        },
        
        wine_clue: {
            title: 'The Poisoned Wine',
            description: 'You test the wine bottle and discover traces of a powerful sedative - the same found in the broken glass! This is the murder weapon.',
            emoji: '☠️',
            clue: 'Wine contained sedative',
            choices: [
                { text: 'Who had access to sedatives?', next: 'sedative_access' },
                { text: 'Confront the Chef', next: 'accuse_chef' }
            ]
        },
        
        sedative_access: {
            title: 'Access to Sedatives',
            description: 'Only Dr. Harrison would have easy access to medical sedatives. But the Chef prepared the wine. Could they be working together?',
            emoji: '💉',
            clue: 'Only doctor has sedatives',
            choices: [
                { text: 'Accuse Dr. Harrison', next: 'accuse_harrison' },
                { text: 'Look for conspiracy', next: 'conspiracy_theory' }
            ]
        },
        
        suspect_choice: {
            title: 'Continue Investigation',
            description: 'You review your clues. Who should you investigate next?',
            emoji: '🤔',
            choices: [
                { text: 'Interview Lady Victoria', next: 'victoria_1' },
                { text: 'Question Butler James', next: 'butler_1' },
                { text: 'Interrogate Dr. Harrison', next: 'harrison_1' },
                { text: 'Talk to Chef Marcel', next: 'chef_1' },
                { text: 'Make an accusation', next: 'final_accusation' }
            ]
        },
        
        final_accusation: {
            title: 'Time to Decide',
            description: 'Based on all the evidence you\'ve gathered, who do you believe is the murderer?',
            emoji: '⚖️',
            choices: [
                { text: 'Accuse Lady Victoria', next: 'accuse_victoria' },
                { text: 'Accuse Butler James', next: 'accuse_butler' },
                { text: 'Accuse Dr. Harrison', next: 'accuse_harrison' },
                { text: 'Accuse Chef Marcel', next: 'accuse_chef' }
            ]
        },
        
        accuse_victoria: {
            title: 'Wrong Accusation',
            description: 'Lady Victoria breaks down crying. She admits she needed money, but she loved her uncle. The real killer escapes justice.',
            emoji: '❌',
            result: 'failure',
            killer: 'Dr. Harrison'
        },
        
        accuse_butler: {
            title: 'Wrong Accusation',
            description: 'Butler James maintains his innocence. His alibi with Chef Marcel holds up. You\'ve accused the wrong person.',
            emoji: '❌',
            result: 'failure',
            killer: 'Dr. Harrison'
        },
        
        accuse_harrison: {
            title: 'Case Solved!',
            description: 'Dr. Harrison confesses! He drugged the wine with sedatives, knowing the butler would serve it. When Lord Blackwood became unconscious, Harrison entered through the window (he had a key), staged the scene, and left. His career and freedom were at stake.',
            emoji: '✅',
            result: 'success',
            killer: 'Dr. Harrison'
        },
        
        accuse_chef: {
            title: 'Wrong Accusation',
            description: 'Chef Marcel is shocked. While he had motive, he didn\'t have access to the sedatives. The real killer remains free.',
            emoji: '❌',
            result: 'failure',
            killer: 'Dr. Harrison'
        }
    }
};

let currentScene = 'intro';
let collectedClues = [];
let investigatedSuspects = new Set();

document.getElementById('start-investigation').addEventListener('click', () => {
    showScreen('game-screen');
    loadScene('intro');
});

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function loadScene(sceneId) {
    currentScene = sceneId;
    const scene = mysteryData.scenes[sceneId];
    
    document.getElementById('scene-title').textContent = scene.title;
    document.getElementById('scene-description').textContent = scene.description;
    document.getElementById('scene-image').textContent = scene.emoji;
    
    if (scene.clue && !collectedClues.includes(scene.clue)) {
        collectedClues.push(scene.clue);
        updateCluesList();
        playSound('clue');
    }
    
    const choicesContainer = document.getElementById('choices-container');
    choicesContainer.innerHTML = '';
    
    scene.choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.textContent = choice.text;
        btn.addEventListener('click', () => {
            playSound('choice');
            if (scene.result) {
                endGame(scene.result, scene.killer);
            } else {
                loadScene(choice.next);
            }
        });
        choicesContainer.appendChild(btn);
    });
    
    updateSuspectsList();
}

function updateCluesList() {
    const cluesList = document.getElementById('clues-list');
    cluesList.innerHTML = '';
    
    if (collectedClues.length === 0) {
        cluesList.innerHTML = '<p style="opacity: 0.6;">لا توجد أدلة بعد...</p>';
        return;
    }
    
    collectedClues.forEach(clue => {
        const div = document.createElement('div');
        div.className = 'clue-item';
        div.textContent = '🔎 ' + clue;
        cluesList.appendChild(div);
    });
}

function updateSuspectsList() {
    const suspectsList = document.getElementById('suspects-list');
    suspectsList.innerHTML = '';
    
    mysteryData.suspects.forEach(suspect => {
        const div = document.createElement('div');
        div.className = 'suspect-item';
        if (investigatedSuspects.has(suspect.name)) {
            div.classList.add('investigated');
        }
        div.innerHTML = `${suspect.emoji} <strong>${suspect.name}</strong><br><small>${suspect.motive}</small>`;
        suspectsList.appendChild(div);
        
        if (currentScene.includes(suspect.name.toLowerCase().split(' ')[1]) || 
            currentScene.includes(suspect.name.toLowerCase().split(' ')[0].toLowerCase())) {
            investigatedSuspects.add(suspect.name);
        }
    });
}

function endGame(result, killer) {
    showScreen('result-screen');
    
    if (result === 'success') {
        document.getElementById('result-title').textContent = '🎉 تم حل القضية!';
        document.getElementById('result-message').innerHTML = `
            <p>عمل تحقيقي ممتاز! لقد حددت القاتل بشكل صحيح.</p>
            <p style="margin-top: 1rem;">جمعت ${collectedClues.length} دليلاً وحققت مع ${investigatedSuspects.size} مشتبه بهم.</p>
        `;
        document.getElementById('case-summary').textContent = `قتل الدكتور هاريسون اللورد بلاكوود لمنع كشف خطئه الطبي. استخدم معرفته الطبية لتخدير الضحية وافتعل المشهد ليبدو كاقتحام.`;
        playSound('success');
    } else {
        document.getElementById('result-title').textContent = '❌ القضية لم تُحل';
        document.getElementById('result-message').innerHTML = `
            <p>للأسف، اتهمت الشخص الخطأ.</p>
            <p style="margin-top: 1rem;">القاتل الحقيقي كان ${killer}.</p>
        `;
        document.getElementById('case-summary').textContent = `كان الدكتور هاريسون هو القاتل الحقيقي. كان لديه أقوى دافع (تدمير مهنته)، والوسيلة (الوصول للمهدئات)، والفرصة (زار تلك الأمسية). الأدلة كانت تشير إليه طوال الوقت.`;
        playSound('failure');
    }
}

function playSound(type) {
    // Placeholder for sound effects
    console.log(`Playing ${type} sound`);
}

updateCluesList();
updateSuspectsList();
