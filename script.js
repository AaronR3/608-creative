function toggleMenu(){
  const menu = document.getElementById('mobileMenu');
  const btn = document.getElementById('burgerBtn');
  const isOpen = menu.classList.toggle('open');
  btn.classList.toggle('open', isOpen);
  btn.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

/* ---------- Modal de contacto (Formspree) ---------- */
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnjewddl";

function openContactModal(){
  document.getElementById('contactModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeContactModal(){
  document.getElementById('contactModal').classList.remove('open');
  document.body.style.overflow = '';
  // Reset al cerrar, por si se vuelve a abrir
  document.getElementById('formView').style.display = 'block';
  document.getElementById('successView').classList.remove('show');
  document.getElementById('contactForm').reset();
  document.getElementById('formError').classList.remove('show');
}

document.getElementById('contactForm').addEventListener('submit', async function(e){
  e.preventDefault();
  const form = e.target;
  const submitBtn = document.getElementById('submitBtn');
  const errorEl = document.getElementById('formError');

  submitBtn.disabled = true;
  submitBtn.textContent = 'Enviando...';
  errorEl.classList.remove('show');

  try{
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    });

    if(response.ok){
      document.getElementById('formView').style.display = 'none';
      document.getElementById('successView').classList.add('show');
    } else {
      throw new Error('Error en el envío');
    }
  } catch(err){
    errorEl.textContent = 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbenos directamente a hola@608creative.com';
    errorEl.classList.add('show');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Enviar mensaje →';
  }
});

// Cerrar el modal si se hace click fuera del recuadro
document.addEventListener('click', function(e){
  const overlay = document.getElementById('contactModal');
  if(overlay && e.target === overlay) closeContactModal();
});