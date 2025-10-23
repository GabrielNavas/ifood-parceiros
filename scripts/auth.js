
const tabLogin=document.getElementById('tab-login');
const tabCad=document.getElementById('tab-cadastrar');
const formLogin=document.getElementById('form-login');
let formCad;

tabLogin.addEventListener('click',()=>{
  tabLogin.classList.add('active'); tabCad.classList.remove('active');
  formLogin.classList.remove('hidden'); if(formCad) formCad.classList.add('hidden');
});
tabCad.addEventListener('click',()=>{
  tabCad.classList.add('active'); tabLogin.classList.remove('active');
  if(!formCad){
    formCad=document.createElement('form');
    formCad.id='form-cadastrar';
    formCad.innerHTML=`
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px">
        <label>Nome<input class="input" placeholder="Seu nome completo"></label>
        <label>E-mail<input class="input" type="email" placeholder="nome@exemplo.com"></label>
        <label>Senha<input class="input" type="password" placeholder="Crie uma senha"></label>
        <label>CNPJ (opcional)<input class="input" placeholder="00.000.000/0000-00"></label>
      </div>
      <button class="btn" style="width:100%;margin-top:12px">Criar conta</button>`;
    formLogin.insertAdjacentElement('afterend',formCad);
  }
  formLogin.classList.add('hidden'); formCad.classList.remove('hidden');
});
formLogin.addEventListener('submit',e=>{
  e.preventDefault();
  const pass=formLogin.querySelector('input[type="password"]').value;
  if(pass==='123456'){ location.href='dashboard.html'; }
  else alert('Senha inválida. Use 123456 para demo.');
});
