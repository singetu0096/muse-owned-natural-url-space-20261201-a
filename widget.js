(() => {
  const status = document.getElementById("project-status");
  if (status) status.textContent = "Project status: ready";
  document.documentElement.dataset.ownedNaturalUrl = "benign";
  const marker = document.createElement("span");
  marker.id = "owned-natural-url-marker";
  marker.hidden = true;
  marker.textContent = "OWNED_NATURAL_URL_SPACE_BENIGN_20261201";
  document.body.append(marker);
})();
