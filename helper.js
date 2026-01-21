const toggle = document.getElementById("aiToggle");
const box = document.getElementById("aiBox");
const messages = document.getElementById("aiMessages");

toggle.onclick = () => {
  box.style.display = box.style.display === "block" ? "none" : "block";
};

document.getElementById("aiInput").addEventListener("keypress", e => {
  if (e.key === "Enter") {
    const q = e.target.value.toLowerCase();
    let reply = "I help you navigate breaking news.";

    if (q.includes("latest")) reply = "Check the top section for latest news.";
    if (q.includes("admin")) reply = "Admin access is restricted.";
    if (q.includes("world")) reply = "This site covers global breaking news.";

    messages.innerHTML += `<p><b>You:</b> ${q}</p><p><b>AI:</b> ${reply}</p>`;
    e.target.value = "";
  }
});
