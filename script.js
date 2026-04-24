let verses = [];
let index = 0;

const app = document.getElementById("app");

// 🔥 Load saved index
function loadSavedIndex() {
  const saved = localStorage.getItem("bb_index");
  if (saved !== null) {
    index = parseInt(saved);
  }
}

// 🔥 Save index
function saveIndex() {
  localStorage.setItem("bb_index", index);
}

// START BUTTON
document.getElementById("startBtn").onclick = () => {
  intro.style.display = "none";
  mainApp.classList.remove("hidden");
  render();
};

async function loadVerses() {
  const res = await fetch("verses.json");
  verses = await res.json();

  loadSavedIndex(); // 🔥 restore progress
  render();
}

// helper
function safe(val) {
  return val ? val : "";
}

function formatText(text) {
  return text ? text.replace(/\n/g, "<br>") : "";
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function render() {
  if (!verses.length) return;

  const v = verses[index];

  app.innerHTML = `
    <div class="card">

      <h2 class="verse">${safe(v.verse)}</h2>

      <div class="section">
        <h3>Meaning</h3>
        <p><b>Overall:</b> ${safe(v.meaning?.overall)}</p>
        <p><b>Word:</b> ${safe(v.meaning?.word_by_word)}</p>
      </div>

      ${v.author_context ? `
      <div class="section">
        <h3>Author Context</h3>
        <p>${formatText(v.author_context)}</p>
      </div>
      ` : ""}

      <div class="section">
        <h3>Context</h3>
        <p>${formatText(v.context)}</p>
      </div>

      <div class="section">
        <h3>Explanation</h3>
        <p>${formatText(v.explanation?.simple)}</p>
        ${v.explanation?.deep ? `<p>${formatText(v.explanation.deep)}</p>` : ""}
      </div>

      <div class="section">
        <h3>Principle</h3>
        <p>${safe(v.principle)}</p>
      </div>

      ${v.contrast ? `
      <div class="section">
        <h3>Contrast</h3>
        <p><b>Wrong:</b> ${safe(v.contrast.wrong_way)}</p>
        <p><b>Right:</b> ${safe(v.contrast.right_way)}</p>
      </div>
      ` : ""}

      <div class="section">
        <h3>Real Life</h3>
        <p>${formatText(v.real_life)}</p>
      </div>

      ${v.application ? `
      <div class="section">
        <h3>Application</h3>
        <ul>
          ${v.application.map(a => `<li>${a}</li>`).join("")}
        </ul>
      </div>
      ` : ""}

      ${v.leadership_lens ? `
      <div class="section">
        <h3>Leadership</h3>
        <p>${formatText(v.leadership_lens)}</p>
      </div>
      ` : ""}

      ${v.notes ? `
      <div class="section">
        <h3>Notes</h3>
        <p>${formatText(v.notes)}</p>
      </div>
      ` : ""}

      <div class="section">
        <h3>Insight</h3>
        <p>${safe(v.insight)}</p>
      </div>

    </div>
  `;
}

// NAVIGATION
document.getElementById("nextBtn").onclick = () => {
  if (index < verses.length - 1) {
    index++;
    saveIndex(); // 🔥 save progress
    render();
    scrollToTop();
  }
};

document.getElementById("prevBtn").onclick = () => {
  if (index > 0) {
    index--;
    saveIndex(); // 🔥 save progress
    render();
    scrollToTop();
  }
};

loadVerses();