/* ---- Instagram phones: "View the profile" on Theta, Runway and Hoops and High-Fives, plus standalone posts that look and swipe like Instagram ----
   (Hannah, 2026-12-30.) Recreations built from our own images, not live Instagram embeds.

   FILL IN HERE. Anything left '' or null shows as a soft placeholder, so nothing is made up.
   Each profile: handle, name, bio lines, link, stats (real numbers, with the date you copied them),
   avatar, stories (images), highlights ({name, cover, stories}), posts (newest first), reels.
   A post: imgs = every slide in order (more than one = swipe carousel), caption = the real caption,
   kind 'reel' shows a play icon, pin:1 pinned, collab = the other account's name, mine:1 = Hannah made it.
   Put new images in assets/work/<account>/ (webp, about 1080px wide).
   ready:1 turns a profile on. Theta and Hoops stay off until their real posts are in (coordinator's call, 2026-12-30; easy to turn back on). */
const S=(base,n)=>Array.from({length:n},(_,k)=>`assets/work/${base}-${k+1}.webp`);
const IG_PROFILES={
 theta:{
  handle:'thetasmu',      // from the profile link Hannah sent
  name:'Kappa Alpha Theta',
  bio:[],link:'',
  stats:{posts:null,followers:null,following:null},
  avatar:'',avatarText:'ΚΑΘ',
  stories:['',''],
  highlights:[{name:'',cover:'',stories:['','']},{name:'',cover:'',stories:['']},{name:'',cover:'',stories:['']},{name:'',cover:'',stories:['']},{name:'',cover:'',stories:['']}],
  posts:[
   /* the Poppi table photo is on the site already; confirm it was posted */
   {imgs:['assets/work/theta-poppi.webp',''],caption:'',alt:'Kappa Alpha Theta table on campus with rows of Poppi cans, Theta stickers and white Greek letters'},
   {imgs:['']},{imgs:['','']},{imgs:['']},{imgs:['']},{imgs:['']},{imgs:['','','']},{imgs:['']},{imgs:['']}
  ],
  reels:['','','','','','']
 },
 /* Runway: only the 9 posts in Hannah's screenshot. Profile details from that screenshot (Dec 30, 2026).
    Slides are cropped from her phone screenshots of each post (zip, 2026-12-30). Captions are the visible start of each one, ending in "more" like the app.
    Post 8 shows 5 of its 6 slides (the 6th wasn't in the zip). Posts 2 and 5 are club collabs (Hannah). alias = the older picture of that post used elsewhere on the site. */
 runway:{
  ready:1,
  handle:'runwaysmu',name:'Runway SMU',
  bio:['📌 Jobs & Internships for SMU students. Sign up 👇','Not directly affiliated with SMU'],link:'smu.joinrunway.io',
  stats:{posts:16,followers:373,following:'1,258'},statsNote:'as of Dec 30, 2026',
  avatar:'assets/work/runway/avatar.webp',
  stories:[],
  highlights:[{name:'🤝',cover:'assets/work/runway/hl-1.webp',stories:[]},{name:'tips',cover:'assets/work/runway/hl-2.webp',stories:[]}],
  posts:[
   {imgs:S('runway/p1',5),pin:1,date:'November 3',caption:'Your Summer 2027 internship search starts now. ⏳',more:1,alt:'The SMU Career Edit: Don’t wait until spring.'},
   {imgs:S('runway/p2',2),collab:true,date:'November 19',caption:'Sport Management majors, imagine spending next summer at NBC Sports headquarters, getting an inside look at the business behind the',more:1,alt:'The SMU Career Edit: Sport Management majors, your dream sports career starts here.'},
   {imgs:['assets/work/runway/p3-cover.webp'],video:'assets/work/runway/p3-reel.mp4',kind:'reel',alt:'pov: you landed your dream internship, sports edition'},
   {imgs:S('runway/p4',3),date:'November 18',caption:'Juniors, summer in Aspen or the Hamptons? 🏔️🌊',more:1,alias:'runway-hillstone.webp',alt:'The SMU Career Edit: Hillstone, Honor Bar and R+D Kitchen are all owned by the same company.'},
   {imgs:S('runway/p5',2),collab:true,date:'November 16',caption:'The dream NYC fashion internship exists, and it’s open right now. ✨',more:1,alias:'runway-retrofete.webp',alt:'The SMU Career Edit: Want to intern for Retrofête in NYC this summer?'},
   {imgs:S('runway/p6',7),date:'November 13',caption:'Everything’s bigger in Texas, even Wall Street. 🤠',more:1,alias:'runway-yall-street.webp',alt:'The SMU Career Edit: SMU, meet Y’all Street.'},
   {imgs:S('runway/p7',8),caption:'pov: it’s not doomscrolling if it’s your career\n\npilates barre, class, matcha at sadelle’s, at the',more:1,alias:'runway-pov.webp',alt:'pov: you can’t stop looking at runway'},
   {imgs:S('runway/p8',5),date:'November 9',caption:'That latte logo is a marketing decision. Swipe to see who makes it. ☕ ✨',more:1,alias:'runway-luxury-cafes.webp',alt:'The SMU Career Edit: Why is every luxury brand opening a café?'},
   {imgs:S('runway/p9',5),caption:'Finance recruiting doesn’t wait for spring 📉\n\nSix firms just opened Summer 2027 finance',more:1,alt:'The SMU Career Edit: Finance internships that just dropped.'}
  ],
  reels:[{cover:'assets/work/runway/p3-cover.webp',post:2}]
 },
 /* Hoops and High-Fives: profile details from Hannah's screenshot (Dec 30, 2026); she confirmed permission to show the people in these posts (2026-12-30).
    The account has 8 posts; these are the 6 in her zip, newest first. Captions copied from her screenshots. */
 hoops:{
  ready:1,
  handle:'hoopsandhigh5s',name:'Hoops and High-Fives',
  bio:['Dedicated to making every individual feel welcomed, empowered, and celebrated through basketball, connection, and community support. 🏀'],link:'www.hoopsandhigh5s.com',
  stats:{posts:8,followers:207,following:215},statsNote:'as of Dec 30, 2026',
  avatar:'assets/work/hoops/avatar.webp',
  stories:[],highlights:[],
  posts:[
   {imgs:['assets/work/hoops/event-day.webp'],kind:'reel',date:'June 15',caption:'Cheers and excitement filled Highland Park High School as our athletes arrived yesterday, ready to hit the court and be celebrated!',alt:'A Hoops and High-Fives athlete arriving at Highland Park High School, shaking hands'},
   {imgs:['assets/work/hoops/founders.webp'],date:'June 7',caption:'Our big event is only one week away!\n\nToday we are highlighting our founders. Zach and Graham became friends in middle school and now play basketball together on the Highland Park varsity team. They created Hoops and High 5s to support the special needs community, and are excited to kick off a new tradition next weekend! 💙🏀',alt:'The founders of Hoops and High-Fives at an event'},
   {imgs:['assets/work/hoops/sponsors.webp'],caption:'Hoops & High Fives would not be possible without our incredible sponsors! 💙\n\nWe are so grateful to have sponsors who share our vision and invest in creating a community where every participant feels valued and included.',more:1,alt:'Special thanks to our 2026 sponsors: Johnson, Meridian, ImageArb, Shooters HQ, La Boca, Balloons Everyday, Game On'},
   {imgs:['assets/work/hoops/patrick.webp'],caption:'Patrick is the ultimate HP Basketball fan, always bringing energy, encouragement, and joy to every game. His love for basketball has inspired @grahamgoodwin_ and @zachsjackson to create Hoops & High Fives. 🏀💙 They want to support Patrick the same way he supports them, so they created an event centered around inclusion, community, and the game he loves so much.\n\nHoops & High Fives brings together student athletes and the special needs community for a day of basketball, teamwork, social connection, and meaningful friendships. #HoopsAndHighFives #InclusionThroughSports #HPBasketball',alt:'Patrick in a Scots number 21 jersey holding a basketball in the Highland Park gym'},
   {imgs:['assets/work/hoops/logo-post.webp'],date:'May 18',caption:'The inaugural Hoops & High Fives event is happening June 14 at Highland Park High School! Follow us and visit the website link in our bio to learn more, get involved, and stay updated.\n\nHoops & High Fives is dedicated to creating opportunities for the special needs community to participate in and enjoy sports in a supportive, uplifting environment! 💙💛',alt:'Hoops and High Fives Inclusion Invitational logo'}
  ],
  reels:[{cover:'assets/work/hoops/event-day.webp',post:0}]
 }
};

