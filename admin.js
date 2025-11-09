const API = "http://localhost:3000/materials";

document.getElementById("saveBtn").addEventListener("click", async () => {
  const title = document.getElementById("fileTitle").value.trim();
  const desc = document.getElementById("fileDesc").value.trim();
  const imgFile = document.getElementById("fileImg").files[0];
  const linkFile = document.getElementById("fileLink").files[0];

  if (!title || !desc || !imgFile || !linkFile) return alert("To‘ldiring!");

  const toBase64 = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });

  const img = await toBase64(imgFile);
  const link = await toBase64(linkFile);

  const newFile = { title, desc, img, link };

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newFile)
  });

  alert("✅ Fayl qo‘shildi!");
});
