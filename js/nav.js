/* ==========================================================================
   BYVO NAVIGATION CONTROLLER
   Mega dropdown, mobile drawer, scroll state handling
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.querySelector('.mobile-menu-drawer');

  // Sticky navbar shadow & blur on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  // Mobile menu drawer toggle
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('active');
      if (isOpen) {
        mobileDrawer.classList.remove('active');
        mobileToggle.innerHTML = '&#9776;'; // Hamburger icon
        mobileToggle.setAttribute('aria-expanded', 'false');
      } else {
        mobileDrawer.classList.add('active');
        mobileToggle.innerHTML = '&times;'; // Close icon
        mobileToggle.setAttribute('aria-expanded', 'true');
      }
    });

    // Close mobile menu on link click
    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('active');
        mobileToggle.innerHTML = '&#9776;';
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
});
