const slides = [
  {
    id: 'slide-1',
    label: '01',
    tone: 'light',
    kicker: '',
    title: 'RWANDA<br><span>COFFEE JOURNEY</span>',
    description: 'Barista exchange programme: Ten days of coffee, culture.',
    visuals: [
      { type: 'image', src: 'assets/shared/kivu-noir.png', label: 'Kivu Noir logo', className: 'opening-pattern' },
      { type: 'image', src: 'assets/shared/logo.png', label: 'Kivu Noir logo', className: 'brand-mark logo-image' }
    ]
  },
  {
    id: 'slide-2',
    label: '02',
    tone: 'light',
    kicker: '',
    title: 'The First Contact',
    description: 'Visited Kivu Noir Café and met the team',
    body: ['3 specialty coffee shops in Rwand'],
    visuals: [
      { type: 'image', src: 'assets/archive/WhatsApp%20Image%202026-07-22%20at%2012.20.56%20AM%20(3).jpeg', label: 'Cafe atmosphere' },
      { type: 'image', src: 'assets/presentation/image4.jpeg', label: 'Local coffee culture' }
    ]
  },
  {
    id: 'slide-3',
    label: '03',
    tone: 'light',
    kicker: '',
    title: 'a cupping session exploring',
    description: '',
    body: ['FROM CUP TO ORIGIN', 'Memory, cupping, place and flavor.'],
    visuals: [
      { type: 'image', src: 'assets/archive/WhatsApp%20Image%202026-07-22%20at%209.16.43%20PM.jpeg', label: 'Origin study' },
      { type: 'image', src: 'assets/archive/WhatsApp%20Image%202026-07-22%20at%209.16.44%20PM%20(1).jpeg', label: 'Flavor memory' }
    ]
  },
  {
    id: 'slide-4',
    label: '04',
    tone: 'dark',
    kicker: '',
    title: 'visited the Kigali Genocide Memorial to learn the country\'s history',
    description: '',
    body: [],
    visuals: [
      { type: 'image', src: 'assets/archive/WhatsApp%20Image%202026-07-22%20at%2010.04.30%20PM.jpeg', label: 'Kigali Genocide Memorial', className: '' }
    ]
  },
  {
    id: 'slide-5',
    label: '05',
    tone: 'light',
    kicker: '',
    title: 'The Daily Practice',
    description: 'operational gaps in grinder calibration, bar cleanliness, and V60 technique - including a hands-on coaching moment.',
    body: [],
    visuals: [
      { type: 'image', src: 'assets/archive/WhatsApp%20Image%202026-07-23%20at%2011.08.03%20PM.jpeg', label: 'Daily practice' },
      { type: 'image', src: 'assets/archive/WhatsApp%20Image%202026-07-25%20at%2011.30.09%20PM%20(1).jpeg', label: 'Processing context' }
    ]
  },
  {
    id: 'slide-6',
    label: '06',
    tone: 'dark',
    kicker: '',
    title: 'Learned about the Antestia bug, which damages the cherry from the outside only, versus the berry borer, which burrows fully inside the cherry.',
    description: '',
    body: [],
    visuals: [
      { type: 'image', src: 'assets/presentation/Screenshot 2026-08-28 025148.png', label: 'Damaged bean' },
      { type: 'image', src: 'assets/presentation/image17.jpeg', label: 'Farm conditions' }
    ]
  },
  {
    id: 'slide-7',
    label: '07',
    tone: 'dark',
    kicker: '',
    title: 'Picked cherries directly from the trees, then observed both the natural and washed processing methods, as well as coffee sorting.',
    description: '',
    body: [],
    visuals: [
      { type: 'image', src: 'assets/archive/WhatsApp%20Image%202026-07-24%20at%2011.39.11%20PM.jpeg', label: 'Cherry picking' },
      { type: 'image', src: 'assets/presentation/8605a0e0-f3ab-492d-8d12-69863d7ef76f.jpg', label: 'Source inspection' }
    ]
  },
  {
    id: 'slide-8',
    label: '08',
    tone: 'light',
    kicker: '',
    title: 'full tour — covering how coffee arrives from the farm, how it\'s sorted and stored with batch serial numbers and per-batch calibration, and how it\'s roasted.',
    description: '',
    body: [],
    visuals: [
      { type: 'image', src: 'assets/archive/WhatsApp%20Image%202026-07-28%20at%2012.36.08%20AM.jpeg', label: 'Learning repetition' },
      { type: 'image', src: 'assets/archive/WhatsApp%20Image%202026-07-28%20at%2012.36.30%20AM%20(1).jpeg', label: 'Meaningful spaces' }
    ]
  },
  {
    id: 'slide-9',
    label: '09',
    tone: 'light',
    kicker: '',
    title: 'cupping session',
    description: '',
    body: [],
    visuals: [
      { type: 'image', src: 'assets/presentation/image25.jpeg', label: 'Teamwork' }
    ]
  },
  {
    id: 'slide-10',
    label: '10',
    tone: 'light',
    kicker: '',
    title: 'What we carried back from Rwanda:',
    description: '',
    body: [
      'understood for the first time that what we serve every day is the end of a very long story.',
      'Ten days of shared shifts, honest conversations, and unfamiliar streets showed us that the craft of a barista lives far beyond the bar.',
      'We came to learn. We left knowing the people, the land, and what connects them to the cup.',
      'Seek · Learn · Brew · Taste · Find',
      'Coffee is relationships.'
    ],
    visuals: [
      { type: 'image', src: 'assets/archive/WhatsApp%20Image%202026-07-31%20at%203.07.38%20AM.jpeg', label: 'Final reflection' }
    ]
  }
];

