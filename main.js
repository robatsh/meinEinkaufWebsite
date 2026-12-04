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

const sourceUrl = publicUrl(release.sourceUrl);
if (sourceUrl) {
  const link = document.querySelector("[data-source-link]");
  link.href = sourceUrl;
  link.hidden = false;
  document.querySelector("[data-source-pending]").hidden = true;
  document.querySelector("[data-source-ready]").hidden = false;
}

const items = document.querySelector("#items");
const doneItems = document.querySelector("#done-items");
const doneSection = document.querySelector("#done-section");
const doneTitle = document.querySelector("#done-title");
const count = document.querySelector("#count");
const form = document.querySelector("#add-item");
const field = document.querySelector("#item-name");
const quantityField = document.querySelector("#item-quantity");
const unitField = document.querySelector("#item-unit");
const itemOrder = new Map(
  Array.from(document.querySelectorAll("#list-demo .items li"), (item, index) => [item, index]),
);

function updateCount() {
  const open = items.childElementCount;
  const done = doneItems.childElementCount;
  count.textContent = `${open} offen · ${open + done} gesamt`;
  doneTitle.textContent = `Erledigt (${done})`;
  doneSection.hidden = done === 0;
}

document.querySelector("#list-demo").addEventListener("change", (event) => {
  const checkbox = event.target;
  if (!checkbox.matches("input[type=checkbox]")) return;

  const item = checkbox.closest("li");
  const destination = checkbox.checked ? doneItems : items;
  const next = Array.from(destination.children).find(
    (candidate) => itemOrder.get(candidate) > itemOrder.get(item),
  );
  const wasFocused = document.activeElement === checkbox;
  destination.insertBefore(item, next ?? null);
  updateCount();
  if (wasFocused) checkbox.focus();
});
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
  const quantity = quantityField.value.replace(".", ",");
  const positiveQuantity = Number(quantity.replace(",", ".")) > 0 ? quantity : "";
  const amount = [positiveQuantity, unitField.value].filter(Boolean).join(" ");
  if (amount) {
    const detail = document.createElement("small");
    detail.textContent = amount;
    label.append(detail);
  }
  item.append(label);
  itemOrder.set(item, itemOrder.size);
  items.append(item);
  form.reset();
  field.focus();
  updateCount();
});

updateCount();
