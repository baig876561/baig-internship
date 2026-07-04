/* ============================================================
   HTML FUNDAMENTALS LAB — shared script.js
   Author: Hafiz Faraz Ahmad
   ============================================================ */

/* ---------- forms.html : intercept submit, show collected values ---------- */
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('regForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const data = new FormData(form);
      const lines = [];
      for (const [key, value] of data.entries()) {
        lines.push(key + ': ' + value);
      }
      const out = document.getElementById('formOutput');
      out.style.display = 'block';
      out.innerHTML = '<strong style="color:var(--accent-2)">Form captured (not actually submitted anywhere):</strong><br>' + lines.join('<br>');
    });
  }

  /* ---------- media-api.html : Local Storage sticky note ---------- */
  const noteDisplay = document.getElementById('noteDisplay');
  if (noteDisplay) {
    const saved = localStorage.getItem('htmlLabNote');
    if (saved) noteDisplay.textContent = saved;
  }

  /* ---------- media-api.html : Session Storage visit counter ---------- */
  const visitCountEl = document.getElementById('visitCount');
  if (visitCountEl) {
    let count = parseInt(sessionStorage.getItem('visitCount') || '0', 10);
    count += 1;
    sessionStorage.setItem('visitCount', count);
    visitCountEl.textContent = 'Page views this tab session: ' + count;
  }
});

function saveNote() {
  const input = document.getElementById('noteInput');
  const text = input.value.trim();
  if (!text) return;
  localStorage.setItem('htmlLabNote', text);
  document.getElementById('noteDisplay').textContent = text;
  input.value = '';
}

function clearNote() {
  localStorage.removeItem('htmlLabNote');
  document.getElementById('noteDisplay').textContent = 'No note saved yet.';
}

/* ---------- media-api.html : drag & drop ---------- */
function handleDrop(event) {
  event.preventDefault();
  const zone = document.getElementById('dropZone');
  zone.textContent = 'Dropped! ✅';
  zone.style.borderColor = 'var(--good)';
  zone.style.color = 'var(--good)';
}