const archiveImages = [
  'assets/archive/WhatsApp%20Image%202026-07-22%20at%2010.04.30%20PM.jpeg',
  'assets/archive/WhatsApp%20Image%202026-07-22%20at%2012.20.56%20AM.jpeg',
  'assets/archive/WhatsApp%20Image%202026-07-22%20at%2012.20.56%20AM%20(1).jpeg',
  'assets/archive/WhatsApp%20Image%202026-07-22%20at%2012.20.56%20AM%20(2).jpeg',
  'assets/archive/WhatsApp%20Image%202026-07-22%20at%2012.20.56%20AM%20(3).jpeg',
  'assets/archive/WhatsApp%20Image%202026-07-22%20at%209.16.43%20PM.jpeg',
  'assets/archive/WhatsApp%20Image%202026-07-23%20at%2011.08.03%20PM.jpeg',
  'assets/archive/WhatsApp%20Image%202026-07-23%20at%2011.08.05%20PM.jpeg',
  'assets/archive/WhatsApp%20Image%202026-07-24%20at%2011.38.50%20PM.jpeg',
  'assets/archive/WhatsApp%20Image%202026-07-24%20at%2011.39.06%20PM.jpeg',
  'assets/archive/WhatsApp%20Image%202026-07-24%20at%2011.39.11%20PM.jpeg',
  'assets/archive/WhatsApp%20Image%202026-07-25%20at%2011.30.08%20PM.jpeg',
  'assets/archive/WhatsApp%20Image%202026-07-25%20at%2011.30.10%20PM.jpeg',
  'assets/archive/WhatsApp%20Image%202026-07-31%20at%203.07.38%20AM.jpeg'
];

