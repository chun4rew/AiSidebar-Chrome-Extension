const TABS = ['chatgpt', 'copilot', 'qwen'];
const STORAGE_KEY = 'activeTab';

const tabButtons = document.querySelectorAll('.tab');
const iframes = document.querySelectorAll('.tab-content iframe');

function switchTab(tabId) {
  tabButtons.forEach((btn) => {
    const isActive = btn.dataset.tab === tabId;
    btn.classList.toggle('active', isActive);
  });

  iframes.forEach((iframe) => {
    const isActive = iframe.id === `iframe-${tabId}`;
    iframe.classList.toggle('active', isActive);
  });

  chrome.storage.local.set({ [STORAGE_KEY]: tabId });
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

chrome.storage.local.get(STORAGE_KEY, (result) => {
  const savedTab = result[STORAGE_KEY];
  if (savedTab && TABS.includes(savedTab)) {
    switchTab(savedTab);
  }
});
