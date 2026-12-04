const release = window.meinEinkaufRelease ?? {};

function publicUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

const downloadUrl = publicUrl(release.androidUrl);
if (downloadUrl) {
  document.querySelectorAll("[data-download-cta]").forEach((link) => {
    link.href = downloadUrl;
    link.textContent = "Android-App herunterladen";
  });
  document.querySelector("[data-release-copy]").textContent =
    "Hol dir meinEinkauf für Android und leg direkt mit deiner ersten Liste los.";
}

const hostingUrl = publicUrl(release.selfHostingUrl);
if (hostingUrl) {
  const link = document.querySelector("[data-hosting-link]");
  link.href = hostingUrl;
  link.hidden = false;
}

const items = document.querySelector("#items");
const count = document.querySelector("#count");
const form = document.querySelector("#add-item");
const field = document.querySelector("#item-name");

function updateCount() {
  const checkboxes = items.querySelectorAll("input[type=checkbox]");
  const open = items.querySelectorAll("input[type=checkbox]:not(:checked)");
  count.textContent = `${open.length} offen · ${checkboxes.length} gesamt`;
}

items.addEventListener("change", updateCount);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = field.value.trim();
  if (!name) return;

  const item = document.createElement("li");
  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  const title = document.createElement("span");
  checkbox.type = "checkbox";
  title.textContent = name;
  label.append(checkbox, title);
  item.append(label);
  items.append(item);
  form.reset();
  field.focus();
  updateCount();
});

updateCount();
