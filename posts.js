const postsList = document.getElementById("posts-list");

if (postsList) {
  (async () => {\n    const cached = "caches" in window ? await caches.match("./posts.json") : null;\n    return cached || fetch("./posts.json", { cache: "default" });\n  })()
    .then(response => {
      if (!response.ok) throw new Error("Posts file returned HTTP " + response.status);
      return response.json();
    })
    .then(posts => {
      postsList.innerHTML = "";

      if (!Array.isArray(posts) || posts.length === 0) {
        postsList.innerHTML = "<p class='muted'>No posts have been published yet.</p>";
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
        body.textContent = post.text || post.body || post.content || "";

        const copy = document.createElement("div");
        copy.className = "post-copy";
        copy.append(title, date, body);
        article.append(copy);

        if (post.image) {
          const image = document.createElement("img");
          image.className = "post-image";
          image.src = post.image;
          image.alt = post.title || "Post image";
          image.loading = "lazy";
          image.style.cssText = "display:block;width:auto;height:auto;max-width:100%;max-height:none;object-fit:contain;object-position:center;background:#eef1f8;border-radius:12px;margin:0 auto";
          image.onerror = () => { image.alt = "Post image could not be loaded"; };
          article.append(image);
          article.classList.add("has-post-image");
        }

        postsList.append(article);
      });
    })
    .catch(error => {
      console.error("Posts loading error:", error);
      postsList.innerHTML = "<p class='muted'>Posts could not load. Please refresh the page and try again.</p>";
    });
}