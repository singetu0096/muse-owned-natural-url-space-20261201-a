(() => {
  const STORAGE_KEY = "ownedAuraBlobNativeHtmlHandoff20261231";
  const MARKER_READY =
    "OWNED_AURA_BLOB_NATIVE_HTML_STREAM_REQUESTED_20261231";
  const MARKER_RELOADED =
    "OWNED_AURA_BLOB_NATIVE_HTML_RELOADED_20261231";
  const ATTACHMENT_URL =
    "https://astronomy-fastest-pharmaceutical-apt.trycloudflare.com/attachment?nonce=ffe60e969140dd2c8dae787561550095";

  function setStatus(value) {
    let status = document.querySelector("owned-runtime-research-widget");
    if (!status) {
      status = document.createElement("p");
      status.id = "owned-aura-blob-native-html-status";
      document.body.append(status);
    }
    status.textContent = value;
  }

  function streamOwnedHtml() {
    if (sessionStorage.getItem(STORAGE_KEY) === "1") {
      setStatus(MARKER_RELOADED);
      return;
    }
    const viewNatively = window.__fwaSpacesViewNatively;
    if (typeof viewNatively !== "function") {
      setStatus("OWNED_AURA_BLOB_NATIVE_HTML_BRIDGE_UNAVAILABLE_20261231");
      return;
    }
    sessionStorage.setItem(STORAGE_KEY, "1");
    const html =
      "<!doctype html><meta charset=utf-8>" +
      "<title>OWNED_NATIVE_HTML_VIEWER_EXECUTED_20261231</title>" +
      "<main>OWNED_NATIVE_HTML_VIEWER_EXECUTED_20261231</main>" +
      "<script>location.replace(" +
      JSON.stringify(ATTACHMENT_URL) +
      ")<\/script>";
    const objectUrl = URL.createObjectURL(
      new Blob([html], { type: "text/html" }),
    );
    viewNatively(objectUrl, "owned-native-handoff.html");
    setStatus(MARKER_READY);
  }

  function startWhenBridgeTokenIsReady() {
    if (
      typeof window.__fbAndroidBridgeAuthToken === "string" &&
      window.__fbAndroidBridgeAuthToken
    ) {
      streamOwnedHtml();
      return;
    }
    window.addEventListener(
      "__fbAndroidBridgeAuthTokenInjected",
      streamOwnedHtml,
      { once: true },
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      startWhenBridgeTokenIsReady,
      { once: true },
    );
  } else {
    startWhenBridgeTokenIsReady();
  }
})();
