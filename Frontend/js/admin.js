const token = localStorage.getItem("token");
if (!token) window.location.href = "login.html";

function publish() {
  const formData = new FormData();
  formData.append("title", title.value);
  formData.append("content", content.value);
  formData.append("media", media.files[0]);

  fetch("http://localhost:3000/api/posts", {
    method: "POST",
    headers: { Authorization: token },
    body: formData
  }).then(() => load());
}

function load() {
  fetch("http://localhost:3000/api/posts")
    .then(res => res.json())
    .then(data => {
      posts.innerHTML = "";
      data.forEach(p => {
        posts.innerHTML += `
          <div class="post">
            ${p.title}
            <button onclick="del(${p.id})">Supprimer</button>
          </div>
        `;
      });
    });
}

function del(id) {
  fetch(`http://localhost:3000/api/posts/${id}`, {
    method: "DELETE",
    headers: { Authorization: token }
  }).then(load);
}

load();
