AJMAL PORTFOLIO

1. ADD YOUR FILES FIRST
Everything goes in the "videos" folder:
  videos/intro.mp4       your intro video (use exactly this name)
  videos/editing         the Video editing page
  videos/motion-design   the Motion design page
  videos/3d              the 3D page
Put a file in a folder and it appears on that page. Delete it and it is gone.
The number at the start of a name sets the order and the rest is the title: 01-road-trip.mp4 shows as "Road trip".
The first file in a folder is also its preview on the home page.
Use MP4 (H.264), JPG, PNG or WebP. Until you add an intro, the site starts at the menu.

2. ADD YOUR DETAILS
Open _config.yml. Your name, about text, email, WhatsApp and social links are all there.
Write the WhatsApp number with its country code, for example "+92 300 1234567".
Contact links that are empty stay hidden.
For the CV button, put your CV in this folder, next to index.html, and name it cv.pdf.
The site is public, so leave your home address out of the CV.

3. PUT IT ON GITHUB
On github.com make a public repository named YOUR-USERNAME.github.io (this exact name gives the shortest address and lets Google find robots.txt).
Choose "uploading an existing file" and drag in everything from inside this folder, including _config.yml, _includes and _layouts. Press Commit changes.
Open Settings, then Pages. Under Source choose "Deploy from a branch", then the main branch and / (root). Save.
The site is live at https://YOUR-USERNAME.github.io after a minute or two.
The website takes files up to 25 MB each. Git or GitHub Desktop takes up to 100 MB.

4. YOUR OWN DOMAIN (when you have bought one)
In Settings, then Pages, type it under Custom domain and save. GitHub shows which DNS records to add where you bought it.
Turn on Enforce HTTPS when GitHub offers it.
Then edit any file and commit, so the site rebuilds. The canonical tags, sitemap and share links switch to the new address by themselves.

5. TELL GOOGLE
Add the site in Google Search Console and submit sitemap.xml.

GOOD TO KNOW
Opening the files with a double click shows raw code, because GitHub builds the finished pages. Check changes on the live site.
Don't add a file named .nojekyll. It turns the building off.
The page titles and descriptions are at the top of index.html, editing.html, motion-design.html and 3d.html.
