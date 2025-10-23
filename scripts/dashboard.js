
import { table, money } from './main.js';
const dias=['Seg','Ter','Qua','Qui','Sex','Sab','Dom'];
const receita=[1200,1100,1300,1500,1400,900,800];
const despesas=[600,700,650,800,750,500,400];

new Chart(document.getElementById('chart-rev-exp'),{
  type:'line',
  data:{ labels:dias, datasets:[
    { label:'Receita', data:receita, borderColor:'#EA1D2C', backgroundColor:'rgba(234,29,44,.12)', fill:true, tension:.35 },
    { label:'Despesas', data:despesas, borderColor:'#94a3b8', backgroundColor:'rgba(148,163,184,.12)', fill:true, tension:.35 }
  ]},
  options:{ plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}} }
});

new Chart(document.getElementById('chart-products'),{
  type:'bar',
  data:{ labels:['A','B','C','D','E'], datasets:[{ data:[1200,950,1100,800,700], backgroundColor:'#EA1D2C' }]},
  options:{ plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}} }
});

const rows=[
  ['Combo Burger','2023-10-27', money(35.60), '<span class="badge success">Completo</span>'],
  ['Pizza Margherita','2023-10-27', money(45.00), '<span class="badge success">Completo</span>'],
  ['Açaí Bowl','2023-10-26', money(19.00), '<span class="badge warning">Pendente</span>'],
  ['Coca-Cola 2L','2023-10-26', money(19.00), '<span class="badge danger">Cancelado</span>']
];
table(document.getElementById('t-recent'),['Produto','Data','Valor','Status'],rows);