function renderSlides() {
  const container = document.getElementById('slides');
  if (!container) return;

  slides.forEach((slide) => {
    const section = document.createElement('section');
    const safeSlide = slide || {};
    const safeBody = Array.isArray(safeSlide.body) ? safeSlide.body.filter((line) => typeof line === 'string' && line.trim()) : [];
    const safeVisuals = Array.isArray(safeSlide.visuals) ? safeSlide.visuals.filter((item) => item && typeof item.src === 'string' && item.src.trim()) : [];

    section.className = 'slide';
    section.id = safeSlide.id || 'slide';
    section.dataset.tone = safeSlide.tone || 'light';

    const bodyMarkup = safeBody.map((line) => {
      const safeLine = String(line).trim();
      if (!safeLine) return '';
      if (safeLine.startsWith('"') || safeLine.startsWith('“')) {
        return `<div class="quote-block">${safeLine}</div>`;
      }
      if ([
        'What we gained',
        'What we concluded',
        'THE FIRST CONTACT',
        'FROM CUP TO ORIGIN',
        'MEMORY & CONTEXT',
        'WHAT WE GAINED',
        'THE DAILY PRACTICE',
        'CAFÉ TO ROASTING ROOM',
        'COFFEE CHERRIES',
        'SHARED LANGUAGE OF QUALITY',
        'QUALITY AT THE SOURCE',
        'LEARNING THROUGH REPETITION',
        'SECOND REFLECTION',
        'BEYOND THE CAFÉ',
        'THE JOURNEY IN DETAILS',
        'FINAL REFLECTION',
        'THIRD REFLECTION',
        'QUALITY IS A CHAIN, NOT A MOMENT.',
        'What we take home'
      ].includes(safeLine)) {
        return ''; 
      }
      return `<p>${safeLine}</p>`;
    }).join('');

    const visualsMarkup = safeVisuals.map((item) => {
      const itemLabel = item.label ? String(item.label) : '';
      const itemClassName = item.className ? String(item.className) : '';

      if (item.type === 'video') {
        return `
          <article class="visual-card">
            <video class="${itemClassName}" controls preload="metadata" playsinline muted>
              <source src="${item.src}" type="video/mp4" />
            </video>
          </article>
        `;
      }
      const isOpeningPattern = itemClassName.includes('opening-pattern');
      return `
        <article class="visual-card">
          <img class="${itemClassName}" src="${item.src}" alt="${itemLabel}" loading="${isOpeningPattern ? 'eager' : 'lazy'}" decoding="async" />
        </article>
      `;
    }).join('');

    const visualLayout = safeVisuals.length > 1 ? '<div class="visual-stack">' + visualsMarkup + '</div>' : '<div class="visual-stack single">' + visualsMarkup + '</div>';

    const visualContainerClass = safeSlide.id === 'slide-1' ? 'slide-visuals center' : 'slide-visuals';
    const captionMarkup = safeSlide.id === 'slide-1' ? '<div class="visual-caption">Specialty Bun x Kivu Noir</div>' : '';
    const slideCopyMarkup = safeSlide.id === 'slide-1' ? '' : `
      <div class="slide-copy">
        <div class="slide-number">${safeSlide.label || ''}</div>
        <h1>${safeSlide.title || ''}</h1>
        <p class="lede">${safeSlide.description || ''}</p>
        ${bodyMarkup}
      </div>`;
    const slideInnerClass = safeSlide.id === 'slide-1' ? 'slide-inner single' : 'slide-inner';
    section.innerHTML = `
      <div class="${slideInnerClass}">
        ${slideCopyMarkup}
        <div class="${visualContainerClass}">
          ${visualLayout}
          ${captionMarkup}
        </div>
      </div>
    `;

    container.appendChild(section);
  });
}

function renderArchive() {
  const archiveGrid = document.getElementById('archive-grid');
  if (!archiveGrid) return;

  archiveImages.forEach((url) => {
    const item = document.createElement('figure');
    item.className = 'archive-item';

    const image = document.createElement('img');
    image.src = url;
    image.alt = 'Workspace photo source';
    image.loading = 'lazy';

    item.appendChild(image);
    archiveGrid.appendChild(item);
  });
}

function updateProgress() {
  const fill = document.getElementById('progress-fill');
  const sections = [...document.querySelectorAll('.slide')];
  if (!fill || !sections.length) return;

  const viewport = window.innerHeight;
  const offset = window.scrollY;
  const total = document.documentElement.scrollHeight - viewport;
  const ratio = total > 0 ? (offset / total) * 100 : 0;
  fill.style.width = `${Math.min(100, Math.max(0, ratio))}%`;
}

