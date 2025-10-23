
import { table, money } from './main.js';
const data=[
  ['01/01/2023','#1234A','Venda',80.00,8.00,72.00],
  ['01/01/2023','#1234B','Taxa de Entrega',5.99,0.00,5.99],
  ['02/01/2023','#1235B','Venda',45.50,4.50,41.00],
  ['02/01/2023','#1235C','Gorjeta',12.00,0.00,12.00]
];
table(document.getElementById('t-receitas'),
  ['DATA','ID DO PEDIDO','TIPO DE RECEITA','VALOR BRUTO','TAXAS','VALOR LÍQUIDO'],
  data.map(r=>[r[0],r[1],r[2],money(r[3]),`<span style='color:#EA1D2C'>-${money(r[4])}</span>`,`<strong style='color:#0F9F4F'>${money(r[5])}</strong>`]));
document.getElementById('r-export').addEventListener('click',()=>{
  const csv=['DATA,ID,TIPO,BRUTO,TAXAS,LIQUIDO',...data.map(r=>r.join(','))].join('\n');
  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'})); const a=document.createElement('a');
  a.href=url; a.download='receitas.csv'; a.click(); URL.revokeObjectURL(url);
});