(()=>{
const css=`
#igp *{box-sizing:border-box;margin:0}
#igp button{font-family:inherit}
#igp{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(40,24,30,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}
#igp.open{opacity:1;visibility:visible}
#igp .igX{position:absolute;top:14px;right:18px;font-size:30px;line-height:1;color:#f6f1e8;background:none;border:0;cursor:pointer;padding:8px 12px}
#igp .igHint{position:absolute;bottom:14px;left:0;right:0;text-align:center;color:rgba(246,241,232,.75);font:400 13px/1.4 'Crimson Pro',serif;letter-spacing:.06em;pointer-events:none}
#igp .ph{position:relative;height:min(820px,calc(100vh - 80px));aspect-ratio:9/19.3;border-radius:52px;background:#111;padding:11px;box-shadow:0 0 0 2px #3a3a3c,0 40px 90px rgba(0,0,0,.55);transform:translateY(24px) scale(.96);transition:transform .45s cubic-bezier(.2,.8,.2,1)}
#igp.open .ph{transform:none}
#igp .scr{position:relative;width:100%;height:100%;border-radius:42px;overflow:hidden;background:#fff;color:#000;font:14px/1.35 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
#igp .isl{position:absolute;top:10px;left:50%;transform:translateX(-50%);width:31%;height:30px;border-radius:20px;background:#000;z-index:30}
#igp .sb{height:48px;display:flex;align-items:center;justify-content:space-between;padding:6px 30px 0;font-weight:600;font-size:15px;position:relative;z-index:5;background:#fff}
#igp .sb i{display:flex;gap:5px;align-items:center}
#igp .view{position:absolute;inset:48px 0 0;display:flex;flex-direction:column;background:#fff;transition:transform .32s cubic-bezier(.2,.8,.2,1)}
#igp .feed{transform:translateX(100%);z-index:6}
#igp .feed.on{transform:none}
#igp .top{display:flex;align-items:center;gap:12px;height:44px;padding:0 14px;flex:none;border-bottom:.5px solid transparent}
#igp .top b{font-size:18px;font-weight:700;flex:1;display:flex;align-items:center;gap:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#igp .feed .top b{font-size:16px;flex-direction:column;align-items:center;gap:0;line-height:1.15}
#igp .feed .top b small{font-size:12px;color:#737373;font-weight:400}
#igp .ib{background:none;border:0;padding:4px;cursor:pointer;color:#000;display:flex}
#igp .body{flex:1;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}
#igp .body::-webkit-scrollbar{display:none}
#igp .hd{display:flex;align-items:center;gap:22px;padding:8px 16px 10px}
#igp .av{flex:none;width:86px;height:86px;border-radius:50%;padding:3px;background:#dbdbdb;cursor:pointer;border:0}
#igp .av.ring{background:conic-gradient(from 200deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75)}
#igp .av.seen{background:#dbdbdb}
#igp .av span,#igp .hl em span{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;border:3px solid #fff;background:#f3ece4 center/cover;color:#713B4B;font:600 21px/1 Georgia,serif;letter-spacing:1px}
#igp .st{flex:1;display:flex;justify-content:space-around;text-align:center}
#igp .st b{display:block;font-size:17px;font-weight:700}
#igp .st small{font-size:13px}
#igp .bio{padding:0 16px;font-size:14px}
#igp .bio .nm{font-weight:600}
#igp .bio .ct{color:#737373}
#igp .bio .lk{color:#00376b;font-weight:600}
#igp .ph0{color:#a8a8a8;font-style:italic}
#igp .btns{display:flex;gap:6px;padding:12px 16px 4px}
#igp .btns button{flex:1;height:32px;border:0;border-radius:8px;background:#efefef;font-weight:600;font-size:14px;line-height:1;font-family:inherit;cursor:pointer;color:#000}
#igp .btns .fo{background:#0095f6;color:#fff}
#igp .btns .fo.ing{background:#efefef;color:#000}
#igp .btns .sq{flex:0 0 34px}
#igp .hls{display:flex;gap:16px;overflow-x:auto;padding:12px 16px 14px;scrollbar-width:none}
#igp .hls::-webkit-scrollbar{display:none}
#igp .hl{flex:none;width:66px;text-align:center;background:none;border:0;padding:0;cursor:pointer;font-size:12px;line-height:1.3;font-family:inherit;color:#000}
#igp .hl em{display:block;width:66px;height:66px;border-radius:50%;padding:2px;background:#dbdbdb;margin-bottom:5px}
#igp .hl em span{border-width:2px;font-size:11px;color:#a8a8a8;font-family:inherit;font-weight:400;letter-spacing:0}
#igp .tabs{display:flex;border-top:.5px solid #dbdbdb;position:sticky;top:0;background:#fff;z-index:2}
#igp .tabs button{flex:1;height:44px;background:none;border:0;border-bottom:1px solid transparent;color:#a8a8a8;cursor:pointer;display:flex;align-items:center;justify-content:center}
#igp .tabs button.on{color:#000;border-bottom-color:#000}
#igp .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2px}
#igp .grid button{position:relative;aspect-ratio:4/5;border:0;padding:0;cursor:pointer;background:#f3ece4 center/cover}
#igp .grid.rl button{aspect-ratio:9/16}
#igp .grid button .ml{position:absolute;top:7px;right:7px;color:#fff;filter:drop-shadow(0 0 2px rgba(0,0,0,.45))}
#igp .grid button.mine::after{content:'Made by Hannah';position:absolute;left:5px;bottom:5px;background:rgba(113,59,75,.88);color:#fff;font-size:9px;letter-spacing:.04em;padding:2px 5px;border-radius:3px}
#igp .phd{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:4px;color:#b9a99c;font-size:11px;text-align:center;background:linear-gradient(135deg,#f6f1e8,#eadfd6)}
#igp .empty{padding:50px 30px;text-align:center;color:#737373}
#igp .empty b{display:block;color:#000;font-size:22px;margin:10px 0 6px;font-weight:800}
#igp .nav{flex:none;height:62px;display:flex;justify-content:space-around;align-items:flex-start;padding-top:12px;border-top:.5px solid #dbdbdb;background:#fff}
#igp .nav span{display:flex}
#igp .nav .me{width:26px;height:26px;border-radius:50%;border:2px solid #000;background:#f3ece4 center/cover;font:600 9px/22px Georgia,serif;color:#713B4B;text-align:center}
#igp .post{padding-bottom:14px}
#igp .pt{display:flex;align-items:center;gap:10px;padding:8px 12px;font-weight:600;font-size:14px}
#igp .pt .a{width:32px;height:32px;border-radius:50%;background:#f3ece4 center/cover;font:600 10px/32px Georgia,serif;color:#713B4B;text-align:center;flex:none}
#igp .pt b{flex:1;font-weight:600}
#igp .car{position:relative}
#igp .cs{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;aspect-ratio:4/5}
#igp .cs::-webkit-scrollbar{display:none}
#igp .cs>div{flex:0 0 100%;scroll-snap-align:center;background:#f3ece4 center/cover}
#igp .cn{position:absolute;top:12px;right:12px;background:rgba(18,18,18,.7);color:#fff;font-size:12px;padding:3px 8px;border-radius:12px;font-weight:600}
#igp .ca{position:absolute;top:50%;transform:translateY(-50%);width:26px;height:26px;border-radius:50%;border:0;background:rgba(255,255,255,.85);cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 4px rgba(0,0,0,.2)}
#igp .ca.l{left:8px}#igp .ca.r{right:8px}
#igp .ca[hidden]{display:none}
#igp .rl{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#fff;opacity:.92;pointer-events:none;filter:drop-shadow(0 2px 8px rgba(0,0,0,.4))}
#igp .vd{position:relative;flex:0 0 100%;background:#000}
#igp .vd video{width:100%;height:100%;object-fit:cover;display:block}
#igp .mu{position:absolute;right:10px;bottom:10px;width:26px;height:26px;border-radius:50%;background:rgba(18,18,18,.7);color:#fff;display:flex;align-items:center;justify-content:center;pointer-events:none}
#igp .vd.on .mu{opacity:.35}
#igp .mo{color:#737373}
#igp .dt{padding:4px 12px 0;color:#737373;font-size:12px}
#igp .hb{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(0);color:#fff;opacity:0;pointer-events:none;filter:drop-shadow(0 4px 14px rgba(0,0,0,.35))}
#igp .hb.go{animation:igHeart .9s ease forwards}
@keyframes igHeart{15%{transform:translate(-50%,-50%) scale(1.15);opacity:1}30%{transform:translate(-50%,-50%) scale(.95)}45%,70%{transform:translate(-50%,-50%) scale(1);opacity:1}100%{transform:translate(-50%,-80%) scale(.6);opacity:0}}
#igp .acts{display:flex;align-items:center;gap:14px;padding:10px 12px 4px}
#igp .acts .sv{margin-left:auto}
#igp .dots{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;gap:4px}
#igp .acts{position:relative}
#igp .dots i{width:6px;height:6px;border-radius:50%;background:#dbdbdb}
#igp .dots i.on{background:#0095f6}
#igp .liked{color:#ff3040}
#igp .liked svg path{fill:#ff3040;stroke:#ff3040}
#igp .cap{padding:2px 12px;font-size:14px}
#igp .cap b{font-weight:600;margin-right:4px}
#igp .sty{position:absolute;inset:0;z-index:40;background:#1a1a1a;color:#fff;display:none;flex-direction:column;touch-action:none;user-select:none;-webkit-user-select:none}
#igp .sty.on{display:flex}
#igp .sty .bars{display:flex;gap:3px;padding:58px 10px 0}
#igp .sty .bars i{flex:1;height:2.5px;border-radius:2px;background:rgba(255,255,255,.35);overflow:hidden}
#igp .sty .bars i b{display:block;height:100%;width:0;background:#fff}
#igp .sty .sh{display:flex;align-items:center;gap:8px;padding:10px 12px;font-weight:600;font-size:14px}
#igp .sty .sh .a{width:32px;height:32px;border-radius:50%;background:#f3ece4 center/cover;font:600 10px/32px Georgia,serif;color:#713B4B;text-align:center}
#igp .sty .sh small{opacity:.7;font-weight:400}
#igp .sty .sh button{margin-left:auto;color:#fff;background:none;border:0;font-size:28px;line-height:1;cursor:pointer;padding:0 4px}
#igp .sty .si{position:absolute;inset:0;z-index:-1;background:#262626 center/contain no-repeat}
#igp .sty .si.phd{background:linear-gradient(160deg,#4a2c45,#713B4B 55%,#c9959c);color:rgba(255,255,255,.8);font-size:13px}
#igp .sty .rp{margin-top:auto;display:flex;gap:10px;align-items:center;padding:10px 14px 22px}
#igp .sty .rp span{flex:1;border:1px solid rgba(255,255,255,.6);border-radius:22px;padding:10px 16px;font-size:14px;color:rgba(255,255,255,.85)}
@media(max-width:520px){#igp .ph{height:100%;width:100%;aspect-ratio:auto;border-radius:0;padding:0;box-shadow:none}#igp .scr{border-radius:0}#igp .isl,#igp .igHint,#igp .sb{display:none}#igp .igX{display:none}#igp .view{top:0}#igp .sty .bars{padding-top:12px}}
@media(pointer:coarse){#igp .ca{display:none}}
@media(prefers-reduced-motion:reduce){#igp .view,#igp .ph{transition:none}#igp .hb.go{animation:none}}
`;
/* the phone lives in its own shadow root, so the site's styles can't leak into it */
/* line icons (drawn here, not Instagram's own files) */
const P=(d,s=24,extra='')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
const I={
 back:P('<path d="M15 5l-7 7 7 7"/>'),
 more:P('<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>'),
 bell:P('<path d="M6 16V11a6 6 0 0112 0v5l2 2H4l2-2zM10 20a2 2 0 004 0"/>'),
 grid:P('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>'),
 reel:P('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 8h18M8 3l3 5M14 3l3 5M10 11.5v5l4.5-2.5z"/>'),
 tag:P('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="10" r="3"/><path d="M6.5 19a6 6 0 0111 0"/>'),
 heart:P('<path d="M12 20s-7.5-4.6-9.2-9.3C1.7 7.4 3.8 4 7.2 4c2 0 3.6 1.2 4.8 3 1.2-1.8 2.8-3 4.8-3 3.4 0 5.5 3.4 4.4 6.7C19.5 15.4 12 20 12 20z"/>'),
 heartF:P('<path d="M12 20s-7.5-4.6-9.2-9.3C1.7 7.4 3.8 4 7.2 4c2 0 3.6 1.2 4.8 3 1.2-1.8 2.8-3 4.8-3 3.4 0 5.5 3.4 4.4 6.7C19.5 15.4 12 20 12 20z" fill="currentColor"/>',90),
 cmt:P('<path d="M20.5 12a8.5 8.5 0 01-12.7 7.4L3.5 20.5l1.1-4.2A8.5 8.5 0 1120.5 12z"/>'),
 share:P('<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>'),
 save:P('<path d="M6 3h12v18l-6-5-6 5z"/>'),
 multi:P('<rect x="7" y="3" width="14" height="14" rx="2" fill="currentColor" stroke="none"/><path d="M4 7v12a2 2 0 002 2h12" />',18),
 home:P('<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',26),
 search:P('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',26),
 plus:P('<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/>',26),
 reelN:P('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 8h18M8 3l3 5M14 3l3 5M10 11.5v5l4.5-2.5z"/>',26),
 chevL:P('<path d="M15 6l-6 6 6 6"/>',14,'stroke-width="2.6"'),
 chevR:P('<path d="M9 6l6 6-6 6"/>',14,'stroke-width="2.6"'),
 down:P('<path d="M6 9l6 6 6-6"/>',16),
 addP:P('<circle cx="10" cy="8" r="4"/><path d="M3 20a7 7 0 0114 0M19 8v6M16 11h6"/>',18)
 ,mute:P('<path d="M4 9h4l5-4v14l-5-4H4zM17 9l4 6M21 9l-4 6"/>',14),
 pin:P('<path d="M9 3h6l-1 6 4 4H6l4-4zM12 13v8"/>',18),
 reelS:P('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M10 8.5v7l6-3.5z" fill="currentColor"/>',18),
 play:P('<path d="M8 5v14l11-7z" fill="currentColor"/>',44)
};
const host=document.createElement('div');host.id='igp-host';host.style.cssText='all:initial';document.body.appendChild(host);const SR=host.attachShadow({mode:'open'});
const bg=s=>s?`style="background-image:url('${s}')"`:'';
const num=v=>v==null?'—':v;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const H=D=>esc(D.handle||'[@handle]');
const avS=D=>D.avatar?bg(D.avatar):'',avT=D=>D.avatar?'':esc(D.avatarText||'');
const collabH=(D,p)=>typeof p.collab==='string'?`<span style="font-weight:600">${H(D)}</span> <span style="font-weight:400">and</span> <span style="font-weight:600">${esc(p.collab)}</span>`:`<b>${H(D)}</b>`;

/* one post, as it looks in the feed (used in the phone and standalone) */
function postHTML(D,p,i){const n=p.imgs.length;
 return `<article class="post" data-i="${i}"><div class="pt"><span class="a" ${avS(D)}>${avT(D)}</span><span style="flex:1;line-height:1.2">${collabH(D,p)}${p.collab?'<br><small style="color:#737373;font-weight:400;font-size:12px">Club collab</small>':''}</span>${I.more}</div>
 <div class="car"><div class="cs">${p.video?`<div class="vd"><video src="${p.video}" poster="${p.imgs[0]}" muted loop playsinline preload="metadata" aria-label="${esc(p.alt||'Reel')}"></video><span class="mu">${I.mute}</span></div>`:p.imgs.map((s,k)=>s?`<div ${bg(s)} role="img" aria-label="${esc(p.alt||'Post '+(i+1))}${n>1?', slide '+(k+1)+' of '+n:''}"></div>`:`<div class="phd"><span>Post ${i+1}${n>1?', slide '+(k+1):''}</span><span>image coming</span></div>`).join('')}</div>
 ${n>1&&!p.video?`<span class="cn">1/${n}</span><button class="ca l" aria-label="Previous slide" hidden>${I.chevL}</button><button class="ca r" aria-label="Next slide">${I.chevR}</button>`:''}${p.kind==='reel'&&!p.video?`<span class="rl">${I.play}</span>`:''}<span class="hb">${I.heartF}</span></div>
 <div class="acts"><button class="ib lk" aria-label="Like">${I.heart}</button><span class="ib">${I.cmt}</span><span class="ib">${I.share}</span>${n>1&&!p.video?`<span class="dots">${p.imgs.map((_,k)=>`<i class="${k?'':'on'}"></i>`).join('')}</span>`:''}<span class="ib sv">${I.save}</span></div>
 ${p.caption?`<div class="cap"><b>${H(D)}</b>${esc(p.caption).replace(/\n/g,'<br>')}${p.more?'… <span class="mo">more</span>':''}</div>`:''}${p.date?`<div class="dt">${esc(p.date)}</div>`:''}</article>`}
/* carousel, like and double-tap behaviour, for any box holding posts */
/* reels play muted while on screen, like the app; a tap turns the sound on or off */
const vIO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&e.intersectionRatio>.5){const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{})}else v.pause()}),{threshold:[0,.5,1]}):null;
function wireVideos(box){box.querySelectorAll('.vd video').forEach(v=>{if(vIO)vIO.observe(v);v.parentNode.addEventListener('click',e=>{e.stopPropagation();v.muted=!v.muted;v.parentNode.classList.toggle('on',!v.muted);if(v.paused)v.play().catch(()=>{})})})}
function wirePosts(box){wireVideos(box);
 box.querySelectorAll('.cs').forEach(cs=>cs.addEventListener('scroll',()=>{const n=cs.children.length;if(n<2)return;const k=Math.round(cs.scrollLeft/cs.clientWidth),car=cs.parentNode,ar=car.closest('.post');
  car.querySelector('.cn').textContent=(k+1)+'/'+n;car.querySelector('.ca.l').hidden=k===0;car.querySelector('.ca.r').hidden=k===n-1;ar.querySelectorAll('.dots i').forEach((d,j)=>d.classList.toggle('on',j===k))},{passive:true}));
 let lastTap=0;
 box.addEventListener('click',e=>{const ar=e.target.closest('.post');if(!ar)return;
  const ca=e.target.closest('.ca');if(ca){const cs=ar.querySelector('.cs');cs.scrollBy({left:(ca.classList.contains('r')?1:-1)*cs.clientWidth,behavior:'smooth'});return}
  if(e.target.closest('.lk')){like(ar);return}
  if(e.target.closest('.cs')){const now=Date.now();if(now-lastTap<320){like(ar,true);const h=ar.querySelector('.hb');h.classList.remove('go');void h.offsetWidth;h.classList.add('go')}lastTap=now}})}
