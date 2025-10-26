document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('projectOverlay');
  const closeBtn = document.getElementById('closeOverlay');
  const projectButtons = document.querySelectorAll('.project-btn');
  const projectLinks = document.querySelectorAll('.projects-link');

  const form = document.getElementById('contactForm');
  const formOverlay = document.getElementById('formOverlay');
  const closeFormBtn = document.getElementById('closeFormOverlay');

  const openOverlay = (e) => {
    e.preventDefault();
    overlay.classList.add('active');
  };
  const closeOverlayFn = () => overlay.classList.remove('active');

  const openFormOverlay = (e) => {
    e.preventDefault();
    formOverlay.classList.add('active');
  };
  const closeFormOverlayFn = () => formOverlay.classList.remove('active');

  projectButtons.forEach(btn => btn.addEventListener('click', openOverlay));
  projectLinks.forEach(link => link.addEventListener('click', openOverlay));
  closeBtn.addEventListener('click', closeOverlayFn);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeOverlayFn();
  });

  form.addEventListener('submit', openFormOverlay);
  closeFormBtn.addEventListener('click', closeFormOverlayFn);
  formOverlay.addEventListener('click', (e) => {
    if (e.target === formOverlay) closeFormOverlayFn();
  });
});
