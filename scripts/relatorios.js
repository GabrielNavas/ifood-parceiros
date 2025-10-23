
import { table, money } from './main.js';
new Chart(document.getElementById('chart-rel'),{
  type:'bar',
  data:{ labels:['Semana 1','Semana 2','Semana 3','Semana 4'], datasets:[{ data:[4000,6200,3100,7800], backgroundColor:'#EA1D2C'}] },
  options:{ plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}} }
});
const trans=[
  ['30/06/2024','Pedido #12345','Venda', 35.90],
  ['29/06/2024','Taxa de entrega iFood','Taxa', -6.90],
  ['28/06/2024','Promoção "Compre 1 leve 2"','Promoção', -19.00],
  ['27/06/2024','Pedido #12344','Venda', 28.50],
];
table(document.getElementById('t-rel'),['DATA','DESCRIÇÃO','CATEGORIA','VALOR'], trans.map(t=>[t[0],t[1],t[2], t[3]<0?`<span style='color:#EA1D2C'>${money(t[3])}</span>`:money(t[3]) ]));