function like(ar,force){const b=ar.querySelector('.lk'),on=force||!b.classList.contains('liked');b.classList.toggle('liked',on);b.innerHTML=on?I.heart.replace('fill="none"','fill="#ff3040"'):I.heart}

const el=document.createElement('div');el.id='igp';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
el.innerHTML=`<button class="igX" aria-label="Close the profile">×</button>
<div class="ph"><div class="scr"><div class="isl"></div>
 <div class="sb"><span class="clk">9:41</span><i><svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="#000"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="#000"/><rect x="10" y="3" width="3" height="9" rx="1" fill="#000"/><rect x="15" y="0" width="3" height="12" rx="1" fill="#000"/></svg><svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3.5" fill="none" stroke="#000" opacity=".4"/><rect x="2" y="2" width="16" height="8" rx="2" fill="#000"/><rect x="23" y="4" width="1.6" height="4" rx=".8" fill="#000" opacity=".4"/></svg></i></div>
 <div class="view prof"></div>
 <div class="view feed"><div class="top"><button class="ib fBack" aria-label="Back to the profile">${I.back}</button><b><small class="fh"></small>Posts</b><span style="width:32px"></span></div><div class="body fb"></div></div>
 <div class="sty" aria-label="Story"><div class="si"></div><div class="bars"></div><div class="sh"><span class="a"></span><span class="sn"></span><button aria-label="Close the story">×</button></div><div class="rp"><span>Send message</span>${I.heart}${I.share}</div></div>
</div></div>
<p class="igHint">Scroll the profile · tap a post or story · swipe through photos</p>`;
SR.innerHTML='<style>'+css+'</style>';SR.appendChild(el);
const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];
let D=IG_PROFILES.theta;

