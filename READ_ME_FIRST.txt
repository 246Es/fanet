HOW TO ADD YOUR OWN PHOTOS & VIDEOS
=====================================

The site has two pages:
  1) index.html    — lock screen (type "Fanet" to unlock)
  2) birthday.html — the birthday page: message, cake/gift reveal
                      (with an "Open Me" hint), and a photo slideshow

1) PHOTOS (for the slideshow)
   Folder: images/
   Needed files: photo1.jpg, photo2.jpg, photo3.jpg, photo4.jpg
   - Add more/fewer by copying an <img> line inside
     <div class="slideshow-track"> in birthday.html.

WHERE TO EDIT THE MESSAGES
   Open script.js — the two birthday messages are plain text
   inside the typeWriter(...) calls, easy to personalize further.

HOW TO SHARE IT WITH HER
   Keep all files and folders together, then either:
   - Upload the folder to a free host like Netlify Drop
     (netlify.com/drop) and send her the link, or
   - Zip it and send it to her to open index.html locally.

   She'll land on the lock screen first and needs to type
   "Fanet" to unlock the site.
