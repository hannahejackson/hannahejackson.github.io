/* ---- Theta "View the profile": a phone that opens over the gallery and works like the chapter's Instagram profile ----
   (Hannah, 2026-12-30.) This is a recreation built from our own images, not a live Instagram embed.

   FILL IN HERE. Anything left '' or null shows as a soft placeholder, so nothing is made up.
   - handle, name, bio: copy them from the real profile.
   - stats: real numbers from the profile on the day you copy them (or leave null to show a dash).
   - avatar: an image path, or '' to show the Greek letters.
   - stories: the profile picture's ring. Each story is an image path ('' = placeholder).
   - highlights: the circles under the bio. name, cover image, and the stories inside.
   - posts: newest first. imgs = one or more image paths (more than one = swipe carousel). caption = the real caption. mine:1 = a post Hannah made.
   - reels: cover images for the Reels tab.
   Put new images in assets/work/theta/ (webp, about 1080px wide). */
const THETA_IG={
 handle:'',            // [@handle: from the real profile]
 name:'Kappa Alpha Theta',
 category:'',          // e.g. the line under the name, if the profile has one
 bio:[],               // each line of the bio, e.g. ['line 1','line 2']
 link:'',              // the link in the bio, as it shows
 stats:{posts:null,followers:null,following:null},
 avatar:'',
 stories:['',''],
 highlights:[
  {name:'',cover:'',stories:['','']},
  {name:'',cover:'',stories:['']},
  {name:'',cover:'',stories:['']},
  {name:'',cover:'',stories:['']},
  {name:'',cover:'',stories:['']}
 ],
 posts:[
  {imgs:['assets/work/theta-poppi.webp',''],caption:'',mine:0,alt:'Kappa Alpha Theta table on campus with rows of Poppi cans, Theta stickers and white Greek letters'},
  {imgs:[''],caption:''},{imgs:['',''],caption:''},{imgs:[''],caption:''},
  {imgs:[''],caption:''},{imgs:[''],caption:''},{imgs:['','',''],caption:''},
  {imgs:[''],caption:''},{imgs:[''],caption:''}
 ],
 reels:['','','','','','']
};

