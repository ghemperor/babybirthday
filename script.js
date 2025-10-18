// Current section tracking
let currentSection = 0;
const sections = [
    '.opening-section',
    '.apology-section',
    '.reasons-section',
    '.promise-section',
    '.love-section',
    '.question-section'
];

// Navigate to next section
function nextSection() {
    if (currentSection < sections.length - 1) {
        // Hide current section
        document.querySelector(sections[currentSection]).classList.remove('active');

        // Show next section
        currentSection++;
        document.querySelector(sections[currentSection]).classList.add('active');

        // Update progress dots
        updateProgressDots();

        // Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Add confetti effect on certain sections
        if (currentSection === 3 || currentSection === 4) {
            createConfetti();
        }
    }
}

// Update progress dots
function updateProgressDots() {
    const dots = document.querySelectorAll('.progress-dots .dot');
    dots.forEach((dot, index) => {
        if (index === currentSection) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Handle "Yes" response
function showYesResponse() {
    // Hide question section
    document.querySelector('.question-section').classList.remove('active');

    // Show thank you section
    document.querySelector('.thankyou-section').classList.add('active');

    // Create massive confetti
    createMassiveConfetti();

    // Play celebration sound (if you want to add audio)
    playSound('celebration');

    // Vibrate if supported
    if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200, 100, 200]);
    }
}

// Handle "No" response with moving button
let noClickCount = 0;

// Handle "No" response - Button runs away!
function handleNo() {
    // Button will never be clicked, it runs away!
    moveButtonAway();
}

// Move button away when hover or click
function moveButtonAway() {
    const btnNo = document.getElementById('btnNo');
    const container = btnNo.closest('.answer-buttons');
    
    if (!container) return;
    
    // Get container and button dimensions
    const containerRect = container.getBoundingClientRect();
    const buttonRect = btnNo.getBoundingClientRect();
    
    // Calculate available space
    const maxX = containerRect.width - buttonRect.width - 20;
    const maxY = containerRect.height - buttonRect.height - 20;
    
    // Generate random position (far from current position)
    let randomX, randomY;
    do {
        randomX = Math.random() * maxX;
        randomY = Math.random() * maxY;
    } while (
        Math.abs(randomX - (buttonRect.left - containerRect.left)) < 100 &&
        Math.abs(randomY - (buttonRect.top - containerRect.top)) < 50
    );
    
    // Apply position
    btnNo.style.position = 'absolute';
    btnNo.style.left = randomX + 'px';
    btnNo.style.top = randomY + 'px';
    btnNo.style.transition = 'all 0.3s ease';
    
    // Change text randomly to make it funnier
    const texts = [
        'Chắc chưa? 🥺',
        'Em chắc không? 😢',
        'Anh buồn lắm... 😭',
        'Đừng giận nữa mà 🥹',
        'Tha thứ cho anh đi 😔',
        'Em ơi... 💔'
    ];
    
    noClickCount++;
    if (noClickCount <= texts.length) {
        btnNo.innerHTML = `<span>${texts[noClickCount - 1]}</span>`;
    }
}

// Back to question from sad section
function backToQuestion() {
    document.querySelector('.sad-section').classList.remove('active');
    document.querySelector('.question-section').classList.add('active');
    noClickCount = 0;

    // Reset button
    const btnNo = document.getElementById('btnNo');
    btnNo.innerHTML = '<span>Chưa 😔</span>';
    btnNo.style.position = 'relative';
    btnNo.style.left = '0';
    btnNo.style.top = '0';
}

