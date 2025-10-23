
// inject sidebar
(async function(){
  const mount = document.getElementById('sidebar-mount');
  if(!mount) return;
  const html = await (await fetch('components/sidebar.html')).text();
  mount.innerHTML = html;
  // active link
  const path = location.pathname.split('/').pop();
  document.querySelectorAll('#sidebar-nav a').forEach(a=>{
    if(a.getAttribute('href') === path){ a.classList.add('active','fw'); }
  });
})();

// helpers
export function money(n){ try{return n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}catch(e){return 'R$ '+n} }
export function table(el, head, rows){
  el.innerHTML = `<thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead>`+
                 `<tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>`;
}