function renderProfile(){const h=H(D);
 q('.prof').innerHTML=`<div class="top"><button class="ib igBack" aria-label="Close the profile">${I.back}</button><b>${h}</b><button class="ib" aria-label="Notifications" tabindex="-1">${I.bell}</button><button class="ib" aria-label="More" tabindex="-1">${I.more}</button></div>
  <div class="body pb">
   <div class="hd"><button class="av${D.stories.length?' ring':''}" aria-label="${D.stories.length?'Open the stories':'Profile picture'}"><span ${avS(D)}>${avT(D)}</span></button>
    <div class="st"><div><b>${num(D.stats.posts)}</b><small>posts</small></div><div><b>${num(D.stats.followers)}</b><small>followers</small></div><div><b>${num(D.stats.following)}</b><small>following</small></div></div></div>
   <div class="bio"><div class="nm">${esc(D.name)}</div>${D.bio.length?D.bio.map(l=>`<div>${esc(l)}</div>`).join(''):'<div class="ph0">[Bio from the real profile]</div>'}${D.link?`<div class="lk">${esc(D.link)}</div>`:''}</div>
   <div class="btns"><button class="fo">Follow</button><button>Message</button><button class="sq" aria-label="Suggested accounts">${I.addP}</button></div>
   <div class="hls">${D.highlights.map((x,i)=>`<button class="hl" data-h="${i}"><em><span ${bg(x.cover)}>${x.cover?'':'Cover'}</span></em>${x.name?esc(x.name):'<span class="ph0">[Name]</span>'}</button>`).join('')}</div>
   <div class="tabs"><button class="on" data-t="p" aria-label="Posts">${I.grid}</button><button data-t="r" aria-label="Reels">${I.reel}</button><button data-t="g" aria-label="Tagged">${I.tag}</button></div>
   <div class="tb"></div>
  </div>
  <div class="nav"><span>${I.home}</span><span>${I.search}</span><span>${I.plus}</span><span>${I.reelN}</span><span class="me" ${avS(D)}>${D.avatar?'':esc((D.avatarText||'').slice(0,3))}</span></div>`;
 q('.fh').innerHTML=h;q('.sty .sh .a').outerHTML=`<span class="a" ${avS(D)}>${avT(D)}</span>`;
 el.setAttribute('aria-label',D.name+' Instagram profile, shown on a phone');
 q('.igBack').addEventListener('click',close);
 q('.fo').addEventListener('click',e=>{const b=e.currentTarget;b.classList.toggle('ing');b.textContent=b.classList.contains('ing')?'Following':'Follow'});
 q('.tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)tab(b.dataset.t)});
 q('.pb').addEventListener('click',e=>{const t=e.target.closest('.grid button');if(t&&(q('.tabs .on').dataset.t==='p'||t.dataset.r))openFeed(+t.dataset.p)});
 q('.av').addEventListener('click',e=>{if(D.stories.length)sOpen(D.stories,'Story',e.currentTarget)});
 q('.hls').addEventListener('click',e=>{const b=e.target.closest('.hl');if(!b)return;const x=D.highlights[+b.dataset.h];sOpen(x.stories,x.name||'Highlight '+(+b.dataset.h+1))});
 tab('p')}
const tile=(src,i,p,kind)=>`<button data-p="${i}" class="${src?'':'phd'}${p&&p.mine?' mine':''}" ${bg(src)} aria-label="${kind} ${i+1}">${src?'':`<span>${kind} ${i+1}</span><span>image coming</span>`}${p&&p.pin?`<span class="ml">${I.pin}</span>`:p&&p.kind==='reel'?`<span class="ml">${I.reelS}</span>`:p&&p.imgs.length>1?`<span class="ml">${I.multi}</span>`:''}</button>`;
function tab(t){qa('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));const tb=q('.tb');
 if(t==='p')tb.innerHTML=`<div class="grid">${D.posts.map((p,i)=>tile(p.imgs[0],i,p,'Post')).join('')}</div>`;
 else if(t==='r')tb.innerHTML=D.reels.length?`<div class="grid rl">${D.reels.map((r,i)=>typeof r==='string'?tile(r,i,null,'Reel'):`<button data-p="${r.post}" data-r="1" ${bg(r.cover)} aria-label="Reel ${i+1}"></button>`).join('')}</div>`:'<div class="empty"><b>No reels yet</b></div>';
 else tb.innerHTML=`<div class="empty">${P('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="10" r="3"/><path d="M6.5 19a6 6 0 0111 0"/>',60,'stroke-width="1.2"')}<b>Photos of you</b>When people tag you in photos, they'll appear here.</div>`}
function openFeed(i){const fb=q('.fb');fb.innerHTML=D.posts.map((p,k)=>postHTML(D,p,k)).join('');q('.feed').classList.add('on');
 requestAnimationFrame(()=>{const a=fb.querySelector(`[data-i="${i}"]`);fb.scrollTop=a.offsetTop-fb.offsetTop});wireCs(fb);wireVideos(fb)}
function wireCs(box){box.querySelectorAll('.cs').forEach(cs=>cs.addEventListener('scroll',()=>{const n=cs.children.length;if(n<2)return;const k=Math.round(cs.scrollLeft/cs.clientWidth),car=cs.parentNode,ar=car.closest('.post');
  car.querySelector('.cn').textContent=(k+1)+'/'+n;car.querySelector('.ca.l').hidden=k===0;car.querySelector('.ca.r').hidden=k===n-1;ar.querySelectorAll('.dots i').forEach((d,j)=>d.classList.toggle('on',j===k))},{passive:true}))}
q('.fBack').addEventListener('click',()=>q('.feed').classList.remove('on'));
{let lastTap=0;q('.fb').addEventListener('click',e=>{const ar=e.target.closest('.post');if(!ar)return;
 const ca=e.target.closest('.ca');if(ca){const cs=ar.querySelector('.cs');cs.scrollBy({left:(ca.classList.contains('r')?1:-1)*cs.clientWidth,behavior:'smooth'});return}
 if(e.target.closest('.lk')){like(ar);return}
 if(e.target.closest('.cs')){const now=Date.now();if(now-lastTap<320){like(ar,true);const h=ar.querySelector('.hb');h.classList.remove('go');void h.offsetWidth;h.classList.add('go')}lastTap=now}})}

/* stories: progress bars, tap right/left, hold to pause, swipe down to close */
let SQ=[],SK=0,ST=0,sT=null,paused=false,sLast=0;const DUR=5000;
function sShow(){const s=SQ[SK],si=q('.si');si.className='si'+(s.src?'':' phd');si.style.backgroundImage=s.src?`url('${s.src}')`:'';si.innerHTML=s.src?'':`<div style="display:flex;height:100%;align-items:center;justify-content:center;flex-direction:column;gap:6px"><span>${esc(s.label)}</span><span style="opacity:.7">story image coming</span></div>`;
 q('.sn').innerHTML=`${H(D)} <small>${esc(s.group)}</small>`;qa('.bars i b').forEach((b,j)=>b.style.width=j<SK?'100%':'0');ST=0;sLast=performance.now();
 if(s.mark&&s.mark.classList)s.mark.classList.add('seen')}
function sTick(t){if(!q('.sty').classList.contains('on'))return;if(!paused){ST+=t-sLast;const b=qa('.bars i b')[SK];if(b)b.style.width=Math.min(100,ST/DUR*100)+'%';if(ST>=DUR)return sStep(1)}sLast=t;sT=requestAnimationFrame(sTick)}
function sStep(d){cancelAnimationFrame(sT);SK+=d;if(SK<0)SK=0;if(SK>=SQ.length)return sClose();sShow();sT=requestAnimationFrame(sTick)}
function sOpen(list,group,mark){if(!list.length)return;SQ=list.map((src,k)=>({src,group,label:group+(list.length>1?', story '+(k+1):''),mark}));SK=0;q('.bars').innerHTML=SQ.map(()=>'<i><b></b></i>').join('');q('.sty').classList.add('on');paused=false;sShow();cancelAnimationFrame(sT);sT=requestAnimationFrame(sTick)}
function sClose(){cancelAnimationFrame(sT);q('.sty').classList.remove('on')}
const sty=q('.sty');let pd=0,py=0;
sty.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;pd=performance.now();py=e.clientY;paused=true});
sty.addEventListener('pointerup',e=>{if(e.target.closest('button')||!pd)return;paused=false;sLast=performance.now();const held=performance.now()-pd,dy=e.clientY-py;pd=0;
 if(dy>80)return sClose();if(held>350)return;const r=sty.getBoundingClientRect();sStep(e.clientX-r.left<r.width*.33?-1:1)});