function attachHistoryToElement(sectionEl) {
  if (!sectionEl || sectionEl.id !== 'slide-4') return;

  const video = sectionEl.querySelector('video.history-image');
  const overlay = sectionEl.querySelector('.history-overlay');
  if (!video || !overlay) return;

  const items = Array.from(overlay.querySelectorAll('.overlay-item'));
  if (!items.length) return;

  let thresholds = [];
  const computeThresholds = () => {
    const d = video.duration || 0;
    const start = 0.05;
    const span = 0.7;
    thresholds = items.map((_, i) => (start + (i * (span / Math.max(1, items.length - 1)))) * d);
  };

  const reset = () => {
    items.forEach((it) => it.classList.remove('visible'));
    computeThresholds();
  };

  const onTimeUpdate = () => {
    const t = video.currentTime;
    items.forEach((it, i) => {
      if (!it.classList.contains('visible') && thresholds[i] <= t) {
        it.classList.add('visible');
      }
    });
  };

  video.addEventListener('loadedmetadata', () => {
    computeThresholds();
    reset();
  });
  video.addEventListener('play', () => {
    if (!video.duration || Number.isNaN(video.duration)) return;
    computeThresholds();
  });
  video.addEventListener('timeupdate', onTimeUpdate);
  video.addEventListener('seeked', reset);
  video.addEventListener('ended', () => items.forEach((it) => it.classList.add('visible')));
}

function setupPresentationMode() {
  const trigger = document.getElementById('presentation-trigger');
  const presentation = document.getElementById('presentation-mode');
  const stage = document.getElementById('presentation-stage');
  const close = document.getElementById('presentation-close');
  const next = document.getElementById('presentation-next');
  const counter = document.getElementById('presentation-counter');
  const progress = document.getElementById('presentation-progress-fill');
  const renderedSlides = [...document.querySelectorAll('.slide')];
  let currentIndex = 0;

  if (!trigger || !presentation || !stage || !close || !next || !renderedSlides.length) return;

  function showSlide(index) {
    currentIndex = Math.max(0, Math.min(index, renderedSlides.length - 1));
    const cloned = renderedSlides[currentIndex].cloneNode(true);
    const wrapper = document.createElement('div');
    wrapper.className = 'presentation-slide';
    wrapper.appendChild(cloned);
    stage.replaceChildren(wrapper);
    counter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(renderedSlides.length).padStart(2, '0')}`;
    progress.style.width = `${((currentIndex + 1) / renderedSlides.length) * 100}%`;
    next.innerHTML = currentIndex === renderedSlides.length - 1 ? 'Restart <span aria-hidden="true">↻</span>' : 'Next <span aria-hidden="true">→</span>';
    attachHistoryToElement(cloned);
  }

  function openPresentation() {
    presentation.hidden = false;
    presentation.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-presenting');
    showSlide(0);
    close.focus();
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }

  function closePresentation() {
    presentation.hidden = true;
    presentation.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-presenting');
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    trigger.focus();
  }

  function advance() {
    showSlide(currentIndex === renderedSlides.length - 1 ? 0 : currentIndex + 1);
  }

  trigger.addEventListener('click', openPresentation);
  close.addEventListener('click', closePresentation);
  next.addEventListener('click', advance);
  stage.addEventListener('click', (event) => {
    if (!event.target.closest('video, button, a')) advance();
  });
  document.addEventListener('keydown', (event) => {
    if (presentation.hidden) return;
    if (event.key === 'Escape') closePresentation();
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown' || event.key === ' ') {
      event.preventDefault();
      advance();
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      showSlide(currentIndex === 0 ? renderedSlides.length - 1 : currentIndex - 1);
    }
  });
}

renderSlides();
renderArchive();
document.querySelectorAll('.slide').forEach((s) => attachHistoryToElement(s));
updateProgress();
setupPresentationMode();
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
