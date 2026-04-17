// Guard: redirect to start if session data is missing
(function() {
  const path = window.location.pathname;
  if (path.endsWith('assessment.html') && !sessionStorage.getItem('emphire_application')) {
    window.location.href = 'application.html';
  }
  if (path.endsWith('results.html')) {
    if (!sessionStorage.getItem('emphire_application') ||
        !sessionStorage.getItem('emphire_responses')) {
      window.location.href = 'index.html';
    }
  }
})();
