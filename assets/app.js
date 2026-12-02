(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const { esc } = window.DotMD;
  const absolute = path => new URL(path, document.baseURI).href;
  const APPS = {
    loocal: { title: 'Loocal', files: ['personas', 'composer-trays', 'voice-mode', 'model-selector', 'live-activity', 'errand-bots', 'tool-capsules', 'destination-bar', 'settings-sheet'] },
    peek: { title: 'Peek', files: ['new-tab', 'page-color', 'metal-nav', 'notch', 'command-bar', 'agents-popover', 'liquid-metal', 'dither', 'pass-card'] },
    soma: { title: 'Soma', files: ['body-3d', 'onboarding', 'settings-sheet', 'destination-bar', 'ascii-field'] },
    midna: { title: 'Midna', files: ['midna-desktop'] },
    onbun: { title: 'Onbun', files: ['onbun-kit', 'island'] },
  };
  const COPY = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/></svg>';
  const GITHUB_MARK = '<svg class="gh-mark" viewBox="0 0 16 16" aria-hidden="true"><path d="M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656 0-.781.281-1.625.75-2.188-.203-.515-.172-1.609.063-2.062.625-.078 1.468.25 1.968.703.594-.187 1.219-.281 1.985-.281.765 0 1.39.094 1.953.265.484-.437 1.344-.765 1.969-.687.218.422.25 1.515.046 2.047.5.593.766 1.39.766 2.203 0 1.922-1.453 3.375-3.547 3.64.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03 16 3.61 12.406 0 7.984 0 3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156-1.031 0-1.64-.562-2.078-1.609-.172-.422-.36-.672-.719-.719-.187-.015-.25-.093-.25-.187 0-.188.313-.328.625-.328.453 0 .844.281 1.25.86.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656"/></svg>';
  const COPY_MARK = `<span class="copy-mark" aria-hidden="true">${COPY}<svg class="copy-check" viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></svg><svg class="copy-error" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></span>`;
  const DOWNLOAD = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19h14"/></svg>';
  const library = $('.library');
  const icons = $('.icons');
  const iconOptions = $('.icon-options', icons);
  const component = $('.component');
  const command = $('.command');
  const commandInput = $('input', command);
  const commandRun = $('.command-run', command);
  const commandEscape = $('.command-escape', command);
  const commandList = $('.command-results', command);
  const commandStatus = $('.command-status', command);
  const filter = $('select', library);
  const search = $('.search', library);
  const guideLink = $('.guide-link', component);
  const componentRepo = $('.component-repo', component);
  const preview = $('.preview', component);
  const media = $('.preview-media', preview);
  const controls = $('.preview-controls', component);
  const copyStatus = $('#copy-status');
  const pageError = $('.page-error');
  const commandHistory = new Map();
  let catalog, iconIndex, iconCatalog, commandIndex, commandEntries, commandResults = [], activeResult = 0;
  let filterPath = '', current, shots = [], activeShot = 0, iconInstance = 0;

  async function get(path, type) {
    const response = await fetch(path, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Couldn’t load ${path}`);
    return response[type]();
  }

  // Cache source files on first use.
  const text = new Map();
  function markdown(file) {
    if (!text.has(file.name)) {
      text.set(file.name, get(file.path, 'text').catch(error => {
        text.delete(file.name);
        throw error;
      }));
    }
    return text.get(file.name);
  }

  function show(view, title) {
    document.body.dataset.view = view;
    $$('main > [data-view]').forEach(section => { section.hidden = section.dataset.view !== view; });
    $$('.top [data-nav]').forEach(link => {
      if (link.dataset.nav === view || (view === 'component' && link.dataset.nav === 'library')) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    document.title = title ? `${title} · dot.md` : 'dot.md · Design system';
    const href = location.hash || '#/';
    commandHistory.delete(href);
    commandHistory.set(href, title || 'Home');
    if (commandHistory.size > 6) commandHistory.delete(commandHistory.keys().next().value);
    if (view !== 'component') media.replaceChildren();
    if (view !== 'icons') iconOptions.open = false;
    scrollTo(0, 0);
  }

  const copyTimers = new WeakMap();
  let latestTextCopy = '';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let announcement;
  function showCopyResult(button, success, message) {
    clearTimeout(copyTimers.get(button));
    button.toggleAttribute('data-copied', success);
    button.toggleAttribute('data-copy-error', !success);
    if (success && !reducedMotion.matches) {
      button.animate([
        { transform: 'scale(1)' },
        { transform: 'scale(.92)', offset: .24 },
        { transform: 'scale(1.055)', offset: .64 },
        { transform: 'scale(1)' },
      ], { duration: 380, easing: 'cubic-bezier(.22, 1, .36, 1)' });
    }
    copyTimers.set(button, setTimeout(() => {
      delete button.dataset.copied;
      delete button.dataset.copyError;
    }, 1350));
    copyStatus.textContent = '';
    cancelAnimationFrame(announcement);
    announcement = requestAnimationFrame(() => { copyStatus.textContent = message; });
  }

  async function copy(value, message, button) {
    const content = await value;
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      const field = Object.assign(document.createElement('textarea'), { value: content });
      const focused = document.activeElement;
      field.style.cssText = 'position:fixed;opacity:0';
      document.body.append(field);
      field.select();
      let copied;
      try { copied = document.execCommand('copy'); }
      catch { copied = false; }
      finally { field.remove(); focused?.focus(); }
      if (!copied) return showCopyResult(button, false, 'Copy unavailable');
    }
    latestTextCopy = content;
    showCopyResult(button, true, message);
  }

  function promptFor(file) {
    const guide = absolute(file.guide);
    if (file.featured) {
      return markdown(file).then(source => {
        const body = source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').trim()
          .replaceAll('../../#/', absolute('#/'))
          .replaceAll('../../previews/', absolute('previews/'));
        return `Apply this design system to the interface you’re building.\n\nTechnical guide\n${guide}\n\n${body}`;
      });
    }
    return `Read the ${file.title} technical guide and use its implementation rules, values, and source examples when building this component.\n\n${guide}`;
  }

  function loadCatalog() {
    catalog ??= get('dist/index.json', 'json').then(data => {
      const categories = data.categories.map(name => `<option value="${esc(name)}">${esc(name[0].toUpperCase() + name.slice(1))}</option>`).join('');
      const apps = Object.entries(APPS).map(([id, app]) => `<option value="app/${id}">${esc(app.title)}</option>`).join('');
      filter.innerHTML = `<option value="">All guides</option><optgroup label="Apps">${apps}</optgroup><optgroup label="Categories">${categories}</optgroup>`;
      const house = data.files.find(file => file.featured);
      if (house) markdown(house).catch(console.warn);
      return data;
    }).catch(error => { catalog = null; throw error; });
    return catalog;
  }

  function thumb(file) {
    const still = file.previews.find(shot => !shot.src.endsWith('.gif')) || file.previews[0];
    if (still) return `<div class="thumb"><img src="${esc(still.src)}" alt="" loading="lazy" decoding="async"></div>`;
    return '';
  }

  let searchVersion = 0;
  async function renderLibrary(data) {
    const version = ++searchVersion;
    const app = filterPath.startsWith('app/') ? APPS[filterPath.slice(4)] : null;
    const files = app ? app.files.map(name => data.files.find(file => file.name === name)).filter(Boolean)
      : data.files.filter(file => !filterPath || file.category === filterPath);
    const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const hits = words.length ? await Promise.all(files.map(async file => {
      const summary = `${file.title} ${file.description} ${file.category}`.toLowerCase();
      if (words.every(word => summary.includes(word))) return true;
      const body = (await markdown(file)).toLowerCase();
      return words.every(word => summary.includes(word) || body.includes(word));
    })) : null;
    if (version !== searchVersion) return;
    const visible = hits ? files.filter((_, index) => hits[index]) : files;
    $('.grid', library).innerHTML = visible.map(file => `
      <article class="card">
        <a class="card-link" href="#/${file.name}">
          ${thumb(file)}
          <h2>${esc(file.title)}</h2>
        </a>
        <div class="card-actions">
          ${file.repo ? `<a class="icon-btn gh-link" href="${esc(file.repo)}" target="_blank" rel="noopener" aria-label="${esc(file.title)} source on GitHub" title="View source on GitHub">${GITHUB_MARK}</a>` : ''}
          <button class="icon-btn card-copy" data-copy-prompt="${file.name}" aria-label="Copy prompt for ${esc(file.title)}" title="Copy prompt">${COPY_MARK}</button>
        </div>
      </article>`).join('');
    const empty = $('.empty', library);
    empty.textContent = visible.length ? '' : 'No guides found.';
    empty.hidden = visible.length > 0;
  }

  function selectLibrary(data, path) {
    const next = [...filter.options].some(option => option.value === path) ? path : '';
    if (next !== filterPath) search.value = '';
    filter.value = filterPath = next;
    renderLibrary(data);
  }

  function renderShot() {
    const shot = shots[activeShot];
    const img = Object.assign(document.createElement('img'), { src: shot.src, alt: shot.caption });
    img.classList.toggle('phone', Boolean(shot.phone));
    media.replaceChildren(img);
    $('.preview-status', preview).textContent = `${shot.caption}. Preview ${activeShot + 1} of ${shots.length}.`;
  }

  function openComponent(file) {
    current = file;
    shots = file.previews;
    activeShot = 0;
    guideLink.href = absolute(file.guide);
    guideLink.title = 'Open technical guide';
    guideLink.setAttribute('aria-label', `${file.title} · Open technical guide`);
    $('span', guideLink).textContent = file.title;
    componentRepo.hidden = !file.repo;
    if (file.repo) componentRepo.href = file.repo;
    componentRepo.setAttribute('aria-label', `${file.title} source on GitHub`);
    preview.hidden = shots.length === 0;
    controls.hidden = shots.length < 2;
    if (shots.length) renderShot();
    else media.replaceChildren();
    show('component', file.title);
  }

  function loadIconIndex() {
    iconIndex ??= get('dist/icons.json', 'json').then(data => data.sets)
      .catch(error => { iconIndex = null; throw error; });
    return iconIndex;
  }

  function loadIcons() {
    iconCatalog ??= loadIconIndex().then(async sets => {
      await Promise.all(sets.filter(set => set.format !== 'png').flatMap(set => set.icons.map(async icon => {
        icon.svg = await get(icon.path, 'text');
      })));
      return sets;
    }).catch(error => { iconCatalog = null; throw error; });
    return iconCatalog;
  }

  function inlineSVG(svg) {
    const suffix = ++iconInstance;
    return svg.replace(/\bid="([^"]+)"/g, `id="$1-${suffix}"`).replace(/url\(#([^)]+)\)/g, `url(#$1-${suffix})`);
  }

  function renderIcons(sets) {
    const words = $('.search', icons).value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    $('.sets', icons).innerHTML = sets.map(set => {
      const matches = set.icons.filter(icon => words.every(word => `${set.title} ${icon.name}`.toLowerCase().includes(word)));
      if (!matches.length) return '';
      const png = set.format === 'png';
      const format = png ? 'PNG' : 'SVG';
      return `<section class="set" id="${set.id}">
        <h2>${esc(set.title)}</h2>
        <div class="icon-grid ${set.wide ? 'icon-grid-wide' : ''} ${set.stroke ? 'adjustable' : ''}">
          ${matches.map(icon => `<div class="ico-cell">
            <button type="button" class="icon-copy" data-icon="${esc(set.id)}/${esc(icon.name)}" aria-label="Copy ${esc(icon.name)} ${format}">
              <span class="art" aria-hidden="true">${png ? `<img src="${esc(icon.path)}" alt="" loading="lazy">` : inlineSVG(icon.svg)}</span>
              <span>${esc(icon.name)}</span>
            </button>
            <a class="icon-btn icon-download" href="${esc(icon.path)}" download aria-label="Download ${esc(icon.name)} ${format}">${DOWNLOAD}</a>
          </div>`).join('')}
        </div>
      </section>`;
    }).join('') || '<p class="empty" role="status">No icons found.</p>';
  }

  function exportSVG(set, icon) {
    const size = $('[data-ctl=size]', icons).value;
    const stroke = icons.style.getPropertyValue('--stroke');
    let svg = icon.svg;
    if (set.stroke && stroke) svg = svg.replace(/stroke-width="[\d.]+"/g, `stroke-width="${stroke}"`);
    if (set.grid === 24) svg = svg.replace(/width="24" height="24"/, `width="${size}" height="${size}"`);
    return svg.trim();
  }

  async function copyIcon(set, icon, button) {
    if (set.format !== 'png') return copy(exportSVG(set, icon), 'SVG copied', button);
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': get(icon.path, 'blob') })]);
      showCopyResult(button, true, 'PNG copied');
    } catch {
      showCopyResult(button, false, 'Copy unavailable. Download the PNG instead.');
    }
  }

  const destinations = [
    { title: 'House style', href: '#/house-style', type: 'Guide' },
    { title: 'Library', href: '#/library', type: 'Page' },
    { title: 'Icons', href: '#/icons', type: 'Page' },
    { title: 'Home', href: '#/', type: 'Page' },
  ];
  const commandIcons = { Open: 'tab', History: 'clock', Page: 'globe', Guide: 'reader', Icon: 'sparkles' };
  const searchable = value => value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const units = {
    mm: ['length', .001], cm: ['length', .01], m: ['length', 1], km: ['length', 1000],
    in: ['length', .0254], ft: ['length', .3048], mi: ['length', 1609.344],
    g: ['mass', .001], kg: ['mass', 1], lb: ['mass', .45359237], oz: ['mass', .028349523125],
    s: ['time', 1], min: ['time', 60], h: ['time', 3600], day: ['time', 86400],
  };
  const operators = { '+': 1, '-': 1, '*': 2, '/': 2 };

  function calculate(query) {
    const input = query.replace(/\s/g, '').replace(/^=/, '').replaceAll('×', '*').replaceAll('÷', '/').replaceAll('−', '-');
    const tokens = input.match(/\d+(?:\.\d*)?|\.\d+|[-+*/()]/g);
    if (!tokens || tokens.join('') !== input || (!query.startsWith('=') && !tokens.slice(1).some(token => Object.hasOwn(operators, token)))) return;
    let index = 0;
    function expression(minimum) {
      const token = tokens[index++];
      let value;
      if (token === '(') {
        value = expression(1);
        if (tokens[index++] !== ')') return NaN;
      } else if (token === '+' || token === '-') {
        value = expression(3) * (token === '-' ? -1 : 1);
      } else {
        value = Number(token);
      }
      while (operators[tokens[index]] >= minimum) {
        const operator = tokens[index++];
        const right = expression(operators[operator] + 1);
        value = operator === '+' ? value + right : operator === '-' ? value - right : operator === '*' ? value * right : value / right;
      }
      return value;
    }
    const value = expression(1);
    if (index === tokens.length && Number.isFinite(value)) return value;
  }

  function inlineAnswer(value) {
    const query = value.trim();
    if (/^clipboard$/i.test(query) && latestTextCopy) {
      return { title: `Clipboard: ${latestTextCopy.slice(0, 60)}${latestTextCopy.length > 60 ? '…' : ''}`, answer: latestTextCopy };
    }
    if (/^\p{Extended_Pictographic}[\p{Extended_Pictographic}\uFE0F\u200D\p{Emoji_Modifier}]*$/u.test(query)) {
      return { title: query, answer: query };
    }
    if (query.length > 100) return;
    const conversion = query.toLowerCase().match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*([a-z]+)\s+(?:to|in)\s+([a-z]+)$/);
    if (conversion) {
      const [, amount, from, to] = conversion;
      if (Object.hasOwn(units, from) && Object.hasOwn(units, to) && units[from][0] === units[to][0]) {
        const answer = `${Number((Number(amount) * units[from][1] / units[to][1]).toPrecision(10))} ${to}`;
        return { title: answer, answer };
      }
    }
    const result = calculate(query);
    if (result !== undefined) {
      const answer = String(Number(result.toPrecision(10)));
      return { title: `= ${answer}`, answer };
    }
  }

  function loadCommandIndex() {
    commandIndex ??= Promise.all([loadCatalog(), loadIconIndex()]).then(([data, sets]) => commandEntries = [
      ...destinations.slice(1),
      ...data.files.map(file => ({ title: file.title, href: `#/${file.name}`, type: 'Guide', keywords: file.description })),
      ...sets.flatMap(set => set.icons.map(icon => ({
        title: icon.name.replaceAll('-', ' '), href: `#/icons/${set.id}/${icon.name}`, type: 'Icon', keywords: set.title,
      }))),
    ]).catch(error => { commandIndex = null; throw error; });
    return commandIndex;
  }

  function recentCommands(entries) {
    const active = location.hash || '#/';
    const recent = [...commandHistory].reverse().map(([href, label]) => {
      const entry = entries.find(item => item.href === href);
      const title = entry?.title || label;
      return { ...entry, title: href === active ? `Switch to ${title}` : title, href, type: href === active ? 'Open' : 'History' };
    });
    return [...recent, ...entries.filter(entry => !commandHistory.has(entry.href))];
  }

  function selectCommandResult(index) {
    activeResult = index;
    const options = $$('[role=option]', commandList);
    options.forEach((option, i) => option.setAttribute('aria-selected', String(i === index)));
    if (options[index]) {
      commandInput.setAttribute('aria-activedescendant', options[index].id);
      options[index].scrollIntoView({ block: 'nearest' });
    } else commandInput.removeAttribute('aria-activedescendant');
    commandRun.disabled = !options[index];
  }

  function commandAction() {
    const query = commandInput.value.trim();
    if (!query) return;
    const destination = new URL('https://www.google.com/search');
    destination.searchParams.set('q', query);
    return {
      title: `${query} — Google`,
      href: destination.href,
      provider: 'Google',
    };
  }

  function showCommandResults(results, message = '') {
    const action = commandAction();
    const answer = inlineAnswer(commandInput.value);
    const leading = [answer, action].filter(Boolean);
    commandResults = [...leading, ...results.slice(0, 8 - leading.length)];
    commandList.innerHTML = commandResults.map((item, i) => {
      const hint = item.provider ? ` title="Opens ${item.provider} in a new tab"` : '';
      const icon = item.answer ? 'inspect' : commandIcons[item.type] || 'search';
      return `<li id="command-result-${i}" role="option" data-result="${i}"${hint}>
        <img class="command-icon" src="icons/peek/${icon}.svg" alt="" width="16" height="16">
        <span class="command-title${item.answer ? ' command-answer' : ''}">${esc(item.title)}</span>
      </li>`;
    }).join('');
    commandStatus.textContent = message;
    commandStatus.hidden = !message;
    commandEscape.textContent = commandInput.value ? 'Clear' : 'Close';
    selectCommandResult(commandResults.length ? 0 : -1);
  }

  async function searchCommand() {
    const input = commandInput.value;
    const query = searchable(input);
    if (!query) return showCommandResults(recentCommands(destinations));
    if (!commandEntries) showCommandResults([]);
    try {
      const entries = commandEntries || await loadCommandIndex();
      if (!command.open || commandInput.value !== input) return;
      const words = query.split(' ');
      const results = recentCommands(entries).map(item => {
        const title = searchable(item.title);
        const name = item.type === 'Open' ? title.replace(/^switch to /, '') : title;
        const haystack = `${name} ${searchable(item.keywords || '')}`;
        const namedIcon = item.type === 'Icon' && ` ${query} `.includes(` ${title} `);
        let score = 0;
        if (name === query) score = 4;
        else if (name.startsWith(query)) score = 3;
        else if (words.every(word => haystack.includes(word))) {
          score = namedIcon || words.every(word => name.includes(word)) ? 2 : 1;
        }
        return { item, score };
      }).filter(result => result.score).sort((a, b) => b.score - a.score).slice(0, 8).map(result => result.item);
      showCommandResults(results);
    } catch (error) {
      if (command.open && commandInput.value === input) showCommandResults([], 'Couldn’t load search.');
      console.error(error);
    }
  }

  function openCommand() {
    if (!command.open) {
      commandInput.value = '';
      command.showModal();
      showCommandResults(recentCommands(destinations));
      loadCommandIndex().catch(console.warn);
    }
    commandInput.focus();
    commandInput.select();
  }

  function runCommand(index, newTab = false) {
    const result = commandResults[index];
    if (!result) return;
    if (result.answer) {
      copy(result.answer, 'Answer copied', $('#command-result-' + index)).catch(console.error);
      return;
    }
    if (newTab || result.provider) {
      window.open(absolute(result.href), '_blank', 'noopener,noreferrer');
      if (result.provider) command.close();
      return;
    }
    command.close();
    if ((location.hash || '#/') !== result.href) location.hash = result.href;
  }

  async function route() {
    pageError.hidden = true;
    const hash = location.hash;
    if (hash === '#main') return;
    if (!hash || hash === '#/' || hash === '#') {
      current = null;
      show('home');
      loadCatalog().catch(console.warn);
      return;
    }
    const iconRoute = hash.match(/^#\/icons(?:\/([\w-]+)(?:\/([\w-]+))?)?$/);
    if (iconRoute) {
      current = null;
      show('icons', 'Icons');
      const sets = await loadIcons();
      if (location.hash === hash) {
        if (iconRoute[1]) $('.search', icons).value = '';
        renderIcons(sets);
        const [, set, icon] = iconRoute;
        if (icon) {
          const item = $(`[data-icon="${set}/${icon}"]`, icons);
          item?.scrollIntoView({ block: 'center' });
          item?.focus({ preventScroll: true });
        } else if (set) document.getElementById(set)?.scrollIntoView();
      }
      return;
    }
    if (!hash.startsWith('#/')) return;
    const data = await loadCatalog();
    if (location.hash !== hash) return;
    const [page, ...rest] = hash.slice(2).split('/');
    if (page === 'library') {
      current = null;
      selectLibrary(data, rest.join('/'));
      show('library', 'Library');
      return;
    }
    const file = data.files.find(entry => entry.name === page);
    if (!file) return show('home');
    if (rest[0]) {
      location.replace(`${absolute(file.guide)}#${encodeURIComponent(rest[0])}`);
      return;
    }
    openComponent(file);
  }

  function report(error) {
    console.error(error);
    pageError.textContent = 'Couldn’t load this page.';
    pageError.hidden = false;
  }

  filter.addEventListener('change', () => {
    filterPath = filter.value;
    history.replaceState(null, '', filterPath ? `#/library/${filterPath}` : '#/library');
    loadCatalog().then(renderLibrary).catch(report);
  });
  search.addEventListener('input', () => loadCatalog().then(renderLibrary).catch(report));
  $('.search', icons).addEventListener('input', () => loadIcons().then(renderIcons).catch(report));
  $$('[data-ctl]', icons).forEach(input => {
    const property = input.dataset.ctl;
    const syncTrack = () => {
      const progress = (input.valueAsNumber - Number(input.min)) / (Number(input.max) - Number(input.min));
      input.style.setProperty('--progress', `${progress * 100}%`);
      $('output', input.closest('label')).value = input.value;
    };
    syncTrack();
    input.addEventListener('input', () => {
      syncTrack();
      icons.style.setProperty(`--${property}`, property === 'size' ? `${input.value}px` : input.value);
      if (property === 'stroke') icons.classList.add('stroke-adjusted');
    });
  });
  $('[data-paper]', icons).addEventListener('change', event => { icons.classList.toggle('paper-preview', event.target.checked); });
  commandInput.addEventListener('input', searchCommand);
  commandInput.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (!commandResults.length) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      runCommand(activeResult, event.metaKey || event.ctrlKey);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      const count = commandResults.length;
      selectCommandResult((activeResult + (event.key === 'ArrowDown' ? 1 : -1) + count) % count);
    }
  });
  commandList.addEventListener('click', event => {
    const option = event.target.closest('[data-result]');
    if (option) runCommand(Number(option.dataset.result));
  });
  commandRun.addEventListener('click', () => runCommand(activeResult));
  command.addEventListener('click', event => { if (event.target === command) command.close(); });
  command.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.isComposing || !commandInput.value) return;
    event.preventDefault();
    commandInput.value = '';
    searchCommand();
    commandInput.focus();
  });

  $$('[data-copy-prompt]').forEach(button => button.insertAdjacentHTML('afterbegin', COPY_MARK));
  document.addEventListener('click', event => {
    if (iconOptions.open && !iconOptions.contains(event.target)) iconOptions.open = false;
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-open-search')) return openCommand();
    const { copyPrompt: slug, icon, step } = button.dataset;
    const copyFailed = error => {
      console.error(error);
      showCopyResult(button, false, 'Copy unavailable');
    };
    if (slug !== undefined) {
      if (slug) {
        const value = loadCatalog().then(data => promptFor(data.files.find(entry => entry.name === slug)));
        copy(value, 'Prompt copied', button).catch(copyFailed);
      } else if (current) copy(promptFor(current), 'Prompt copied', button).catch(copyFailed);
    } else if (icon) {
      const [id, name] = icon.split('/');
      loadIcons().then(sets => {
        const set = sets.find(group => group.id === id);
        return copyIcon(set, set.icons.find(entry => entry.name === name), button);
      }).catch(copyFailed);
    } else if (step) {
      activeShot = (activeShot + Number(step) + shots.length) % shots.length;
      renderShot();
    }
  });
  addEventListener('keydown', event => {
    if (event.defaultPrevented || event.isComposing) return;
    if ((event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (!event.repeat) openCommand();
      return;
    }
    if (command.open) return;
    if (event.key === 'Escape' && iconOptions.open) {
      iconOptions.open = false;
      $('summary', iconOptions).focus();
      return;
    }
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey
      || event.target.closest?.('input, textarea, select, [contenteditable=true]')) return;
    if (event.key === 'Escape' && document.body.dataset.view === 'component') location.hash = '#/library';
    if (event.key !== '/') return;
    event.preventDefault();
    if (document.body.dataset.view === 'icons') $('.search', icons).focus();
    else if (document.body.dataset.view === 'library') search.focus();
    else {
      location.hash = '#/library';
      loadCatalog().then(() => requestAnimationFrame(() => search.focus())).catch(report);
    }
  });
  addEventListener('hashchange', () => route().catch(report));
  route().catch(report);
})();
