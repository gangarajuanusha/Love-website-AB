//love.js - music control and accessibility helpers

document.addEventListener('DOMContentLoaded', function() {
    const musicBtn = document.getElementById('musicBtn');
    const bgMusic = document.getElementById('bgMusic');

    //If audio file is missing, hide button gracefully
    if (!bgMusic || !musicBtn) return;

    // If audio source not provided, disable button with hint
    const hasSource = Array.from(bgMusic.querySelectorAll('source')).some(s => s.src && s.src.trim().length > 0);
    if (!hasSource) {
        musicBtn.style.opacity = 0.6;
        musicBtn.disabled = true;
        musicBtn.textContent = '🎵 Add audio file';
        musicBtn.title = 'Place a file at assets/[iSongs.info] 04 - Kshanam Kshanam.mp3 to enable'
        return;
    }

    // Play / pause toggle
    musicBtn.addEventListener('click', function() {
        if (bgMusic.paused) {
            // try to play (user gesture required in many browers)
            bgMusic.play().catch(err => {
                //playback may be blocked - inform user
                alert('Playback blocked by browser. Click Play again or check autoplay settings.');
            });
            musicBtn.textContent = '⏸️ Pause Music';
            musicBtn.setAttribute('aria-pressed', 'true');
        } else {
            bgMusic.pause();
            musicBtn.textContent = '🎵 Play Music';
            musicBtn.setAttribute('aria-pressed', 'false');
        }
    });

    // Update button if playback ends
    bgMusic.addEventListener('ended', function() {
        musicBtn.textContent = '🎵 Play Music';
        musicBtn.setAttribute('aria-pressed', 'false');
    });
});