// ============================================
// 🎮 SUPER HEART CODE - БҮХ ФУНКЦИЯНУУД 🎮
// ============================================

// Cursor glow
document.addEventListener('mousemove', (e) => {
    const glow = document.querySelector('.cursor-glow');
    glow.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
});

// Confetti System
const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confettiActive = false;
let particles = [];

function createConfetti() {
    confettiActive = true;
    particles = [];
    for (let i = 0; i < 150; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 8 + 4,
            speedY: Math.random() * 5 + 3,
            speedX: Math.random() * 2 - 1,
            color: `hsl(${Math.random() * 360}, 80%, 60%)`,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5
        });
    }
    animateConfetti();
}

function animateConfetti() {
    if (!confettiActive) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;
        
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation * Math.PI / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
        ctx.restore();
        
        if (p.y > canvas.height) {
            particles.splice(i, 1);
            i--;
        }
    }
    
    if (particles.length === 0) {
        confettiActive = false;
        return;
    }
    requestAnimationFrame(animateConfetti);
}

// Sound effect (simulated)
function playClickSound() {
    // Web Audio API beep
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.frequency.value = 880;
        gainNode.gain.value = 0.1;
        oscillator.start();
        gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 0.3);
        oscillator.stop(audioCtx.currentTime + 0.3);
    } catch(e) { console.log("Audio not supported"); }
}

// ========== 1. MOOD TRACKER ==========
const moodResponses = {
    happy: ["🎉 ГАЙХАЛТАЙ! Чиний инээд ертөнцийг гэрэлтүүлдэг! 🌟", "😊 Өнөөдөр чиний өдөр! Бүх зүйл сайхан болно! ✨"],
    sad: ["🤗 Тэврээд өгье... Чи ганцаараа биш! 💕", "🌈 Гунигтай үе өнгөрнө. Чи хүчтэй! 💪", "🍫 Шоколад идэх цаг боллоо! 🍫"],
    sleepy: ["😴 Хөөрхөн нойрсоорой... Зүүд сайхан байх болно! 🌙", "☕ Кофе уух уу? Эсвэл жоохон амраарай! 🛏️"],
    love: ["💖 ЧИ ГАЙХАЛТАЙ! Хайр хязгааргүй! 💖", "💕 Чи миний зүрхэнд үүрд! 💕", "💘 Хайр бол бүх зүйлийн хариулт! 💘"]
};

document.querySelectorAll('.mood-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const mood = btn.dataset.mood;
        const responses = moodResponses[mood];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        const responseDiv = document.getElementById('moodResponse');
        responseDiv.innerHTML = `<div class="bubble">${randomResponse}</div>`;
        responseDiv.style.animation = 'none';
        setTimeout(() => responseDiv.style.animation = 'fadeInUp 0.5s', 10);
        playClickSound();
        createConfetti();
        
        // Character reaction
        const char = document.getElementById('floatingChar');
        if (mood === 'happy') char.innerHTML = '😄🐻';
        else if (mood === 'sad') char.innerHTML = '🤗🐱';
        else if (mood === 'sleepy') char.innerHTML = '😴🐻‍❄️';
        else char.innerHTML = '💖🐻💖';
        setTimeout(() => char.innerHTML = '🐱', 2000);
    });
});

// ========== 2. DON'T CLICK BUTTON GAME ==========
let clickCount = 0;
const naughtyBtn = document.getElementById('naughtyBtn');
const clickCountSpan = document.getElementById('clickCount');

