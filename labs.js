// Simulações locais dos cenários documentados nos repositórios.
const codeRoot = 'https://github.com/Pedroxhmartins/';
function projects(tr) {
  const systems = tr('Sistemas','Systems');
  const data = tr('Dados','Data');
  const automation = tr('Automação','Automation');
  return [
    {
      repo:'concilia-estoque', type:data, tags:'SQL · Python · SQLite', color:'#42e4d2', bg:'#065956',
      name:tr('Conciliação de estoque','Inventory reconciliation'),
      desc:tr('Dois relatórios somam dez unidades. Por que só um deles permite vender sete canecas?', 'Both reports show ten items in stock. Why can only one fill an order for seven mugs?'),
      note:tr('Compare os mesmos produtos na mesma loja e no mesmo horário. A consulta SQL também distingue um produto ausente de um saldo zero.', 'Compare the same products at one store at the same time. The SQL query also distinguishes a missing product from a zero balance.'),
      prompt:tr('Distribua as dez unidades da fonte B','Split the ten units in source B'),
      render:stockLab
    },
    {
      repo:'fluxo-eventos', type:systems, tags:'Python · FastAPI · SQLite', color:'#93baff', bg:'#1c438b',
      name:tr('API de eventos','Event lifecycle API'),
      desc:tr('Cancele uma oficina duas vezes e confira o que muda na agenda, no lembrete e no histórico.', 'Cancel a workshop twice and check its schedule, reminder and history.'),
      note:tr('O material da oficina já está pronto. A API controla as transições de estado e preserva o trabalho concluído quando o evento sai da agenda.', 'The workshop materials are ready. The API manages state transitions and preserves completed work when an event leaves the calendar.'),
      prompt:tr('Oficina de fotografia','Photography workshop'),
      render:eventLab
    },
    {
      repo:'importador-auditavel', type:automation, tags:'Python · CSV · SQLite', color:'#c8a5ff', bg:'#533488',
      name:tr('Importação com auditoria','Auditable CSV imports'),
      desc:tr('Seis linhas no arquivo, três novos produtos. Veja o destino de cada linha e repita o lote.', 'Six CSV rows, three new products. Trace what happened and run the batch again.'),
      note:tr('O importador compara cada linha com o catálogo e registra a decisão em JSON. A última linha não tem código de produto e fica fora do cadastro.', 'The importer checks each row against the catalog and logs its decision in JSON. The last row is missing a product code, so it stays out of the catalog.'),
      prompt:tr('Mesmo arquivo, duas execuções','One file, two runs'),
      render:importLab
    },
    {
      repo:'avisos-consistentes', type:automation, tags:'Python · SQLite', color:'#ffb56c', bg:'#713925',
      name:tr('Entrega de avisos','Notification delivery'),
      desc:tr('Abra um aviso em uma das caixas e simule um reenvio. A leitura continua registrada?', 'Open a message in one inbox and retry delivery. Does the read status survive?'),
      note:tr('Duas caixas recebem o mesmo aviso. O sistema identifica cada entrega pelo aviso e pelo destinatário para evitar duplicatas e manter as leituras independentes.', 'Two inboxes get the same message. The system tracks deliveries by message and recipient to prevent duplicates and keep read states independent.'),
      prompt:tr('Um aviso para dois perfis','One message, two recipients'),
      render:noticeLab
    },
    {
      repo:'simulador-valores', type:systems, tags:'Java 17 · BigDecimal · JUnit', color:'#f99bc6', bg:'#722c54',
      name:tr('Simulador de valores','Price simulator'),
      desc:tr('Em um orçamento de R$ 100, digitar 20 pode levar a R$ 20 ou R$ 120. Teste as duas operações.', 'With a starting price of R$100, entering 20 can yield R$20 or R$120. Try both operations.'),
      note:tr('A versão em Java usa BigDecimal e separa a base do adicional. Ao editar o adicional, o cálculo descarta o valor anterior e usa a base original.', 'The Java version uses BigDecimal and stores the base and the extra separately. Editing the extra replaces its previous value and keeps the original base.'),
      prompt:tr('Orçamento com base de R$ 100','Starting price of R$100'),
      render:priceLab
    }
  ];
}

