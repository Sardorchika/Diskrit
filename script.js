async function loadMaterials() {
  const res = await fetch("http://localhost:3000/files/materials");
  const list = await res.json();

  const container = document.getElementById("cardsContainer");
  container.innerHTML = "";

  list.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="icon">📘</div>
      <div class="title"><h3>${item.title}</h3></div>
      <div class="desc">${item.desc}</div>
    `;
    card.addEventListener("click", () => {
      window.location.href = `card.html?id=${item.section}`;
    });
    container.appendChild(card);
  });
}

loadMaterials();