// Restart journey
function restartJourney() {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Show first section
    currentSection = 0;
    document.querySelector(sections[currentSection]).classList.add('active');

    // Reset progress dots
    updateProgressDots();

    // Reset no button
    noClickCount = 0;
    const btnNo = document.getElementById('btnNo');
    if (btnNo) {
        btnNo.innerHTML = '<span>Chưa 😔</span>';
        btnNo.style.position = 'relative';
        btnNo.style.left = '0';
        btnNo.style.top = '0';
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Create confetti effect
function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#38ef7d'];
    const confettiCount = 30;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            confetti.style.animation = `confettiFall ${2 + Math.random() * 3}s linear forwards`;

            document.body.appendChild(confetti);

            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 50);
    }
}

// Create massive confetti for celebration
function createMassiveConfetti() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#38ef7d', '#11998e'];
    const confettiCount = 100;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.width = (8 + Math.random() * 8) + 'px';
            confetti.style.height = (8 + Math.random() * 8) + 'px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            confetti.style.animation = `confettiFall ${2 + Math.random() * 3}s linear forwards`;

            document.body.appendChild(confetti);

            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 30);
    }
}

// Add confetti animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Music toggle (placeholder)
let musicPlaying = false;
function toggleMusic() {
    musicPlaying = !musicPlaying;
    const musicIcon = document.getElementById('musicIcon');

    if (musicPlaying) {
        musicIcon.textContent = '🎵';
        // Add your music play logic here
        // Example: audio.play();
    } else {
        musicIcon.textContent = '🔇';
        // Add your music pause logic here
        // Example: audio.pause();
    }
}

// Play sound effect (placeholder)
function playSound(type) {
    // You can add Web Audio API or HTML5 Audio here
    // For now, just a placeholder
    if (type === 'celebration') {
        // Play celebration sound
        console.log('Playing celebration sound');
    }
}

// Add sparkle effect on mouse move (mobile touch)
let lastSparkleTime = 0;
document.addEventListener('touchmove', function (e) {
    const now = Date.now();
    if (now - lastSparkleTime > 100) { // Throttle sparkles
        const touch = e.touches[0];
        createSparkle(touch.clientX, touch.clientY);
        lastSparkleTime = now;
    }
});

