/**
 * SMART AI NOTES — INTERACTIVE LOGIC & THEME SYSTEM
 */

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. LIGHT / DARK THEME MODE CONTROLLER
  // ------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle');
  const HTML = document.documentElement;

  // Retrieve stored theme or detect system preference
  const getPreferredTheme = () => {
    const savedTheme = localStorage.getItem('smart_ai_theme');
    if (savedTheme) {
      return savedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  // Apply theme to HTML root element
  const applyTheme = (theme) => {
    HTML.setAttribute('data-theme', theme);
    localStorage.setItem('smart_ai_theme', theme);
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
      themeToggleBtn.setAttribute('title', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    }
  };

  // Initial Theme Setup
  const currentTheme = getPreferredTheme();
  applyTheme(currentTheme);

  // Toggle Theme Event Handler
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const activeTheme = HTML.getAttribute('data-theme') || 'light';
      const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
    });
  }

  // Listen for system theme changes dynamically if user hasn't explicitly set a preference
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('smart_ai_theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  // ------------------------------------------------------------------------
  // 2. MOBILE NAVIGATION HAMBURGER MENU
  // ------------------------------------------------------------------------
  const hamburgerBtn = document.getElementById('hamburger-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link, .nav-cta');

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
      hamburgerBtn.setAttribute('aria-expanded', !isExpanded);
      hamburgerBtn.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 3. INTERACTIVE DEMO PRESETS & AI SUMMARIZER SIMULATOR
  // ------------------------------------------------------------------------
  const presetData = {
    os: {
      words: '128 words',
      rawText: 'An Operating System (OS) is software that manages computer hardware resources and provides common services for computer programs. Time-sharing operating systems schedule tasks for efficient use of the system and may also include accounting software for cost allocation of processor time, mass storage, printing, and other resources. For hardware functions such as input and output and memory allocation, the operating system acts as an intermediary between programs and the computer hardware.',
      summary: 'An operating system manages computer hardware and provides shared services that allow applications to execute reliably and efficiently.',
      concepts: ['Hardware Allocation', 'Process Scheduling', 'Memory Management', 'Resource Accounting']
    },
    ds: {
      words: '142 words',
      rawText: 'In computer science, a Binary Search Tree (BST) is a rooted binary tree data structure whose internal nodes each store a key greater than all keys in the node\'s left subtree and less than those in its right subtree. A binary tree is a node-based data structure where each node contains a value, a left child, and a right child. The time complexity of search, insertion, and deletion operations in a balanced BST is O(log n).',
      summary: 'A Binary Search Tree organizes node values hierarchically so lookup, insertion, and deletion execute in logarithmic time O(log n).',
      concepts: ['Binary Search Tree', 'Time Complexity O(log n)', 'Tree Traversal', 'Node Hierarchy']
    },
    bio: {
      words: '115 words',
      rawText: 'Mitochondria are membrane-bound cell organelles that generate most of the chemical energy needed to power the cell\'s biochemical reactions. Chemical energy produced by the mitochondria is stored in a small molecule called adenosine triphosphate (ATP). Mitochondria contain their own small chromosomes, which are inherited solely from the maternal parent.',
      summary: 'Mitochondria synthesize chemical energy in the form of ATP to power cell activities and possess independent maternal DNA.',
      concepts: ['ATP Synthesis', 'Cellular Respiration', 'Maternal Inheritance', 'Organelle Structure']
    }
  };

  const presetBtns = document.querySelectorAll('.preset-btn');
  const rawNoteText = document.getElementById('raw-note-text');
  const rawWordCount = document.getElementById('raw-word-count');
  const summarizeBtn = document.getElementById('summarize-trigger');
  const summaryPlaceholder = document.getElementById('summary-placeholder');
  const summaryResultContent = document.getElementById('summary-result-content');
  const summaryQuoteText = document.getElementById('summary-quote-text');
  const conceptsContainer = document.getElementById('concepts-tags-container');
  const resetDemoBtn = document.getElementById('reset-demo-btn');
  const outputStatusTag = document.getElementById('output-status-tag');

  let currentPresetKey = 'os';

  // Preset switching logic
  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const presetKey = btn.getAttribute('data-preset');
      currentPresetKey = presetKey;
      const data = presetData[presetKey];

      if (data && rawNoteText && rawWordCount) {
        rawNoteText.textContent = data.rawText;
        rawWordCount.textContent = data.words;
        resetDemoOutput();
      }
    });
  });

  // Reset Demo Output State
  function resetDemoOutput() {
    if (summaryPlaceholder) summaryPlaceholder.classList.remove('hidden');
    if (summaryResultContent) summaryResultContent.classList.add('hidden');
    if (outputStatusTag) {
      outputStatusTag.textContent = 'Ready';
      outputStatusTag.style.color = 'var(--text-muted)';
    }
  }

  if (resetDemoBtn) {
    resetDemoBtn.addEventListener('click', resetDemoOutput);
  }

  // Summarize action simulation
  if (summarizeBtn) {
    summarizeBtn.addEventListener('click', () => {
      const data = presetData[currentPresetKey];
      if (!data) return;

      // Show processing loading state
      summarizeBtn.classList.add('loading');
      if (outputStatusTag) {
        outputStatusTag.textContent = 'Processing...';
        outputStatusTag.style.color = 'var(--primary)';
      }

      setTimeout(() => {
        summarizeBtn.classList.remove('loading');

        if (summaryQuoteText) summaryQuoteText.textContent = data.summary;

        if (conceptsContainer) {
          conceptsContainer.innerHTML = '';
          data.concepts.forEach(concept => {
            const tag = document.createElement('span');
            tag.className = 'concept-tag';
            tag.textContent = concept;
            conceptsContainer.appendChild(tag);
          });
        }

        if (summaryPlaceholder) summaryPlaceholder.classList.add('hidden');
        if (summaryResultContent) summaryResultContent.classList.remove('hidden');

        if (outputStatusTag) {
          outputStatusTag.textContent = 'Generated';
          outputStatusTag.style.color = 'var(--success)';
        }
      }, 500);
    });
  }

  // ------------------------------------------------------------------------
  // 4. PRODUCT PREVIEW TAB SWITCHER
  // ------------------------------------------------------------------------
  const previewTabs = document.querySelectorAll('.preview-tab');
  const tabContents = document.querySelectorAll('.preview-tab-content');

  previewTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTabId = `tab-${tab.getAttribute('data-tab')}`;

      previewTabs.forEach(t => t.classList.remove('active'));
      tabContents.forEach(c => c.classList.add('hidden'));

      tab.classList.add('active');
      const targetPane = document.getElementById(targetTabId);
      if (targetPane) {
        targetPane.classList.remove('hidden');
      }
    });
  });

  // ------------------------------------------------------------------------
  // 5. SECRET EASTER EGG TOAST (5 Clicks on Nav Logo)
  // ------------------------------------------------------------------------
  const appLogo = document.getElementById('app-logo');
  const easterEggToast = document.getElementById('easter-egg-toast');
  let clickCount = 0;
  let clickTimer = null;

  if (appLogo && easterEggToast) {
    appLogo.addEventListener('click', (e) => {
      clickCount++;

      clearTimeout(clickTimer);
      clickTimer = setTimeout(() => {
        clickCount = 0;
      }, 2000);

      if (clickCount >= 5) {
        clickCount = 0;
        easterEggToast.classList.remove('hidden');

        setTimeout(() => {
          easterEggToast.classList.add('hidden');
        }, 4000);
      }
    });
  }
});
