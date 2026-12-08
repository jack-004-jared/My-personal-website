async function loadPosts(){
 const container=document.getElementById("postsContainer");
 if(!container)return;
 try{
  const response=await fetch("posts.json");
  if(!response.ok)throw new Error("Could not load posts.json");
  const data=await response.json();
  const posts=Array.isArray(data)?data:(data.posts||[]);
  container.replaceChildren();
  if(!posts.length){container.textContent="No posts have been published yet.";return;}
  posts.forEach(post=>{
   const article=document.createElement("article");article.className="post";
   const heading=document.createElement("h3");heading.textContent=post.title||"Untitled post";
   const paragraph=document.createElement("p");paragraph.textContent=post.text||post.content||"";
   article.append(heading,paragraph);container.appendChild(article);
  });
 }catch(error){
  container.textContent="Posts could not be loaded. Check that posts.json exists in the repository.";
 }
}
loadPosts();