document.addEventListener('mousemove', function (e) {
    if (Math.random() > 0.95) { // Only create sparkles occasionally
        createSparkle(e.clientX, e.clientY);
    }
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.width = '5px';
    sparkle.style.height = '5px';
    sparkle.style.backgroundColor = '#fff';
    sparkle.style.borderRadius = '50%';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '9998';
    sparkle.style.animation = 'sparkleAnimation 1s ease-out forwards';
    sparkle.style.boxShadow = '0 0 10px #fff';

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Add sparkle animation
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkleAnimation {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: scale(1.5) rotate(180deg);
            opacity: 1;
        }
        100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(sparkleStyle);

// Prevent accidental back navigation
window.addEventListener('beforeunload', function (e) {
    if (currentSection > 0) {
        e.preventDefault();
        e.returnValue = '';
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', function () {
    updateProgressDots();

    // Add touch feedback for mobile
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('touchstart', function () {
            this.style.transform = 'scale(0.95)';
        });
        button.addEventListener('touchend', function () {
            this.style.transform = '';
        });
    });
    
    // Make "No" button run away on hover
    const btnNo = document.getElementById('btnNo');
    if (btnNo) {
        // Run away on hover (desktop)
        btnNo.addEventListener('mouseenter', moveButtonAway);
        
        // Run away on touch start (mobile) - prevent default touch behavior
        btnNo.addEventListener('touchstart', function(e) {
            e.preventDefault();
            e.stopPropagation();
            moveButtonAway();
        }, { passive: false });
    }
});

// Spin Wheel Functionality
let dishes = [
    "Mì udon xào bò",
    "Miến trộn gà Hàn Quốc"
];

let selectedDishes = [];
let spinsLeft = 2;
let isSpinning = false;
let currentRotation = 0;

const canvas = document.getElementById('wheelCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;

// Colors for wheel segments - more colors for when dishes are added
const colors = [
    '#FF6B9D', '#FFA07A', '#FFD93D', '#6BCF7F',
    '#4FC3F7', '#9575CD', '#F06292', '#FFB74D',
    '#EC407A', '#AB47BC', '#5C6BC0', '#42A5F5'
];

function drawWheel() {
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = canvas.width / 2 - 10;
    const sliceAngle = (2 * Math.PI) / dishes.length;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw segments
    dishes.forEach((dish, index) => {
        const startAngle = index * sliceAngle + currentRotation;
        const endAngle = startAngle + sliceAngle;

        // Draw segment
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = colors[index % colors.length];
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Draw text
        ctx.save();
        ctx.translate(centerX, centerY);

        // Calculate middle angle for this segment
        const middleAngle = startAngle + sliceAngle / 2;
        ctx.rotate(middleAngle);

        // Set text properties
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 15px Quicksand';
        ctx.shadowColor = 'rgba(0,0,0,0.5)';
        ctx.shadowBlur = 4;

        // Split text into words for wrapping
        const words = dish.split(' ');
        const maxWidth = radius * 0.7; // Max width for text
        let lines = [];
        let currentLine = '';

        // Word wrapping
        words.forEach((word) => {
            const testLine = currentLine + (currentLine ? ' ' : '') + word;
            const metrics = ctx.measureText(testLine);

            if (metrics.width > maxWidth && currentLine) {
                lines.push(currentLine);
                currentLine = word;
            } else {
                currentLine = testLine;
            }
        });
        if (currentLine) {
            lines.push(currentLine);
        }

        // Draw text lines
        const lineHeight = 18;
        const totalHeight = lines.length * lineHeight;
        const textRadius = radius * 0.75; // Distance from center

        lines.forEach((line, index) => {
            const yOffset = (index - (lines.length - 1) / 2) * lineHeight;
            ctx.fillText(line, textRadius, yOffset);
        });

        ctx.restore();
    });

    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 30, 0, 2 * Math.PI);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 4;
    ctx.stroke();
}

function spinWheel() {
    if (isSpinning || spinsLeft <= 0) return;

    // Check if there are dishes left to spin
    if (dishes.length === 0) {
        alert('Không còn món nào để quay! Hãy thêm món mới vào.');
        return;
    }

    isSpinning = true;
    const spinBtn = document.getElementById('spinBtn');
    spinBtn.disabled = true;

    // Random spin
    const spins = 5 + Math.random() * 5; // 5-10 full rotations
    const extraDegrees = Math.random() * 360;
    const totalRotation = spins * 360 + extraDegrees;
    const duration = 3000; // 3 seconds
    const startTime = Date.now();
    const startRotation = currentRotation;

    function animate() {
        const now = Date.now();
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function for smooth deceleration
        const easeOut = 1 - Math.pow(1 - progress, 3);
        currentRotation = startRotation + (totalRotation * Math.PI / 180) * easeOut;

        drawWheel();

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            // Spin complete
            const finalRotation = currentRotation % (2 * Math.PI);
            const sliceAngle = (2 * Math.PI) / dishes.length;
            const selectedIndex = Math.floor((2 * Math.PI - finalRotation) / sliceAngle) % dishes.length;
            const selectedDish = dishes[selectedIndex];

            // Show result
            showResult(selectedDish);

            // Update spins left
            spinsLeft--;
            document.getElementById('spinCount').textContent = spinsLeft;

            // Add to selected dishes
            selectedDishes.push(selectedDish);
            updateSelectedDishes();

            // Send email automatically when all spins are done
            if (spinsLeft === 0) {
                setTimeout(() => {
                    sendEmailAutomatically();
                }, 1000);
            }

            // Remove selected dish from the wheel
            dishes.splice(selectedIndex, 1);

            // Redraw wheel without the selected dish
            setTimeout(() => {
                drawWheel();
            }, 500);

            isSpinning = false;
            if (spinsLeft > 0 && dishes.length > 0) {
                spinBtn.disabled = false;
            } else if (dishes.length === 0 && spinsLeft > 0) {
                // No more dishes but still have spins left
                const spinInfo = document.querySelector('.spin-info');
                if (spinInfo) {
                    const noMoreDishes = document.createElement('p');
                    noMoreDishes.style.color = '#ee0979';
                    noMoreDishes.style.fontWeight = '600';
                    noMoreDishes.style.marginTop = '10px';
                    noMoreDishes.textContent = 'Hết món rồi! Thêm món mới để tiếp tục quay nha 😊';
                    spinInfo.appendChild(noMoreDishes);
                }
            }
        }
    }

    animate();
}

