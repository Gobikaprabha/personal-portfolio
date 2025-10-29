// script.js

document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for nav links
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
      });
    });
  
    // Theme toggle logic
    const themeToggle = document.createElement('button');
    themeToggle.className = 'btn';
    themeToggle.style.marginLeft = '12px';
    themeToggle.textContent = 'Toggle Theme';
    document.querySelector('header .brand').appendChild(themeToggle);
  
    const setTheme = (dark) => {
      document.documentElement.style.setProperty('color-scheme', dark ? 'dark' : 'light');
      document.body.style.background = dark
        ? 'radial-gradient(1200px 600px at 10% 10%, rgba(110,231,183,0.05), transparent),linear-gradient(180deg, #071025 0%, #081021 100%)'
        : 'linear-gradient(180deg,#e0f2fe,#fef9c3)';
      document.body.style.color = dark ? '#e6eef8' : '#111';
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    };
  
    // Load theme
    const savedTheme = localStorage.getItem('theme');
    setTheme(savedTheme !== 'light');
  
    // Toggle button
    themeToggle.addEventListener('click', () => {
      const isDark = localStorage.getItem('theme') !== 'light';
      setTheme(!isDark);
    });
  
    // Modal functionality for project cards
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
      <div class="modal-content">
        <div class="row" style="justify-content:space-between;">
          <h4 id="modalTitle"></h4>
          <button id="closeModal" class="btn">Close</button>
        </div>
        <p id="modalDescription" class="muted"></p>
      </div>`;
    document.body.appendChild(modal);
  
    const openModal = (title, desc) => {
      document.getElementById('modalTitle').textContent = title;
      document.getElementById('modalDescription').textContent = desc;
      modal.classList.add('open');
    };
  
    document.getElementById('closeModal').addEventListener('click', () => {
      modal.classList.remove('open');
    });
  
    document.querySelectorAll('.card').forEach(card => {
      card.addEventListener('click', () => {
        const title = card.querySelector('h4')?.textContent || 'Project';
        const desc = card.querySelector('p')?.textContent || 'Detailed description about the project will appear here.';
        openModal(title, desc);
      });
    });
  
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  });