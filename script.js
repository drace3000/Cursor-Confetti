const confettiBtn = document.getElementById('confettiBtn');
const confettiTypeSelect = document.getElementById('confettiType');

// Animal emojis for animal confetti
const animalEmojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐦', '🐤', '🦆', '🦅', '🦉', '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌'];

// Dinosaur emojis for dinosaur confetti
const dinosaurEmojis = ['🦕', '🦖', '🦎', '🐊', '🐢'];

// Cache for emoji images
const emojiImageCache = new Map();

// Function to create emoji image as data URL
function createEmojiImageDataURL(emoji) {
    if (emojiImageCache.has(emoji)) {
        return emojiImageCache.get(emoji);
    }
    
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 40;
    canvas.height = 40;
    ctx.font = '32px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(emoji, 20, 20);
    
    const dataURL = canvas.toDataURL();
    emojiImageCache.set(emoji, dataURL);
    return dataURL;
}

// Custom emoji confetti implementation
function createEmojiConfetti(emojis, config) {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = config.particleCount || 20;
    
    // Create particles with better distribution
    const baseAngle = (config.angle || 90) * Math.PI / 180;
    const spreadRad = (config.spread || 360) * Math.PI / 180;
    
    for (let i = 0; i < particleCount; i++) {
        const emoji = emojis[Math.floor(Math.random() * emojis.length)];
        
        // Calculate random angle within the spread range - evenly distributed
        let particleAngle;
        if (config.spread === 360) {
            // Full circle - distribute evenly in all directions
            particleAngle = Math.random() * Math.PI * 2;
        } else {
            // Partial spread - distribute evenly within the spread range
            const angleVariation = (Math.random() - 0.5) * spreadRad;
            particleAngle = baseAngle + angleVariation;
        }
        
        // Calculate velocity with wider variation for better spread (40% to 160% of base velocity)
        const velocityVariation = 0.4 + Math.random() * 1.2;
        const velocity = config.startVelocity * velocityVariation;
        
        // Add some random offset to starting position for better distribution
        const originX = config.origin.x * canvas.width;
        const originY = config.origin.y * canvas.height;
        const positionOffset = 5; // Small random offset
        const startX = originX + (Math.random() - 0.5) * positionOffset;
        const startY = originY + (Math.random() - 0.5) * positionOffset;
        
        particles.push({
            emoji: emoji,
            x: startX,
            y: startY,
            vx: Math.cos(particleAngle) * velocity,
            vy: Math.sin(particleAngle) * velocity,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.2,
            size: 20 + Math.random() * 10,
            decay: config.decay || 0.8,
            gravity: 0.3,
            ticks: 0,
            maxTicks: config.ticks || 230
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        let activeParticles = 0;
        
        particles.forEach(particle => {
            if (particle.ticks < particle.maxTicks) {
                activeParticles++;
                
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.vy += particle.gravity;
                
                // Apply decay
                particle.vx *= particle.decay;
                particle.vy *= particle.decay;
                
                // Update rotation
                particle.rotation += particle.rotationSpeed;
                
                // Calculate opacity - fade out in the last 30% of lifetime
                const fadeStart = particle.maxTicks * 0.7; // Start fading at 70% of lifetime
                let opacity = 1.0;
                if (particle.ticks > fadeStart) {
                    const fadeProgress = (particle.ticks - fadeStart) / (particle.maxTicks - fadeStart);
                    opacity = 1.0 - fadeProgress; // Fade from 1.0 to 0.0
                }
                
                // Draw emoji with opacity
                ctx.save();
                ctx.globalAlpha = opacity;
                ctx.translate(particle.x, particle.y);
                ctx.rotate(particle.rotation);
                ctx.font = `${particle.size}px Arial`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(particle.emoji, 0, 0);
                ctx.restore();
                
                particle.ticks++;
            }
        });
        
        if (activeParticles > 0) {
            requestAnimationFrame(animate);
        } else {
            document.body.removeChild(canvas);
        }
    }
    
    animate();
}

// Function to get emojis based on confetti type
function getEmojis(type) {
    if (type === 'animals') {
        return animalEmojis;
    } else if (type === 'dinosaurs') {
        return dinosaurEmojis;
    }
    return null;
}

// Function to launch confetti based on type
function launchConfetti(type) {
    const colors = ['#CCAC00', '#CC5656', '#3EA49D', '#3792A7', '#CC8062', '#7AADA0', '#C6B059', '#9672A5', '#6A9AB5', '#C6922E'];
    const emojis = getEmojis(type);
    
    const baseConfig = {
        particleCount: 20,
        startVelocity: type === 'normal' ? 30 : 35, // Slightly higher velocity for emoji to spread better
        spread: 360,
        decay: 0.8,
        ticks: 230,
        origin: { x: 0.5, y: 0.5 }
    };
    
    // Use custom emoji confetti for animals and dinosaurs, normal confetti otherwise
    if (type === 'normal') {
        baseConfig.colors = colors;
        
        // Main burst from center
        confetti(baseConfig);
        
        // Top-left corner
        confetti({
            ...baseConfig,
            particleCount: 10,
            angle: 45,
            spread: 90,
            origin: { x: 0, y: 0 }
        });
        
        // Top-right corner
        confetti({
            ...baseConfig,
            particleCount: 10,
            angle: 135,
            spread: 90,
            origin: { x: 1, y: 0 }
        });
        
        // Bottom-left corner
        confetti({
            ...baseConfig,
            particleCount: 10,
            angle: 315,
            spread: 90,
            origin: { x: 0, y: 1 }
        });
        
        // Bottom-right corner
        confetti({
            ...baseConfig,
            particleCount: 10,
            angle: 225,
            spread: 90,
            origin: { x: 1, y: 1 }
        });
        
        // Top center
        confetti({
            ...baseConfig,
            particleCount: 10,
            angle: 90,
            spread: 180,
            origin: { x: 0.5, y: 0 }
        });
        
        // Bottom center
        confetti({
            ...baseConfig,
            particleCount: 10,
            angle: 270,
            spread: 180,
            origin: { x: 0.5, y: 1 }
        });
        
        // Left side center
        confetti({
            ...baseConfig,
            particleCount: 10,
            angle: 0,
            spread: 180,
            origin: { x: 0, y: 0.5 }
        });
        
        // Right side center
        confetti({
            ...baseConfig,
            particleCount: 10,
            angle: 180,
            spread: 180,
            origin: { x: 1, y: 0.5 }
        });
    } else if (emojis) {
        // Use custom emoji confetti
        // Main burst from center
        createEmojiConfetti(emojis, baseConfig);
        
        // Top-left corner
        createEmojiConfetti(emojis, {
            ...baseConfig,
            particleCount: 10,
            angle: 45,
            spread: 90,
            origin: { x: 0, y: 0 }
        });
        
        // Top-right corner
        createEmojiConfetti(emojis, {
            ...baseConfig,
            particleCount: 10,
            angle: 135,
            spread: 90,
            origin: { x: 1, y: 0 }
        });
        
        // Bottom-left corner
        createEmojiConfetti(emojis, {
            ...baseConfig,
            particleCount: 10,
            angle: 315,
            spread: 90,
            origin: { x: 0, y: 1 }
        });
        
        // Bottom-right corner
        createEmojiConfetti(emojis, {
            ...baseConfig,
            particleCount: 10,
            angle: 225,
            spread: 90,
            origin: { x: 1, y: 1 }
        });
        
        // Top center
        createEmojiConfetti(emojis, {
            ...baseConfig,
            particleCount: 10,
            angle: 90,
            spread: 180,
            origin: { x: 0.5, y: 0 }
        });
        
        // Bottom center
        createEmojiConfetti(emojis, {
            ...baseConfig,
            particleCount: 10,
            angle: 270,
            spread: 180,
            origin: { x: 0.5, y: 1 }
        });
        
        // Left side center
        createEmojiConfetti(emojis, {
            ...baseConfig,
            particleCount: 10,
            angle: 0,
            spread: 180,
            origin: { x: 0, y: 0.5 }
        });
        
        // Right side center
        createEmojiConfetti(emojis, {
            ...baseConfig,
            particleCount: 10,
            angle: 180,
            spread: 180,
            origin: { x: 1, y: 0.5 }
        });
    }
}

confettiBtn.addEventListener('click', () => {
    const selectedType = confettiTypeSelect.value;
    launchConfetti(selectedType);
    
    // Make inchworm blow horn
    if (typeof inchwormBlowHorn === 'function') {
        inchwormBlowHorn();
    }
    
    // Add a visual feedback to the button
    confettiBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        confettiBtn.style.transform = '';
    }, 150);
});

