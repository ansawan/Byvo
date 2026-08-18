/* ==========================================================================
   BYVO DISCOVERY MODAL CONTROLLER
   Global strategy call booking overlay trigger
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const modalBackdrop = document.getElementById('discovery-modal');
  const closeBtn = document.querySelector('.modal-close-btn');

  function openModal(e) {
    if (e) e.preventDefault();
    if (modalBackdrop) {
      modalBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal() {
    if (modalBackdrop) {
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // Attach open triggers to all buttons with data-modal="discovery"
  document.querySelectorAll('[data-modal="discovery"]').forEach(trigger => {
    trigger.addEventListener('click', openModal);
  });

  // Close triggers
  closeBtn?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop?.classList.contains('active')) {
      closeModal();
    }
  });

  // Modal Form Submission handler
  const modalForm = document.getElementById('modal-discovery-form');
  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = modalForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.disabled = true;
      submitBtn.textContent = 'Scheduling...';

      // Simulate payload processing / API dispatch
      setTimeout(() => {
        modalForm.innerHTML = `
          <div style="text-align: center; padding: 2rem 0;">
            <div style="width: 48px; height: 48px; border-radius: 50%; background: rgba(127,234,209,0.15); color: var(--accent); display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem auto;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <h3 style="margin-bottom: 0.5rem; font-family: var(--font-display);">Discovery Call Requested!</h3>
            <p style="color: var(--text-muted); font-size: 0.95rem;">We'll review your details and send a calendar invitation within 1 business day.</p>
          </div>
        `;
      }, 800);
    });
  }
});
