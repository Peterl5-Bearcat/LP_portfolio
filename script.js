/* 
L.Peters MechE Portfolio
HTML Code 
Date Created: June 5, 2026
*/

document.addEventListener("DOMContentLoaded", () => {
    
// ========================================================================================
// 1. BACKDROP BLUR ELEMENTS
// ========================================================================================
    const quoteSection = document.getElementById('textoverVideo');
    const blurOverlay = document.getElementById('blurOverlay');
    const overviewSection = document.getElementById('overviewSection');

    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;

        if (scrollPosition > 40) {
            if (quoteSection) quoteSection.classList.add('hidden'); // Fades quote out
            if (blurOverlay) blurOverlay.classList.add('active');
            if (overviewSection) overviewSection.classList.add('active');
        } else {
            if (quoteSection) quoteSection.classList.remove('hidden'); // Fades quote back in at top
            if (blurOverlay) blurOverlay.classList.remove('active');
            if (overviewSection) overviewSection.classList.remove('active');
        }
    });






// ===============================================================================================
// FADE IN ON SCROLL
// ===============================================================================================


const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1 // Triggers when 10% of the element is visible
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active'); // Adds the active class to trigger the CSS transition
            // observer.unobserve(entry.target); // Uncomment if you only want it to animate once
        } 
    });
}, observerOptions);

// Target all elements with the reveal class
document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    observer.observe(el);
});







// ===============================================================================================
// BACK TO TOP BUTTON
// ===============================================================================================
const backToTopBtn = document.getElementById('backToTop');

if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
});





// ===============================================================================================
// experience page set icon size
// ===============================================================================================

function updateIconSize() {
  const icons = document.querySelectorAll('.skill-card img');
  let minWidth = Infinity;

  // Measure all icon widths
  icons.forEach(icon => {
    const rect = icon.getBoundingClientRect();
    if (rect.width < minWidth) {
      minWidth = rect.width;
    }
  });

  // Set CSS variable to smallest icon width
  document.documentElement.style.setProperty('--icon-size', minWidth + 'px');
}

// Run on page load and on resize
window.addEventListener('load', updateIconSize);
window.addEventListener('resize', updateIconSize);






/* 
   projects.js — L.Peters MechE Portfolio
   Projects page: reveal on scroll + video hover/tap logic
*/

document.addEventListener("DOMContentLoaded", () => {

    // =========================================================
    // 1. REVEAL ON SCROLL
    // =========================================================
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    });

    document.querySelectorAll('.reveal-on-scroll').forEach(el => {
        revealObserver.observe(el);
    });


    // =========================================================
    // 2. BACK TO TOP
    // =========================================================
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }








// ===============================================================================================
// Projects Page, Video Hover
// ===============================================================================================


    // =========================================================
    // 3. VIDEO HOVER (desktop) + TAP TOGGLE (touch/mobile)
    //    On desktop, CSS :hover handles the fade via .project-media:hover .project-video
    //    On touch devices, a tap toggles the .playing class and plays/pauses the video.
    // =========================================================
    const isTouchDevice = () => window.matchMedia('(hover: none)').matches;

    document.querySelectorAll('.project-media').forEach(media => {
        const video = media.querySelector('.project-video');
        if (!video) return;

        // Desktop: ensure video is playing when hovered (browser may have paused it)
        media.addEventListener('mouseenter', () => {
            if (!isTouchDevice()) {
                video.play().catch(() => {}); // catch autoplay policy errors silently
            }
        });

        // Touch: tap to toggle
        media.addEventListener('click', () => {
            if (!isTouchDevice()) return;

            const isPlaying = media.classList.toggle('playing');
            if (isPlaying) {
                video.play().catch(() => {});
            } else {
                video.pause();
            }
        });
    });

});