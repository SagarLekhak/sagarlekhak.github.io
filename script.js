(() => {
  'use strict';
  const escape = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const papers = window.PUBLICATIONS || [];
  const list = document.getElementById('publication-list');
  const count = document.getElementById('publication-count');
  const menu = document.querySelector('.menu-toggle');
  const navigation = document.getElementById('navigation');
  const categoryLabel = {journal:'JOURNAL ARTICLE', conference:'CONFERENCE PAPER', progress:'MANUSCRIPT'};
  let toastTimeout;

  function bibtex(paper) {
    if (paper.bibtex) return paper.bibtex;
    const type = paper.category === 'journal' ? 'article' : paper.category === 'conference' ? 'inproceedings' : 'unpublished';
    const fields = [
      ['title', `{${paper.title}}`],
      ['author', paper.authors.join(' and ')],
      [paper.category === 'journal' ? 'journal' : paper.category === 'conference' ? 'booktitle' : 'note', paper.venue],
      ['year', paper.year],
      ['doi', paper.doi],
      ['url', paper.url],
      ['note', paper.category === 'journal' && paper.status === 'Accepted' ? 'Accepted for publication on November 13, 2026' : undefined]
    ].filter(([,v]) => v !== undefined && v !== '');
    return `@${type}{${paper.id},\n${fields.map(([k,v]) => `  ${k} = {${v}}`).join(',\n')}\n}`;
  }

  function render() {
    list.innerHTML = papers.map(paper => {
      const authors = paper.authors.map(name => name === 'Sagar Lekhak' ? `<strong>${escape(name)}</strong>` : escape(name)).join(', ');
      const statusClass = paper.status === 'Accepted' ? 'accepted' : paper.category === 'progress' ? 'progress' : '';
      return `<article class="publication" data-category="${escape(paper.category)}" id="paper-${escape(paper.id)}">
        <span class="publication-year">${paper.year}</span>
        <div class="publication-body"><div class="publication-meta"><span class="pub-type">${categoryLabel[paper.category]}</span><span class="status ${statusClass}">${escape(paper.status)}</span></div>
        <h3>${paper.url ? `<a href="${escape(paper.url)}" target="_blank" rel="noopener">${escape(paper.title)}</a>` : escape(paper.title)}</h3>
        ${authors ? `<p class="publication-authors">${authors}</p>` : ''}
        <p class="publication-venue">${escape(paper.venue)}</p></div>
        <div class="publication-actions">${paper.url ? `<a href="${escape(paper.url)}" target="_blank" rel="noopener" aria-label="Read ${escape(paper.title)}">Paper ↗</a>` : ''}${paper.code ? `<a href="${escape(paper.code)}" target="_blank" rel="noopener" aria-label="Code for ${escape(paper.title)}">Code ↗</a>` : ''}${paper.authors.length ? `<button type="button" class="cite-button" data-cite="${escape(paper.id)}" aria-label="Copy BibTeX for ${escape(paper.title)}">Cite ⧉</button>` : ''}</div>
      </article>`;
    }).join('');
    count.textContent = `${papers.length} works`;
  }

  document.querySelectorAll('.filter').forEach(button => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      document.querySelectorAll('.filter').forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      let visible = 0;
      list.querySelectorAll('.publication').forEach(item => {
        item.hidden = category !== 'all' && item.dataset.category !== category;
        if (!item.hidden) visible++;
      });
      count.textContent = `${visible} ${visible === 1 ? 'work' : 'works'}`;
    });
  });

  list.addEventListener('click', async event => {
    const button = event.target.closest('[data-cite]');
    if (!button) return;
    const paper = papers.find(item => item.id === button.dataset.cite);
    if (!paper) return;
    const citation = bibtex(paper);
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(citation);
      const toast = document.getElementById('toast');
      toast.textContent = 'BibTeX copied to clipboard';
      toast.classList.add('visible');
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => toast.classList.remove('visible'), 2500);
    } catch {
      const article = button.closest('.publication');
      let details = article.querySelector('.citation-fallback');
      if (!details) {
        details = document.createElement('details');
        details.className = 'citation-fallback';
        const summary = document.createElement('summary');
        summary.textContent = 'Select and copy this BibTeX citation';
        const textarea = document.createElement('textarea');
        textarea.value = citation;
        textarea.readOnly = true;
        textarea.setAttribute('aria-label', `BibTeX citation for ${paper.title}`);
        details.append(summary, textarea);
        article.append(details);
      }
      details.open = true;
      const textarea = details.querySelector('textarea');
      textarea.focus();
      textarea.select();
    }
  });

  function closeMenu() {
    navigation.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
  menu.addEventListener('click', () => {
    const expanded = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(expanded));
    navigation.classList.toggle('open', expanded);
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {closeMenu();menu.focus();}
  });
  window.matchMedia('(min-width: 761px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
  document.getElementById('copyright-year').textContent = new Date().getFullYear();
  render();
})();
