document.addEventListener('DOMContentLoaded', () => {
  let musicData = {};

fetch('music.json')
  .then(response => response.json())
  .then(data => {
    musicData = data;
    const select = document.getElementById("genreSelect");
    Object.keys(musicData).forEach(genre => {
      const option = document.createElement("option");
      option.value = genre;
      option.textContent = genre;
      select.appendChild(option);
    });
  });

  function loadMusic() {
    const genre = document.getElementById("genreSelect").value;
    const listDiv = document.getElementById("musicList");
    listDiv.innerHTML = "";
    if (!genre) {
      listDiv.innerHTML = "<p>As recomendações aparecerão aqui...</p>";
      return;
    }

    const ul = document.createElement("ul");
    musicData[genre].forEach(item => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${item.artist}</strong>: ${item.songs.join(", ")}`;
      ul.appendChild(li);
    });
    listDiv.appendChild(ul);
  }
});