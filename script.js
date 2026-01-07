let timerInterval = null;
let totalSeconds = 0;
let isRunning = false;

const display = document.getElementById('display');
const minutesInput = document.getElementById('minutes');
const secondsInput = document.getElementById('seconds');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

// 表示を更新
function updateDisplay() {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    display.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// タイマー開始
function startTimer() {
    if (totalSeconds === 0) {
        const minutes = parseInt(minutesInput.value) || 0;
        const seconds = parseInt(secondsInput.value) || 0;
        totalSeconds = minutes * 60 + seconds;
        
        if (totalSeconds === 0) {
            alert('時間を設定してください');
            return;
        }
    }
    
    isRunning = true;
    startBtn.disabled = true;
    stopBtn.disabled = false;
    minutesInput.disabled = true;
    secondsInput.disabled = true;
    
    timerInterval = setInterval(() => {
        totalSeconds--;
        updateDisplay();
        
        if (totalSeconds <= 0) {
            stopTimer();
            display.textContent = '00:00';
            alert('時間になりました！');
            playNotificationSound();
        }
    }, 1000);
}

// タイマー停止
function stopTimer() {
    isRunning = false;
    clearInterval(timerInterval);
    startBtn.disabled = false;
    stopBtn.disabled = true;
}

// タイマーリセット
function resetTimer() {
    stopTimer();
    totalSeconds = 0;
    minutesInput.value = 0;
    secondsInput.value = 0;
    minutesInput.disabled = false;
    secondsInput.disabled = false;
    updateDisplay();
}

// 通知音を再生（オプション）
function playNotificationSound() {
    // ブラウザの通知音を使用
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

// イベントリスナー
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

// 入力値の検証
minutesInput.addEventListener('input', (e) => {
    let value = parseInt(e.target.value) || 0;
    if (value > 59) value = 59;
    if (value < 0) value = 0;
    e.target.value = value;
});

secondsInput.addEventListener('input', (e) => {
    let value = parseInt(e.target.value) || 0;
    if (value > 59) value = 59;
    if (value < 0) value = 0;
    e.target.value = value;
});

// 初期表示
updateDisplay();

