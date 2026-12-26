(() => {
  const script = document.currentScript;
  if (!script || !script.src) {
    console.error('Impossible de déterminer l’URL du script de version.');
    return;
  }

  const versionUrl = new URL('../backend/public/version.php', script.src);

  const loadVersion = target => {
    fetch(versionUrl, {cache: 'no-store'})
      .then(response => {
        if (!response.ok) throw new Error(`Chargement de version impossible (HTTP ${response.status}).`);
        return response.text();
      })
      .then(version => {
        const value = version.trim();
        if (!value) throw new Error('Le serveur a renvoyé une version vide.');
        target.textContent = `Version ${value}`;
      })
      .catch(error => {
        target.textContent = 'Version indisponible';
        console.error('Impossible de charger la version de l’application.', error);
      });
  };

  const target = document.querySelector('[data-app-version]');
  if (target) {
    loadVersion(target);
    return;
  }

  const observer = new MutationObserver(() => {
    const mountedTarget = document.querySelector('[data-app-version]');
    if (!mountedTarget) return;
    observer.disconnect();
    loadVersion(mountedTarget);
  });
  observer.observe(document.documentElement, {childList: true, subtree: true});
})();
