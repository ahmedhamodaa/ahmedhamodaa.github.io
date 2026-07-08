const roles = [
  'Flutter Developer',
  'Mobile App Developer',
  'Cross-Platform Engineer',
];

const projects = [
  {
    name: 'Notes App',
    imageUrl: 'https://i.ibb.co/yxj34fY/NotesApp.png',
    description:
      'A Flutter notes app with local storage using Hive, search support, and swipe actions.',
    githubRepoLink: 'https://github.com/ahmedhamodaa/notes_app',
    technologies: ['Flutter', 'Dart', 'BLoC', 'Hive', 'Material Design'],
  },
  {
    name: 'Store App',
    imageUrl: 'https://i.ibb.co/tgps14t/PlusMart.png',
    description:
      'An e-commerce Flutter app with product listing, cart, favorites, search, and CRUD flows.',
    githubRepoLink: 'https://github.com/ahmedhamodaa/plusmart_store_app',
    technologies: ['Flutter', 'Dart', 'REST API', 'HTTP', 'Material Design'],
  },
  {
    name: 'Weather App',
    imageUrl: 'https://i.ibb.co/KjFd9hyY/Weather-App.png',
    description:
      'Weather app with city search, real-time data, and BLoC-driven state management.',
    githubRepoLink: 'https://github.com/ahmedhamodaa/weather_app',
    technologies: ['Flutter', 'Dart', 'BLoC', 'Dio', 'Weather API'],
  },
  {
    name: 'NewsWave',
    imageUrl: 'https://i.ibb.co/cSjDnsg2/NewsWave.png',
    description:
      'A modern news app with category-based browsing, search, and responsive design.',
    githubRepoLink: 'https://github.com/ahmedhamodaa/NewsWave',
    technologies: ['Flutter', 'Dart', 'BLoC', 'Dio', 'REST API'],
  },
  {
    name: 'Movielist',
    imageUrl: 'https://i.ibb.co/C3F4FPtM/Movielist-App.png',
    description:
      'TMDB-powered movie/TV app with favorites, custom lists, and detailed media pages.',
    githubRepoLink: 'https://github.com/ahmedhamodaa/movielist',
    technologies: [
      'Flutter',
      'Dart',
      'REST API',
      'TMDB API',
      'State Management',
    ],
  },
];

const certificates = [
  {
    name: 'Flutter and Dart',
    imageUrl: 'https://i.ibb.co/VYCWRgdy/Coursera-WS0-G1-U99-S3-K9.jpg',
    company: 'IBM',
    date: '2025',
  },
  {
    name: 'Mobile App Developer',
    imageUrl: 'https://i.ibb.co/Jj1HS408/Certifi.jpg',
    company: 'DEPI',
    date: '2024-2025',
  },
  {
    name: 'Business English',
    imageUrl: 'https://i.ibb.co/qYCFHCpN/Ahmed-Elsayed-Mostafa.jpg',
    company: 'Berlitz Egypt',
    date: '2025',
  },
  {
    name: 'Complete Flutter & Dart Development',
    imageUrl:
      'https://i.ibb.co/DgC8X7c5/UC-2918b108-f69f-411f-8006-073a326fb99c.jpg',
    company: 'Udemy',
    date: 'May 2025',
  },
];

let activeFilter = 'All';

// ---- EmailJS configuration ----
const EMAILJS_PUBLIC_KEY = 'JbcXlCjLZlHWFsX1v';
const EMAILJS_SERVICE_ID = 'service_xglvviw';
const EMAILJS_TEMPLATE_ID = 'template_ctvzl0e';

function typeRole() {
  const roleEl = document.getElementById('animatedRole');
  if (!roleEl) return;

  let roleIndex = 0;
  let letterIndex = 0;
  let removing = false;

  const tick = () => {
    const word = roles[roleIndex];
    roleEl.textContent = removing
      ? word.slice(0, letterIndex--)
      : word.slice(0, letterIndex++);

    if (!removing && letterIndex > word.length + 1) {
      removing = true;
      setTimeout(tick, 900);
      return;
    }

    if (removing && letterIndex < 0) {
      removing = false;
      roleIndex = (roleIndex + 1) % roles.length;
      letterIndex = 0;
    }

    setTimeout(tick, removing ? 34 : 68);
  };

  tick();
}

function getFilterOptions() {
  const tech = new Set(['All']);
  projects.forEach((project) => {
    project.technologies.forEach((item) => tech.add(item));
  });
  return [...tech];
}