naughtyBtn.addEventListener('click', (e) => {
    clickCount++;
    clickCountSpan.textContent = `Дарсан тоо: ${clickCount}`;
    playClickSound();
    
    const messages = [
        "😤 БИТГИЙ ДАР ГЭСЭН БИЗ ДЭЭ!",
        "🏃‍♂️ ЗУГТАЖ БАЙНА!",
        "🎨 ӨНГӨӨ СОЛИЛОО!",
        "🤪 ЧИ ҮНЭХЭЭР ЗОРНИГТОЙ БАЙНА!",
        "💢 АНХААРУУЛАА!!!"
    ];
    
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    
    // Show popup message
    const popup = document.createElement('div');
    popup.textContent = randomMsg;
    popup.style.position = 'fixed';
    popup.style.top = '50%';
    popup.style.left = '50%';
    popup.style.transform = 'translate(-50%, -50%)';
    popup.style.background = '#ff4757';
    popup.style.color = 'white';
    popup.style.padding = '20px 40px';
    popup.style.borderRadius = '50px';
    popup.style.zIndex = '10000';
    popup.style.fontSize = '1.5em';
    popup.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
    document.body.appendChild(popup);
    setTimeout(() => popup.remove(), 1500);
    
    // Move button randomly
    const maxX = window.innerWidth - 150;
    const maxY = window.innerHeight - 100;
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    naughtyBtn.style.position = 'fixed';
    naughtyBtn.style.left = `${randomX}px`;
    naughtyBtn.style.top = `${randomY}px`;
    naughtyBtn.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
    
    // Bounce animation
    naughtyBtn.style.transform = 'scale(1.2)';
    setTimeout(() => naughtyBtn.style.transform = 'scale(1)', 200);
    
    createConfetti();
});

// ========== 3. SECRET MESSAGE GENERATOR ==========
const secretMessages = [
    "💖 Чи бол энэ ертөнцийн хамгийн гайхалтай хүн!",
    "✨ Чиний инээмсэглэл мянган нарыг гэрэлтүүлдэг!",
    "🌟 Чи үнэхээр онцгой, бусдаас ялгаатай!",
    "💕 Чамд хайрлахгүй байх боломжгүй!",
    "🦄 Чи шиг хүн энэ дэлхийд ганцхан!",
    "🎵 Чиний дуу хоолой хамгийн сайхан хөгжим!",
    "💫 Одод ч чам шиг гэрэлтэж чадахгүй!"
];

document.getElementById('genMsgBtn').addEventListener('click', () => {
    const name = document.getElementById('userName').value.trim();
    if (!name) {
        alert("🤗 Нэрээ бичээд үзээрэй!");
        return;
    }
    const randomMsg = secretMessages[Math.floor(Math.random() * secretMessages.length)];
    const msgDiv = document.getElementById('secretMessage');
    msgDiv.innerHTML = `<strong>${name}</strong>, ${randomMsg}`;
    document.getElementById('copyMsgBtn').style.display = 'inline-block';
    playClickSound();
    createConfetti();
    
    // Floating hearts
    for(let i = 0; i < 10; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '0px';
        heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
        heart.style.animation = 'floatHeart 2s linear forwards';
        heart.style.pointerEvents = 'none';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 2000);
    }
});

document.getElementById('copyMsgBtn').addEventListener('click', () => {
    const msg = document.getElementById('secretMessage').innerText;
    navigator.clipboard.writeText(msg);
    alert("📋 Хууллаа! Хуваалцаарай! 💕");
});

// ========== 4. VIRTUAL PET ==========
let petHunger = 50;
let petHappiness = 80;
let petType = '🐻';

const petDiv = document.getElementById('virtualPet');
const hungerSpan = document.getElementById('petHunger');
const happinessSpan = document.getElementById('petHappiness');

function updatePetUI() {
    hungerSpan.textContent = `🐻 Өлсгөлөн: ${petHunger}%`;
    happinessSpan.textContent = `😊 Жаргал: ${petHappiness}%`;
    
    if (petHunger > 70) petDiv.innerHTML = '🍖🐻';
    else if (petHunger < 30) petDiv.innerHTML = '😢🐻';
    else petDiv.innerHTML = '🐻💖';
    
    if (petHappiness > 80) petDiv.innerHTML = '🎉🐻🎉';
    else if (petHappiness < 40) petDiv.innerHTML = '😔🐻';
}

