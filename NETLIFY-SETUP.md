# Move the site to Netlify and make the GitHub repository private

Do the steps IN THIS ORDER. Keep the repository public until step 7.

1. Create an account: netlify.com > Sign up > "Sign up with GitHub".
2. Add a project: Add new project > Import an existing project > GitHub.
   When GitHub asks which repositories Netlify can use, choose "Only select repositories" and pick `Portfolio`.
3. Settings screen: Branch `main`. Build command: leave empty. Publish directory: leave empty or type `.`. Click Deploy.
4. Rename the project: Project configuration > General > Change project name > `abdur-rahman-wahid`.
   Your address becomes https://abdur-rahman-wahid.netlify.app
   (If the name is taken, use another name and tell me, so I can update the share tags.)
5. Test in a private/incognito window:
   - the site opens and the animations work
   - /admin/ opens, you can sign in (repository arwahid-dev/Portfolio, same token) and Publish works
   - the contact form still sends
6. Update your links (LinkedIn, CV, WhatsApp bio) to the new address. Optionally add it as the site domain in GoatCounter.
   If your message script (Google Apps Script) limits allowed websites, add the new address there too.
7. Only now make the repository private: GitHub > repository > Settings > General > Danger Zone > Change visibility > Make private.
   GitHub Pages stops working for private repositories on the free plan, so the old github.io address goes offline. That is expected.

# Netlify free plan limits (checked December 2026)
- 300 credits per month. When they run out, the site pauses until next month.
- Each production deploy costs 15 credits. In this version each Publish in the admin is ONE deploy.
- Visitors also use credits (bandwidth and requests). Check usage in Netlify > Usage.
- Tip: make several changes in the admin, then click Publish once.
