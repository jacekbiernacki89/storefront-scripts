(function() {
  const container = document.getElementById('jura_pdpcampaign');
  if (!container) {
    console.warn('test-special-custom-script: container #jura_pdpcampaign was not found');
    return;
  }

  var el = document.createElement('div');
  el.textContent = 'Hello World';
  el.style.cssText = 'background:#2563eb;color:#fff;padding:16px 32px;border-radius:8px;font-size:24px;font-family:sans-serif;';
  container.appendChild(el);
})();--