// Launch confetti automatically when dropdown selection changes
confettiTypeSelect.addEventListener('change', () => {
    const selectedType = confettiTypeSelect.value;
    launchConfetti(selectedType);
    
    // Make inchworm blow horn
    if (typeof inchwormBlowHorn === 'function') {
        inchwormBlowHorn();
    }
    
    // Add a visual feedback to the dropdown
    confettiTypeSelect.style.transform = 'scale(0.98)';
    setTimeout(() => {
        confettiTypeSelect.style.transform = '';
    }, 150);
});

// Inchworm animation control
const inchworm = document.getElementById('inchworm');
const horn = document.getElementById('horn');
const wormBody = document.getElementById('wormBody');
const wormHead = document.getElementById('wormHead');
const container = document.querySelector('.container');
let inchwormMoving = true;

// Function to get random position inside container
function getRandomPosition() {
    if (!container || !inchworm) return { x: 50, y: 50 };
    
    const containerRect = container.getBoundingClientRect();
    const wormWidth = 80;
    const wormHeight = 30;
    const padding = 20;
    
    const maxX = containerRect.width - wormWidth - padding;
    const maxY = containerRect.height - wormHeight - padding;
    
    return {
        x: padding + Math.random() * maxX,
        y: padding + Math.random() * maxY
    };
}

