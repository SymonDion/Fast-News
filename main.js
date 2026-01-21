const container = document.getElementById("newsContainer");
const posts = JSON.parse(localStorage.getItem("posts")) || [];

posts.reverse().forEach(post => {
  const div = document.createElement("div");
  div.className = "news-card";
  div.innerHTML = `
    ${post.image ? `<img src="${post.image}">` : ""}
    <h3>${post.title}</h3>
    <p>${post.content}</p>
    <br><small>${post.date}</small>
  `;
  container.appendChild(div);
});