function labRows(entries) {
  return entries.map(([name,value])=>`<div class="result-row"><span>${name}</span><b>${value}</b></div>`).join('');
}
function slider(label, max, value) {
  return `<label>${label}<input type="range" min="0" max="${max}" value="${value}"></label>`;
}
function stockLab(box, out) {
  box.innerHTML = slider(tr('Canecas na fonte B','Mugs in source B'),10,6);
  const range=box.querySelector('input');
  range.oninput=()=>{
    const n=Number(range.value);
    const pair=(a,b)=>`A · ${a} &nbsp; B · ${b}`;
    out.innerHTML=labRows([[tr('Canecas','Mugs'),pair(8,n)],[tr('Copos','Glasses'),pair(2,10-n)]])+
      '<output>'+ (n===8 ? tr('Os dois produtos conferem.','Both products match.') :
        tr('Diferença de ','The reports differ by ')+Math.abs(8-n)+tr(' por produto.',' per product.'))+'</output><p>'+
      (n>=7 ? tr('As duas fontes permitem vender sete canecas.','Both sources can fill the order for seven mugs.') :
      tr('Só a fonte A permite vender sete canecas.','Only source A can fill the order for seven mugs.'))+'</p>';
  };
  range.oninput();
}
function actionBar(box, actions) {
  box.classList.add('lab-actions');
  for(const [name,run] of actions){
    const button=document.createElement('button');
    button.textContent=name;
    button.onclick=run;
    box.append(button);
  }
}
function eventLab(box,out){
  let count=0;
  function draw(){
    out.innerHTML=labRows([
      [tr('Oficina','Workshop'),count?tr('Arquivada','Archived'):tr('Na agenda','Scheduled')],
      [tr('Lembrete','Reminder'),count?tr('Cancelado','Canceled'):tr('Pendente','Pending')],
      [tr('Material','Materials'),tr('Pronto','Ready')],
      [tr('Pedidos de cancelamento','Cancellation requests'),count],
      [tr('Cancelamentos registrados','Cancellations logged'),Number(count>0)]
    ]);
  }
  actionBar(box,[[tr('Cancelar oficina','Cancel workshop'),()=>{count++;draw()}],
    [tr('Reiniciar','Reset'),()=>{count=0;draw()}]]);
  draw();
}
function importLab(box,out){
  box.className='toggle';
  const labels=tr(['Incluídos','Atualizados','Sem alteração','Rejeitados'],['Inserted','Updated','Unchanged','Rejected']);
  toggle(tr(['Primeira vez','Repetir lote'],['First run','Run again']),i=>{
    const counts=i?[0,0,5,1]:[3,1,1,1];
    out.innerHTML=counts.map((n,k)=>`<div class="batch-row"><span>${labels[k]}</span><div class="meter"><i style="width:${n/6*100}%"></i></div><b>${n}</b></div>`).join('')+
      '<output>'+tr('6 linhas processadas','6 rows processed')+'</output>';
  });
}
function noticeLab(box,out){
  let read=false, retries=0;
  function draw(){
    out.innerHTML=labRows([
      [tr('Azul','Blue'),read?tr('1 aviso lido','1 read message'):tr('1 aviso pendente','1 unread message')],
      [tr('Verde','Green'),tr('1 aviso pendente','1 unread message')],
      [tr('Reenvios','Retries'),retries],
      [tr('Total de avisos nas caixas','Messages across inboxes'),2]
    ]);
  }
  actionBar(box,[[tr('Ler na Azul','Read in Blue'),()=>{read=true;draw()}],
    [tr('Reenviar','Retry'),()=>{retries++;draw()}],
    [tr('Reiniciar','Reset'),()=>{read=false;retries=0;draw()}]]);
  draw();
}
function priceLab(box,out){
  const money=new Intl.NumberFormat(english?'en-US':'pt-BR',{style:'currency',currency:'BRL'});
  box.innerHTML='<div class="toggle"></div>'+slider(tr('Valor informado em reais','Input amount in reais'),100,20);
  const range=box.querySelector('input');
  toggle(tr(['Substituir','Adicionar'],['Replace','Add']),add=>{
    range.oninput=()=>{
      const n=Number(range.value);
      out.innerHTML=labRows([[tr('Valor informado','Input'),money.format(n)],[tr('Base final','Final base'),money.format(add?100:n)],
        [tr('Adicional','Extra'),money.format(add?n:0)]])+
        '<output>Total · '+money.format(add?100+n:n)+'</output>';
    };
    range.oninput();
  });
}
