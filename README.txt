JARED MADYERA ELIUD — MULTI-PAGE PERSONAL WEBSITE

FILES
- index.html       Home page
- profile.html     Personal profile
- about.html       About me
- skills.html      Skills, hobbies and ambitions
- documents.html   Shared documents
- posts.html       Posts and updates
- friends.html     Friends, family and community
- education.html   Education
- hometown.html    Hometown
- contact.html     Contact details
- style.css        Shared design and responsive styles
- site.js          Shared website behaviour and public content lists

HOW TO PUBLISH ON GITHUB PAGES
1. Extract this ZIP file.
2. Open your GitHub repository.
3. Upload ALL the files above into the repository root (not inside another nested folder).
4. If GitHub asks, replace the old index.html and style.css.
5. Commit the changes.
6. Open your GitHub Pages link. Use the navigation menu to move between pages.

HOW TO ADD POSTS
Open site.js and find PUBLIC_POSTS. Add an item like:
{ title: "My first update", date: "8 December 2026", text: "Welcome to my website!", image: "images/post1.jpg" }

HOW TO ADD DOCUMENTS
Add a document to your repository (for example documents/my-cv.pdf), then add to PUBLIC_DOCUMENTS:
{ title: "My CV", category: "Resume", url: "documents/my-cv.pdf" }

HOW TO ADD GALLERY PHOTOS
Upload images into an images folder, then add entries to FRIENDS_PHOTOS, FAMILY_PHOTOS,
COMMUNITY_PHOTOS or HOMETOWN_PHOTOS in site.js, for example:
{ src: "images/friends1.jpg", caption: "Good memories with friends" }

IMPORTANT
This is a static multi-page website. Visitors can browse pages but cannot edit the website.
Posts, documents and gallery entries become public when you add them to site.js and upload
the updated files to GitHub. Do not publish private contact details or photos without permission.
