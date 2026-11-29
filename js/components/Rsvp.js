/* Rsvp section */
function Rsvp({guest}){
 const[name,setName]=useState(guest||''),[yes,setYes]=useState(true),[n,setN]=useState(1),[days,setDays]=useState(DAYS.map(d=>d.d)),[note,setNote]=useState(''),[err,setErr]=useState(false);
 useEffect(()=>{if(guest)setName(guest)},[guest]);
 const tog=d=>setDays(days.includes(d)?days.filter(x=>x!==d):[...days,d]);
 const send=()=>{if(!name.trim()){setErr(true);return}setErr(false);
  const msg='Namaste! This is '+name.trim()+'. '+(yes?'We will be delighted to attend the wedding of Surabhi & Nityanand'+(days.length?' on '+days.join(', ')+' February':'')+'. Number of guests: '+n+'.':'Thank you for the invitation to the wedding of Surabhi & Nityanand. Sadly we will not be able to attend.')+(note.trim()?' Message: '+note.trim():'');
  Sound.chime();window.open('https://wa.me/'+SETTINGS.whatsapp+'?text='+encodeURIComponent(msg),'_blank','noopener')};
 const chip=a=>'rounded-full border px-5 py-2 transition '+(a?'border-transparent bg-gradient-to-br from-gold-l to-gold font-medium text-maroon-d':'card');
 const fld={borderColor:'var(--line)',background:'var(--bg)',color:'var(--text)'};
 return html`<section id="rsvp" class="mx-auto max-w-xl px-5 py-20">
  <${Title}>RSVP<//>
  <${Reveal}><div class="card grid gap-6 rounded-3xl p-7 shadow-xl sm:p-9">
   <label class="grid gap-2"><span class="font-serif text-xl font-bold">Your name</span>
    <input type="text" value=${name} maxlength="60" onInput=${e=>setName(e.target.value)} placeholder="e.g. Sharma Family" class="w-full rounded-xl border px-4 py-3 outline-none focus:border-gold" style=${fld}/>
    ${err&&html`<span class="text-sm text-[#c0392b]" role="alert">Please enter your name.</span>`}</label>
   <div class="grid gap-2"><span class="font-serif text-xl font-bold">Will you join us?</span>
    <div class="flex flex-wrap gap-3"><button type="button" class=${chip(yes)} onClick=${()=>setYes(true)}>Joyfully accept</button><button type="button" class=${chip(!yes)} onClick=${()=>setYes(false)}>Regretfully decline</button></div></div>
   ${yes&&html`<div class="grid gap-6 pop">
    <div class="grid gap-2"><span class="font-serif text-xl font-bold">Which days?</span>
     <div class="flex flex-wrap gap-2">${DAYS.map(d=>html`<button key=${d.d} type="button" aria-pressed=${days.includes(d.d)} class=${chip(days.includes(d.d))} onClick=${()=>tog(d.d)}>${d.d}</button>`)}</div></div>
    <div class="flex items-center justify-between gap-4"><span class="font-serif text-xl font-bold">Number of guests</span>
     <div class="flex items-center gap-3"><button type="button" aria-label="Fewer guests" onClick=${()=>setN(Math.max(1,n-1))} class="h-10 w-10 rounded-full border border-gold text-xl">−</button><span class="w-8 text-center font-serif text-2xl" aria-live="polite">${n}</span><button type="button" aria-label="More guests" onClick=${()=>setN(Math.min(10,n+1))} class="h-10 w-10 rounded-full border border-gold text-xl">+</button></div></div></div>`}
   <label class="grid gap-2"><span class="font-serif text-xl font-bold">A message for the couple (optional)</span>
    <textarea rows="3" maxlength="200" value=${note} onInput=${e=>setNote(e.target.value)} class="w-full rounded-xl border px-4 py-3 outline-none focus:border-gold" style=${fld}></textarea></label>
   <button type="button" onClick=${send} class="shine rounded-full bg-gradient-to-br from-[#f8e6a8] to-gold px-8 py-3.5 font-medium text-maroon-d shadow-xl transition hover:-translate-y-1">Send RSVP on WhatsApp</button>
  </div><//></section>`}
