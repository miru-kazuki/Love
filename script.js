// Phainon HSR Website - Interactive Script
// Parallax, Memory Carousel with Typewriter, Modal, Navigation

document.addEventListener('DOMContentLoaded', () => {
  // ===== SMOOTH SCROLL FOR NAV LINKS =====
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        const offset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ===== MOBILE NAVIGATION TOGGLE =====
  const navToggle = document.querySelector('.nav-toggle');
  const navLinksContainer = document.querySelector('.nav-links');
  
  if (navToggle && navLinksContainer) {
    navToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('active');
      
      // Toggle icon between hamburger and close (X)
      if (navLinksContainer.classList.contains('active')) {
        navToggle.innerHTML = '✕';
        navToggle.setAttribute('aria-label', 'Close navigation menu');
      } else {
        navToggle.innerHTML = '☰';
        navToggle.setAttribute('aria-label', 'Toggle navigation menu');
      }
    });
    
    // Close mobile menu when clicking any nav link (improves UX)
    const mobileNavLinks = navLinksContainer.querySelectorAll('a');
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('active');
        navToggle.innerHTML = '☰';
        navToggle.setAttribute('aria-label', 'Toggle navigation menu');
      });
    });
    
    // Close menu if user clicks outside (optional nice touch)
    document.addEventListener('click', (e) => {
      if (!navToggle.contains(e.target) && !navLinksContainer.contains(e.target)) {
        if (navLinksContainer.classList.contains('active')) {
          navLinksContainer.classList.remove('active');
          navToggle.innerHTML = '☰';
          navToggle.setAttribute('aria-label', 'Toggle navigation menu');
        }
      }
    });
  }

  // ===== HERO PARALLAX ON MOUSE MOVE (2D Depth Effect) =====
  const hero = document.querySelector('.hero');
  const heroContent = document.querySelector('.hero-content');
  
  if (hero && heroContent) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) - 0.5;
      const y = ((e.clientY - rect.top) / rect.height) - 0.5;
      
      const tiltX = y * -8;
      const tiltY = x * 12;
      
      heroContent.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });
    
    hero.addEventListener('mouseleave', () => {
      heroContent.style.transition = 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
      heroContent.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      
      setTimeout(() => {
        heroContent.style.transition = '';
      }, 600);
    });
  }

  // ===== CREATE FLOATING STARS IN HERO =====
  createFloatingStars();

  // ===== MEMORY CAROUSEL WITH TYPEWRITER EFFECT =====
  const memoryEntries = document.querySelectorAll('.memory-entry');
  const prevBtn = document.getElementById('prevMemoryBtn');
  const nextBtn = document.getElementById('nextMemoryBtn');
  const currentEl = document.getElementById('currentMemory');
  const totalEl = document.getElementById('totalMemory');
  
  let currentIndex = 0;
  const totalMemories = memoryEntries.length;

  // Set total count
  if (totalEl) totalEl.textContent = String(totalMemories).padStart(2, '0');

  function showMemory(index) {
    // Hide all entries
    memoryEntries.forEach(entry => {
      entry.classList.remove('active', 'visible');
      entry.style.display = 'none';
    });

    const activeEntry = memoryEntries[index];
    if (!activeEntry) return;

    // Show active card with entrance
    activeEntry.style.display = 'flex';
    activeEntry.classList.add('active');

    // Update indicator
    if (currentEl) currentEl.textContent = String(index + 1).padStart(2, '0');

    // Trigger beautiful typewriter animation on text
    setTimeout(() => {
      triggerTypewriter(activeEntry);
    }, 380);
  }

  function triggerTypewriter(entry) {
    const h3 = entry.querySelector('h3');
    const paragraphs = entry.querySelectorAll('.memory-text p');
    if (!h3 || paragraphs.length === 0) return;

    // Store original text on first run
    if (!h3.dataset.originalText) {
      h3.dataset.originalText = h3.textContent.trim();
      paragraphs.forEach(p => {
        p.dataset.originalText = p.textContent.trim();
      });
    }

    const h3Text = h3.dataset.originalText;
    const pTexts = Array.from(paragraphs).map(p => p.dataset.originalText);

    // Clear content
    h3.textContent = '';
    paragraphs.forEach(p => p.textContent = '');

    // Typewriter for title (slightly slower, elegant)
    let h3Index = 0;
    const h3Speed = 52;
    const h3Timer = setInterval(() => {
      if (h3Index < h3Text.length) {
        h3.textContent += h3Text[h3Index];
        h3Index++;
      } else {
        clearInterval(h3Timer);
        // Start typing paragraphs sequentially
        typeParagraphsSequentially(paragraphs, pTexts, 0);
      }
    }, h3Speed);

    function typeParagraphsSequentially(pElements, texts, pIdx) {
      if (pIdx >= pElements.length) return;

      const pEl = pElements[pIdx];
      const text = texts[pIdx];
      let charIdx = 0;
      const pSpeed = 26;

      const pTimer = setInterval(() => {
        if (charIdx < text.length) {
          pEl.textContent += text[charIdx];
          charIdx++;
        } else {
          clearInterval(pTimer);
          // Small pause between paragraphs for natural reading flow
          setTimeout(() => {
            typeParagraphsSequentially(pElements, texts, pIdx + 1);
          }, 220);
        }
      }, pSpeed);
    }
  }

  // Initialize first memory card
  if (memoryEntries.length > 0) {
    memoryEntries[0].style.display = 'flex';
    memoryEntries[0].classList.add('active');
    if (currentEl) currentEl.textContent = '01';

    // Gentle delay so hero settles, then start typewriter
    setTimeout(() => {
      triggerTypewriter(memoryEntries[0]);
    }, 1350);
  }

  // Next button (prominent, right side)
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % totalMemories;
      showMemory(currentIndex);
    });
  }

  // Previous button
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + totalMemories) % totalMemories;
      showMemory(currentIndex);
    });
  }

  // Keyboard navigation (Arrow keys + N/P) when memories section is in view
  document.addEventListener('keydown', (e) => {
    const memoriesSection = document.getElementById('memories');
    if (!memoriesSection) return;

    const rect = memoriesSection.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.85 && rect.bottom > 80;
    if (!inView) return;

    if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'n') {
      e.preventDefault();
      currentIndex = (currentIndex + 1) % totalMemories;
      showMemory(currentIndex);
    } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'p') {
      e.preventDefault();
      currentIndex = (currentIndex - 1 + totalMemories) % totalMemories;
      showMemory(currentIndex);
    }
  });

  // ===== IMAGE MODAL (Click to Enlarge) =====
  const images = document.querySelectorAll('.memory-image img');
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  const modalCaption = document.getElementById('modalCaption');
  const closeBtn = document.querySelector('.modal-close');
  
  images.forEach(img => {
    img.addEventListener('click', () => {
      if (!modal) return;
      modal.classList.add('active');
      modalImg.src = img.src;
      modalImg.alt = img.alt;
      
      const entry = img.closest('.memory-entry');
      const title = entry ? entry.querySelector('h3').textContent : 'Phainon Memory';
      if (modalCaption) modalCaption.textContent = title;
      
      document.body.style.overflow = 'hidden';
    });
  });
  
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
  
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // ===== NAV CTA BUTTON ACTION =====
  const ctaBtn = document.querySelector('.nav-cta');
  if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
      const firstEntry = document.getElementById('memory1');
      if (firstEntry) {
        firstEntry.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Ensure first card is shown
        setTimeout(() => {
          currentIndex = 0;
          showMemory(0);
        }, 650);
      } else {
        showTrailblazerMessage();
      }
    });
  }

  // ===== HERO BUTTONS =====
  const viewMemoriesBtn = document.getElementById('viewMemoriesBtn');
  if (viewMemoriesBtn) {
    viewMemoriesBtn.addEventListener('click', () => {
      const memoriesSection = document.getElementById('memories');
      if (memoriesSection) {
        memoriesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Auto show first memory after scroll
        setTimeout(() => {
          if (memoryEntries.length > 0) {
            currentIndex = 0;
            showMemory(0);
          }
        }, 900);
      }
    });
  }
  
  const joinJourneyBtn = document.getElementById('joinJourneyBtn');
  if (joinJourneyBtn) {
    joinJourneyBtn.addEventListener('click', () => {
      showTrailblazerMessage();
    });
  }

  // ===== INITIAL ANIMATION FOR HERO =====
  setTimeout(() => {
    if (heroContent) {
      heroContent.style.opacity = '1';
    }
  }, 300);

  // Helper: Show nice modal message for CTA
  function showTrailblazerMessage() {
    const msgModal = document.createElement('div');
    msgModal.className = 'modal active';
    msgModal.innerHTML = `
      <div class="modal-content" style="max-width: 420px; text-align: center; background: #0B2A5B; padding: 2.5rem; border-radius: 20px; border: 2px solid #D4AF37;">
        <div style="font-size: 3rem; margin-bottom: 1rem;">✧</div>
        <h3 style="font-family: 'Cinzel', serif; color: #D4AF37; margin-bottom: 1rem;">Welcome, Asya!</h3>
        <p style="color: #F0F4F8; line-height: 1.7; margin-bottom: 1.5rem;">
          The stars have aligned. Your love is calling you.
        </p>
        <button onclick="this.closest('.modal').remove(); document.body.style.overflow='';" 
                style="background: #D4AF37; color: #0B2A5B; border: none; padding: 0.85rem 2.5rem; border-radius: 50px; font-weight: 700; cursor: pointer;">
          Begin
        </button>
      </div>
    `;
    document.body.appendChild(msgModal);
    document.body.style.overflow = 'hidden';
    
    msgModal.addEventListener('click', (e) => {
      if (e.target === msgModal) {
        msgModal.remove();
        document.body.style.overflow = '';
      }
    });
  }

  // Bonus log
  console.log('%c[Phainon HSR] Carousel ready with smooth transitions & typewriter effect. All systems nominal.', 'color:#D4AF37');
});

// ===== Floating Stars Creator =====
function createFloatingStars() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  
  const starsContainer = document.createElement('div');
  starsContainer.className = 'stars';
  hero.appendChild(starsContainer);
  
  for (let i = 0; i < 45; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    
    const size = Math.random() * 3.5 + 1.2;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    
    star.style.animationDelay = `-${Math.random() * 1.8}s`;
    star.style.animationDuration = `${1.2 + Math.random() * 1.6}s`;
    
    if (Math.random() > 0.7) {
      star.style.background = '#F2CF63';
      star.style.boxShadow = '0 0 8px #F2CF63';
    }
    
    starsContainer.appendChild(star);
    
    const duration = 18000 + Math.random() * 22000;
    const direction = Math.random() > 0.5 ? 1 : -1;
    
    setTimeout(() => {
      if (star && star.parentNode) {
        star.animate([
          { transform: 'translate(0, 0)' },
          { transform: `translate(${direction * (12 + Math.random() * 18)}px, ${-20 - Math.random() * 30}px)` }
        ], {
          duration: duration,
          iterations: Infinity,
          direction: 'alternate',
          easing: 'ease-in-out'
        });
      }
    }, 1200);
  }
}
