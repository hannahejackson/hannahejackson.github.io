# Changelog

Every meaningful change, newest first. Each entry: date, what changed, why.

## 2026-12-31: Home headline
- Home: "People are constantly changing. Memorable brands are the ones who keep up." (Hannah's words). Before: "Consumer behavior is constantly changing. Memorable brands keep up."
- To undo: revert this branch's pull request.

## 2026-12-30: Luxury hotel look, Hannah's picks 1, 2, 4 and 8 (branch claude/project-thread-oygyg6)
- 1 Plain cream background: the brush/paper texture behind the home and intro screens is gone (bgCanvas=null in the background setup).
- 2 Fewer text styles: the lines under headlines (home, gallery, Behind the Build chapters, tip project cards, advantage intro "Interconnected") are plain sentence case instead of italic small caps. Headlines keep small caps.
- 4 One accent colour: text, buttons and highlights are plum #4A2C45; thin gold hairline #B8976A under the nav, under the home headline and on buttons/tabs. The pink circle on the main buttons is gone (arrow only). Pink block behind tip card pictures is now soft cream with a gold edge.
- 8 Framed gallery: every gallery piece sits in the same square frame (4:3 on phones) with a cream mat and gold hairline, whole image shown, no cropping. Tabs are underlined text. Behind the Build strips get the gold hairline frame too.
- All of it is one block, <style id="lux"> in index.html. To undo: revert this branch's pull request.
- Behind the Build "Now" home screenshot still shows the old texture; retake it after merge if wanted.

## 2026-12-30: Luxury hotel sounds (Hannah's picks)
- Little Me arrives: Lobby piano (three rising felt-piano notes). Before: two quick glass notes.
- "The advantage" button: Lounge piano (one rolled chord). Before: falling whoosh + three notes.
- Diving into a tip: Silk drape (soft fabric whoosh). Before: bubble trail.
- Rising back up (from a dive, the final zoom-out, foundations back to core skills): Soft breeze. Before: rising whoosh.
- Go deeper / beneath the surface: Underwater lounge (warm low chord, a few slow bubbles). Before: dive whoosh + hum + bubbles.
- Let's connect: Jazz lounge (soft electric piano chords). Before: pulsing strings mp3 (file kept in assets/sounds, no longer played).
- All new sounds are original and generated live (window.__hotel near the top of the body); volumes matched to the old ones. Options page: https://claude.ai/artifact/KENjgGxxT8PAXhpmwHTPzH
- To undo: revert this branch's pull request.

## 2026-12-30: Teaser roots under the iceberg; beneath-page subtitle
- Tip of the iceberg page: faint rose-gold roots trail down from each of the six beneath-the-surface points and fade out before reaching anything (a hint there's more below). Shorter on phones.
- Page after tip 05: subtitle is now Hannah's line, "The knowledge beneath my work."

## 2026-12-30: My Marketing Advantage: Business moves next to AI, elements appear faster (branch claude/project-thread-ws86oq)
- Orbit: AI & Technology stays at top center. Business moves right after it (top right), and the rest shift over one place: Psychology, Culture, Creativity, then Curiosity at top left. Before: Business top left, Technology, Psychology, Culture, Creativity, Curiosity.
- "In brief" cards, sticky note, lens symbols under the iceberg and the Go deeper map follow the same order, starting from AI: Technology, Business, Psychology, Culture, Creativity, Curiosity.
- Faster: all six lenses are in by about 1.25 seconds instead of about 2.4. The ring and center text also come in sooner.
- Technology's connecting lines were re-routed for the new spots.
- To undo: revert this branch's pull request.

## 2026-12-30: Square tip cards, Next tip button, smoother Go deeper, every point joins every tip
- Tip panel and its cards: square corners, thin gold inner frame (luxury hotel look).
- Bottom button under an open tip: "Next: <tip> →" on tips 01-04, "Go beneath the surface ↓" on tip 05. × still closes the tip.
- Go deeper: icons and labels fade slower and smoother (about 2s, gentle easing; hover changes .8s).
- Every beneath-the-surface lens point now connects to all five tips. In Go deeper, pointing at a core skill or foundation also lights lines to all five tips.

## 2026-12-30: Theta feed mockup and profile planner replace the old feed mockup picture (branch claude/project-thread-wliqgk)
- Tip 03, Profile mockups & photo editors: Hannah's screenshots of her thetasmu Feed Mockup and Theta Profile Planner (assets/work/ai-theta-feed-mockup.webp, ai-theta-profile-planner.webp) replace the old Runway feed mockup picture on the card, project page and peek. Hannah confirmed Theta is OK with its posts and members on her site (2026-12-30).
- "What I made" row: "A feed mockup for comparing first slides, ..." is now "A feed mockup, ...", since the new picture isn't the first-slide picker.
- To undo: revert this branch's pull request.

## 2026-12-30: Link preview (branch claude/project-thread-whvhwe)
- When the site link is texted or posted (iMessage, LinkedIn, etc.), it now shows a picture, title and line. Picture = option D "Evening" (plum, brain, name, her line), Hannah's pick. File: assets/og-preview.jpg; tags at the top of index.html. Source design: project files portfolio-site/link-preview-2026-12-30/.
- Apps cache previews, so a link already shared may show the old (blank) preview for a while.
- To undo: revert this branch's pull request.

## 2026-12-30: One "beneath the surface" page after tip 05
- The page beneath tip 05 now covers all five tips: tabs 01-05 at the top, tap one to see that tip's lens cards. Each card shows that tip's own text (from LENS) instead of the repeated lens question.
- Subtitle "What shaped each tip. Pick one." is a placeholder for Hannah's own line (hidden on phones).

## 2026-12-30: Real tool screenshots, Lele Sadoughi launches, podcast name (branch claude/project-thread-wliqgk)
- Tip 03: the color corrector and French oral practice pictures are now Hannah's own screenshots of the tools in Claude (assets/work/ai-color-corrector.webp, ai-french-oral-practice.webp), replacing the versions rebuilt from code. The feed mockup picture is unchanged until she picks the right mockup.
- Lele Sadoughi (tip 05): new row "Launches I helped with" (Panhellenic and Après Ski collections, per Hannah), with screenshots of both collections from the brand's website (taken 2026-12-30; prices shown are the store's that day).
- Hoops and High-Fives: the podcast is named, the Bubble Lounge Podcast. No link yet.

## 2026-12-30: Gallery opens on Best work, Behind the Build second; Best work = Claude's seven picks (branch claude/project-thread-5iibmg)
- Gallery tab order: Best work (opens first), Behind the Build, then Global Career Accelerator and Graphics & Social Content. Before: Behind the Build opened first.
- Best work, in this order (Hannah said "your picks for now"; she'll choose again later from the full list): Josh Cellars, Shug's Bagels, Runway: Y'all Street, Belle Table, charity: water jerry can TikTok idea, Nöz online store and landing page, This website.
- The charity: water and Nöz pieces reuse their Global Career Accelerator image and text, and stay in that tab too. "This website" shows the current home page and opens the Behind the Build tab when tapped (new `totab` field on gallery items).
- Kappa Alpha Theta x Poppi moved from Best work to Graphics & Social Content; its hidden "View the profile" button goes with it.
- To undo: revert this branch's pull request.

## 2026-12-30: Instagram phones for Runway and Hoops and High-Fives (branch claude/project-thread-yb5y29)
- "View the profile" opens a phone that works like Instagram: scroll the profile, tap a post for the feed, swipe carousels, double-tap to like, reels play muted (tap for sound), Follow toggles. On a real phone it fills the screen. Buttons: Runway: Y'all Street (Best work) and the Hoops and High-Fives flyer (Graphics & Social Content).
- Runway: only the 9 posts from Hannah's screenshot, every slide (cropped from her phone screenshots, assets/work/runway/), the reel as video, captions as far as they show, posts 2 and 5 marked club collabs. Post 8 has 5 of its 6 slides.
- Hoops and High-Fives: real profile details and the 5 posts in her zip (assets/work/hoops/). Hannah confirmed permission to show the people in them (2026-12-30). The account has 8 posts.
- Standalone Runway posts look and swipe like Instagram: the Y'all Street gallery piece, and the hero picture and photo row on the Runway project pages.
- Theta is built but switched off (ready flag in IG_PROFILES, js/ig-profiles.js) until its real posts are in.
- To undo: revert this branch's pull request.

## 2026-12-30: Shug's product concepts, Terre Ugo photo, SMU Style stickers moved, Runway feed planner screenshots (branch claude/project-thread-wliqgk)
- Shug's Bagels (tip 02): the three product concept pages (mini bagels, Shug's truck, protein bagels) from the marketing plan deck, pages 8, 10 and 12, now show on the project page and in the card's photo stack. Files: assets/work/shugs/concept-*.webp.
- Terre Ugo (tip 05): Hannah's photo of the lavender field at sunset (assets/work/terre-ugo-lavender.webp) is on the card and project page, beside the telephone guide.
- SMU Style stickers: moved from the gallery's Best work tab to Graphics & Social Content (Hannah: the stickers are all she has and they belong in graphic design). The tip 04 and 05 cards are unchanged.
- Profile mockups & photo editors (tip 03): two real screenshots of Hannah's Runway feed planner in Claude: three covers for one NBCUniversal job drop, and the same cover in four lighting moods. The older feed mockup, color corrector and French practice pictures are still the ones rebuilt from the tools' code.
- Hoops and High-Fives (tips 04 and 05): adds that Hannah organized a local podcast to interview people and film the event (her words, 2026-12-30). Podcast name, link and date not given yet.
- Slide pages and planner screenshots show whole on project pages instead of being cropped.
- To undo: revert this branch's pull request.

## 2026-12-30: Behind the Build starts with Hannah's first Canva draft (branch claude/canva-first-draft)
- Her Canva "Version 01 (original)" draft is now the first step of the home page, My Marketing Advantage, Tip of the iceberg, Beneath the surface and Let's connect strips, labeled "First draft".
- Removed Claude's Dec 18 starter page and early About page from the home and My Marketing Advantage strips (home-1.webp, adv-1.webp deleted).
- Intro line: "It started as my first draft in Canva. Here is how it grew, one choice at a time." Before: "I started this site on Dec 18 with one plain page..." Home strip line: "Five versions, from my first draft to now."

## 2026-12-29: "In brief" matches the orbit; "Under the surface" link only on tip 05 (branch claude/project-thread-ws86oq)
- The "In brief" six cards and sticky note now go Business, Technology, Psychology, Culture, Creativity, Curiosity, the same order as the orbit. Labels unchanged. Before: Business, Psychology, Culture, Creativity, Technology, Curiosity.
- The "Under the surface" stop in the left-hand depth list is hidden on tips 01-04 and shows on tip 05, like the "Go beneath the surface" button. It keeps its space, so the list doesn't jump. It shows again once you're under the surface. The nav bar route is unchanged.
- The six lens symbols under the iceberg (and on the Go deeper map) follow the same order too. Before: Business, Psychology, Culture, Creativity, Technology, Curiosity.
- To undo: revert this branch's pull request.

## 2026-12-29: New orbit order on My Marketing Advantage (branch claude/project-thread-ws86oq)
- The six lenses on the one-screen orbit now go Business (top left), Technology (top center), Psychology (top right), then clockwise Global Perspective & French, Creativity & Curiosity, Observation & Insight. Hannah asked for Business, Technology and Psychology across the top. Before: Business, Psychology, Global, Creativity, Technology, Observation (Technology was at the bottom).
- Phones show the same order in the two-column grid.
- The connecting lines that appear on Technology now start from the top and reach down to the other five.
- Not changed: the "In brief" six cards and sticky note still list Business, Psychology, Culture, Creativity, Technology, Curiosity.
- To undo: in openAdv() set ord back to ['biz','psych','culture','spark','tech','perc'] and revert the link() lines, or revert this branch's pull request.

## 2026-12-29: "Go beneath the surface" only on tip 05
- The "Go beneath the surface" button now shows only at the end of tip 05 (Experience), not on tips 01-04. The nav bar and the "Under the surface" side link are unchanged.

## 2026-12-29: Global Career Accelerator out of the AI tip (branch claude/project-thread-mrfr00)
- Tip 03 (AI): removed the Global Career Accelerator card (AI's draft vs. her edit), as Hannah asked. Tips 01, 02, 04 and 05, the gallery tab and the Business foundation line are unchanged. The piece stays in the gallery.
- To undo: revert this branch's pull request.

## 2026-12-29: True to Me card in the AI tip (branch claude/project-thread-v14qrc)
- Tip 03 (AI as a Creative & Strategic Advantage) has a new second card, True to Me, right after This portfolio website. Copy comes from Hannah's own summary: the problem (skin tone, flat light, too-smooth fabric), what she made, her role (concept, creative direction, testing; built with Claude). Added line "Why it matters" ties it to marketing; cut it if she prefers.
- Image: Hannah's screenshot of the editor (assets/work/ai-true-to-me.webp), on the card and in the project's gallery. The portrait in it is AI-made, so the alt text says so. To undo: delete the TOOL('True to Me') line in index.html and the image file.

## 2026-12-29: Little Me's real origin (branch claude/little-me-origin)
- Behind the Build, Little Me strip: chibi, Canva version, final Little Me, then it "unwraps": the inspiration picture ("Not a real photo. A ChatGPT base, refined in True to Me, the photo editor I built with Claude.") and the real photo it came from (cropped to Hannah only) slide out from behind the final version when the strip scrolls into view. Reduced-motion users see them without the slide.
- Little Me and the iceberg art now span the full width with taller pictures.
- Fix: the one-line descriptions under each Behind the Build title were hidden by an older gallery rule (#gal .cap i{display:none}). They now show.

## 2026-12-28: New fonts across the site (branch claude/project-thread-2hmlfy)
- Headlines and large text: Cormorant SC, the capitals version of Cormorant Garamond (the 03 Edem look). Before: Cormorant Garamond.
- Small text (labels, buttons, captions, body copy, the six-card questions): Crimson Pro (the 04 Rosewood small-text look). Before: Jost, plus IBM Plex Mono for the typed questions.
- Nav bar links: Nunito Sans (the 03 Edem look). Her name in the nav uses Cormorant SC.
- Fonts are now stored in the site (assets/fonts/), not loaded from Google. The unused Instrument Serif link was removed.
- Safety net: the old names Cormorant Garamond, Jost and IBM Plex Mono now point to the new fonts, so code from an older branch (like PR 91) shows the new look too.
- The old starter pages (about.html, work.html, etc.) aren't linked from the site and were left unchanged.
## 2026-12-29: Behind the Build first, fully visible, told as a story (branch claude/behind-the-build-story)
- Gallery opens on Behind the Build (first tab). Then Best work, Global Career Accelerator, Graphics & Social Content.
- Fix: the iceberg strip's "five glass looks" step was invisible (its class name, .w, clashed with an existing style that hides elements). Renamed to .stw.
- Fix: on phones the page strips scrolled sideways and hid versions. Every version now shows: page screenshots stack on phones, 2 or 3 per row on laptops.
- Story: intro "I started this site on Dec 18 with one plain page. Here is how it grew, one choice at a time." Four chapters (Finding the look / Cutting the clutter / One matching set / Sweating the details), each with one line. Every version has a date and a short caption saying what changed. Closing line: "Behind every version: AI tools to build it fast, and my own eye to choose what stays."
- Images load right away (no lazy loading), so nothing appears blank while scrolling.

## 2026-12-28: Objective everywhere, tip cards stay (branch claude/round-13)
- Every project now says "Objective". Before: "Goal", except Runway.
- Let's connect small text: "I’m curious about the audiences brands aren’t reaching, the opportunities they’re overlooking, and what they could do next." (Hannah chose A). Before: "Industries are always evolving. I enjoy exploring what’s next, where consumer expectations are headed, and the opportunities that come with it."
- Go deeper: tip cards also stay after 1 second of hover, so "See the projects" can be clicked. Before: only foundations stayed.
- To undo: revert this branch's pull request.

## 2026-12-28: Calm water, softer Go deeper opening, hover cards (branch claude/round-12)
- Beneath the surface: the water rises once, slowly, with one fine line, a few small specks and soft light. The words fade in after the water arrives, and fade out before it falls. The project panel dims behind it. Before: words appeared before the water, with three lines, 34 bubbles and choppy waves.
- Go deeper opening: labels fade from "everything" to one level over about 1.5 seconds. Before: they vanished at once.
- Go deeper cards (with a mouse): hover shows the card, leaving hides it. A click keeps it open with arrows as before. A foundation card stays after 1 second of hover so "Open it" can be clicked. A click on open water or Escape closes a kept card. Phones still tap.
- To undo: revert this branch's pull request.

## 2026-12-28: Global Career Accelerator everywhere (branch claude/project-thread-mrfr00)
- Gallery: new "Global Career Accelerator" tab (after Best work) with 20 pieces from Hannah's program files, grouped Nöz then charity: water, in the order the work happened. Line at top says these are program projects and the test and ad numbers are practice data. Tapping a piece shows the whole slide.
- Tips 01 to 04: a Global Career Accelerator card in each, showing a different piece (01 Frances the Fashionista + keyword research, 02 the $1/month student donor program, 03 AI's draft vs. her edit, 04 the jerry can TikTok idea + Instagram posts). Tip 05 keeps its card.
- Every one of those cards has "See all my Global Career Accelerator work", which opens the gallery tab (and the matching piece).
- Business foundation (Financial & Business Analysis pop-up): new line "Ad performance report, Global Career Accelerator (practice data)", which opens the report in the gallery.
- Tip 02 section label "Project" is now "Projects".
- Left out on purpose: influencer picks and outreach message (real people), Supergoop competitor analysis (other people's posts), blog post (too small to read), Shopify and Meta screenshots showing store IDs. The store address on the search-title slide is covered.
- Ad pieces say "Designed, never run."
- To undo: revert this branch's pull request.

## 2026-12-28: Shug's award, Runway objective (branch claude/round-11)
- Shug's Bagels (Tip 02 and "There's still more"): "Won best overall project in the class", confirmed by Hannah. Before, in "There's still more": "a long line, a protein trend, three new products".
- Runway: "goal" is now "objective" or "assigned task", as Hannah asked. Added her insight that majors with fewer career resources needed the guidance more than finance. Removed: the line about student organization collaborations bringing in new readers.
- Global Career Accelerator: says the ads were designed but never ran, confirmed by Hannah.
- To undo: revert this branch's pull request.

## 2026-12-28: Hotel style, Runway results, Global Career Accelerator (branch claude/round-10)
- Hotel style: square buttons with small spaced capitals, lighter large titles, square cards, and an underline instead of a pill in the menu. Before: pill buttons and rounded cards.
- Runway (Tip 05): three numbers (0 to 369 followers Nov 3 to Nov 22; 25 sign-ups; 15.4K views from 2,400+ people) and a chart of the five most-viewed posts. Followers and sign-ups are from Hannah; views are from her Instagram Insights screenshots, December 2026. Now in past tense.
- Runway (Tip 04): goal is "25 in one month"; pictures are in order of views, with view counts.
- Global Career Accelerator: rewritten from Hannah's own project files, with four pictures and "What I learned". Labeled as program projects. Before: one line on keyword research and ad metrics.
- "There's still more", Runway: "0 to 369 followers, one audience at a time". Before: "career news in students' words".
- To undo: revert this branch's pull request.

## 2026-12-28: What I learned, invitation card (branch claude/round-9)
- Let's connect: added "Industries are always evolving. I enjoy exploring what's next, where consumer expectations are headed, and the opportunities that come with it." under Hannah's question.
- "There's still more", This website: "my creative vision, as a story you explore instead of read". Before: "a story you explore instead of read".
- Tip 05: "What I learned" added for Terre Ugo, Runway, Lele Sadoughi, Hoops, Theta and SMU Style, written from Hannah's notes and broadened so it applies to any industry. Global Career Accelerator is still hidden.
- Runway result: "Account growth and engagement." Needs a number from Hannah.
- Go deeper card: ivory invitation style (option B). Before: rounded translucent card.
- Fixed: the Go deeper level names stayed on screen after choosing a point and going back to the iceberg.
- To undo: revert this branch's pull request.

## 2026-12-28: Bigger Go deeper, photo stacks, one-button Let's connect (branch claude/round-7)
- Go deeper: the iceberg is larger and its points are spread wider. Every point shows for a moment, then one level at a time. Title: "Every tip is rooted in 7 core skills and 4 foundations." Before: "Go deeper / Choose a point to open it".
- Go deeper card: it no longer covers the first tip's label, and its line no longer runs through skill names.
- "There's still more": every tip now connects to all six lenses, plus the core skills and foundations it uses. Shorter lines. "This website" before: "showcases my ability to bring my creative visions to life to effectively communicate a story".
- Tip 03: profile mockups & photo editors filled in; French oral exam practice added; both with pictures. Pictures of these three tools are rebuilt from the tools' own code, not live screenshots.
- Tip 04: photo stacks for Runway, HP Basketball, Belle Table and Hoops, and more pictures on their pages.
- Tip 05: now role, result and what I learned, so it no longer repeats Tip 04. Split into Internships and Campus and community. New order: Terre Ugo, Runway, Lele Sadoughi, Global Career Accelerator, Hoops, Theta, SMU Style. Before: Terre Ugo, Lele Sadoughi, GCA, Runway, SMU Style, Hoops, Theta. One line of certifications at the top; the full list stays at the end.
- "What I learned" and Runway's result are empty in the code and hidden on the site until Hannah writes them.
- Hoops: 35 participants and 50 volunteers signed up in the inaugural year (from Hannah).
- Tip descriptions on the iceberg shortened.
- Let's connect: one main button, email beside it, LinkedIn and Resume as quiet links. New line: "Every good marketing decision starts with a better question. What's yours?" Before: "If you're trying to understand why people choose what they choose, I'd love to talk." Removed: "Ask me about" links and "Always happy to grab coffee, too."
- To undo: revert the commit named "Round 8".

## 2026-12-28: Cleaner Go deeper, overlap fix, real gallery (branch claude/round-7)
- Fixed: on My Marketing Advantage the icon description stayed on top of "Six angles. One clear picture." after you moved off an icon. An entrance animation kept it visible.
- Fixed: an open Go deeper card stayed on top of the gallery and Let's connect.
- Go deeper: one level at a time. Four quiet names on the left switch levels; only that level shows its labels. Lines appear only for the point you choose, with the points it connects to. Removed: colored bands, the all-over lines, pulsing rings, the intro card and "Skip the iceberg" on this page.
- Removed from the path: the spinning iceberg and the "In brief" laptop page. "See my work" goes straight to the iceberg. Both are still in the code (spinStart, startDesk).
- Social & Content order: Runway, Kappa Alpha Theta, SMU Style, HP Basketball, Belle Table, Hoops. Before: Theta, Hoops, HP Basketball, Runway, Belle Table, SMU Style.
- "There's still more": Hannah's lines for This website and Terre Ugo.
- Gallery: the nine placeholders are replaced by six real pieces (Josh Cellars, Runway Y'all Street, SMU Style stickers, Theta, Shug's, Belle Table).
- To undo: revert this branch's pull request.

## 2026-12-28: Behind the Build gallery tab (branch claude/project-thread-dsdmqd)
- Gallery: new "Behind the Build" tab, after Best work and Graphics & Social Content. Line at top: "This website, version by version. Every change was a choice."
- Five full-width strips show each part of the site from first try to now, dated from the site's Git history: home page, My Marketing Advantage, Tip of the iceberg, Beneath the surface, Let's connect.
- One strip per lens icon (Business, Psychology, AI & Technology, Global Perspective, Observation, Creativity), then the prism, each dated Dec 19 / 21 / 22 to now. Lens files taken from the canva-site, canva-sync-dec21, canva-sync-dec22 and canva-final-sync branches; old Creativity bulb and old prisms are screenshots, since those were drawn in code.
- Smaller strips: In brief (laptop to six cards), the iceberg art (watercolor, five glass tests, final), Little Me. The separate globe strip is folded into the Global Perspective lens strip.
- Tap a strip to step through its versions one at a time (arrows, "2 of 5").
- Screenshots in assets/work/build/ (old versions captured from past branches: starter-site, new-layout, canva-site, canva-sync-dec21, canva-final-sync, home-orbit-intro).

## 2026-12-28: Rising water, portfolio peek, card beside the point (branch claude/round-6)
- Home: "Consumer behavior is constantly changing. Memorable brands keep up." Before: "People change. Memorable brands keep up."
- Iceberg: title is now "My marketing portfolio" with "Five tips, five sections. Click one to open it." Before: "See the work. Then see the thinking behind it." / "Choose a tip to explore". Pointing at a tip shows three pictures from that section.
- Beneath the surface: the site's own water rises over the panel. Each lens shows its name and question; its description opens when you point at it. "Back up" or a click on the panel lowers the water. This replaces the separate dive screen (old code is still in place).
- Go deeper: the card opens level with the point you choose, joined by one line, with previous and next arrows (keyboard arrows work too). Tablets and phones keep the card at the bottom.
- "There's still more": five dots, one per tip, each with a theme and one short example. Before: five projects.
- Last sections: Still more, Go deeper, Gallery, Let's connect. The menu follows the same order, and Let's connect is always one click away.
- Constellation: small dots that slowly change size and color. No flashes.
- Little me: sound 1, the chime.
- To undo: revert this branch's pull request.

## 2026-12-28: Faster little me, core skills, mini portfolio previews (branch claude/round-5)
- Intro: little me fades in at her place almost at once (about half a second), with no spin first, then the title and button. New arrival sound: warm piano. Three others are built in; preview with ?me=chime, ?me=air or ?me=drop.
- Core skills: Hannah's own paragraphs from the notes doc. The first sentence shows; "Read more" opens the rest. "Problem-Solving" is now "Opportunity Recognition & Problem-Solving".
- Tip 04: Runway and SMU Style goal and "Why I made it that way" from the notes doc; goal added to HP Basketball.
- "There's still more": Uber swapped out for Runway and Belle Table (Uber stays under Tip 01). Every project now draws its own path (tip, lenses, core skills, foundations) and names it.
- Mini portfolios: a preview picture beside every project and piece of coursework (assets/work/thumbs). Projects come first, then coursework, then skills.
- Beneath the surface: the next tip opens in about 0.6 seconds instead of 1.75.
- Examples only, not built: little me sounds, "this is my portfolio" ideas, Go deeper card ideas, rising water.
- To undo: revert this branch's pull request.

## 2026-12-28: Fix blank Home when an image fails to load
- Home waited for every lens image and the Little Me image before showing anything. If the Little Me image failed or errored before the check ran, the wait never ended and Home stayed blank (nav + background only).
- Now: lens images load in parallel, the wait is capped (6s images, 4s Little Me), and an already-failed image counts as done.

## 2026-12-28: Living icons, new iceberg, linked tips (branch claude/robot-globe-iceberg)
- Home: headline is now "People change. Memorable brands keep up." with "I understand what makes people care and turn it into ideas they stop for." (Hannah's words). Before: "Marketing Seen Differently" / "The best insights aren't in one place. They're in the gaps. That's where I find them."
- My Marketing Advantage: every symbol floats and sways. The robot always waves, looks round and shows its live network; pointing at it draws thin lines to the other five. The plane circles the globe, slips behind it and stays gone until you point at the globe again. Constellation stars each have their own colour and flash one after another.
- Creativity: a paintbrush that paints its own gold line replaces the pencil bulb everywhere (assets/canva/brush.webp, brush_draw.webp). The bulb files are kept.
- Spinning iceberg: unchanged for now. A new version (broad peak, thick base, icy texture) is saved as assets/video/iceberg_spin_v3.mp4 but on hold, because it doesn't match the glass iceberg that follows it.
- My Marketing Advantage: the center text returns to "Six angles. One clear picture." as soon as you stop pointing at a symbol (it could get stuck).
- Skip the iceberg: option 4. The five tips slide onto one line, and the line becomes the timeline on the ending page. Phones and reduced motion go straight there. The old recap is still in the code (window.__sea.recap).
- Go deeper: the five tips now sit above the water and connect to everything below. Clicking a point moves in a little; clicking empty water steps back out. Every point pulses until one is chosen. The four foundations are called mini portfolios, and their projects open the real project pages. Removed from those lists: work that is no longer on the site (Findings Desk, competitor tools, wine chart).
- Beneath the surface: larger symbols and text, and the buttons sit higher, so there is less empty space.
- Let's connect: the prism label is "Where the magic happens" (before: "Marketing magic").
- Projects: Theta cover photo and Hoops event website added, Modern Job Search Guide link added, Runway result line, and "Why I made it that way" updated from Hannah's notes doc for Theta, Hoops, HP Basketball and Belle Table. Runway and SMU Style wait for her final version.
- Uber deck went live from another chat while this was in progress. A few numbers on the slides disagree; Hannah is checking them.
- Merged with the uploaded-work update: its links, gallery tabs and coursework lists are all kept.
- Examples only, not built: beneath-the-surface ideas and "still more" ideas.
- To undo: revert this branch's pull request.

## 2026-12-28: Uploaded work added (Uber, Belle Table, Shug's extras, gallery tab, Foundations coursework)
- Uber card now links the full industry analysis deck (PDF). Belle Table links the full case study, plus the presentation and the localized website.
- Shug's project pages get a "More from this project" row: perceptual map, brand architecture, SWOT, customer persona, protein bagel funnel + plan, mini bagels promotion ideas, ChatGPT promotional ideas (strategy) and Hannah's menu capture (research). The 23-page SWOT analysis with Shug's transaction data was left out.
- Gallery: tabs are now "Best work" (opens first, still placeholders until Hannah picks) and "Graphics & Social Content" (Hoops flyer, Step Brothers season graphic, Alumni Recognition Game, raffle flyer, sponsor thank-you). Graphics showing players are held until permission is confirmed.
- Each Foundations pop-up has a new "Coursework" list linking every piece of work (psychology papers, French essays/reports/video, finance group projects, AI tool design). The written CV is included with the phone number and its icon removed (page re-rendered as an image, so no hidden text remains). PDF metadata (authors) was stripped.

## 2026-12-28: Quicker dive, focus view, magic prism, links (branch claude/quicker-dive-and-focus)
- Moves between the tips and beneath the surface take about half as long, with the same soft start and stop.
- Go deeper: everything shows first with "Click any point to learn more", then the core skills come forward. A card steps from one skill to the next or to the four foundations. Each section has a one-line description. Skill and foundation lines are the drafts from Hannah's notes doc.
- Let's connect (new page): six symbols feed the glass prism, which unfolds and keeps moving, labelled "Marketing magic". Hannah's figure and "You" are gone. Four roles, New York or Los Angeles, summer 2027.
- Ending page: point at a project and its path lights up on the iceberg.
- Robot: waves all the time with its network lit; clicking it links it to the other five symbols.
- Links: both Shug's decks as PDFs. Public versions leave out customer names and the Mintel pages, and fix three typos. Images open full size; Runway links to the account. Still missing: Uber deck, Belle Table, Hoops sign-up site, Modern Job Search Guide.
- Shug's research: wording now matches the deck (quality and convenience bring people in, wait time is the barrier). Cover image is the summary slide instead of the Mintel charts.
- Tip 04 cards filled from Hannah's answers and résumé, with five Runway posts. "AI Job Search Guide" is now "Modern Job Search Guide". New goal line for This portfolio website.
- Tip 04: "Why I made it that way" filled from Hannah's notes doc (light edits for grammar only).
- Unfinished text in [brackets] never shows on project pages.
- To undo: revert this branch's pull request.

## 2026-12-28: Elegant tips, clear layers, living symbols (branch claude/elegant-tips)
- Tips: names in the serif, and each ring opens before its name eases out from the point.
- Project pages have an X that closes the card and shows the whole iceberg.
- Links: Business, Psychology and Technology sit behind all five tips; Culture behind Brand Strategy, Applied AI, Social & Content and Experience; Applied AI links to all six. The new one-line descriptions are drafts. All true links show faintly on the tips screen and light up when you point at a tip.
- Go deeper: core skills and foundations are two separate bands (rose circles, then plum diamonds) and appear about twice as fast.
- My Marketing Advantage: the middle shows the text of the symbol you point at, so nothing overlaps. Symbols move on hover or tap; the constellation and the robot's network always move.
- Tip 03: one label per project (Website, Career, Content). "AI job agent" is now "AI Job Search Guide".
- On hold (Hannah): project groups that open to show several pieces.
- To undo: revert this branch's pull request.

## 2026-12-28: New ending page, new Let's connect, answers filled in (branch claude/connect-and-deeper)
- "There's still more below the surface": the iceberg lights up line by line beside the innovation thread (Josh Cellars, Uber, Shug's Bagels, this website). Buttons in Hannah's order: Let's connect, Go deeper, View gallery. The typed intro and its sounds no longer play here.
- Let's connect stays as it was on the live site (Hannah's call). The new version below is a hidden preview: add ?connect=new to the address. No target role is named anywhere.
- (Preview) Let's connect: the six symbols' lines meet in the glass prism, continue to Hannah's figure and end at "You". New invitation, target role, city and start date, Email / LinkedIn / Résumé, and three things to ask about. The skills list and the large bulb picture are hidden (old markup kept in index.html).
- Iceberg title: "See the work. Then see the thinking behind it." (Hannah's pick, A).
- Tip 01 and 02 opening lines use the top picks from Hannah's own lists; she still has to confirm them.
- Uber: finding and role filled from her answers. The card still says group of 3.
- Tip 03: only this website, AI job agent, and Profile mockups & photo editors (her pick). Removed cards: Findings Desk, Feed planner, Carousel template, Competitor sheets, Josh Cellars vs US wine chart, Competitor analysis tools.
- Tip 05: every job filled from the résumé on the site.
- My Marketing Advantage, Psychology: placeholders for the Big 5 and DISC links.
- To undo: revert this branch's pull request.

## 2026-12-28: Tips lead, symbols support (branch claude/tips-bolder)
- Tips screen: tip names are larger and bolder in plum, with bigger dots. The six symbols under the waterline are about a quarter smaller and softer; they return to full size in the dive.
- Menu: the brain symbol replaces the dot beside "Hannah Jackson".
- My Marketing Advantage intro: the "Hannah Jackson" heading is gone (the name is in the menu and on the home page).
- The "In brief: how I think" note no longer shows in the corner. The six-card page with the same title stays.
- Fixed: the name overlapped the menu on laptops narrower than about 1420 px. The grey band at the bottom of the phone view is now blush.
- KEEP: the glass prism (assets/video/prism_unfold.mp4, prism_loop.mp4). Since the one-screen My Marketing Advantage it isn't reached from the main path. Hannah wants it kept; its new place is to be decided.
- To undo: revert this branch's pull request.

## 2026-12-28: Project pages, connected layers, softer glide (branch claude/project-pages-connections)
- View project: the panel slides to a project page; "All projects" (or Escape) slides back to the overview. Three layouts are built: path (default), spread and notes. Preview the others by adding ?layout=spread or ?layout=notes to the address.
- Project page (Hannah's pick, layout "path"): larger image, a result line under the title, labels Question/Goal, Method, Findings, My role, the 3D symbols of the lenses used, and Next project. The panel widens while a project is open.
- Shug's research text and Uber's question and method are drafted from Hannah's files and still need her OK. Lens choices per project are Claude's drafts.
- Connections: one style of rose-gold line everywhere. Every point joins its row and at least one true partner in the row above. Pointing at one lights all of its real connections.
- Beneath a tip: lines run from the tip's name to its four symbols, and between the symbols.
- Go deeper: one view with three even layers. Symbols sit right under the surface, the seven core skills in the middle, and the four foundations on the edges of the bottom tip. This replaces the two separate core and foundations screens.
- Every camera move now starts and stops slowly, with less zoom and fewer bubbles.
- The bracketed "[Add a one-line example]" lines under the core skills are hidden until they have real text.
- To undo: revert this branch's pull request.

## 2026-12-28: One-screen My Marketing Advantage, six cards, mauve + plum
- Nav bar: light frosted cream with plum text, "Hannah Jackson" wordmark on the left (desktop), soft pill + blush dot for the current page, outlined Restart.
- Main buttons (Explore my portfolio, The advantage, See my work, View project) are dusty mauve #6B4F5A pills with a blush arrow circle; text uses plum #4A2C45.
- My Marketing Advantage is now one screen: all six lenses on the orbit with their question and name, popping in one by one with a gentle float; hover/tap a lens to read its line. Replaces the six lens screens + final screen (old code still in place, just not reached from "The advantage").
- The typing laptop is replaced by six cards ("In brief: how I think") that show all six questions at once, then continue to the iceberg after ~4.6s or a click. Old typing code kept as startDeskTyping.
- Lens icons recolored richer (saturation +45%, contrast +12%, brightness -5%), files overwritten in assets/canva (originals in git history).
## 2026-12-27: Name on the home page, matching lens names (Hannah approved the wording)
- Home: new line above the headline, "Hannah Jackson · Consumer insights & brand marketing".
- Observation & Insight lens description now matches the other five: "Noticing details, recognizing patterns, and paying attention to the little things that can reveal something bigger." (was the first-person quote "I'm naturally attentive to what's happening around me. I notice details, recognize patterns, and pay attention to the little things that can reveal something bigger.")
- "Intuition & Observation" beneath the tips is now "Observation & Insight" everywhere.

## 2026-12-27: One smooth dive, with the lens symbols under the surface (branch claude/hide-iceberg-base)
- Tips screen: only the ice right below the waterline shows, and deeper ice fades into the water. The six lens symbols float there with their names. "The core" and "Foundations" appear only in Go deeper.
- Beneath the surface: the panel lifts away, the water rises, and the four symbols behind that tip swim up into one row on a rose-gold thread. Each has its laptop-note question and description.
- Removed from the dive: title box, close button, side arrows, dashed roots, Skip, "Back to the tip". Two buttons replace them: Back to (tip) and Next (tip). The side list stays.
- Warmer water: blush and lilac instead of grey-blue.
- "Under the surface" in the side list dives straight in. The repeated button inside the panel is hidden.
- To undo: revert this branch's pull request.

## 2026-12-27: Quieter iceberg + spotlight project cards
- When a tip's panel is open, the iceberg scene behind it blurs and fades so the work is the focus.
- The bottom row of tip buttons is hidden on desktop (the left depth list already does this job).
- The panel is wider (up to 660 px) and sits closer to the center; "Go beneath the surface" sits centered under it.
- Project cards use the spotlight style: small label, serif title, italic note, up to 3 tags, a dark "View project" button that opens the details, and the work image on a blush arch. Experience and tool lists are unchanged.

## 2026-12-27: Fix, iceberg could open to a blank dark screen (branch claude/fix-iceberg-start)
- Caused by the new first look: if the browser's animation clock started behind, or the window was very short, the drawing stopped. The clock can no longer step backwards, and the camera resets itself if it ever gets a bad number.
- If the iceberg picture fails to load, it tries again up to 3 times. The screen behind it is now cream, not dark brown.

## 2026-12-27: Calmer iceberg, first look, and color balance (branch claude/calmer-iceberg, live)
- One set of controls on the iceberg: the side list, Back, "Go beneath the surface" and "Skip the iceberg" (now a plain link). Hidden: Gallery corner button, hand-drawn down arrow, "In brief" tab, and the bottom tabs when the side list is showing. Phones keep the tabs because the side list doesn't fit.
- First look: the whole iceberg appears with "What you see is the work. What's beneath is how I think." (Claude's wording), the five tips light up one at a time, then "Choose a tip to explore". The panel no longer opens by itself.
- Choosing a tip slides the iceberg left with the panel beside it. Closing the panel (x or Escape) brings back the whole iceberg.
- Colors: plain cream backgrounds, background streaks at about a third of their old strength, navy for headings and body text, flat burgundy menu bar and main buttons, rose for thin lines. Laptop, 3D icons and lens colors unchanged.
- Fix: the "continue" arrow from the last dive no longer lingers on the core skills screen.
- The old "Dive beneath the surface of each iceberg tip..." line is hidden, not deleted.
- To undo everything: revert pull request 68 on GitHub. To undo colors only: remove the color rules in the last style block of index.html.

## 2026-12-27: Josh Cellars card cover
- Josh Cellars card image = Hannah's growth slide (250M+, $2.3M, meme collage, sales graph).
- Source line on the cover moved in to line up with 250M+.
- Josh card copy (Hannah OK'd): tag Research proposal, group of 4 note, question, method, findings, role "I designed the entire research proposal." Link = full proposal deck PDF (original deck, without the new cover slide), assets/work/josh-cellars-research-proposal.pdf.
- Cards can now set their own link (`link`, `linkText`).

## 2026-12-27: Fix scrolling on the iceberg tips
- The invisible spin-doorway screen stayed on top after the spin ended (its display:flex overrode the hidden attribute), so it caught every scroll and click. It now gets display:none when hidden and ignores the pointer unless it is showing.

## 2026-12-27: First images on project cards (Hannah's picks)
- Card images supported (`img` on a card). Images in assets/work/.
- Uber: slide 9. Shug's research: slide 5. Shug's strategy: slide 18. Belle Table: presentation page 4 (O7). SMU Style: both sticker pages, note at the bottom cropped out. Hoops and High-Fives: June 14th flyer (B1, Claude's pick).
- New Tip 04 card "HP Men's Basketball" (tag "Graphic design", Claude's wording) with Hannah's Step Brothers-style graphic.
- Josh Cellars image still open (waiting on the new growth slide).

## 2026-12-27: Soft skills list removed (branch claude/remove-soft-skills)
- Let's connect: removed the "Soft skills" heading and its 13 tags (Hannah's request). The seven core skills beneath the iceberg already cover them.
- Removed list, in case you want it back: Cultural awareness, Adaptability, Communication, Active listening, Empathy, Problem solving, Confidence, Resilience, Interpersonal skills, Curiosity, Patience, Creative thinking, Group collaboration.

## 2026-12-28: Approved changes from Hannah's filled-in content (items 1-5, 7, 10)
- Tip 03: title "AI as a Creative & Strategic Advantage"; opening line and short description "Bringing creative visions to life faster, while making more room for the thinking that matters."; This portfolio website moved to the top as the "Main example" card. Short label stays "Applied AI".
- Tip 04 opening line: "The best digital content connects..." (Hannah added "digital").
- Tip 05 opening line: "The strongest customer relationships are built by anticipating needs, adapting to individuals, and making every interaction count."
- The core: 7 skills (Empathy added, linked to Human Behavior and French foundations; Adaptability renamed "Adaptability & Versatility"); "Seven skills that carry across every project."; desktop row spacing and phone two-column layout updated, phone foundations moved down to fit.
- "Shugs" renamed "Shug's Bagels" everywhere.
- Uber card note "Group project of 3 · October 2025"; Belle Table tag "Localization · FREN 4391 · group of 3".
- Foundations panels: links to the Sleep & stress survey (Human Behavior), Internship video (French), AI Piano Teacher survey (AI). Results links still to add.

## 2026-12-28: Social & Content opening line
- Tip 04 details panel opening line is now Hannah's: "The best content connects what consumers care about with what makes a brand worth noticing, through thoughtful storytelling and visual identity." (was "Turning ideas and brand strategy into audience-facing work."). The tip's short description on the iceberg is unchanged.

## 2026-12-27: Canva design skill on the skills page
- Overview of my skills, Creativity & Strategic Thinking: first placeholder replaced with "Graphic design and photo editing (advanced Canva: changing backgrounds, removing elements)" (Hannah's own description).

## 2026-12-26 — Spin sparkles for 1 second, then the info cards (branch claude/project-thread-50un9a)
- The doorway clip now stops 1 second after the iceberg finishes spinning (2.4s total instead of 5.6s), then fades straight into the info cards.
## 2026-12-25 — Spinning iceberg doorway, softer laptop, sidebar labels (branch claude/project-thread-50un9a)
- After the laptop page, the full glass iceberg now spins once on its own screen (assets/video/iceberg_spin.mp4, ~300 KB), then fades into the tip of the iceberg. Tap to skip. Skipped for reduced-motion users. Only on the laptop → iceberg path, not when jumping in from the nav.
- The details panel now pops up 0.25s after the spin ends (it used to wait 1.3s after the iceberg opened).
- Laptop re-rendered with softer light and less mirror-like metal so it no longer looks like it's glowing. Same camera, so the note and key highlights still line up.
- Sidebar (depth gauge) labels: "The dive" → "Under the surface", "Core skills" → "The core".
- Fix: the "In brief" note now also folds into its tab when you arrive from the laptop page.
## 2026-12-25 — Iceberg refinements: drawer, lens cards, depth gauge, core skills, phone (branch claude/project-thread-50un9a)
- Details now slide in as a side drawer on desktop, so the iceberg stays visible. The intro line moved below the iceberg so it no longer covers the tip 01 label.
- The "In brief" sticky note folds into a tab on the right edge after ~2.6s on the iceberg, so it no longer covers the drawer's close (×) or tip 05. Tap the tab (or the open note) to show/hide it.
- Dive cards wear their lens colour, stamp name and lens art (same as the note's stamps). Card titles are unchanged.
- New depth gauge on the left (desktop ≥1100px): 5 tips, waterline, the dive, core skills, foundations. Each stop is clickable. Hidden during the dive so it doesn't cover the cards.
- Order beneath the surface is now: core skills (6, labelled "Core skills") in the middle, then the four foundations last at the bottom. Lens points link to a core skill, core skills link down to their foundations. Foundation panels open from the bottom level.
- Phone: nav folds into a ☰ menu, dive cards stack full width, skills/foundations use two columns, Skip button hides during the dive and the depths.
## 2026-12-25 — Laptop is now a true 3D render (branch laptop-3d)
- The CSS-drawn laptop on the typing page is replaced by a Blender render: rose-gold metal body, pearl-glass keys, dark bezel and a soft floor shadow (assets/desk/laptop3d.webp, ~70 KB).
- The camera looks straight at the screen, so the "In brief" note still sits exactly on it.
- Key presses now light up the matching key on the render, including Shift for capitals. Key outlines were measured from the 3D scene.
- The old CSS keyboard is still in the page but hidden, so nothing else changed in the typing logic.
## 2026-12-24 — New lens tagline (branch tagline)
- "Six perspectives. One approach to marketing" is now "Six angles. One clear picture." (Hannah picked option 2.)
## 2026-12-24 — Glass prism: no more glitching (branch prism-glitch)
- The page used to fall back to the old drawn prism for a frame whenever a video was seeking or buffering (on entering the lens and at the unfold-to-loop switch), which showed up as flashes.
- Now it decides video vs drawn prism once per showing, keeps the last good video frame instead of flashing, and holds the unfold's final frame until the loop is actually playing.
## 2026-12-24 — Sharper glass prism (branch sharp-prism2)
- Re-rendered the prism at 720px (was 540px) with cleaner noise removal and no extra sharpening, so the glass is crisp instead of grainy.
- Videos encoded at higher quality (unfold 1.0 MB, loop 3.6 MB; loop is now a 6.3s seamless cycle). URLs carry ?v=2 so browsers fetch the new files.
## 2026-12-24 — Before-the-iceberg polish (branch lens-polish)
- Final lens: prism smaller and higher so it doesn't compete with the label and title.
- Lens counter "01 / 07" removed; lens animation moved down 30px so floating icons clear "Six perspectives. One approach to marketing".
- "See my work" now uses the burgundy glass button style; Restart button sits fully inside the nav bar.
- Home: subtle rose-gold sparkles twinkle along the orbit.
- Keyboard recap: first line "Where are there opportunities to provide value?"; natural typing rhythm (varied key timing, pauses after words and punctuation, the odd hesitation); cursor stays solid while typing and blinks when idle; pearl glass keys with a visible press; glossier rose-gold laptop with screen reflections.
## 2026-12-24 — Home blurb line break, 1-second pour (branch home-line-pour)
- Home blurb: "...They're in the gaps." on line one, "That's where I find them." on its own line.
- Rosé now fills in 1 second (sound matches).
## 2026-12-24 — Lens questions as titles, favicon (branch swap-labels-favicon)
- My Marketing Advantage lenses: the question is now the big title (e.g. "Who are we reaching?") and the lens name is the small label above it. The final lens keeps its title.
- Home blurb now ends "That's where I find them." (was "That's where I look.")
- Rosé pours faster: 1.7s instead of 2.6s (sound shortened to match).
- "Skip to the end" moved below the "My Marketing Advantage" label so they no longer overlap.
- Tab icon (favicon): the puzzle brain. favicon.ico, favicon.png, apple-touch-icon.png.
## 2026-12-24 — Glass prism (branch glass-prism)
- The final-lens prism is now the 3D-rendered rose glass figurine: it unfolds, sways, tilts, its beads travel the rings and glass shards drift off, same as the drawn version.
- Played from two videos in assets/video/ (unfold 0.34 MB, seamless loop 2.4 MB). Each frame packs colour + transparency; WebGL joins them so the glass is see-through on any background (built to work in Safari, but not yet tested there). Videos start loading 1.5s after the page loads.
- Falls back to the old drawn prism if WebGL or video isn't available.
## 2026-12-24 — Home: fields line removed (branch home-no-fields)
- Removed "Psychology · Business · French · Technology" under the home headline (CSS left in place, unused). Blurb lines now balance so "look." no longer sits alone.
## 2026-12-24 — Keyboard recap wording (branch brand-connect)
- Psychology question on the laptop typing recap: "What makes people connect?" → "What makes people connect to a brand?"
## 2026-12-24 — Global Perspective art: new props + rosé pour (branch globe-props)
- Removed the French ribbon and Eiffel Tower from the globe art (assets/canva/culture.webp).
- Added four 3D props in the site's glass/rose-gold look: handbag + perfume (left), wine glass + macarons (right). New files assets/canva/cul_*.webp.
- Sequence on the Global Perspective lens: the plane flies round the globe, the four props pop in with soft chimes, then the empty glass fills with rosé (a falling stream, no bottle) with a pouring sound.
- When the globe is not the focused lens, the props show settled (glass full).
## 2026-12-24 — Intro title wording, "tap to read more" stays on lens 1, nav font (branch title-hint-nav)
- Intro title: "Interconnected Knowledge Is" (Interconnected keeps the burgundy italic + connecting dots) over "Powerful in Marketing".
- "tap to read more" now stays under the first lens until it's tapped; on the other lenses it shows, then fades.
- Nav text matches the main buttons: Jost regular, 12px, wide letter spacing, cream.
## 2026-12-24 — Burgundy glass nav, button rim, earlier dots, bolder "…" (branch glass-nav-dots)
- Nav bar is now sheer burgundy glass (B2 style) with a rose-gold metal hairline and cream text.
- Main buttons keep the B2 burgundy glass with B1's thinner rose-gold rim.
- Intro: the three dots appear as soon as the "Interconnected / Knowledge Is Power in Marketing" title has settled (~1.2s), then the line draws.
- Lens "…" is bigger and its sweep and pulse are bolder (dots lift, grow and glow rose gold).
## 2026-12-24 — Intro title C4+C3, frosted cream nav, burgundy metallic glass main buttons (branch intro-title-nav-glass)
- Intro title is now two lines: "Interconnected" (burgundy italic, a little larger) over "Knowledge Is Power in Marketing". After the intro text and button settle, three rose-gold dots pop in under "Interconnected" and a shimmering rose-gold line draws through them. Code: #lens .lt .ic (CSS block at the end of the last style tag).
- Nav bar is frosted cream glass with navy text and a rose-gold hairline (was solid rose).
- Main buttons (Explore my portfolio, The advantage) are sheer burgundy glass with a rose-gold metal sheen and cream text (option B2; were solid navy).
## 2026-12-24 — Lens tap cue + description on tap (branch tap-cue)
- Each lens line ends in "…" that shimmers once in rose gold with a soft glow, then the dots pulse gently. Tapping the line or the dots shows the description box (fades up); it's hidden until then.
- "tap to read more" (typewriter italic) shows under the first lens only, once per visit, then fades.
- Code: #cue / #tapHint markup in #label, tapCue() + toggleBlurb() next to the #label click handler, CSS block "tap cue + description on tap" at the end of the last style tag.
## 2026-12-24 — Home blurb (branch home-blurb)
- Home blurb is now "The best insights aren't in one place. They're in the gaps. That's where I look." (was "Curiosity, strategy, and creativity shape the way I see the world of marketing.")
## 2026-12-24 — Home page: smaller, higher orbit and a big headline (branch home-orbit)
- The orbit ring and its elements are smaller, flatter and sit higher on the home page; they ease back to full size when "Explore my portfolio" is clicked. Code: resize() (hrx/hry/hcy/hsc) and drawIntro() (homeK blend).
- Headline is now "Marketing Seen Differently" (no comma), much larger, sitting just below the middle of the page, with "Psychology · Business · French · Technology" underneath it.
## 2026-12-24 — Observation constellation reveal, question labels, new intro title (branch obs-constellation)
- AI & Technology to Observation & Insight: after the robot hand-off, stars trace a magnifying glass, it pops into the real magnifier with a glow (pop sound), then a constellation forms inside the lens with a twinkle sound and keeps flickering. Arriving at this lens another way shows the magnifier with its lens constellation fading in. Code: the "Observation & Insight: constellation reveal" block at the end of the main script (OB_POP = pop time).
- Lens labels are now questions: WHERE'S THE VALUE? · WHY DO PEOPLE CARE? · WHO ARE WE REACHING? · WHAT IF? · WHAT'S POSSIBLE? · WHAT'S BEEN MISSED? · THE FULL PICTURE.
- Intro title: "Interconnected Knowledge Is Power in Marketing".
## 2026-12-23 — Copy: My Marketing Advantage, lighter intro, robot claps right away (branch copy-advantage-intro)
- Top nav: "6 Perspectives" renamed "My Marketing Advantage".
- Intro page: the six-lenses paragraph removed (old text saved in the site copy doc, marked OLD).
- Home headline: "Marketing, Seen Differently". Home button: "Explore my portfolio". Intro button: "The advantage". Lens-page corner label: "My Marketing Advantage". Lens 6 name: "Observation & Insight".
- Intro page layout D1: editorial split (large little me left, text left-aligned right) with the six lens icons under the subjects line; stacks centered on phones.
- Final lens italic line: "Six angles. One clearer view of the consumer."
- Final lens title: "Where It All Comes Together" is now "Diverse Knowledge Creates a Marketing Advantage".
- AI & Technology to the next lens: the robot's first clap now lands about 0.15s after the click (timeline starts at SEQ0=.8, hands already rising).
## 2026-12-23 — Glass iceberg 3A (branch glass-iceberg-3a)
- Iceberg page art (assets/canva/sea_ice.webp) replaced with the sharper 3A glass render (blush-to-blue carved glass, Blender/Cycles), fitted to the old silhouette and waterline, faint waterline across the glass, slight rose tint below the surface. Old file is in git history.
- Let's connect background (iceberg_full.webp) is a different drawing and is unchanged.
## 2026-12-23 — Iceberg pages: warm-and-icy glass hybrid (branch iceberg-hybrid-glass)
- Water: warm cream sky, warm blush at the surface easing into a slightly warm icy lavender below; white light beams and sparkles; icy + blush watercolor streaks at 80%.
- Roots to the dive cards: ice blue-silver with white glints.
- Details panel and all buttons (Open details, Back to the tip, Want to know more, Skip the iceberg): warm frosted glass, rose-gold rim, pink glass pills.
- Underwater dive cards: icy frosted glass with a blue-lavender rim and a faint rose-gold outer ring.
- Waterline streak unchanged (pink).

## 2026-12-23 — Home speed, quieter intro swoosh, big headline, song fade, typing pace (branch home-intro-typing-pace)
- Home: the seven orbit elements now all arrive within ~1 second.
- Intro: little me's entrance swooshes play at 10% of their old volume.
- Intro: "The Power of Interconnected Knowledge in Marketing" is much larger (up to 84px, two lines on laptops) as the page's main focus.
- Global Perspective song: smooth ~0.55s fade that ends at 1.3s instead of a quick drop.
- Laptop note: each line types in about 0.35s + 0.17s per word, then a slightly longer pause after each stamp (0.38s).

## 2026-12-23 — Lens swap, glassy stamps, little me spin (branch lens-swap-stamps-spin)
- 6 Perspectives order is now Business, Psychology, Global, Creativity & Curiosity, AI & Technology, Observation; the robot now brings in the magnifying glass. Intro sentence, sticky-note rows and trail colours follow the new order.
- Little me no longer bounces/laughs after the intro spin (calm idle instead).
- Stamps: smaller note text so the stamps stay inside the note; stamps are now translucent glass pills.
- Little me spins once (no sound) each time Let's connect opens; off for reduced-motion.
- TODO (Hannah): refine the Skip the iceberg recap animation later.

## 2026-12-23 — Global Perspective song shortened (branch global-song-short)
- Piano + strings now plays ~1.3s on the Global Perspective lens (quick fade in, fade out starting at 1.15s).

## 2026-12-23 — Typing font + Global Perspective music (branch font-and-global-sound)
- Typed questions in the laptop/sticky note now use IBM Plex Mono italic (font option 5); font link updated.
- Global Perspective & French lens plays assets/sounds/global-piano-strings.mp3 (original synthesized piano + strings, option 8) at 35% with fade in/out; stops when leaving the lens or the page, and respects Sound off.

## 2026-12-23 — Glass prism + pill stamps (branch prism-glass-stamps)
- Prism (Where It All Comes Together) restyled as frosted pearl glass: translucent blush facets, rose-gold edges, glass beads, rose-gold rings, softer bloom (option A).
- Laptop/sticky-note stamps: solid lens-color pill with a rose-gold ring (style 5); stamp color passed as --c. Jost 600 weight added to the font link.
## 2026-12-23 — Intro page order (branch intro-name-above-me)
- Intro after the zoom-out now reads: Hannah Jackson, little me, "The Power of Interconnected Knowledge in Marketing" (largest), line, Psychology · Business · French · Technology. Replaces "The way I see the world of marketing." Intro paragraph and button unchanged below.
## 2026-12-23 — Skip the iceberg (branch skip-iceberg, built on speed-me-note)
- "Skip the iceberg →" button (bottom left) through the whole iceberg and beneath the surface. It plays a ~9s recap: the five tips (number, short name, existing one-line description) rise in, a waterline draws, the four foundations appear below, then it continues to the "There's still more below the surface" screen. A Continue button jumps ahead. The sticky note is dismissed when skipping.

## 2026-12-23 — Faster typing/rip, little me placement, sticky note (branch speed-me-note)
- Laptop typing faster (tick 13ms, shorter pauses/stamp waits); note rip 520ms and fly-to-corner 1000ms.
- Little me no longer pops up on iceberg tip 01; she appears on the intro and small to the left of the "Let's connect" heading.
- Sticky note now leaves for good once the visitor moves on from the Professional Experience dive (tip 05).

## 2026-12-23 — Hourglass little me (branch little-me-hourglass)
- New sprite assets/canva/me_new4.webp: from me_new3, shoulders/chest and hips 7% wider (option B), face and waist unchanged. me_new3 kept for rollback.

## 2026-12-23 — Slimmer little me (branch little-me-slimmer)
- New sprite assets/canva/me_new3.webp: body at 90% width, face/head unchanged (narrowing eases in from the chin to the shoulders). Hannah picked option B. me_new2.webp kept for rollback.

## 2026-12-23 — AI & Technology moved before Creativity (branch tech-before-creativity)
- 6 Perspectives order is now Business, Psychology, Global Perspective & French, Observation & Monitoring, AI & Technology, Creativity & Curiosity (home orbit follows).
- Robot sequence now summons the lightbulb (arrives unlit, lights once centered) instead of the globe; indices come from TI/NI instead of hard-coded 2/3.
- Intro paragraph phrases reordered to match (no new words). Convergence trail colors reordered.

## 2026-12-23 — Shorter little me (branch little-me-shorter)
- Little me drawn 12% shorter everywhere (ME_K=.88 in drawMe), scaled toward her feet so she still stands on her shadow. Proportions unchanged.

## 2026-12-23 — Faster home entrance + faster laptop start (branch home-1-5s)
- All seven orbit elements now finish appearing in 1.5 seconds (was about 2.5s). Home text now fades in between the first and second element arriving (timed to the animation itself, not page load).
- Laptop page: the laptop slides in in 0.8s (was 1.5s) and typing starts after about 0.85s (was 1.7s); the page fades in in 0.5s (was 0.9s).

## 2026-12-23 — New cartoon me + faster home (branch new-little-me)
- Hannah's new illustration (white scalloped blouse, flared jeans, brown loafers) replaces little me everywhere. Background cut out in code; saved as assets/canva/me_new.webp. One image is used for every pose. The old me_stand/back/voila/wave files are kept for rollback, and the drawn-on smile is switched off for the new face.
- Home page: the orbit elements appear faster (about 2.5s for all seven instead of about 3.9s), and the text fades in at 1.4s instead of 2.2s.

## 2026-12-23 — Faster robot hand-off (branch robot-faster)
- AI → Global Perspective: the part where the robot's lens dissolves and the new lens rebuilds now takes 2.6s instead of 3.65s (about 30% faster). Earlier steps unchanged. Old timing: dis1 6.6, ref0 7.05, ref1 8.55, end 9.1.

## 2026-12-23 — Laptop note: "In brief: how I think" with stamps (branch case-file-note; title changed to "In brief: how I think")
- Note title (and laptop window bar) "Recap: the six lenses." → "In brief: how I think".
- New questions, in order: Business / Psychology / Culture / Curiosity / Technology / Creativity. After each question is typed, a straight ink stamp with its subject thunks down; the stamps line up in one column. Each subject has its own palette color.
- Typing about 40% faster. Stamps also show on the note stuck to the iceberg page.
- Old lines were "1. Strategic lens: What creates value?" ... "6. Creative lens: What if we looked at it differently?" (restore from commit f542612 if wanted).

## 2026-12-23 — Lightbulb switches on (branch bulb-light-up)
- Creativity & Curiosity lens: the bulb now arrives unlit (new assets/canva/bulb_off.webp: clear, see-through glass with no glow, made in code from bulb.webp), waits until it has settled in the center, then switches on once, smoothly (no flicker), with the rose rays.
- Sound: one warm swell with a gentle bell chord as it lights (replaces the old 3-note chime on this lens).

## 2026-12-23 — Home tweaks (branch home-orbit-intro)
- "Technology" added after "Psychology · Business · French" on the home page and intro page.
- The Business, Marketing & Analytics element (briefcase) now circles on the home orbit too, so all seven elements orbit.

## 2026-12-22 (4:30pm CT) — New home: looping orbit + little-me reveal (branch home-orbit-intro)
- Home page: iceberg removed. The six illustrated elements now appear one at a time, float onto a thin orbit ring and keep circling forever (gentle bob and tilt). No little me on home.
- Home copy from Hannah's brief: "Psychology · Business · French" / "A different way of seeing marketing." / "Curiosity, strategy, and creativity shape the way I see the world of marketing." / "Explore my perspective →". Résumé and LinkedIn links kept.
- Clicking the CTA: the same orbit keeps running (no restart), little me appears in the center, spins, chime on landing, then the existing zoom-out and orbit fade.
- Intro text replaced with the brief's copy: Hannah Jackson / Psychology · Business · French / "The way I see the world of marketing." / six-lenses paragraph. Old text was "Marketing through multiple lenses" + "Strategic · Human · Innovative · Cultural · Perceptive · Creative" + the "I approach marketing through six lenses..." paragraph (restore from commit cc4dbda if wanted).
- The six lenses button and everything after it unchanged. Reduced-motion visitors get a still orbit.

## 2026-12-22 — Rounded corners everywhere (branch rounded-corners)
- Cards and panels 14px, gallery tiles 12px, all buttons 10px, chips and small boxes 8px. Rose-gold hairline buttons redrawn as rounded rings (border-image can't round). Sticky note, laptop and full-width bars unchanged.

## 2026-12-22 — Fix recap sticky note showing on Home (branch fix-sticky-note)
- The "Recap: the six lenses" note could reappear over Home after visiting the gallery. It now only shows on the iceberg pages.

## 2026-12-22 (7:20am CT) — Final Canva sync (branch canva-final-sync)
- Canva's restyle of the iceberg, Beneath the surface, four foundations, Let's connect and gallery pages (soft pink/cream, new sea_ice.webp iceberg, new connect.webp art). Fonts kept as in Canva.
- Kept: real links, faint pulsing strings on Let's connect, chime when Little Me lands (tested 2.58s).
- Planned as the last Canva sync: from here Claude edits the site directly (Option B).

## 2026-12-22 (5:50am CT) — Sync Canva v3 style edits, round 2 (branch canva-sync-v3b)
- New editorial look from Canva: Cormorant Garamond + Jost fonts (kept exactly as in Canva, per Hannah; no Poppins swap), new lens art (biz, psych, tech, culture, perc), new bulb.webp and home_ice.webp, softer intro (Little Me now lands in a "happy" pose instead of the foot pop), single soft chime.
- Kept: real résumé/email/LinkedIn links, faint pulsing strings on Let's connect.
- Intro chime re-timed: Canva plays it at 2.95s; the landing is at about 2.56s, so it now fires from the animation when the spin ends (tested: 2.58s).

## 2026-12-22 — Sync Canva v3 style-edits page (branch canva-sync-v3)
- Source: ibex-dsf6z6.my.canva.site/hannah-jackson-portfolio-v3-style-edits.
- New from Canva: smarter back/forward buttons between Gallery and Go deeper ("Let's connect →" when you came from Go deeper), faster "..." on the end screen, lens label waits for the magnifying-glass hand-off.
- Kept: Poppins (except the Allura end-screen line), real links, faint pulsing strings on Let's connect, intro ding on the foot pop.

## 2026-12-22 — Match the latest published Canva site (branch canva-sync-dec22)
- Copied Hannah's newest Canva code: single "Tip of the Iceberg & Beneath the Surface" nav item, home sparkles, new end screen (typed "There's still more below the surface... if you're interested" with pulsing Let's Connect button), Observation & Monitoring lens with magnifying glass, emoji creativity lens, new soft About clicks, faster intro, bubble sound on dive, rounded panels, updated perc.webp and iceberg_full.webp. Canva also fixed the SMU Style data bug.
- Kept: Poppins everywhere (Canva's Allura/DM Serif/Inter swapped), real résumé/email/LinkedIn links, faint pulsing strings on Let's connect.
- Intro foot-pop ding re-timed for Canva's faster intro: top note now lands about 1.8s in, on the foot pop.
- End-screen line ("There's still more below the surface... if you're interested") keeps Canva's Allura script font and size, per Hannah. Only exception to the Poppins rule.

## 2026-12-21 — Fix empty Professional Experience pop-up (branch fix-experience-popup)
- The SMU Style card in the Social Media tip sat outside its list, which shifted the tip data so tip 05 had no content. Moved it back inside the Social Media projects. Same bug is in the Canva version.

## 2026-12-21 — Match the published Canva site (branch canva-sync-dec21)
- index.html replaced with Hannah's latest published Canva Code site (6 Perspectives, 5-tip iceberg, Beneath the surface, Go deeper, DM Serif Display + Inter fonts as in Canva). New images: perc, brain_mask, brain_edge, plane; updated culture and iceberg.
- Kept the real résumé, email and LinkedIn links in place of Canva's placeholders.
- Fonts: Poppins everywhere (Hannah: always Poppins, even when the Canva site uses other fonts).
- Removed all sounds Claude had added (strings + harp intro, crystal clicks, low-breath tip whoosh). Only the Canva site's own sounds remain.
- Let's connect page: the earlier pulsing strings play once at 6% volume when the page opens.
- Intro: the foot-pop ding is now triggered by the animation so its top note lands exactly when little Hannah pops her foot (Canva had it about half a second late).

## 2026-12-21 — Résumé PDF properties (branch fix-resume-metadata)
- Résumé PDF Title changed from "Scott Maddux" to "Hannah Jackson Résumé" and Author from "Fujitsu" to "Hannah Jackson" (template leftovers). Page content unchanged.

## 2026-12-20 — About box shows right away (branch blurb-always-open)
- On About me, the small box now appears with the title and italic line; no click needed.

## 2026-12-20 — Clicks at 18% (branch clicks-18-ascending)
- About me and iceberg tip clicks now play at 18% volume.
- About me clicks are ascending notes: each of the 5 areas has its own note, rising from area 1 to area 5.

## 2026-12-20 — Quieter clicks (branch quieter-clicks)
- About me clicks and iceberg tip clicks now play at half their previous volume.

## 2026-12-20 — Tweaks round (branch tweaks-dec20)
- Removed the labels above the iceberg tips.
- Home page text and iceberg made smaller so they take up less of the screen.
- Intro: strings + harp fades out just before the foot-pop, so they no longer overlap.
- Let's connect: the foot-pop plays the moment the button is clicked, not when the page opens.
- Menu: "My marketing iceberg" is now "Tip of the iceberg"; "Go deeper" is now "Beneath the surface".
- Sounds: About clicks are now a crystal shimmer (about-B); switching iceberg tips is now a low breath whoosh (tip-3).

## 2026-12-20 — Sound swap (branch sound-swap)
- Removed added sounds 2–5 (harp glissando unfold, swell to light, shimmering tremolo, building pulse) and their mp3 files.
- Restored the Canva site's original unfold (area 5) and rise sounds.
- Kept the strings + harp intro file and added back Canva's foot-pop sound before About me.
- "Let's connect" now plays the same foot-pop sound (replaces pulsing strings).
- About me: soft choir hum when you click between sections (Hannah's pick, about-5). Replaces the old click sounds, so the "Sound:" picker no longer changes anything.
- Iceberg: glass bell when you switch between tips, a different pitch per tip (Hannah's pick, iceberg-2).
- Pulled in Hannah's latest Canva edits (republished 2026-12-20): home page centered and sized to the screen, About centered, iceberg tips lined up evenly with a new iceberg image, tip pop-up bigger with little me beside it, a soft vignette when a tip is open, and updated little-me images. Poppins font and the chosen sounds are kept.

## 2026-12-19 (undo PR #4)
- Undid PR #4 (laptop fit, About centering, iceberg tip-hopping) at Hannah's request; site is back to the PR #3 version. The undone work stays on branch fit-and-hop.

## 2026-12-19 (canva-site: Poppins)
- All fonts changed to Poppins (was DM Serif Display headings + Inter body). Sounds unlock on first click for Safari/iPhone.

## 2026-12-19 (canva-site: Hannah's chosen sounds)
- Added 6 sound files in assets/sounds/ and hooked them in: About intro = strings + harp; paper sculpture unfold = harp glissando; "See my work" (arriving at iceberg) = swell to light; opening a bottom portfolio = shimmering tremolo; coming back up = building pulse; Let's connect page = pulsing strings (fades after 3.5s).
- Step-between-areas and dive sounds unchanged (still the original code sounds) until Hannah picks.
- All sounds respect the sound on/off button. Sound player is the first <script> in index.html (HJS).

## 2026-12-19 (branch canva-site: Hannah's Canva site)
- index.html is now Hannah's own site built in Canva Code (home, About animation with sound, iceberg, gallery, contact), copied from her published Canva site.
- Removed Canva-only scripts; images moved to assets/canva/; Resume, LinkedIn and email links now point to the real ones. Project links are still placeholders.
- Old pages (about.html, iceberg.html, etc.) are still in the repo but not linked. The Claude-built version lives on branch new-layout.
- Removed canva-test.html (Canva blocks embedding).

## 2026-12-19 (Hannah's site overview)
- Landing: headline "Hannah Jackson Marketing Portfolio 2027", subhead "Business, Psychology, Artificial Intelligence, and French. How do they converge?", CTA "Learn about me", Resume + LinkedIn as underlined text links on one line below.
- About animation order: Business, Psychology, Artificial Intelligence, Cultural Fluency, Creativity/Curiosity/Innovation & Strategic Thinking. Intro now swirls into the first area (Business chart). Area 5 line is a [LABEL].
- Iceberg: certifications + achievements go inside Work Experience; bottom of iceberg marked TBD; Gallery + Let's connect buttons in the corner.
- New gallery.html (placeholder grid) and connect.html (final page: Let's connect + View more of my work).

## 2026-12-19 (Iceberg page, round 1)
- Iceberg page rebuilt as a full-screen interactive scene. Above the water = marketing: 3 peaks (Work Experience, Marketing Projects, Personal Brand & Content; general picks from the Cox portfolio slides).
- Each peak connects to 2-3 lower points at different depths (labels for now). "Dive below the surface" zooms the camera down into the water; "Go deeper" continues; "Back to the surface" returns.
- 3 bottom points (Psychology, French, AI & Technology) open pop-up portfolios: summary, resume-style columns, project cards with links that open in a new tab (all fillers).
- Gentle moving water (waving waterline, soft light ripples, drifting particles). Same animation on phones (info card becomes a bottom sheet; swipe moves between peaks).
- Placeholder dive sound until Hannah picks one. Text and positions live in js/iceberg.js.

## 2026-12-19 (About animation, round 1)
- About page is now an interactive animation: 5 areas (Psychology, Business/Marketing/Analytics, Technology, Cultural Fluency, Creative Strategy) with center objects, floating icons, and the other 4 orbiting behind.
- 5-second intro on first visit only (everything swirls into the brain, with a code-made whoosh). Replay with about.html?intro=1.
- Click right side = next, left side = back; arrow buttons, swipe on phones, keyboard arrows. "See my work" appears 1s after the last area.
- Area 5 center is a code-drawn origami sculpture that folds from a flat sheet into a star.
- Blurbs are [BLURB] labels. Sound on/off button. New sound-test.html (not in nav) to compare 4 whoosh options.
- Settings (intro length, sound, speeds) are at the top of js/about.js.
- Why: Hannah's About-me animation spec; first round for her feedback.

## 2026-12-19 (new layout)
- Homepage is now a focused landing page: headline, subhead, "CTA button" (goes to About), Resume, LinkedIn.
- New iceberg.html (Work in the nav): Hannah's iceberg image with clickable points, outline panels with [LABELS], and the animation directions in code comments. Old homepage sections are in Git history if needed.
- Contact in the nav now opens an email. Added footer-at-bottom fix.
- Why: Hannah's new site layout (landing -> About animation -> iceberg).

## 2026-12-19
- Added resume PDF (no phone number) and real email + LinkedIn links on every page.
- Updated About: GPA 3.86, full tools list, certifications, languages, interests (from updated resume).
- Journey timeline: added Runway (Growth Intern), SMU Style Digital Media Coordinator, Hoops and High-Fives dates.
- Why: Day 2 of the build plan, plus facts from the new resume.
- Replaced all drafted copy with [LABELS] that describe what goes in each spot. Kept only real facts (resume, project names, dates).
- Why: Hannah wants to write her own copy instead of editing guesses.

## 2026-12-18
- Added version 1 starter kit: Home, Work, About, Journey, 3 case-study pages, and a case-study template.
- Why: get a working skeleton live fast, then fill in content and customize.
- Placeholders are in [square brackets]. Version 2 items are marked with `V2 SLOT` comments.