function showResult(dish) {
    // Create popup
    const popup = document.createElement('div');
    popup.className = 'result-popup';
    popup.innerHTML = `
        <h3>🎉 Kết quả! 🎉</h3>
        <div class="result-dish">${dish}</div>
        <p>Anh sẽ nấu món này cho em bé nha! 👨‍🍳</p>
        <button onclick="this.parentElement.remove()">OK</button>
    `;
    document.body.appendChild(popup);

    // Auto remove after 3 seconds
    setTimeout(() => {
        if (popup.parentElement) {
            popup.remove();
        }
    }, 3000);

    // Confetti
    createConfetti();
}

function updateSelectedDishes() {
    const dishesList = document.getElementById('dishesList');
    if (!dishesList) return;

    dishesList.innerHTML = '';
    selectedDishes.forEach((dish, index) => {
        const dishItem = document.createElement('div');
        dishItem.className = 'dish-item';
        dishItem.innerHTML = `
            <span class="dish-number">${index + 1}</span>
            <span>${dish}</span>
        `;
        dishesList.appendChild(dishItem);
    });
}

function addNewDish() {
    const input = document.getElementById('newDishInput');
    const newDish = input.value.trim();

    if (newDish && newDish.length > 0) {
        // Check if dish already exists
        if (dishes.includes(newDish)) {
            // Show warning message
            const message = document.createElement('div');
            message.style.cssText = `
                position: fixed;
                top: 20px;
                left: 50%;
                transform: translateX(-50%);
                background: linear-gradient(135deg, #ee0979 0%, #ff6a00 100%);
                color: white;
                padding: 15px 30px;
                border-radius: 25px;
                font-weight: 600;
                z-index: 3000;
                box-shadow: 0 5px 20px rgba(238, 9, 121, 0.4);
                animation: slideInDown 0.5s ease-out;
            `;
            message.textContent = `⚠️ Món "${newDish}" đã có trong vòng quay rồi!`;
            document.body.appendChild(message);

            setTimeout(() => {
                message.remove();
            }, 2000);
            return;
        }

        dishes.push(newDish);
        input.value = '';
        drawWheel();

        // Re-enable spin button if it was disabled due to no dishes
        const spinBtn = document.getElementById('spinBtn');
        if (spinsLeft > 0 && !isSpinning) {
            spinBtn.disabled = false;
        }

        // Remove "no more dishes" message if exists
        const noMoreMsg = document.querySelector('.spin-info p[style*="color: #ee0979"]');
        if (noMoreMsg) {
            noMoreMsg.remove();
        }

        // Show success message
        const message = document.createElement('div');
        message.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
            color: white;
            padding: 15px 30px;
            border-radius: 25px;
            font-weight: 600;
            z-index: 3000;
            box-shadow: 0 5px 20px rgba(17, 153, 142, 0.4);
            animation: slideInDown 0.5s ease-out;
        `;
        message.textContent = `✅ Đã thêm "${newDish}" vào vòng quay!`;
        document.body.appendChild(message);

        setTimeout(() => {
            message.remove();
        }, 2000);
    }
}

function goToSpinWheel() {
    // Hide current section
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Show spin wheel section
    document.querySelector('.spinwheel-section').classList.add('active');

    // Initialize wheel
    setTimeout(() => {
        if (ctx) {
            drawWheel();
        }
    }, 100);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize wheel when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    if (canvas && ctx) {
        drawWheel();
    }

    // Add enter key support for adding dishes
    const input = document.getElementById('newDishInput');
    if (input) {
        input.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                addNewDish();
            }
        });
    }
});

// Initialize EmailJS
(function () {
    try {
        emailjs.init("RwUbxI674UC0lQSX1");
        console.log('✅ EmailJS initialized successfully');
    } catch (error) {
        console.error('❌ EmailJS initialization failed:', error);
    }
})();

// Send Email Automatically
function sendEmailAutomatically() {
    if (selectedDishes.length < 2) {
        console.log('⚠️ Not enough dishes selected');
        return;
    }

    console.log('📧 Starting email send process...');

    // Show sending status
    const emailStatus = document.getElementById('emailStatus');
    if (emailStatus) {
        emailStatus.style.display = 'block';
    }

    // Prepare email parameters
    const templateParams = {
        to_email: 'tridizai@gmail.com',
        to_name: 'Anh',
        dish_1: selectedDishes[0] || '',
        dish_2: selectedDishes[1] || '',
        timestamp: new Date().toLocaleString('vi-VN'),
        message: `Em bé đã quay được 2 món:\n1. ${selectedDishes[0]}\n2. ${selectedDishes[1]}`
    };

    console.log('📧 Email params:', templateParams);

    // Method 1: EmailJS - Gửi email thật
    emailjs.send('service_7vratk9', 'template_0mjmtrb', templateParams)
        .then(function (response) {
            console.log('✅ Email sent successfully!', response);
            updateEmailStatus('✅ Đã gửi kết quả về email của anh!', 'success');

            // Also copy to clipboard as backup
            copyResultToClipboard();
        }, function (error) {
            console.error('❌ Email failed:', error);
            updateEmailStatus('⚠️ Không gửi được email, đã copy vào clipboard!', 'error');

            // Fallback: copy to clipboard
            copyResultToClipboard();
        });
}

function updateEmailStatus(message, type) {
    const statusText = document.querySelector('.status-text');
    const statusIcon = document.querySelector('.status-icon');

    if (statusText) {
        statusText.textContent = message;
        statusText.style.color = type === 'success' ? '#11998e' : '#ee0979';
    }

    if (statusIcon) {
        statusIcon.textContent = type === 'success' ? '✅' : '⚠️';
    }
}

// Copy result to clipboard
function copyResultToClipboard() {
    const text =
        `Kết quả vòng quay món ăn 🍜\n\n` +
        `Thời gian: ${new Date().toLocaleString('vi-VN')}\n\n` +
        `Em bé đã chọn 2 món:\n\n` +
        selectedDishes.map((dish, index) => `${index + 1}. ${dish}`).join('\n') +
        `\n\n` +
        `---\n` +
        `Gửi đến: tridizai@gmail.com`;

    // Try to copy to clipboard
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            console.log('Copied to clipboard');
        }).catch((err) => {
            console.error('Failed to copy:', err);
        });
    }
}

// Show notification helper
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');

    let bgColor;
    switch (type) {
        case 'error':
            bgColor = 'linear-gradient(135deg, #ee0979 0%, #ff6a00 100%)';
            break;
        case 'info':
            bgColor = 'linear-gradient(135deg, #4FC3F7 0%, #2196F3 100%)';
            break;
        default:
            bgColor = 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)';
    }

    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${bgColor};
        color: white;
        padding: 15px 30px;
        border-radius: 25px;
        font-weight: 600;
        z-index: 3000;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
        animation: slideInDown 0.5s ease-out;
        max-width: 90%;
        text-align: center;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.5s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// Add CSS animation for fadeOut
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
    
    @keyframes slideInDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
`;
document.head.appendChild(fadeOutStyle);


