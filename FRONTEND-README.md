# Dar Ul-Arqam frontend: setup

1. In your project folder run:  npm install @fortawesome/fontawesome-free
2. Delete your current  src/app  folder.
3. Copy the  app, components  and  lib  folders from this zip into  src/
4. Copy  .env.example  to the project root, rename it  .env.local , and set your values.
5. Run  npm run dev  and open http://localhost:3000

Editing content for now: open  src/lib/site.ts
- url fields accept a YouTube or YouTube Music link.
- Regular YouTube links play inside the site. YouTube Music links open in YouTube Music.
- Empty url shows "Coming soon".

Pages: Home, Video Lectures, Audio Lectures, Radio, Stories & Hadith (+ article pages), Services, Contact.
Forms are not connected yet (backend step).
