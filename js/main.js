(() => {
  const pages = window.storyPages;
  const $ = (id) => document.getElementById(id);
  const image = $('pageImage'), title = $('pageTitle'), section = $('sectionName');
  const pageSubtitle = $('pageSubtitle');
  const number = $('pageNumber'), total = $('pageTotal'), progress = $('progressFill');
  const audioPlayers = [$('audioA'), $('audioB')];
  const musicBtn = $('musicBtn'), note = $('personalNote'), pageWrap = $('pageWrap');
  const editor = $('editor'), customTitle = $('customTitle'), customMessage = $('customMessage');
  const intro = $('intro');
  let current = 0, musicEnabled = false, activeAudio = 0, crossfadeToken = 0;
  const storageKey = 'our-story-customizations-v2';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch (_) { saved = {}; }

  total.textContent = String(pages.length).padStart(2,'0');
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const symbols = ['♡', '♥', '✧'];
    for (let i = 0; i < 13; i++) {
      const heart = document.createElement('span'); heart.className = 'ambient-heart'; heart.textContent = symbols[i % symbols.length];
      heart.style.setProperty('--heart-left', `${(i * 37 + 8) % 100}%`); heart.style.setProperty('--heart-size', `${12 + (i % 4) * 5}px`);
      heart.style.setProperty('--heart-duration', `${11 + (i % 6) * 2}s`); heart.style.setProperty('--heart-delay', `${-(i * 1.7)}s`);
      heart.style.setProperty('--heart-sway', `${(i % 2 ? 1 : -1) * (20 + i * 3)}px`); document.body.appendChild(heart);
    }
  }
  function celebrate() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const symbols = ['✦', '♡', '✧', '✿', '♥'];
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement('span'); piece.className = 'confetti-piece'; piece.textContent = symbols[i % symbols.length];
      piece.style.setProperty('--x', `${Math.random() * 100}vw`); piece.style.setProperty('--s', `${10 + Math.random() * 15}px`);
      piece.style.setProperty('--d', `${2.3 + Math.random() * 2.2}s`); document.body.appendChild(piece);
      window.setTimeout(() => piece.remove(), 5000);
    }
  }
  function render() {
    const page = pages[current], custom = saved[String(current)] || {};
    pageWrap.classList.remove('turn-next', 'turn-prev');
    image.src = page.image;
    image.alt = (custom.title || page.title) + ' scrapbook page';
    title.textContent = custom.title || page.title;
    section.textContent = page.section.toUpperCase();
    const pageLines = [
      'A little celebration made especially for you, Sahil.',
      'Before we celebrate your day, let’s begin with the story behind these memories.',
      'Every beautiful story has a first page. This is ours.',
      'Some people become special without even trying.',
      'It is the little things that quietly become the biggest memories.',
      'The happiest moments are often the simplest ones shared together.',
      'Here’s to every adventure, spontaneous plan, and road still waiting for us.',
      'In a busy world, comfort is finding a place where you can be yourself.',
      'Not every picture is perfect. The best ones hold a feeling.',
      'One moment at a time, memories turn into something meaningful.',
      'And the best part? There are still so many memories left to make.',
      'Now, let’s turn the page from our memories to a day that is all about you.',
      'Your energy has a way of making ordinary moments brighter.',
      'Another year, another chapter, and so many reasons to celebrate you.',
      'A little reminder of how much joy you bring into the world.',
      'Make a wish, Sahil. This moment is yours.',
      'A gift is lovely, but the thought and love behind it matter most.',
      'The moments we keep close are the ones that make life feel full.',
      'A few more snapshots of the memories we never want to forget.',
      'Some memories deserve a place on the page and a place in the heart.',
      'May the dreams you carry find their way into your tomorrow.',
      'Wishing you laughter, peace, courage, and all the happiness you deserve.',
      'Here’s to this birthday, every chapter ahead, and memories still unwritten.'
    ];
    pageSubtitle.textContent = pageLines[current] || '';
    $('nameRibbon').hidden = current !== 0;
    number.textContent = String(current + 1).padStart(2,'0');
    progress.style.width = ((current + 1) / pages.length * 100) + '%';
    note.textContent = custom.message || '';
    note.hidden = !custom.message;
    $('prevBtn').disabled = current === 0;
    $('firstBtn').disabled = current === 0;
    $('nextBtn').disabled = current === pages.length - 1;
    $('lastBtn').disabled = current === pages.length - 1;
    $('cakeBtn').hidden = current !== 15;
    $('secretBtn').hidden = current !== pages.length - 1;
    if (musicEnabled) playPageMusic();
  }

  function goTo(index) {
    const next = Math.max(0, Math.min(pages.length - 1, index));
    if (next === current) return;
    const direction = next > current ? 'turn-next' : 'turn-prev';
    pageWrap.classList.remove('turn-next', 'turn-prev');
    void pageWrap.offsetWidth;
    pageWrap.classList.add(direction);
    current = next;
    render();
  }

  // Two audio elements allow the next page's song to fade in while the previous fades out.
  async function playPageMusic() {
    const src = pages[current].music;
    if (!src) return;
    const token = ++crossfadeToken;
    const incomingIndex = 1 - activeAudio;
    const incoming = audioPlayers[incomingIndex];
    const outgoing = audioPlayers[activeAudio];
    incoming.pause();
    incoming.src = src;
    incoming.currentTime = 0;
    incoming.volume = 0;
    try {
      await incoming.play();
      if (token !== crossfadeToken) { incoming.pause(); return; }
      const steps = 20, duration = 900, stepTime = duration / steps;
      let step = 0;
      const fade = window.setInterval(() => {
        if (token !== crossfadeToken) { window.clearInterval(fade); return; }
        step += 1;
        const amount = Math.min(1, step / steps);
        incoming.volume = amount * 0.72;
        outgoing.volume = (1 - amount) * 0.72;
        if (step >= steps) {
          window.clearInterval(fade);
          outgoing.pause();
          outgoing.volume = 0;
          activeAudio = incomingIndex;
        }
      }, stepTime);
    } catch (_) {
      musicEnabled = false;
      musicBtn.textContent = '♫ Music off';
      musicBtn.setAttribute('aria-pressed','false');
    }
  }

  $('prevBtn').addEventListener('click', () => goTo(current - 1));
  $('nextBtn').addEventListener('click', () => goTo(current + 1));
  $('firstBtn').addEventListener('click', () => goTo(0));
  $('lastBtn').addEventListener('click', () => goTo(pages.length - 1));
  document.addEventListener('keydown', e => {
    if (editor.open || $('wishDialog').open || $('secretDialog').open || !intro.hidden) return;
    if (e.key === 'ArrowLeft') goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
    if (e.key === 'Escape') { $('wishDialog').close(); $('secretDialog').close(); }
  });

  musicBtn.addEventListener('click', async () => {
    musicEnabled = !musicEnabled;
    musicBtn.textContent = musicEnabled ? '♫ Music on' : '♫ Music off';
    musicBtn.setAttribute('aria-pressed', String(musicEnabled));
    if (musicEnabled) await playPageMusic();
    else { ++crossfadeToken; audioPlayers.forEach(a => a.pause()); }
  });

  $('openStoryBtn').addEventListener('click', () => {
    intro.classList.add('intro-leaving');
    window.setTimeout(() => { intro.hidden = true; }, 650);
  });

  $('editBtn').addEventListener('click', () => {
    const custom = saved[String(current)] || {};
    customTitle.value = custom.title || '';
    customMessage.value = custom.message || '';
    editor.showModal();
  });
  $('saveBtn').addEventListener('click', () => {
    saved[String(current)] = { title: customTitle.value.trim(), message: customMessage.value.trim() };
    localStorage.setItem(storageKey, JSON.stringify(saved));
    editor.close();
    render();
  });
  $('clearBtn').addEventListener('click', () => {
    delete saved[String(current)];
    localStorage.setItem(storageKey, JSON.stringify(saved));
    editor.close();
    render();
  });

  $('cakeBtn').addEventListener('click', () => $('wishDialog').showModal());
  $('closeWish').addEventListener('click', () => $('wishDialog').close());
  $('blowBtn').addEventListener('click', () => {
    $('cakeEmoji').textContent = '🍰';
    celebrate();
    $('wishText').textContent = 'Wish made, Sahil! May this new year bring you all the little things your heart is hoping for. ♡';
    $('blowBtn').textContent = 'Wish sent 💌';
    $('blowBtn').disabled = true;
  });
  $('secretBtn').addEventListener('click', () => $('secretDialog').showModal());
  $('closeSecret').addEventListener('click', () => $('secretDialog').close());

  render();
})();