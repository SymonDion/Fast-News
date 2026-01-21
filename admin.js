const PASSWORD = "deon2002";

function login() {
  const pass = document.getElementById("adminPassword").value;
  if (pass === PASSWORD) {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
    loadPosts();
  } else {
    alert("Wrong password");
  }
}

function addPost() {
  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.push({
    title: title.value,
    content: content.value,
    image: image.value,
    date: new Date().toLocaleString()
  });
  localStorage.setItem("posts", JSON.stringify(posts));
  loadPosts();
}

function loadPosts() {
  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  const adminPosts = document.getElementById("adminPosts");
  adminPosts.innerHTML = "";

  posts.forEach((p, i) => {
    adminPosts.innerHTML += `
      <div>
        <b>${p.title}</b>
        <button onclick="deletePost(${i})">Delete</button>
      </div>
    `;
  });
}

function deletePost(index) {
  const posts = JSON.parse(localStorage.getItem("posts"));
  posts.splice(index, 1);
  localStorage.setItem("posts", JSON.stringify(posts));
  loadPosts();
}

