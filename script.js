// =============================
// BOTÃO DO INSTAGRAM
// =============================
const igButton = document.getElementById('igBtn');

if (igButton) {
  igButton.addEventListener('click', () => {
    // Abre o perfil do Instagram da Razipe em nova aba
    window.open('https://www.instagram.com/razipee?igsh=MWhlb2VuaWJ1Y3c3cQ==', '_blank', 'noopener');
  });
}
// ==========================
// Alternância do Modo Escuro
// ==========================

const toggleDarkModeBtn = document.getElementById('toggle-dark-mode');

// Aplica o tema salvo no localStorage ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
  const isDarkMode = localStorage.getItem('darkMode') === 'true';
  document.body.classList.toggle('dark-mode', isDarkMode);

  updateDarkModeButton(isDarkMode);
});

// Alterna o modo escuro ao clicar no botão
toggleDarkModeBtn.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-mode');
  localStorage.setItem('darkMode', isDark);
  updateDarkModeButton(isDark);
});

// Atualiza o texto/ícone do botão
function updateDarkModeButton(isDark) {
  toggleDarkModeBtn.innerHTML = isDark
    ? '<i class="bi bi-brightness-high"></i> Modo Claro'
    : '<i class="bi bi-moon-stars"></i> Modo Escuro';
}

// ==========================
// Confirmação do Formulário
// ==========================

const form = document.querySelector('form');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault(); // evita envio real
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    form.reset();
  });
}

// ====================================
// Fecha o menu da navbar após clique (mobile)
// ====================================

const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const navbarCollapse = document.querySelector('.navbar-collapse');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (navbarCollapse.classList.contains('show')) {
      new bootstrap.Collapse(navbarCollapse).toggle();
    }
  });
});