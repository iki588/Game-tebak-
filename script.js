let currentLevel = 0;
let score = 0;
let lives = 3;

const domLevel = document.getElementById('level-display');
const domScore = document.getElementById('score');
const domLives = document.getElementById('lives');
const domQuestion = document.getElementById('question-text');
const domSlots = document.getElementById('answer-slots');
const domOptions = document.getElementById('options-container');
const domFeedback = document.getElementById('feedback-msg');

function loadLevel() {
    if (currentLevel >= questions.length) {
        endGame(true);
        return;
    }

    const q = questions[currentLevel];
    
    // Update UI Stats
    domLevel.innerText = currentLevel + 1;
    domScore.innerText = score;
    domLives.innerText = "❤️".repeat(lives);

    // Set Pertanyaan
    domQuestion.innerText = `"${q.q}"`;

    // Buat Slot Kosong
    domSlots.innerHTML = '';
    for (let char of q.a) {
        const slot = document.createElement('div');
        slot.className = 'slot';
        // Jika spasi, buat transparan/kosong visual
        if (char === ' ') {
            slot.style.border = 'none';
            slot.style.boxShadow = 'none';
            slot.style.background = 'transparent';
        } else {
            slot.innerText = ''; // Kosongkan dulu
        }
        domSlots.appendChild(slot);
    }

    // Buat Tombol Pilihan
    domOptions.innerHTML = '';
    // Acak posisi pilihan agar tidak selalu A, B, atau C
    let shuffledOpts = [...q.opts].sort(() => Math.random() - 0.5);
    
    shuffledOpts.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'btn-option';
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(opt);
        domOptions.appendChild(btn);
    });
}

function checkAnswer(userAnswer) {
    const q = questions[currentLevel];
    const slots = document.querySelectorAll('.slot');
    
    // Bersihkan spasi dari jawaban untuk pencocokan slot
    let cleanAnswer = q.a; 
    let slotIndex = 0;

    if (userAnswer === q.a) {
        // BENAR
        // Isi Slot dengan efek ketik
        for (let i = 0; i < q.a.length; i++) {
             if (slots[i].style.background !== 'transparent') {
                slots[i].innerText = q.a[i];
                slots[i].style.backgroundColor = '#55efc4';
             }
        }
        
        score += 10;
        showFeedback("BENAR!", true);
        
        setTimeout(() => {
            currentLevel++;
            loadLevel();
            hideFeedback();
        }, 1500);

    } else {
        // SALAH
        lives--;
        domLives.innerText = "❤️".repeat(lives);
        showFeedback("SALAH!", false);

        if (lives <= 0) {
            endGame(false);
        } else {
            setTimeout(() => {
                hideFeedback();
            }, 1000);
        }
    }
}

function showFeedback(text, isWin) {
    domFeedback.innerText = text;
    domFeedback.style.color = isWin ? '#55efc4' : '#ff7675';
    domFeedback.classList.remove('hidden');
}

function hideFeedback() {
    domFeedback.classList.add('hidden');
}

function endGame(win) {
    domOptions.innerHTML = ''; // Hapus tombol
    domQuestion.innerText = win ? "SELAMAT! KAMU MENAMATKAN GAME INI!" : "GAME OVER! COBA LAGI YA.";
    domSlots.innerHTML = `<button class="btn-option" onclick="location.reload()">MAIN LAGI</button>`;
}

// Mulai Game
loadLevel();