document.getElementById('feedPet').addEventListener('click', () => {
    petHunger = Math.max(0, petHunger - 15);
    petHappiness = Math.min(100, petHappiness + 5);
    updatePetUI();
    playClickSound();
    petDiv.style.transform = 'scale(1.2)';
    setTimeout(() => petDiv.style.transform = 'scale(1)', 300);
    
    const feedMsg = document.createElement('div');
    feedMsg.textContent = '🍎 Ням ням... Баярлалаа!';
    feedMsg.style.position = 'absolute';
    feedMsg.style.background = '#a8e6cf';
    feedMsg.style.padding = '5px 10px';
    feedMsg.style.borderRadius = '20px';
    feedMsg.style.fontSize = '0.8em';
    feedMsg.style.animation = 'fadeInUp 0.5s';
    petDiv.parentElement.appendChild(feedMsg);
    setTimeout(() => feedMsg.remove(), 1500);
});

document.getElementById('playPet').addEventListener('click', () => {
    petHappiness = Math.min(100, petHappiness + 15);
    petHunger = Math.min(100, petHunger + 5);
    updatePetUI();
    playClickSound();
    petDiv.style.animation = 'shake 0.3s';
    setTimeout(() => petDiv.style.animation = 'idleBreath 3s ease-in-out infinite', 300);
    createConfetti();
});

document.getElementById('petPet').addEventListener('click', () => {
    petHappiness = Math.min(100, petHappiness + 10);
    updatePetUI();
    playClickSound();
    petDiv.innerHTML = '🥰🐻🥰';
    setTimeout(() => updatePetUI(), 1000);
});

setInterval(() => {
    petHunger = Math.min(100, petHunger + 2);
    if (petHunger > 80) petHappiness = Math.max(0, petHappiness - 3);
    updatePetUI();
}, 30000);

// ========== 5. AI SAVAGE JUDGE ==========
const savageResponses = [
    "🤨 Хмм... Чи илүү сайн чадах байсан!",
    "😏 Интересно... Гэхдээ би чамаас илүү гоё харсан!",
    "😂 Энэ ч юм уу? Ноууу!",
    "💅 Гоё бичжээ! 8/10!",
    "🔥 Чи шоуны од болж чадна!",
    "💀 Энэ юу вэ? Миний нүд шатлаа!",
    "✨ Гайхалтай! Чи төрөлхийн авьяастай!",
    "🤪 Хмм... Эмч дуудъя?"
];

document.getElementById('judgeBtn').addEventListener('click', () => {
    const text = document.getElementById('userText').value.trim();
    if (!text) {
        alert("Ямар нэг юм бичээд үз!");
        return;
    }
    const randomResponse = savageResponses[Math.floor(Math.random() * savageResponses.length)];
    const verdictDiv = document.getElementById('judgeVerdict');
    verdictDiv.innerHTML = `<div class="bubble">⚖️ Шүүгчийн шийдвэр: ${randomResponse}</div>`;
    playClickSound();
    
    if (Math.random() > 0.7) createConfetti();
});

// ========== 6. JOKE GENERATOR ==========
const jokes = [
    "Яагаад программист хүйтэн өрөөнд дургүй вэ? Учир нь тэд 'Windows' хаалттай байдаг! 😂",
    "Чи: 'Би чамд хайртай' Компьютер: 'Хайр гэдэг хувьсагч тодорхойлогдоогүй байна' Чи: 'Тэгвэл одоо тодорхойлъё 💘'",
    "Программист яагаад эмэгтэй хүнтэй гэрлэсэн бэ? Учир нь түүний код 'compile' хийгдсэн! 💻💍",
    "Чи ба миний хайр бол 'while(true)' - хэзээ ч зогсохгүй!",
    "Баавгай компьютер дээр юу хайдаг вэ? 'БЕАР' файлууд! 🐻",
    "Муур яагаад код бичиж чаддаггүй вэ? Учир нь тэр 'keyboard' дээр унтдаг! 🐱"
];

document.getElementById('jokeBtn').addEventListener('click', () => {
    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
    const jokeDiv = document.getElementById('jokeDisplay');
    jokeDiv.innerHTML = randomJoke;
    jokeDiv.style.animation = 'fadeIn 0.5s';
    playClickSound();
});

