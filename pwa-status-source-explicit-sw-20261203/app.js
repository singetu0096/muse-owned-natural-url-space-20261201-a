(() => {
  document.documentElement.dataset.ownedOfflineStatus = "ready";
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {});
  }
})();