function createProjectCard(project) {
  const card = document.createElement('article');
  card.className = 'project-card reveal';

  const linkHtml = project.githubRepoLink
    ? `<a class="project-link" href="${project.githubRepoLink}" target="_blank" rel="noreferrer">GitHub Repo</a>`
    : `<span class="project-link" aria-disabled="true">Repo Private</span>`;

  card.innerHTML = `
    <img class="project-thumb" src="${project.imageUrl}" alt="${
    project.name
  } screenshot" loading="lazy" />
    <div class="project-content">
      <h3 class="project-title">${project.name}</h3>
      <p class="project-desc">${project.description}</p>
      <div class="chips">
        ${project.technologies
          .map((t) => `<span class="chip">${t}</span>`)
          .join('')}
      </div>
      <div class="project-links">${linkHtml}</div>
    </div>
  `;

  card.querySelector('img')?.addEventListener('error', (event) => {
    event.target.alt = 'Project image unavailable';
    event.target.style.objectFit = 'contain';
    event.target.style.padding = '1rem';
    event.target.src =
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='640' height='400'><rect width='100%' height='100%' fill='%23e0d8c4'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%235a5a58' font-size='22' font-family='Montserrat'>Image unavailable</text></svg>";
  });

  return card;
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const visible =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) =>
          project.technologies.includes(activeFilter)
        );

  visible.forEach((project) => grid.appendChild(createProjectCard(project)));
}

function renderFilters() {
  const filterWrap = document.getElementById('projectFilters');
  if (!filterWrap) return;
  const options = getFilterOptions();

  options.forEach((option) => {
    const btn = document.createElement('button');
    btn.className = `filter-btn ${option === activeFilter ? 'active' : ''}`;
    btn.textContent = option;
    btn.type = 'button';
    btn.addEventListener('click', () => {
      activeFilter = option;
      filterWrap
        .querySelectorAll('button')
        .forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects();
      bindReveal();
    });
    filterWrap.appendChild(btn);
  });
}

function renderCertificates() {
  const row = document.getElementById('certRow');
  if (!row) return;
  certificates.forEach((cert) => {
    const item = document.createElement('article');
    item.className = 'cert-card reveal';
    item.innerHTML = `
      <img src="${cert.imageUrl}" alt="${cert.name}" loading="lazy" />
      <div class="cert-body">
        <h4>${cert.name}</h4>
        <p>${cert.company} • ${cert.date}</p>
      </div>
    `;
    row.appendChild(item);
  });
}

function bindReveal() {
  const elements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  elements.forEach((el) => observer.observe(el));
}

function bindNavState() {
  const sections = [...document.querySelectorAll('main section[id]')];
  const links = [...document.querySelectorAll('.nav a')];
  const nav = document.getElementById('mainNav');

  const update = () => {
    const fromTop = window.scrollY + 110;
    let currentId = 'home';

    sections.forEach((section) => {
      if (section.id && section.offsetTop <= fromTop) {
        currentId = section.id;
      }
    });

    links.forEach((link) => {
      const match = link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('active', match);
    });
  };

  window.addEventListener('scroll', update, { passive: true });
  update();

  links.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });
}

function closeMobileMenu() {
  const nav = document.getElementById('mainNav');
  const menuBtn = document.getElementById('menuBtn');
  nav?.classList.remove('open');
  menuBtn?.classList.remove('is-open');
  menuBtn?.setAttribute('aria-expanded', 'false');
  menuBtn?.setAttribute('aria-label', 'Open menu');
}

function bindHomeScrollTargets() {
  const homeTargets = [...document.querySelectorAll('a[href="#home"]')];
  const homeSection = document.getElementById('home');
  if (!homeSection) return;

  homeTargets.forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      event.preventDefault();
      closeMobileMenu();
      homeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', '#home');
    });
  });
}

function bindMenuButton() {
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('mainNav');
  menuBtn?.addEventListener('click', () => {
    const isOpen = nav?.classList.toggle('open');
    menuBtn.classList.toggle('is-open', Boolean(isOpen));
    menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });
}

function bindImageFallbacks() {
  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      img.style.background = '#e0d8c4';
    });
  });
}

function bindContactForm() {
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');
  if (!form) return;

  if (window.emailjs) {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!window.emailjs) {
      if (statusEl) {
        statusEl.textContent =
          'Something went wrong loading the email service. Please try again later.';
        statusEl.style.color = '#e07a5f';
      }
      return;
    }

    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    if (statusEl) statusEl.textContent = '';

    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
      .then(() => {
        if (statusEl) {
          statusEl.textContent =
            'Thanks! Your message has been sent successfully.';
          statusEl.style.color = '#7a9b76';
        }
        form.reset();
      })
      .catch((error) => {
        console.error('EmailJS error:', error);
        if (statusEl) {
          statusEl.textContent =
            'Sorry, something went wrong. Please try again or email me directly.';
          statusEl.style.color = '#e07a5f';
        }
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      });
  });
}

function init() {
  typeRole();
  renderFilters();
  renderProjects();
  renderCertificates();
  bindReveal();
  bindHomeScrollTargets();
  bindNavState();
  bindMenuButton();
  bindImageFallbacks();
  bindContactForm();
}

document.addEventListener('DOMContentLoaded', init);
