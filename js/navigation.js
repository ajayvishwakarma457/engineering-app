const sidebar = document.querySelector('[data-navigation]');
const projectRoot = new URL('../', new URL(sidebar.dataset.navigation, document.baseURI));
const menuButton = document.querySelector('#menuButton');
const backdrop = document.querySelector('#backdrop');

function setNavigationOpen(open) {
  sidebar.classList.toggle('open', open);
  backdrop.classList.toggle('hide', !open);
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.setAttribute('aria-controls', sidebar.id);
setNavigationOpen(false);
menuButton.addEventListener('click', () => setNavigationOpen(!sidebar.classList.contains('open')));
backdrop.addEventListener('click', () => setNavigationOpen(false));

function setTopicExpanded(button, expanded) {
  button.closest('.topic').classList.toggle('expanded', expanded);
  button.setAttribute('aria-expanded', String(expanded));
  button.querySelector('.topic-chevron').textContent = expanded ? '⌄' : '›';
}

async function readNavigation() {
  if (window.location.protocol === 'file:') return localNavigationHtml;

  const response = await fetch(sidebar.dataset.navigation);
  if (!response.ok) throw new Error('Navigation request failed');
  return response.text();
}

async function loadNavigation() {
  sidebar.innerHTML = await readNavigation();

  const links = [...sidebar.querySelectorAll('a[href]')];
  links.forEach(link => {
    link.href = new URL(link.getAttribute('href'), projectRoot).href;
  });
  const currentLink = links.find(link => link.pathname === window.location.pathname);
  if (currentLink) {
    currentLink.classList.add('active');
    currentLink.setAttribute('aria-current', 'page');
    const topicButton = currentLink.closest('.topic')?.querySelector('.topic-button');
    if (topicButton) setTopicExpanded(topicButton, true);
  } else {
    sidebar.querySelector('[data-checklist]').classList.add('active');
  }

  sidebar.addEventListener('click', event => {
    const topicButton = event.target.closest('.topic-button');
    if (topicButton) {
      setTopicExpanded(topicButton, topicButton.getAttribute('aria-expanded') === 'false');
      return;
    }

    const subsection = event.target.closest('.sub');
    if (!subsection || subsection.matches('a')) return;

    sidebar.querySelectorAll('.sub.active').forEach(item => item.classList.remove('active'));
    subsection.classList.add('active');
  });

  sidebar.querySelector('#search').addEventListener('input', event => {
    const query = event.target.value.toLowerCase();
    sidebar.querySelectorAll('.sub').forEach(subsection => {
      subsection.hidden = !subsection.textContent.toLowerCase().includes(query);
    });
  });
}

loadNavigation().catch(error => {
  console.error(error);
  sidebar.textContent = 'Navigation could not load.';
});

const pageContent = document.querySelector('main');

if (pageContent) {
  const layout = document.createElement('div');
  layout.className = 'page-with-outline';
  pageContent.before(layout);

  const outline = document.createElement('nav');
  outline.className = 'page-outline';
  outline.setAttribute('aria-label', 'On this page');

  const disclosure = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = 'On this page';

  const list = document.createElement('ul');
  const sections = pageContent.querySelectorAll('h2:not([hidden])');

  function createOutlineItem(label, target, anchor) {
    const item = document.createElement('li');
    const entry = document.createElement('a');
    entry.textContent = label;
    if (!target.id) {
      let id = 'page-outline-' + anchor;
      while (document.getElementById(id)) id += '-anchor';
      target.id = id;
    }
    entry.href = '#' + encodeURIComponent(target.id);
    item.append(entry);
    return item;
  }

  list.append(createOutlineItem('Overview', pageContent, 0));
  sections.forEach((heading, index) => {
    const label = heading.textContent.replace(/\s+/g, ' ').trim();
    if (label) list.append(createOutlineItem(label, heading, index + 1));
  });

  disclosure.append(summary, list);
  outline.append(disclosure);
  layout.append(outline, pageContent);

  const wideLayout = window.matchMedia('(min-width: 1100px)');
  disclosure.open = wideLayout.matches;
  wideLayout.addEventListener('change', event => {
    disclosure.open = event.matches;
  });
}
