
fetch("posts.json")
  .then(response => {
    if (!response.ok) throw new Error("Could not load posts");
    return response.json();
  })
  .then(posts => {
    const list = document.getElementById("posts-list");
    list.innerHTML = "";
    if (!Array.isArray(posts) || posts.length === 0) {
      list.innerHTML = "<p class='muted'>No posts have been published yet.</p>";
      return;
    }
    posts.slice().reverse().forEach(post => {
      const article = document.createElement("article");
      article.className = "post-card";
      const title = document.createElement("h3");
      title.textContent = post.title || "Update";
      const date = document.createElement("small");
      date.textContent = post.date || "";
      const body = document.createElement("p");
      body.textContent = post.text || post.body || "";
      article.append(title, date, body);
      if (post.image) {
        const image = document.createElement("img");
        image.src = post.image;
        image.alt = post.title || "Post image";
        image.loading = "lazy";
        image.style.cssText = "display:block;max-width:100%;max-height:420px;border-radius:12px;margin-top:12px";
        article.append(image);
      }
      list.append(article);
    });
  })
  .catch(() => {
    document.getElementById("posts-list").innerHTML =
      "<p class='muted'>Posts could not load. Check that posts.json is in the same GitHub folder as posts.html.</p>";
  });
