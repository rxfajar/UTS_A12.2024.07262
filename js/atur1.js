function showTime() {
    const now = new Date();
    const time = now.toLocaleTimeString();
    document.getElementById("clock").textContent = "  " + time;
  }
  setInterval(showTime, 1000);
  showTime();
  
  const modeToggle = document.getElementById('modeToggle');

modeToggle.addEventListener('click', () => {
  document.body.classList.toggle('rv-light');
  document.body.classList.toggle('rv-dark');
  
  if(document.body.classList.contains('rv-light')) {
    modeToggle.textContent = 'Dark Mode';
  } else {
    modeToggle.textContent = 'Light Mode';
  }
});