// ========== 7. SURPRISE ==========
const surprises = [
    "🎉 ЧИ ГАЙХАЛТАЙ! 🎉",
    "💖 ЧАМД ХАЙРТАЙ! 💖",
    "🌟 ЧИ ОДОД Ч ГЭРЭЛТЭЙ! 🌟",
    "🍕 Чамд зориулсан пицца бэлэн! 🍕",
    "🎁 Гэнэтийн бэлэг: 1000 оноо! 🎁"
];

document.getElementById('surpriseBtn').addEventListener('click', () => {
    const randomSurprise = surprises[Math.floor(Math.random() * surprises.length)];
    const surpriseDiv = document.getElementById('surpriseBox');
    surpriseDiv.innerHTML = `<div class="surprise-popup">✨ ${randomSurprise} ✨</div>`;
    playClickSound();
    createConfetti();
    
    setTimeout(() => {
        surpriseDiv.innerHTML = '';
    }, 3000);
});

// ========== 8. FLOATING CHARACTER CLICK ==========
const floatingChar = document.getElementById('floatingChar');
const characters = ['🐱', '🐻', '🐼', '🐨', '🦊', '🐰', '🦄'];
let charIndex = 0;

floatingChar.addEventListener('click', () => {
    charIndex = (charIndex + 1) % characters.length;
    floatingChar.innerHTML = characters[charIndex];
    playClickSound();
    floatingChar.style.transform = 'scale(1.5)';
    setTimeout(() => floatingChar.style.transform = 'scale(1)', 300);
    
    // Random message
    const messages = ["Хөөе! 👋", "Сайн уу! 💕", "Намайг бүү мартаа! 🥺", "Чи гайхалтай! 🌟"];
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    const msgDiv = document.createElement('div');
    msgDiv.textContent = randomMsg;
    msgDiv.style.position = 'fixed';
    msgDiv.style.bottom = '80px';
    msgDiv.style.right = '30px';
    msgDiv.style.background = 'white';
    msgDiv.style.padding = '8px 15px';
    msgDiv.style.borderRadius = '20px';
    msgDiv.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
    msgDiv.style.animation = 'fadeInUp 0.3s';
    document.body.appendChild(msgDiv);
    setTimeout(() => msgDiv.remove(), 2000);
});

// ========== 9. SURPRISE POPUP (Random) ==========
setInterval(() => {
    if (Math.random() > 0.95) {
        const randomMsg = ["💖 Чи гайхалтай шүү!", "🌟 Чи од!", "🎉 Keep going!", "💕 I believe in you!"];
        const msg = randomMsg[Math.floor(Math.random() * randomMsg.length)];
        const popup = document.createElement('div');
        popup.textContent = msg;
        popup.style.position = 'fixed';
        popup.style.bottom = '100px';
        popup.style.left = '20px';
        popup.style.background = '#ff6b6b';
        popup.style.color = 'white';
        popup.style.padding = '12px 24px';
        popup.style.borderRadius = '50px';
        popup.style.zIndex = '9999';
        popup.style.animation = 'fadeInUp 0.3s';
        popup.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
        document.body.appendChild(popup);
        setTimeout(() => popup.remove(), 3000);
    }
}, 15000);

// Add floating hearts CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes floatHeart {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
    }
    .bubble {
        background: #ffe0e7;
        padding: 15px 25px;
        border-radius: 30px;
        display: inline-block;
        animation: fadeInUp 0.3s;
    }
    .surprise-popup {
        background: linear-gradient(135deg, #ffd93d, #ff6b6b);
        padding: 20px;
        border-radius: 30px;
        text-align: center;
        font-weight: bold;
        animation: bounce 0.5s;
    }
`;
document.head.appendChild(style);

// Welcome message
console.log("%c💖 ХАЙРЫН SUPER КОД - ЧАМД ЗОРИУЛАВ! 💖", "color: #ff6b6b; font-size: 20px; font-weight: bold;");
console.log("%cЭнэ кодонд: тоглоом, онигоо, виртуал тэжээвэр, гэнэтийн бэлэг байна! 🎉", "color: purple; font-size: 14px;");