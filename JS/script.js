// ============================================================
// INDICADOR — interações da página
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // Menu mobile
  const header = document.querySelector('.site-header');
  const navToggle = document.getElementById('navToggle');

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = header.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.querySelectorAll('.main-nav a, .header-actions a').forEach(link => {
      link.addEventListener('click', () => {
        header.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Filtro de categorias
  const categoryCards = document.querySelectorAll('.category-card');
  const businessCards = document.querySelectorAll('.business-card');
  const emptyState = document.getElementById('emptyState');
  const categorySelect = document.getElementById('categoria');

  function applyFilter(filter) {
    let visibleCount = 0;

    businessCards.forEach(card => {
      const matches = filter === 'todas' || card.dataset.cat === filter;
      card.hidden = !matches;
      if (matches) visibleCount++;
    });

    if (emptyState) emptyState.hidden = visibleCount !== 0;

    categoryCards.forEach(card => {
      card.classList.toggle('active', card.dataset.filter === filter);
    });

    if (categorySelect) categorySelect.value = filter;
  }

  categoryCards.forEach(card => {
    card.addEventListener('click', () => {
      const current = card.dataset.filter;
      const alreadyActive = card.classList.contains('active');
      applyFilter(alreadyActive ? 'todas' : current);

      document.getElementById('proximas').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  if (categorySelect) {
    categorySelect.addEventListener('change', () => applyFilter(categorySelect.value));
  }

  // Formulário de busca
  const searchForm = document.getElementById('searchForm');
  if (searchForm) {
    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const categoria = categorySelect ? categorySelect.value : 'todas';
      applyFilter(categoria);
      document.getElementById('proximas').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // Revelação suave ao rolar
  const revealTargets = document.querySelectorAll('.category-card, .business-card, .steps li');

  if ('IntersectionObserver' in window) {
    revealTargets.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(10px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealTargets.forEach(el => observer.observe(el));
  }

});
