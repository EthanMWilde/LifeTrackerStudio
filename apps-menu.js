// Shared by every page: the menus in the top bar, and the arrows on the sliding rows.

// Opens and closes the categories inside the Apps dropdown.
(function () {
  const dropdown = document.getElementById('apps-dropdown');
  if (!dropdown) return;

  const appsToggle = dropdown.querySelector('.nav-dropdown-toggle');
  const groups = dropdown.querySelectorAll('.nav-group');
  const isMobile = () => window.innerWidth <= 760;
  let hoverTimer = null;

  function openGroup(target) {
    groups.forEach(group => {
      const isOpen = group === target;
      group.classList.toggle('open', isOpen);
      group.querySelector('.nav-group-toggle').setAttribute('aria-expanded', String(isOpen));
    });
  }

  groups.forEach(group => {
    const toggle = group.querySelector('.nav-group-toggle');

    toggle.addEventListener('click', event => {
      clearTimeout(hoverTimer);
      // With a mouse the category is already open from hovering, so a click keeps it open.
      const usingMouse = event.detail > 0 && !isMobile();
      openGroup(group.classList.contains('open') && !usingMouse ? null : group);
    });

    // The short delay lets the pointer cross another category on its way to an app.
    toggle.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || isMobile()) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => openGroup(group), 120);
    });

    toggle.addEventListener('pointerleave', () => clearTimeout(hoverTimer));
  });

  // Start from the category list each time the dropdown is opened.
  appsToggle.addEventListener('click', () => openGroup(null));

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;

    const openToggle = dropdown.querySelector('.nav-group.open .nav-group-toggle');
    if (openToggle) {
      openGroup(null);
      openToggle.focus();
    } else if (dropdown.classList.contains('open') || dropdown.classList.contains('expanded')) {
      dropdown.classList.remove('open', 'expanded');
      appsToggle.setAttribute('aria-expanded', 'false');
      appsToggle.focus();
    }
  });
})();

// Opens and closes the simpler dropdowns: Games and Privacy.
['games-dropdown', 'privacy-dropdown'].forEach(id => {
  const menu = document.getElementById(id);
  if (!menu) return;

  const toggle = menu.querySelector('.nav-dropdown-toggle');
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  function show(open) {
    const isMobile = window.innerWidth <= 760;
    menu.classList.toggle('open', open && !isMobile);
    menu.classList.toggle('expanded', open && isMobile);
    toggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', () => show(!isOpen()));

  // Opening another menu, or clicking anywhere else, closes this one.
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) show(false);
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !isOpen()) return;
    show(false);
    toggle.focus();
  });
});

// Adds previous and next arrows to a sideways-scrolling row, beside its heading.
function addSliderArrows(slider) {
  const heading = slider && slider.parentElement.querySelector('h2');
  if (!heading) return;

  const bar = document.createElement('div');
  bar.className = 'slider-bar';
  heading.before(bar);

  const arrows = document.createElement('div');
  arrows.className = 'slider-arrows';
  arrows.innerHTML =
    '<button type="button" aria-label="Previous"><svg width="8" height="12" viewBox="0 0 6 10" fill="none" aria-hidden="true"><path d="M5 1L1 5L5 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
    '<button type="button" aria-label="Next"><svg width="8" height="12" viewBox="0 0 6 10" fill="none" aria-hidden="true"><path d="M1 1L5 5L1 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
  bar.append(heading, arrows);

  const [previous, next] = arrows.children;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // The first item that is cut off or hidden on that side.
  function findTarget(direction) {
    const start = slider.scrollLeft;
    const end = start + slider.clientWidth;
    const origin = slider.getBoundingClientRect().left - start;
    const items = [...slider.children].map(item => {
      const box = item.getBoundingClientRect();
      return { left: box.left - origin, right: box.right - origin };
    });

    return direction > 0
      ? items.find(item => item.right > end + 4 && item.left > start + 8)
      : items.reverse().find(item => item.left < start - 4 && item.right < end - 4);
  }

  function slide(direction) {
    const target = findTarget(direction);
    if (!target) return;

    const left = direction > 0 ? target.left - 4 : target.right + 4 - slider.clientWidth;
    slider.scrollTo({ left, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }

  function updateArrows() {
    previous.disabled = !findTarget(-1);
    next.disabled = !findTarget(1);
  }

  previous.addEventListener('click', () => slide(-1));
  next.addEventListener('click', () => slide(1));
  slider.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows);
  window.addEventListener('load', updateArrows);
  updateArrows();
}

addSliderArrows(document.querySelector('.other-apps'));
