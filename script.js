const NOTES = [
  {n:"Lakshmi Iyer",l:"Chennai",s:5,d:"2026-11-28",short:"Dinner went from a chore to the best part of my evening.",full:"I used to dread the 7 pm 'what do we cook' panic. Now the box is on the counter, the steps are clear, and dinner is on the table in 30 minutes. My kids even ask to help chop."},
  {n:"Sameer Qureshi",l:"Bengaluru",s:4,d:"2026-11-20",short:"Portions are generous, and nothing arrived wilted.",full:"I was sceptical about vegetables coming in a box. Everything was fresh and well packed, even in the heat. I would like more spice options, but the quality is great."},
  {n:"Nithya Prakash",l:"Coimbatore",s:5,d:"2026-11-12",short:"I cooked a biryani and my mother-in-law asked for the recipe.",full:"I have never made biryani that did not stick to the pot. The recipe card told me exactly when to turn down the heat. The whole house smelled amazing, and yes, I took the credit."},
  {n:"Rahul Menon",l:"Kochi",s:5,d:"2026-10-30",short:"Skipping a week takes two taps.",full:"Travel a lot for work, so I worried about being locked in. Pausing or skipping a delivery is two taps, with no calls and no guilt trips. That alone earned my trust."},
  {n:"Anjali Desai",l:"Pune",s:3,d:"2026-10-22",short:"Tasty food, but delivery came an hour late once.",full:"The meals are genuinely good. My only complaint is one delivery that arrived an hour after the slot. Support gave me a credit quickly, so I am staying, but I hope it was a one-off."},
  {n:"Imran Sheikh",l:"Hyderabad",s:5,d:"2026-10-15",short:"Learned to cook properly in two months.",full:"I started as someone who burned toast. Eight weeks in, I know how to sear, how to season, and how to taste as I go. The cards teach the why, not just the what."},
  {n:"Divya Krishnan",l:"Madurai",s:4,d:"2026-10-05",short:"Less food waste than my old grocery runs.",full:"Everything is pre-portioned, so I stopped throwing away half a bunch of coriander every week. My bin is lighter and so is my bill."}
];
const TINTS = ["#FFD9C7","#CFF1DE","#E2D6FF","#FFF0B8","#CFE6FF"];
let minStars = 0, query = "", sortBy = "top", current = [], openIdx = -1;

const $ = id => document.getElementById(id);
const wall = $("wall"), dlg = $("dlg");
const stars = n => "★".repeat(n) + "☆".repeat(5-n);
const fmtDate = d => new Date(d).toLocaleDateString("en-IN",{month:"short",year:"numeric"});

// rating chips
const chipDefs = [["All",0],["4★ & up",4],["5★ only",5]];
$("chips").innerHTML = chipDefs.map(([t,v],i)=>`<button class="chip" data-v="${v}" aria-pressed="${i===0}">${t}</button>`).join("");
$("chips").onclick = e => {
  const b = e.target.closest(".chip"); if(!b) return;
  minStars = +b.dataset.v;
  document.querySelectorAll(".chip").forEach(c=>c.setAttribute("aria-pressed", c===b));
  render();
};
$("search").oninput = e => { query = e.target.value.toLowerCase().trim(); render(); };
$("sort").onchange = e => { sortBy = e.target.value; render(); };

function render(){
  current = NOTES.map((x,i)=>({...x,i}))
    .filter(x => x.s >= minStars && (x.n+x.full+x.l).toLowerCase().includes(query))
    .sort((a,b)=> sortBy==="top" ? b.s-a.s || b.d.localeCompare(a.d) : b.d.localeCompare(a.d));
  wall.innerHTML = current.map((x,k)=>`
    <button class="note" data-k="${k}" style="background:${TINTS[x.i%TINTS.length]};--r:${((x.i*7)%5-2)*.6}deg;animation-delay:${k*50}ms">
      <div class="stars" aria-label="${x.s} out of 5">${stars(x.s)}</div>
      <p>${x.short}</p>
      <div class="by">${x.n}<span>${x.l}</span></div>
      <span class="more">Read full note</span>
    </button>`).join("");
  $("empty").hidden = current.length > 0;
}

function openNote(k){
  openIdx = (k + current.length) % current.length;
  const x = current[openIdx];
  $("dStars").textContent = stars(x.s);
  $("dText").textContent = x.full;
  $("dName").textContent = x.n;
  $("dMeta").textContent = x.l + " · " + fmtDate(x.d);
  if(!dlg.open) dlg.showModal();
}
wall.onclick = e => { const n = e.target.closest(".note"); if(n) openNote(+n.dataset.k); };
$("dPrev").onclick = () => openNote(openIdx-1);
$("dNext").onclick = () => openNote(openIdx+1);
$("close").onclick = () => dlg.close();
dlg.addEventListener("click", e => { if(e.target === dlg) dlg.close(); });
dlg.addEventListener("keydown", e => {
  if(e.key==="ArrowRight") openNote(openIdx+1);
  if(e.key==="ArrowLeft") openNote(openIdx-1);
});
render();
