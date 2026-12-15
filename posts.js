const postsList = document.getElementById("posts-list");

if (postsList) {
  fetch("./posts.json?v=" + Date.now(), { cache: "no-store" })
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

        article.append(title, date, body);

        if (post.image) {
          const image = document.createElement("img");
          image.src = post.image;
          image.alt = post.title || "Post image";
          image.loading = "lazy";
          image.style.cssText = "display:block;width:auto;height:auto;max-width:100%;max-height:none;object-fit:contain;object-position:center;background:#eef1f8;border-radius:12px;margin:12px auto 0";
          image.onerror = () => { image.alt = "Post image could not be loaded"; };
          article.append(image);
        }

        postsList.append(article);
      });
    })
    .catch(error => {
      console.error("Posts loading error:", error);
      postsList.innerHTML = "<p class='muted'>Posts could not load. Please refresh the page and try again.</p>";
    });
}