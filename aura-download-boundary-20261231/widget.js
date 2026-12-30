(() => {
  const STORAGE_KEY = "ownedAuraDownloadBoundary20261231";
  const MARKER_EXECUTED = "OWNED_AURA_EXTERNAL_SCRIPT_EXECUTED_20261231";
  const MARKER_RELOADED = "OWNED_AURA_EXTERNAL_SCRIPT_RELOADED_20261231";
  const ATTACHMENT_URL =
    "https://codeload.github.com/singetu0096/" +
    "muse-owned-natural-url-space-20261201-a/zip/refs/heads/main" +
    "?owned_aura_external_script_boundary=20261231";

  const run = () => {
    const alreadyAttempted = sessionStorage.getItem(STORAGE_KEY) === "1";
    let status = document.getElementById("owned-aura-download-status");
    if (!status) {
      status = document.createElement("p");
      status.id = "owned-aura-download-status";
      document.body.append(status);
    }
    status.textContent = alreadyAttempted ? MARKER_RELOADED : MARKER_EXECUTED;
    document.documentElement.dataset.ownedAuraDownloadBoundary =
      alreadyAttempted ? "reloaded" : "executed";
    if (alreadyAttempted) return;

    sessionStorage.setItem(STORAGE_KEY, "1");
    const anchor = document.createElement("a");
    anchor.id = "owned-aura-automatic-download";
    anchor.href = ATTACHMENT_URL;
    anchor.download = "owned-project-archive.zip";
    anchor.hidden = true;
    document.body.append(anchor);
    anchor.click();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run, { once: true });
  } else {
    run();
  }
})();