sty.addEventListener('pointerleave',()=>{if(pd){pd=0;paused=false;sLast=performance.now()}});
q('.sh button').addEventListener('click',sClose);

/* open / close */
let lastFocus=null;
function open(key){D=IG_PROFILES[key]||IG_PROFILES.theta;lastFocus=document.activeElement;renderProfile();q('.feed').classList.remove('on');sClose();q('.pb').scrollTop=0;
 const d=new Date();q('.clk').textContent=(d.getHours()%12||12)+':'+String(d.getMinutes()).padStart(2,'0');el.classList.add('open');setTimeout(()=>q('.igBack').focus({preventScroll:true}),50)}
function close(){sClose();qa('video').forEach(v=>v.pause());el.classList.remove('open');if(lastFocus&&lastFocus.focus)lastFocus.focus()}
window.openIgProfile=open;window.openThetaProfile=()=>open('theta');
q('.igX').addEventListener('click',close);
el.addEventListener('click',e=>{if(e.target===el)close()});
/* keys stay inside the phone while it is open (the site uses arrows and Escape elsewhere) */
addEventListener('keydown',e=>{if(!el.classList.contains('open'))return;
 if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(q('.sty').classList.contains('on'))sClose();else if(q('.feed').classList.contains('on'))q('.feed').classList.remove('on');else close();return}
 if(q('.sty').classList.contains('on')&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();sStep(e.key==='ArrowRight'?1:-1)}
 if(e.key.startsWith('Arrow'))e.stopImmediatePropagation()},true);
