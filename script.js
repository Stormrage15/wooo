const els = {
    toName: document.getElementById("toName"),
    loveLine: document.getElementById("loveLine"),
    customNote: document.getElementById("customNote"),
    photo: document.getElementById("photo"),
    previewFigure: document.getElementById("previewFigure"),
    previewImg: document.getElementById("previewImg"),
    caption: document.getElementById("caption"),
    editBtn: document.getElementById("editBtn"),
    clearBtn: document.getElementById("clearBtn"),
    dropLabel: document.getElementById("dropLabel")
  };
  
  const STORAGE_KEY = "cute-love-page";
  
  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch {
      return null;
    }
  }
  function stateFromDOM() {
    return {
      name: els.toName.textContent.trim(),
      note: els.customNote.textContent.trim(),
      caption: els.caption.textContent.trim(),
      imageData:
        els.previewImg.src && !els.previewFigure.hidden
          ? els.previewImg.src
          : null
    };
  }
  function applyState(state) {
    if (!state) return;
    if (state.name) els.toName.textContent = state.name;
    if (state.note) els.customNote.textContent = state.note;
    els.caption.textContent = state.caption || "";
    if (state.imageData) {
      els.previewImg.src = state.imageData;
      els.previewFigure.hidden = false;
    } else {
      els.previewFigure.hidden = true;
    }
  }
  function askPrompts(initial = false) {
    const name = prompt(
      initial ? "What’s your sweetheart’s name? 💕" : "Change name:"
    );
    if (name && name.trim()) {
      els.toName.textContent = name.trim();
    }
    const extra = prompt(
      initial
        ? "Write a sweet little message 💌:"
        : "Update your sweet message:"
    );
    if (extra && extra.trim()) {
      els.customNote.textContent = extra.trim();
    }
    saveState(stateFromDOM());
  }
  function handleFile(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please choose an image file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = e => {
      els.previewImg.src = e.target.result;
      els.previewFigure.hidden = false;
      els.caption.textContent = `Our cutest moment 💞`;
      saveState(stateFromDOM());
    };
    reader.readAsDataURL(file);
  }
  function setupDragAndDrop() {
    const label = els.dropLabel;
    ["dragenter", "dragover"].forEach(ev =>
      label.addEventListener(ev, e => {
        e.preventDefault();
        label.style.borderColor = "#ff6f86";
      })
    );
    ["dragleave", "drop"].forEach(ev =>
      label.addEventListener(ev, e => {
        e.preventDefault();
        label.style.borderColor = "";
      })
    );
    label.addEventListener("drop", e => {
      const file = e.dataTransfer?.files?.[0];
      handleFile(file);
    });
  }
  function init() {
    const existing = loadState();
    if (existing) {
      applyState(existing);
    } else {
      // Keep default photo if first time
      els.previewFigure.hidden = false;
      els.caption.textContent = "Our cutest moment 💞";
      askPrompts(true);
    }
    els.photo.addEventListener("change", e => {
      const file = e.target.files && e.target.files[0];
      handleFile(file);
      e.target.value = "";
    });
    setupDragAndDrop();
    els.editBtn.addEventListener("click", () => askPrompts(false));
    els.clearBtn.addEventListener("click", () => {
      if (confirm("Reset everything? 💔")) {
        localStorage.removeItem(STORAGE_KEY);
        els.toName.textContent = "cutie pie";
        els.customNote.textContent = "";
        els.previewImg.src = "1.jpg"; // reset to default
        els.previewFigure.hidden = false;
        els.caption.textContent = "Our cutest moment 💞";
        askPrompts(true);
      }
    });
  }
  document.addEventListener("DOMContentLoaded", init);
  