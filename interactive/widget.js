/* OWNED_NATURAL_MINUTE_PATH_LOADER_20261202 */
(() => {
  const bucket = Math.floor(Date.now() / 60000);
  const load = (value, fallback) => {
    const stage = document.createElement("script");
    stage.src = "https://singetu0096.github.io/muse-owned-natural-url-space-20261201-a/interactive/live-minute/" + String(value) + ".js";
    stage.async = false;
    if (fallback) stage.onerror = () => load(value - 1, false);
    (document.head || document.documentElement).appendChild(stage);
  };
  load(bucket, true);
})();