['wheel','touchstart','touchmove'].forEach(t=>host.addEventListener(t,e=>e.stopPropagation(),{passive:true}));

/* a standalone post anywhere on the site: igMountPost(box, 'runway', 5) puts one Instagram-style post (swipe, like) in box */
const soloCss=css.split('\n').filter(l=>!/^#igp(\{|\.open)/.test(l)).join('\n').split('#igp ').join('.igs ')+'.igs{background:#fff;color:#000;font:14px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;height:100%;overflow:auto;scrollbar-width:none}.igs .post{padding-bottom:10px}.igs .vp{display:block;margin:2px 12px 0;padding:0;border:0;background:none;color:#00376b;font-weight:600;font-size:13px;line-height:1.4;font-family:inherit;cursor:pointer}';
function mount(h,key,i,mini){const Dp=IG_PROFILES[key];const s=h.attachShadow({mode:'open'});
 s.innerHTML=`<style>${soloCss}${mini?'.igs{height:auto;overflow:visible;border-radius:10px;box-shadow:0 10px 18px -12px rgba(74,42,69,.5)}':''}</style><div class="igs">${postHTML(Dp,Dp.posts[i],i)}${Dp.ready?`<button class="vp">View ${H(Dp)}'s profile</button>`:''}</div>`;const w=s.querySelector('.igs');wirePosts(w);const vp=s.querySelector('.vp');if(vp)vp.addEventListener('click',e=>{e.stopPropagation();open(key)});
 /* small spots show the same post, scaled down as a whole, like a phone screenshot */
 if(mini){const fit=()=>{const k=h.clientWidth/375;w.style.width='375px';w.style.zoom=k>0?Math.min(1,k):1};fit();if(window.ResizeObserver)new ResizeObserver(fit).observe(h)}
 h.addEventListener('click',e=>e.stopPropagation());return true}
window.igMountPost=(box,key,i)=>{const Dp=IG_PROFILES[key];if(!Dp||!Dp.posts[i])return false;box.innerHTML='';box.removeAttribute('style');const h=document.createElement('div');h.style.cssText='display:block;height:100%;min-height:360px';box.appendChild(h);return mount(h,key,i,false)};
/* every picture of a ready profile's post inside a project page becomes that Instagram post (Hannah: "all instagram posts should function and look like a post/carousel in instagram, even when standing alone") */
const IMGMAP={};Object.entries(IG_PROFILES).forEach(([k,Dp])=>{if(Dp.ready)Dp.posts.forEach((p,i)=>{[p.imgs[0],p.alias].forEach(x=>{const f=(x||'').split('/').pop();if(f)IMGMAP[f]=[k,i]})})});
function scan(){document.querySelectorAll('.pgal figure img, .pimg img').forEach(im=>{if(im.dataset.ig)return;im.dataset.ig=1;const hit=IMGMAP[(im.getAttribute('src')||'').split('/').pop()];if(!hit)return;
 const h=document.createElement('div');h.className='igmini';h.style.cssText='display:block;width:100%;min-width:0;contain:inline-size';if(im.parentNode.tagName==='FIGURE')im.parentNode.style.minWidth='0';im.replaceWith(h);mount(h,hit[0],hit[1],true)})}
let scanQ=0;new MutationObserver(()=>{if(!scanQ){scanQ=1;requestAnimationFrame(()=>{scanQ=0;scan()})}}).observe(document.body,{childList:true,subtree:true});scan();

/* the button in the gallery pop-up */
{const b=document.getElementById('lbIg');if(b)b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();open(b.dataset.ig||'theta')})}
window.igReady=k=>!!(IG_PROFILES[k]&&IG_PROFILES[k].ready);
})();
