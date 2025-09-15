
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm')?.addEventListener('submit', function(e){
  e.preventDefault();
  alert('Obrigado! O formulário aqui é apenas de exemplo. Configure um backend ou um serviço como Formspree para receber mensagens.');
  this.reset();
});
