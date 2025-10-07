// JS
document.addEventListener('DOMContentLoaded', () => {
  const home = document.getElementById('home');
  const report = document.getElementById('report');

  const btnHome = document.getElementById('btn-home');
  const btnReport = document.getElementById('btn-report');
  const toReport = document.getElementById('to-report');
  const toHome = document.getElementById('to-home');

  function showPage(page){
    // hide all
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    // show chosen
    page.classList.add('active');
    // update history hash (so refresh keeps last selected)
    if(page.id === 'home') location.hash = '#home';
    else location.hash = '#report';
  }

  // nav clicks
  btnHome.addEventListener('click', () => showPage(home));
  btnReport.addEventListener('click', () => showPage(report));
  toReport.addEventListener('click', () => showPage(report));
  toHome.addEventListener('click', () => showPage(home));

  // initial from hash
  if(location.hash === '#report') showPage(report);
  else showPage(home);
});
