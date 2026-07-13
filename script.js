  function toggleMenu(){
    const menu = document.getElementById('mobileMenu');
    const btn = document.getElementById('burgerBtn');
    const isOpen = menu.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }
