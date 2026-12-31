'use strict';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Select DOM elements
  const header = document.querySelector('header');
  const navLinks = document.querySelectorAll('nav a');

  // 2. Event listeners
  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      console.log(`Navigating to: ${event.target.getAttribute('href')}`);
    });
  });

  // 3. Example async data fetch
  async function loadData(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Fetch failed:', error);
    }
  }

  // Initialize app
  console.log('App initialized', { header });
});


