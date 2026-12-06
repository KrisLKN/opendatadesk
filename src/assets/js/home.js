(function () {
  const zone = document.querySelector('[data-home-drop]');
  ODD.bindDrop(zone, (file) => ODD.openInWorkspace(file));
})();