(()=>{
const D=THETA_IG,handle=D.handle||'[@handle]';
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
#igp .av span,#igp .hl span{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;border:3px solid #fff;background:#f3ece4 center/cover;color:#713B4B;font:600 21px/1 Georgia,serif;letter-spacing:1px}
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
#igp .hl span{border-width:2px;font-size:11px;color:#a8a8a8;font-family:inherit;font-weight:400;letter-spacing:0}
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
#igp .nav .me{width:26px;height:26px;border-radius:50%;border:2px solid #000;background:#f3ece4;font:600 9px/22px Georgia,serif;color:#713B4B;text-align:center}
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
const host=document.createElement('div');host.id='igp-host';host.style.cssText='all:initial';document.body.appendChild(host);const SR=host.attachShadow({mode:'open'});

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
};
const AV=D.avatar?`style="background-image:url('${D.avatar}')"`:'';
const AVT=D.avatar?'':'ΚΑΘ';
const num=v=>v==null?'—':v;
const bg=s=>s?`style="background-image:url('${s}')"`:'';
const phd=(t)=>`<span class="ph0" style="font-style:normal">${t}</span>`;

const el=document.createElement('div');el.id='igp';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Kappa Alpha Theta profile, shown on a phone');
el.innerHTML=`<button class="igX" aria-label="Close the profile">×</button>
<div class="ph"><div class="scr"><div class="isl"></div>
 <div class="sb"><span class="clk">9:41</span><i><svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="#000"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="#000"/><rect x="10" y="3" width="3" height="9" rx="1" fill="#000"/><rect x="15" y="0" width="3" height="12" rx="1" fill="#000"/></svg><svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3.5" fill="none" stroke="#000" opacity=".4"/><rect x="2" y="2" width="16" height="8" rx="2" fill="#000"/><rect x="23" y="4" width="1.6" height="4" rx=".8" fill="#000" opacity=".4"/></svg></i></div>
 <div class="view prof">
  <div class="top"><button class="ib igBack" aria-label="Close the profile">${I.back}</button><b>${handle}</b><button class="ib" aria-label="Notifications" tabindex="-1">${I.bell}</button><button class="ib" aria-label="More" tabindex="-1">${I.more}</button></div>
  <div class="body pb">
   <div class="hd"><button class="av${D.stories.length?' ring':''}" aria-label="Open the stories"><span ${AV}>${AVT}</span></button>
    <div class="st"><div><b>${num(D.stats.posts)}</b><small>posts</small></div><div><b>${num(D.stats.followers)}</b><small>followers</small></div><div><b>${num(D.stats.following)}</b><small>following</small></div></div></div>
   <div class="bio"><div class="nm">${D.name}</div>${D.category?`<div class="ct">${D.category}</div>`:''}${D.bio.length?D.bio.map(l=>`<div>${l}</div>`).join(''):'<div class="ph0">[Bio from the real profile]</div>'}${D.link?`<div class="lk">${D.link}</div>`:''}</div>
   <div class="btns"><button class="fo">Follow</button><button>Message</button><button class="sq" aria-label="Suggested accounts">${I.addP}</button></div>
   <div class="hls">${D.highlights.map((h,i)=>`<button class="hl" data-h="${i}"><em><span ${bg(h.cover)}>${h.cover?'':'Cover'}</span></em>${h.name||'<span class="ph0" style="display:inline;border:0;background:none;width:auto;height:auto">[Name]</span>'}</button>`).join('')}</div>
   <div class="tabs"><button class="on" data-t="p" aria-label="Posts">${I.grid}</button><button data-t="r" aria-label="Reels">${I.reel}</button><button data-t="g" aria-label="Tagged">${I.tag}</button></div>
   <div class="tb"></div>
  </div>
  <div class="nav"><span>${I.home}</span><span>${I.search}</span><span>${I.plus}</span><span>${I.reelN}</span><span class="me" ${AV}>${AVT?'ΚΑΘ':''}</span></div>
 </div>
 <div class="view feed">
  <div class="top"><button class="ib fBack" aria-label="Back to the profile">${I.back}</button><b><small>${handle}</small>Posts</b><span style="width:32px"></span></div>
  <div class="body fb"></div>
 </div>
 <div class="sty" aria-label="Story"><div class="si"></div><div class="bars"></div><div class="sh"><span class="a" ${AV}>${AVT}</span><span class="sn"></span><button aria-label="Close the story">×</button></div><div class="rp"><span>Send message</span>${I.heart}${I.share}</div></div>
</div></div>
<p class="igHint">Scroll the profile · tap a post or story · swipe through photos</p>`;
SR.innerHTML='<style>'+css+'</style>';SR.appendChild(el);
const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];

