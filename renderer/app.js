const MAX_LISTED = 500;
const $ = (id) => document.getElementById(id);

let source = null;
let dest = null;

function updatePreviewButton() {
  $("preview").disabled = !(source && dest);
}

function showMessage(id, text) {
  const el = $(id);
  el.textContent = text;
  el.hidden = !text;
}

$("pick-source").addEventListener("click", async () => {
  const folder = await window.tashayun.pickFolder();
  if (!folder) return;
  source = folder;
  $("source").textContent = folder;
  updatePreviewButton();
});

$("pick-dest").addEventListener("click", async () => {
  const folder = await window.tashayun.pickFolder();
  if (!folder) return;
  dest = folder;
  $("dest").textContent = folder;
  updatePreviewButton();
});

$("preview").addEventListener("click", async () => {
  showMessage("preview-message", "");
  $("preview-result").hidden = true;

  const result = await window.tashayun.preview(source, dest);
  if (!result.ok) {
    showMessage("preview-message", result.error);
    return;
  }

  const plan = result.value;
  $("count-copy").textContent = plan.copy.length;
  $("count-update").textContent = plan.update.length;
  $("count-delete").textContent = plan.delete.length;
  $("count-same").textContent = plan.same.length;

  const warning = $("delete-warning");
  if (plan.delete.length > 0) {
    warning.textContent =
      "A mirror would delete " + plan.delete.length + " file(s) from the destination because they are not in the source.";
    warning.hidden = false;
  } else {
    warning.hidden = true;
  }

  const list = $("file-list");
  list.textContent = "";
  const rows = [
    ...plan.copy.map((p) => ["copy", "+ " + p]),
    ...plan.update.map((p) => ["update", "~ " + p]),
    ...plan.delete.map((p) => ["delete", "- " + p]),
  ];
  for (const [kind, text] of rows.slice(0, MAX_LISTED)) {
    const li = document.createElement("li");
    li.className = kind;
    li.textContent = text;
    list.appendChild(li);
  }
  if (rows.length > MAX_LISTED) {
    const li = document.createElement("li");
    li.textContent = "... and " + (rows.length - MAX_LISTED) + " more";
    list.appendChild(li);
  }
  $("preview-result").hidden = false;
});

$("pick-pipeline").addEventListener("click", async () => {
  const file = await window.tashayun.pickPipeline();
  if (!file) return;
  $("pipeline-file").textContent = file;
  showMessage("pipeline-message", "");
  const list = $("pipeline-list");
  list.textContent = "";

  const result = await window.tashayun.pipelineOrder(file);
  if (!result.ok) {
    showMessage("pipeline-message", result.error);
    return;
  }
  for (const step of result.value) {
    const li = document.createElement("li");
    li.textContent = step.id + " ";
    const type = document.createElement("span");
    type.className = "type";
    type.textContent = "(" + step.type + ")";
    li.appendChild(type);
    list.appendChild(li);
  }
});
