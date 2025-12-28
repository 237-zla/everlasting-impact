fetch("http://localhost:3000/api/posts")
  .then(res => res.json())
  .then(posts => {
    const container = document.getElementById("posts");
    posts.forEach(p => {
      container.innerHTML += `
        <div class="post">
          <h2>${p.title}</h2>
          <p>${p.content}</p>
          ${p.media ? `<img src="http://localhost:3000/uploads/${p.media}" width="100%">` : ""}
          <button onclick="like(${p.id})">❤️ Like</button>
        </div>
      `;
    });
  });

function like(id) {
  fetch(`http://localhost:3000/api/like/${id}`, { method: "POST" });
}
