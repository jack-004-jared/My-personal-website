
/* PUBLIC CONTENT:
   Add posts and document links here before uploading the website to GitHub.
   Visitors can view this content but cannot edit the website through the page.
*/
const PUBLIC_POSTS = [
  // Example: { title: "My first update", date: "8 December 2026", text: "Welcome to my website!", image: "images/post1.webp" }
];
const PUBLIC_DOCUMENTS = [
  // Example: { title: "My CV", category: "Resume", url: "documents/my-cv.pdf" }
];
const FRIENDS_PHOTOS = [
  // Example: { src: "images/friends1.webp", caption: "Good memories with friends" }
];
const FAMILY_PHOTOS = [
  // Example: { src: "images/family1.webp", caption: "Family memories" }
];
const COMMUNITY_PHOTOS = [
  // Example: { src: "images/community1.webp", caption: "Community event" }
];
const HOMETOWN_PHOTOS = [
  // Example: { src: "images/garsen1.webp", caption: "Garsen Town" }
];

document.getElementById("year").textContent = new Date().getFullYear();

function renderPosts(){
 const area=document.getElementById("postList");
 if(!PUBLIC_POSTS.length)return;
 area.innerHTML="";
 PUBLIC_POSTS.slice().reverse().forEach(post=>{
  const article=document.createElement("article");article.className="post";
  const title=document.createElement("h3");title.textContent=post.title||"Update";
  const date=document.createElement("small");date.textContent=post.date||"";
  const body=document.createElement("p");body.textContent=post.text||"";
  article.append(title,date,body);
  if(post.image){const img=document.createElement("img");img.src=post.image;img.alt=post.title||"Post image";img.loading="lazy";article.append(img);}
  area.append(article);
 });
}
function renderDocuments(){
 const area=document.getElementById("documentList");
 if(!PUBLIC_DOCUMENTS.length)return;
 area.previousElementSibling?.remove();
 area.innerHTML="";
 PUBLIC_DOCUMENTS.forEach(doc=>{
  const item=document.createElement("div");item.className="document";
  const info=document.createElement("div");const title=document.createElement("strong");title.textContent=doc.title||"Document";
  const meta=document.createElement("small");meta.textContent=doc.category||"Shared file";info.append(title,document.createElement("br"),meta);
  const link=document.createElement("a");link.className="btn btn-light";link.href=doc.url;link.textContent="Open document";link.target="_blank";link.rel="noopener";
  item.append(info,link);area.append(item);
 });
}
function renderGallery(id,items){
 const area=document.getElementById(id);
 items.forEach(item=>{
  const figure=document.createElement("figure");const img=document.createElement("img");
  img.src=item.src;img.alt=item.caption||"Gallery photograph";img.loading="lazy";
  const caption=document.createElement("figcaption");caption.textContent=item.caption||"";
  figure.append(img,caption);area.append(figure);
 });
}


document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (page === "posts") renderPosts();
  if (page === "documents") renderDocuments();
  if (page === "friends") {
    renderGallery("friendsGallery", FRIENDS_PHOTOS);
    renderGallery("parentsGallery", FAMILY_PHOTOS);
    renderGallery("communityGallery", COMMUNITY_PHOTOS);
  }
  if (page === "hometown") renderGallery("townGallery", HOMETOWN_PHOTOS);
});
