
import { table } from './main.js';
const API = (p)=>`http://localhost:3000/api/${p}`;

async function listPartners(){ return (await fetch(API('partners?_sort=id&_order=desc'))).json(); }
async function createPartner(data){
  return (await fetch(API('partners'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})).json();
}
async function updatePartner(id,data){
  return (await fetch(API(`partners/${id}`),{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})).json();
}
async function deletePartner(id){ await fetch(API(`partners/${id}`),{method:'DELETE'}); }

function render(rows){
  const head=['ID','Nome','E-mail','CNPJ','Status','Ações'];
  const body=rows.map(p=>[
    p.id, p.name, p.email, p.cnpj||'-',
    `<span class="badge ${p.status==='ativo'?'success':'warning'}">${p.status}</span>`,
    `<button class="btn ghost small" data-edit="${p.id}">Editar</button>
     <button class="btn light small" data-del="${p.id}">Excluir</button>`
  ]);
  table(document.getElementById('p-table'),head,body);
}

async function refresh(){ render(await listPartners()); }
refresh();

document.getElementById('p-form').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const data={
    name:document.getElementById('p-name').value.trim(),
    email:document.getElementById('p-email').value.trim(),
    cnpj:document.getElementById('p-cnpj').value.trim(),
    status:document.getElementById('p-status').value
  };
  if(!data.name||!data.email){ alert('Preencha nome e e-mail'); return; }
  await createPartner(data); e.target.reset(); refresh();
});

document.getElementById('p-table').addEventListener('click', async (e)=>{
  const del=e.target.closest('[data-del]'); const edit=e.target.closest('[data-edit]');
  if(del){ const id=del.getAttribute('data-del'); if(confirm('Excluir parceiro?')){ await deletePartner(id); refresh(); } }
  if(edit){ const id=edit.getAttribute('data-edit'); const name=prompt('Novo nome:'); if(name){ await updatePartner(id,{name}); refresh(); } }
});

document.getElementById('p-refresh').addEventListener('click', refresh);