// Current position and target for smooth path movement
let currentX = 0;
let currentY = 0;
let targetX = 0;
let targetY = 0;
let animationFrameId = null;

// Function to get a new target position within bounds
function getNewTarget() {
    if (!container || !inchworm) return { x: currentX, y: currentY };
    
    const containerRect = container.getBoundingClientRect();
    const wormWidth = 80;
    const wormHeight = 30;
    const padding = 20;
    
    const maxX = containerRect.width - wormWidth - padding;
    const maxY = containerRect.height - wormHeight - padding;
    
    // Pick a random direction and distance (not too far)
    const angle = Math.random() * Math.PI * 2;
    const distance = 50 + Math.random() * 100; // 50-150px
    
    const newX = Math.max(padding, Math.min(maxX, currentX + Math.cos(angle) * distance));
    const newY = Math.max(padding, Math.min(maxY, currentY + Math.sin(angle) * distance));
    
    return { x: newX, y: newY };
}

// Function to animate worm along path
function animateWormPath() {
    if (!inchwormMoving || !inchworm || !container) {
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
        return;
    }
    
    // Calculate distance to target
    const dx = targetX - currentX;
    const dy = targetY - currentY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // If close enough to target, pick a new target
    if (distance < 5) {
        const newTarget = getNewTarget();
        targetX = newTarget.x;
        targetY = newTarget.y;
    } else {
        // Move towards target at a slow, steady pace (worm speed)
        const speed = 0.5; // pixels per frame
        const moveX = (dx / distance) * speed;
        const moveY = (dy / distance) * speed;
        
        currentX += moveX;
        currentY += moveY;
        
        // Update worm position
        inchworm.style.left = currentX + 'px';
        inchworm.style.top = currentY + 'px';
        
        // Rotate worm to face direction of movement
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        inchworm.style.transform = `rotate(${angle}deg)`;
    }
    
    // Continue animation
    animationFrameId = requestAnimationFrame(animateWormPath);
}

// Function to start worm movement along path
function moveInchworm() {
    if (!inchwormMoving || !inchworm || !container) return;
    
    // Get current position if not set
    if (currentX === 0 && currentY === 0) {
        const rect = inchworm.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        currentX = rect.left - containerRect.left;
        currentY = rect.top - containerRect.top;
    }
    
    // Set initial target
    const newTarget = getNewTarget();
    targetX = newTarget.x;
    targetY = newTarget.y;
    
    // Start animation loop
    if (!animationFrameId) {
        animateWormPath();
    }
}

// Function to make inchworm stand up and blow horn
function inchwormBlowHorn() {
    if (!inchworm || !horn) return;
    
    inchwormMoving = false;
    
    // Stop animation loop
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
    }
    
    // Remove crawling class and stop rotation
    inchworm.classList.remove('crawling');
    
    // Stand up - rotate to -90 degrees
    inchworm.style.transition = 'transform 0.5s ease-out';
    inchworm.style.transform = 'rotate(-90deg) translateY(-10px)';
    
    setTimeout(() => {
        // Show horn and blow
        horn.setAttribute('opacity', '1');
        inchworm.style.transition = 'transform 0.8s ease-in-out';
        inchworm.style.transform = 'rotate(-90deg) translateY(-10px) scale(1.1)';
        
        setTimeout(() => {
            inchworm.style.transform = 'rotate(-90deg) translateY(-10px) scale(1)';
        }, 400);
        
        // After blowing animation, resume crawling
        setTimeout(() => {
            horn.setAttribute('opacity', '0');
            inchworm.style.transition = 'transform 0.1s linear';
            inchworm.style.transform = '';
            inchworm.classList.add('crawling');
            inchwormMoving = true;
            moveInchworm();
        }, 800);
    }, 500);
}

// Initialize inchworm position and start moving
if (inchworm && container) {
    const initialPos = getRandomPosition();
    currentX = initialPos.x;
    currentY = initialPos.y;
    inchworm.style.left = currentX + 'px';
    inchworm.style.top = currentY + 'px';
    inchworm.classList.add('crawling');
    
    // Start moving after a short delay
    setTimeout(() => {
        moveInchworm();
    }, 500);
}