/* tabs */
const tile=(src,i,n,mine,kind)=>`<button data-p="${i}" class="${src?'':'phd'}${mine?' mine':''}" ${bg(src)} aria-label="${kind} ${i+1}">${src?'':`<span>${kind} ${i+1}</span><span>photo goes here</span>`}${n>1?`<span class="ml">${I.multi}</span>`:''}</button>`;
function tab(t){qa('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));const tb=q('.tb');
 if(t==='p')tb.innerHTML=`<div class="grid">${D.posts.map((p,i)=>tile(p.imgs[0],i,p.imgs.length,p.mine,'Post')).join('')}</div>`;
 else if(t==='r')tb.innerHTML=`<div class="grid rl">${D.reels.map((r,i)=>tile(r,i,1,0,'Reel')).join('')}</div>`;
 else tb.innerHTML=`<div class="empty">${P('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="10" r="3"/><path d="M6.5 19a6 6 0 0111 0"/>',60,'stroke-width="1.2"')}<b>Photos of you</b>When people tag you in photos, they'll appear here.</div>`}
q('.tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)tab(b.dataset.t)});
q('.fo').addEventListener('click',e=>{const b=e.currentTarget;b.classList.toggle('ing');b.textContent=b.classList.contains('ing')?'Following':'Follow'});

/* feed: every post, opened at the one tapped */
function post(p,i){const n=p.imgs.length;
 return `<article class="post" data-i="${i}"><div class="pt"><span class="a" ${AV}>${AVT}</span><b>${handle}</b>${I.more}</div>
 <div class="car"><div class="cs">${p.imgs.map((s,k)=>s?`<div ${bg(s)} role="img" aria-label="${p.alt||'Post '+(i+1)}"></div>`:`<div class="phd"><span>Post ${i+1}${n>1?', photo '+(k+1):''}</span><span>photo goes here</span></div>`).join('')}</div>
 ${n>1?`<span class="cn">1/${n}</span><button class="ca l" aria-label="Previous photo" hidden>${I.chevL}</button><button class="ca r" aria-label="Next photo">${I.chevR}</button>`:''}<span class="hb">${I.heartF}</span></div>
 <div class="acts"><button class="ib lk" aria-label="Like">${I.heart}</button><span class="ib">${I.cmt}</span><span class="ib">${I.share}</span>${n>1?`<span class="dots">${p.imgs.map((_,k)=>`<i class="${k?'':'on'}"></i>`).join('')}</span>`:''}<span class="ib sv">${I.save}</span></div>
 <div class="cap"><b>${handle}</b>${p.caption||'<span class="ph0">[Caption from the post]</span>'}</div></article>`}
function openFeed(i){const fb=q('.fb');fb.innerHTML=D.posts.map(post).join('');q('.feed').classList.add('on');
 requestAnimationFrame(()=>{const a=fb.querySelector(`[data-i="${i}"]`);fb.scrollTop=a.offsetTop-fb.offsetTop});
 fb.querySelectorAll('.cs').forEach(cs=>cs.addEventListener('scroll',()=>{const k=Math.round(cs.scrollLeft/cs.clientWidth),car=cs.parentNode,ar=car.closest('.post'),n=cs.children.length;if(n<2)return;
  car.querySelector('.cn').textContent=(k+1)+'/'+n;car.querySelector('.ca.l').hidden=k===0;car.querySelector('.ca.r').hidden=k===n-1;ar.querySelectorAll('.dots i').forEach((d,j)=>d.classList.toggle('on',j===k))},{passive:true}))}
q('.pb').addEventListener('click',e=>{const t=e.target.closest('.grid button');if(t&&q('.tabs .on').dataset.t==='p')openFeed(+t.dataset.p)});
q('.fBack').addEventListener('click',()=>q('.feed').classList.remove('on'));
const like=(ar,force)=>{const b=ar.querySelector('.lk'),on=force||!b.classList.contains('liked');b.classList.toggle('liked',on);b.innerHTML=on?I.heart.replace('fill="none"','fill="#ff3040"'):I.heart};
let lastTap=0;
q('.fb').addEventListener('click',e=>{const ar=e.target.closest('.post');if(!ar)return;
 const ca=e.target.closest('.ca');if(ca){const cs=ar.querySelector('.cs');cs.scrollBy({left:(ca.classList.contains('r')?1:-1)*cs.clientWidth,behavior:'smooth'});return}
 if(e.target.closest('.lk')){like(ar);return}
 if(e.target.closest('.cs')){const now=Date.now();if(now-lastTap<320){like(ar,true);const h=ar.querySelector('.hb');h.classList.remove('go');void h.offsetWidth;h.classList.add('go')}lastTap=now}});

/* stories: progress bars, tap right/left, hold to pause, swipe down to close */
let SQ=[],SK=0,ST=0,sT=null,paused=false,sLast=0;const DUR=5000;
function sShow(){const s=SQ[SK],si=q('.si');si.className='si'+(s.src?'':' phd');si.style.backgroundImage=s.src?`url('${s.src}')`:'';si.innerHTML=s.src?'':`<div style="display:flex;height:100%;align-items:center;justify-content:center;flex-direction:column;gap:6px"><span>${s.label}</span><span style="opacity:.7">story image goes here</span></div>`;
 q('.sn').innerHTML=`${handle} <small>${s.group}</small>`;qa('.bars i b').forEach((b,j)=>b.style.width=j<SK?'100%':'0');ST=0;sLast=performance.now();
 if(s.mark&&s.mark.classList)s.mark.classList.add('seen')}
function sTick(t){if(!q('.sty').classList.contains('on'))return;if(!paused){ST+=t-sLast;const b=qa('.bars i b')[SK];if(b)b.style.width=Math.min(100,ST/DUR*100)+'%';if(ST>=DUR)return sStep(1)}sLast=t;sT=requestAnimationFrame(sTick)}
function sStep(d){cancelAnimationFrame(sT);SK+=d;if(SK<0)SK=0;if(SK>=SQ.length)return sClose();sShow();sT=requestAnimationFrame(sTick)}
function sOpen(list,group,mark){SQ=list.map((src,k)=>({src,group,label:group+(list.length>1?', story '+(k+1):''),mark}));SK=0;q('.bars').innerHTML=SQ.map(()=>'<i><b></b></i>').join('');q('.sty').classList.add('on');paused=false;sShow();cancelAnimationFrame(sT);sT=requestAnimationFrame(sTick)}
function sClose(){cancelAnimationFrame(sT);q('.sty').classList.remove('on')}
q('.av').addEventListener('click',e=>sOpen(D.stories,'Story',e.currentTarget));
q('.hls').addEventListener('click',e=>{const b=e.target.closest('.hl');if(!b)return;const h=D.highlights[+b.dataset.h];sOpen(h.stories,h.name||'Highlight '+(+b.dataset.h+1))});
const sty=q('.sty');let pd=0,py=0,px=0;
sty.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;pd=performance.now();py=e.clientY;px=e.clientX;paused=true});
sty.addEventListener('pointerup',e=>{if(e.target.closest('button')||!pd)return;paused=false;sLast=performance.now();const held=performance.now()-pd,dy=e.clientY-py;pd=0;
 if(dy>80)return sClose();if(held>350)return;const r=sty.getBoundingClientRect();sStep(e.clientX-r.left<r.width*.33?-1:1)});
