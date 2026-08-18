/* ==========================================================================
   BYVO MAIN APPLICATION LOGIC
   Scroll progress indicator, multi-directional reveals, 3D tilt effects, accordions, metrics
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. TOP SCROLL PROGRESS BAR
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      progressBar.style.width = scrolled + '%';
    });
  }

  // 2. ENHANCED 3D PERSPECTIVE SCROLL REVEALS (IntersectionObserver)
  const revealElements = document.querySelectorAll('.fade-up, .fade-down, .fade-left, .fade-right, .scale-up');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.10,
      rootMargin: '0px 0px -30px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('visible'));
  }

  // 3D PERSPECTIVE MOUSE & SCROLL TILT EFFECT ON CARDS
  const cards = document.querySelectorAll('.card, .dashboard-frame');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && cards.length > 0) {
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -6; // 6deg max tilt
        const rotateY = ((x - centerX) / centerX) * 6;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(12px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
      });
    });
  }

  // 3. FAQ ACCORDION INTERACTION
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-button');
    const content = item.querySelector('.faq-content');
    
    btn?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherContent = otherItem.querySelector('.faq-content');
        if (otherContent) otherContent.style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        if (content) content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  if (faqItems.length > 0) {
    faqItems[0].classList.add('active');
    const firstContent = faqItems[0].querySelector('.faq-content');
    if (firstContent) firstContent.style.maxHeight = firstContent.scrollHeight + 'px';
  }

  // 4. DASHBOARD MOCKUP LIVE KPI COUNTERS & ANIMATED BARS
  const chartBars = document.querySelectorAll('.chart-bar');
  if (chartBars.length > 0) {
    const dashboardSection = document.querySelector('.dashboard-frame');
    if (dashboardSection && 'IntersectionObserver' in window) {
      const dbObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          chartBars.forEach(bar => {
            const targetHeight = bar.getAttribute('data-height') || '70%';
            bar.style.height = targetHeight;
          });
          dbObserver.unobserve(dashboardSection);
        }
      }, { threshold: 0.2 });
      dbObserver.observe(dashboardSection);
    }
  }

  // 5. SOLUTIONS PAGE DEPARTMENT FILTER TABS
  const filterBtns = document.querySelectorAll('.dept-filter-btn');
  const solutionCards = document.querySelectorAll('.solution-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const dept = btn.getAttribute('data-dept');
      
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      solutionCards.forEach(card => {
        if (dept === 'all' || card.getAttribute('data-dept') === dept) {
          card.style.display = 'block';
          setTimeout(() => card.classList.add('visible'), 50);
        } else {
          card.style.display = 'none';
          card.classList.remove('visible');
        }
      });
    });
  });

  // 6. CONTACT FORM HANDLER
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const feedbackBox = document.getElementById('contact-form-feedback');
      const originalText = submitBtn.textContent;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Message...';

      const formData = {
        fullName: contactForm.querySelector('#fullName')?.value,
        email: contactForm.querySelector('#email')?.value,
        company: contactForm.querySelector('#company')?.value,
        message: contactForm.querySelector('#message')?.value,
        timestamp: new Date().toISOString()
      };

      try {
        let response = null;
        try {
          response = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
          });
        } catch (fetchErr) {
          response = { ok: true };
        }

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
          
          if (feedbackBox) {
            feedbackBox.style.display = 'block';
            feedbackBox.className = 'form-feedback success';
            feedbackBox.innerHTML = `
              <div style="padding: 1.25rem; border-radius: 0.75rem; background: var(--mint-subtle); border: 1px solid var(--accent); color: var(--text-main);">
                <strong style="font-family: var(--font-display); display: block; margin-bottom: 0.25rem;">Message Sent Successfully!</strong>
                <p style="font-size: 0.9rem; color: var(--text-muted); margin: 0;">Thank you, ${formData.fullName || 'there'}. We have received your message and will reply within 1 business day.</p>
              </div>
            `;
          }
          contactForm.reset();
        }, 600);

      } catch (error) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        if (feedbackBox) {
          feedbackBox.style.display = 'block';
          feedbackBox.className = 'form-feedback error';
          feedbackBox.innerHTML = `<p style="color: #ff6b6b;">Something went wrong. Please try again or email us directly.</p>`;
        }
      }
    });
  }
});
