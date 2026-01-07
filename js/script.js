const isMobile = window.innerWidth <= 768;
const activeVideo = isMobile 
    ? document.getElementById('intro-video-mobile') 
    : document.getElementById('intro-video-desktop');

const introLayer = document.getElementById('intro-layer');
const mainContent = document.getElementById('main-content');
const bgMusic = document.getElementById('bg-music');
const openBtn = document.getElementById('open-btn');
const actionContainer = document.getElementById('action-container');

// នៅពេលចុចប៊ូតុង "បើកធៀប"
openBtn.addEventListener('click', () => {
    // បិទប៊ូតុងភ្លាមៗ
    actionContainer.style.display = "none";
    
    // បើកសំឡេង និងលេងវីដេអូ
    activeVideo.muted = false;
    activeVideo.play().catch(e => console.log("Play failed:", e));
});

// នៅពេលវីដេអូបញ្ចប់
activeVideo.onended = () => {
    introLayer.style.opacity = "0";
    introLayer.style.transition = "opacity 0.8s ease";
    
    setTimeout(() => {
        introLayer.style.display = 'none';
        mainContent.style.display = 'block';
        
        // លេងភ្លេងកំដរ
        bgMusic.play().catch(e => console.log("Music blocked"));
    }, 800);
};

// Countdown Logic
const targetDate = new Date("March 28, 2026 08:00:00").getTime();
setInterval(() => {
    const diff = targetDate - new Date().getTime();
    if (diff > 0) {
        document.getElementById("days").innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
        document.getElementById("hours").innerText = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        document.getElementById("minutes").innerText = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        document.getElementById("seconds").innerText = Math.floor((diff % (1000 * 60)) / 1000);
    }
}, 1000);