sty.addEventListener('pointerleave',()=>{if(pd){pd=0;paused=false;sLast=performance.now()}});
q('.sh button').addEventListener('click',sClose);

/* open / close */
let lastFocus=null;
function open(){lastFocus=document.activeElement;tab('p');q('.feed').classList.remove('on');sClose();q('.pb').scrollTop=0;const d=new Date();q('.clk').textContent=d.getHours()%12||12;q('.clk').textContent+=':'+String(d.getMinutes()).padStart(2,'0');el.classList.add('open');setTimeout(()=>q('.igBack').focus({preventScroll:true}),50)}
function close(){sClose();el.classList.remove('open');if(lastFocus&&lastFocus.focus)lastFocus.focus()}
window.openThetaProfile=open;
q('.igX').addEventListener('click',close);q('.igBack').addEventListener('click',close);
el.addEventListener('click',e=>{if(e.target===el)close()});
/* keys stay inside the phone while it is open (the site uses arrows and Escape elsewhere) */
addEventListener('keydown',e=>{if(!el.classList.contains('open'))return;
 if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(q('.sty').classList.contains('on'))sClose();else if(q('.feed').classList.contains('on'))q('.feed').classList.remove('on');else close();return}
 if(q('.sty').classList.contains('on')&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();sStep(e.key==='ArrowRight'?1:-1)}
 if(e.key.startsWith('Arrow'))e.stopImmediatePropagation()},true);
['wheel','touchstart','touchmove'].forEach(t=>host.addEventListener(t,e=>e.stopPropagation(),{passive:true}));

/* the button in the gallery pop-up */
{const b=document.getElementById('lbIg');if(b)b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();open()})}
})();
