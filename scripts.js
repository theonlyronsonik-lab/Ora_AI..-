
document.addEventListener('DOMContentLoaded', function(){
  const saved = localStorage.getItem('ora_theme') || 'dark';
  if(saved === 'dark') document.documentElement.classList.add('dark');
  const header = document.getElementById('site-header');
  if(saved === 'dark' && header) header.classList.add('dark');
  const btn = document.getElementById('theme-toggle');
  if(btn){ btn.textContent = saved === 'dark' ? 'Light' : 'Dark'; btn.addEventListener('click', ()=>{
    document.documentElement.classList.toggle('dark');
    if(header) header.classList.toggle('dark');
    const mode = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('ora_theme', mode);
    btn.textContent = mode === 'dark' ? 'Light' : 'Dark';
  }) }

  // typed hero
  const typed = document.getElementById('typed');
  if(typed){ const words=['Think.','Design.','Build. With Ora AI.']; let i=0; function type(word, cb){ typed.textContent=''; let j=0; function t(){ if(j<=word.length){ typed.textContent = word.substring(0,j); j++; setTimeout(t,60);} else setTimeout(cb,900)} t()} function loop(){ type(words[i], ()=>{ i=(i+1)%words.length; loop(); }) } setTimeout(loop,300) }

  // Ask Ora demo
  const askBtn = document.getElementById('ask');
  if(askBtn){ askBtn.addEventListener('click', ()=>{
    const mode = document.getElementById('mode').value;
    const prompt = document.getElementById('prompt').value.trim();
    const out = document.getElementById('answer');
    if(!prompt){ out.textContent = 'Please ask a question about design, estimation or documentation.'; return; }
    out.textContent = 'Ora is thinking...';
    setTimeout(()=>{
      const samples = {
        'General': `Hello! I can help summarize reports, suggest improvements, or generate draft text based on your prompt. Example: For "${prompt}" try specifying dimensions and materials for better estimates.`,
        'Estimate': `Estimate (simulated): For input "${prompt}", approximate materials: Concrete 3.2 m3, Steel 120 kg. Please verify with actual calculations.`,
        'Rewrite': `Rewritten: ${prompt.slice(0,200)}... (clearer, more professional)`
      };
      out.textContent = samples[mode] || samples['General'];
    },900);
  }) }

  // auth localStorage mock
  const signup = document.getElementById('signup');
  if(signup){ signup.addEventListener('submit', function(e){ e.preventDefault(); const name=document.getElementById('name').value; const email=document.getElementById('email').value; localStorage.setItem('ora_user', JSON.stringify({name,email})); document.getElementById('msg').textContent = 'Account created. Redirecting...'; setTimeout(()=>{ window.location = '/writing.html' },800) }) }

  // support form
  const support = document.getElementById('support');
  if(support){ support.addEventListener('submit', function(e){ e.preventDefault(); document.getElementById('supportmsg').textContent = 'Support message sent (simulated).'; support.reset(); }) }
});
