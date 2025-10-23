
import { table, money } from './main.js';
let rows=[
  ['01/08/2024','Aluguel da cozinha','Aluguel',1200.00],
  ['03/08/2024','Compra de vegetais e carnes','Insumos',450.75],
  ['05/08/2024','Conta de luz','Contas',280.50],
];
function render(){
  table(document.getElementById('t-despesas'),
    ['Data','Descrição','Categoria','Valor','Ações'],
    rows.map(r=>[r[0],r[1],`<span class="badge">${r[2]}</span>`,money(r[3]),'<button class="btn ghost small">Editar</button>']));
}
render();
document.getElementById('d-add').addEventListener('click',()=>{
  const desc=document.getElementById('d-desc').value.trim();
  const val=parseFloat(document.getElementById('d-valor').value||'0');
  const data=document.getElementById('d-data').value;
  const cat=document.getElementById('d-cat').value;
  if(!desc||!data||!val){ alert('Preencha descrição, data e valor.'); return; }
  rows.unshift([new Date(data).toLocaleDateString('pt-BR'), desc, cat, val]);
  render();
});
document.getElementById('d-export').addEventListener('click',()=>{
  const csv=['data,descricao,categoria,valor',...rows.map(r=>r.join(','))].join('\n');
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  a.download='despesas.csv'; a.click();
});
