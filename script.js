async function loadRefs() {
  const response = await fetch('refs.json');
  const refs = await response.json();
  const container = document.getElementById('refs');
  refs.forEach(r => {
    const div = document.createElement('div');
    div.className = 'ref';
    div.innerHTML = `<b>${r.phrase}</b><br><i>${r.definition}</i><br>
                     <audio controls src="${r.audio}"></audio>`;
    container.appendChild(div);
  });
}
loadRefs();
