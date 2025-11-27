const confettiBtn = document.getElementById('confettiBtn');
const confettiTypeSelect = document.getElementById('confettiType');

// Animal emojis for animal confetti
const animalEmojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐦', '🐤', '🦆', '🦅', '🦉', '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌'];

// Dinosaur emojis for dinosaur confetti
const dinosaurEmojis = ['🦕', '🦖', '🦎', '🐊', '🐢'];

// Snowflake emojis for snowflake confetti (includes Christmas trees and ornaments)
const snowflakeEmojis = ['❄️', '❄', '🌨️', '⛄', '🧊', '🎄', '🎁', '🎀', '🎅', '🤶', '🦌', '🕯️', '🔔', '⭐', '🌟'];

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

// Special snowflake confetti that falls from top
function createSnowflakeConfetti(emojis, config) {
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
    const particleCount = config.particleCount || 50;
    
    // Create snowflakes starting from top of screen
    for (let i = 0; i < particleCount; i++) {
        const emoji = emojis[Math.floor(Math.random() * emojis.length)];
        
        particles.push({
            emoji: emoji,
            x: Math.random() * canvas.width, // Random x position across screen width
            y: -20 - Math.random() * 100, // Start above screen (staggered)
            vx: (Math.random() - 0.5) * 0.5, // Slow horizontal drift (wind effect)
            vy: 0.5 + Math.random() * 1.5, // Falling speed (slower than confetti)
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.1, // Slow rotation
            size: 15 + Math.random() * 15, // Varied sizes
            ticks: 0,
            maxTicks: config.ticks || 500 // Longer lifetime for snow
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        let activeParticles = 0;
        
        particles.forEach(particle => {
            if (particle.ticks < particle.maxTicks && particle.y < canvas.height + 50) {
                activeParticles++;
                
                // Update position - snow falls down
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Add slight horizontal drift variation (wind effect)
                particle.vx += (Math.random() - 0.5) * 0.05;
                particle.vx = Math.max(-1, Math.min(1, particle.vx)); // Limit drift speed
                
                // Update rotation
                particle.rotation += particle.rotationSpeed;
                
                // Calculate opacity - fade in at start, fade out at end
                let opacity = 1.0;
                const fadeInEnd = particle.maxTicks * 0.1; // Fade in for first 10%
                const fadeOutStart = particle.maxTicks * 0.8; // Fade out for last 20%
                
                if (particle.ticks < fadeInEnd) {
                    opacity = particle.ticks / fadeInEnd; // Fade in
                } else if (particle.ticks > fadeOutStart) {
                    const fadeProgress = (particle.ticks - fadeOutStart) / (particle.maxTicks - fadeOutStart);
                    opacity = 1.0 - fadeProgress; // Fade out
                }
                
                // Draw snowflake with opacity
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
    } else if (type === 'snowflakes') {
        return snowflakeEmojis;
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
    
    // Special handling for snowflakes - fall from top
    if (type === 'snowflakes' && emojis) {
        createSnowflakeConfetti(emojis, {
            particleCount: 50,
            ticks: 500
        });
    }
    // Use custom emoji confetti for animals and dinosaurs, normal confetti otherwise
    else if (type === 'normal') {
        baseConfig.colors = colors;
        
        // Main burst from center (20% more: 20 * 1.2 = 24)
        confetti({
            ...baseConfig,
            particleCount: 24
        });
        
        // Top-left corner (20% more: 10 * 1.2 = 12)
        confetti({
            ...baseConfig,
            particleCount: 12,
            angle: 45,
            spread: 90,
            origin: { x: 0, y: 0 }
        });
        
        // Top-right corner
        confetti({
            ...baseConfig,
            particleCount: 12,
            angle: 135,
            spread: 90,
            origin: { x: 1, y: 0 }
        });
        
        // Bottom-left corner
        confetti({
            ...baseConfig,
            particleCount: 12,
            angle: 315,
            spread: 90,
            origin: { x: 0, y: 1 }
        });
        
        // Bottom-right corner
        confetti({
            ...baseConfig,
            particleCount: 12,
            angle: 225,
            spread: 90,
            origin: { x: 1, y: 1 }
        });
        
        // Top center
        confetti({
            ...baseConfig,
            particleCount: 12,
            angle: 90,
            spread: 180,
            origin: { x: 0.5, y: 0 }
        });
        
        // Bottom center
        confetti({
            ...baseConfig,
            particleCount: 12,
            angle: 270,
            spread: 180,
            origin: { x: 0.5, y: 1 }
        });
        
        // Left side center
        confetti({
            ...baseConfig,
            particleCount: 12,
            angle: 0,
            spread: 180,
            origin: { x: 0, y: 0.5 }
        });
        
        // Right side center
        confetti({
            ...baseConfig,
            particleCount: 12,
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
    
    // Add a visual feedback to the dropdown
    confettiTypeSelect.style.transform = 'scale(0.98)';
    setTimeout(() => {
        confettiTypeSelect.style.transform = '';
    }, 150);
});


