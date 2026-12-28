const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const english = document.documentElement.lang === 'en';
const tr = (pt, en) => english ? en : pt;
const cases = english ? [
 {name:"EasyTech Workspace",type:"Systems",tags:"Business systems · IT support",desc:"How users can now attach images while submitting a support ticket.",file:"EasyTech-Workspace",color:"#5aabff",bg:"#143375",info:["To add a screenshot, users had to go back and edit a ticket after submitting it. I worked with the team to let people paste or drag an image into the form while describing the issue.","We checked that the support team could open each image and that it stayed attached to the right ticket. I also helped improve the sales dashboard and validate inventory imports."]},
 {name:"Orders and delivery times",type:"Data",tags:"AnyMarket API · Power BI",desc:"A dashboard that shows which sales channels have the most overdue orders.",file:"AnyMarket-Orders",color:"#38e4c7",bg:"#07524f",info:["I integrated the AnyMarket API to update orders without creating duplicates. I organized delivery deadlines, tracking details and invoices, and filtered delivered and canceled orders out of the active queue.","In Power BI, the team can investigate delays by cause and marketplace. Switching between counts and percentages shows how the two measures can point to different priorities."],metrics:[[8,40],[12,100],[4,50]],unit:"Channel",subject:"late orders"},
 {name:"Process automation",type:"Automation",tags:"Business rules · Task management",desc:"Scheduling livestream preparation around weekends and holidays.",file:"Process-Automation",color:"#bb9aff",bg:"#402d78",info:["For a Monday livestream, the system used to create preparation tasks on Sunday. The team needed them on Friday, or earlier if Friday was a holiday.","I helped define the scheduling rule and update the automation to use the last business day before each stream. The test cases cover weekdays, holidays and repeat runs that could create duplicate tasks."]},
 {name:"Warranty claims",type:"Data",tags:"Google Sheets · Power BI",desc:"Comparing pending warranty claims across branches with different workloads.",file:"Warranty-Claims",color:"#ffb45f",bg:"#653c23",info:["The team was already logging warranty claims in Google Sheets. I connected the spreadsheet to Power BI so they could keep recording claims the same way.","I grouped claims by status and branch and added filters for date, brand and supplier. The team can compare the value of claims and the size of each backlog before deciding where to start."],metrics:[[9,30],[12,60],[3,30]],unit:"Branch",subject:"pending claims"}
] : [
 {name:"EasyTech Workspace",type:"Sistemas",tags:"Sistemas corporativos · Suporte de TI",desc:"Como a equipe passou a enviar imagens já na abertura de um chamado.",file:"EasyTech-Workspace",color:"#5aabff",bg:"#143375",info:["Quem abria um chamado precisava voltar ao registro para anexar uma imagem. Trabalhei com a equipe para permitir que o solicitante colasse ou arrastasse a imagem enquanto descrevia o problema.","Na validação, conferimos se a imagem chegava à equipe responsável e permanecia vinculada ao chamado certo. Também participei de melhorias no painel de vendas e na conferência das importações de estoque."]},
 {name:"Pedidos e prazos de entrega",type:"Dados",tags:"API do AnyMarket · Power BI",desc:"Um painel para identificar em quais canais os pedidos ficam fora do prazo.",file:"Pedidos-AnyMarket",color:"#38e4c7",bg:"#07524f",info:["Integrei a API do AnyMarket a uma rotina que atualiza os pedidos sem duplicá-los. Organizei prazos, rastreamento e notas fiscais e separei os pedidos entregues e cancelados da fila operacional.","No Power BI, a equipe consegue investigar os atrasos por motivo e por marketplace. A comparação abaixo mostra por que vale observar tanto o volume quanto a taxa de atrasos."],metrics:[[8,40],[12,100],[4,50]],unit:"Canal",subject:"atrasos"},
 {name:"Automação de processos",type:"Automação",tags:"Regras de negócio · Gestão de tarefas",desc:"Uma rotina que antecipa a preparação de transmissões ao vivo em fins de semana e feriados.",file:"Automacao-de-Processos",color:"#bb9aff",bg:"#402d78",info:["Uma transmissão marcada para segunda-feira gerava tarefas de preparação no domingo. A equipe precisava recebê-las ainda na sexta, ou antes, se houvesse um feriado.","Ajudei a definir a regra do último dia útil anterior à transmissão e participei do ajuste da rotina. Os testes cobrem dias de semana, feriados e a repetição da rotina para evitar tarefas duplicadas."]},
 {name:"Indicadores de garantia",type:"Dados",tags:"Google Sheets · Power BI",desc:"Como comparar pendências de garantia entre filiais com volumes diferentes de atendimento.",file:"Garantias-RMA",color:"#ffb45f",bg:"#653c23",info:["A equipe já registrava os pedidos de garantia no Google Sheets. Conectei a planilha ao Power BI para reunir os indicadores sem mudar a forma de registrar os atendimentos.","Organizei as solicitações por situação e filial, com filtros de período, marca e fornecedor. A equipe pode comparar o valor em garantia e as pendências antes de priorizar o atendimento."],metrics:[[9,30],[12,60],[3,30]],unit:"Filial",subject:"pendências"}
];
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join("");
function mesh(){
 const small=matchMedia('(max-width:760px)').matches;
 const lines=repeat(37,i=>{
 const t=i/36;
 return '<path d="M-140 '+(475-t*90)+' C270 '+(622+t*35)+' 350 '+(625-150*t)+' 660 '+(465+t*64)+' S905 '+(310+330*t)+' 1135 '+(391+t*69)+' S1410 '+(160+t*270)+' 1610 '+(72+260*t)+'" stroke-width="'+(i%9===0?1.45:.78)+'"/>';
 });
 $('#ondas').innerHTML='<svg viewBox="'+(small?'640 0 930 582':'0 0 1440 582')+'" preserveAspectRatio="none"><defs><linearGradient id="stream"><stop stop-color="#227cef" stop-opacity=".28"/><stop offset=".27" stop-color="#1089dd" stop-opacity=".05"/><stop offset=".43" stop-color="#168cf7" stop-opacity=".35"/><stop offset=".56" stop-color="#38e4e5" stop-opacity=".44"/><stop offset=".70" stop-color="#088a98" stop-opacity=".02"/><stop offset=".77" stop-color="#00ead2" stop-opacity=".08"/><stop offset=".88" stop-color="#38ffde" stop-opacity=".67"/><stop offset="1" stop-color="#00bfff" stop-opacity=".32"/></linearGradient></defs><g fill="none" stroke="url(#stream)">'+lines+'</g></svg>';
}
mesh();matchMedia('(max-width:760px)').addEventListener('change',mesh);
const artLabels = {
  "Central de chamados": "Support tickets",
  "Novo chamado": "New ticket",
  "Abertos": "Open",
  "Em análise": "In review",
  "Concluídos": "Closed",
  "Chamados recentes": "Recent tickets",
  "Acesso ao painel": "Dashboard access",
  "Cadastro de produto": "Product registration",
  "Anexo do chamado": "Ticket attachment",
  "Resolvido": "Resolved",
  "Aberto": "Open",
  "Visão geral de pedidos": "Order overview",
  "Garantias por filial": "Claims by branch",
  "Por canal": "By channel",
  "Por filial": "By branch",
  "Pedidos por período": "Orders over time",
  "Solicitações em aberto": "Open claims",
  "Prazos": "Delivery",
  "Situação": "Status",
  "Planejamento de lives": "Livestream schedule",
  "Agenda": "Calendar",
  "QUI": "THU",
  "SEX": "FRI",
  "SÁB": "SAT",
  "DOM": "SUN",
  "SEG": "MON",
  "Preparar": "Create",
  "tarefas": "tasks",
  "Live": "Stream",
  "Automação de tarefas": "Task automation",
  "Garantias  /  Power BI": "Warranties  /  Power BI"
};
function artwork(item,id){
 const color=item.color,white='#e9f2ff',muted='#9fadca';
 const rect=(x,y,w,h,fill,r=6,opacity=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" rx="'+r+'" opacity="'+opacity+'"/>';
 const txt=(x,y,label,size=13,fill=white)=>'<text x="'+x+'" y="'+y+'" font-family="DM, sans-serif" font-size="'+size+'" font-weight="700" fill="'+fill+'">'+(english ? artLabels[label] ?? label : label)+'</text>';
 const dots=repeat(3,i=>rect(18+i*13,16,7,7,i===0?color:muted,4,.85));
 const nav=rect(0,38,102,320,'#101e34',0)+repeat(6,i=>rect(10,51+i*39,82,30,i===0?color:'transparent',6,.16)+rect(18,61+i*39,10,10,i===0?color:muted,3)+rect(35,63+i*39,[48,34,41][i%3],6,i===0?color:muted,3,.6));
 const linechart='<path d="M0 99L25 74L54 85L85 50L110 57L143 32L174 39L206 8L234 18L270 -4L270 115H0Z" fill="url(#chart'+id+')"/><path d="M0 99L25 74L54 85L85 50L110 57L143 32L174 39L206 8L234 18L270 -4" fill="none" stroke="'+color+'" stroke-width="4" stroke-linejoin="round"/>';
 let pane='';
 if(id===0){
  pane=nav+txt(122,75,"Central de chamados",20)+rect(417,54,100,28,color)+txt(429,72,"Novo chamado",11,"#081725")+
  repeat(3,i=>rect(122+i*135,98,124,70,'#162a47')+txt(135+i*135,120,['Abertos','Em análise','Concluídos'][i],12,muted)+txt(135+i*135,153,['12','08','36'][i],25)+repeat(5,j=>rect(195+i*135+8*j,152-[8,15,12,20,26][(i+j)%5],5,[8,15,12,20,26][(i+j)%5],color,2)))+
  rect(122,181,395,147,'#12253f')+txt(137,207,'Chamados recentes',14)+repeat(3,i=>rect(138,221+31*i,14,14,color,7,.7)+txt(162,233+31*i,['Acesso ao painel','Cadastro de produto','Anexo do chamado'][i],12)+rect(413,219+31*i,89,18,i===0?'#2de1ba':color,8,.2)+txt(432,232+31*i,['Resolvido','Em análise','Aberto'][i],10,i===0?'#2de1ba':color));
 } else if(id===1||id===3){
  pane=txt(25,75,id===1?'Visão geral de pedidos':'Garantias por filial',21)+rect(425,53,90,27,'#233649')+txt(441,71,id===1?'Por canal':'Por filial',12)+
  repeat(3,i=>rect(25+i*168,95,155,67,'#16293b')+txt(38+i*168,116,item.unit+' '+'ABC'[i],12,muted)+txt(38+i*168,147,(id===1?[20,12,8]:[30,20,10])[i]+'%',24,color))+
  rect(25,174,309,172,'#122438')+txt(44,202,id===1?'Pedidos por período':'Solicitações em aberto',14)+
  '<g transform="translate(43 224)">'+repeat(4,i=>rect(0,i*32,270,1,'#ffffff',0,.10))+(id===1?linechart:repeat(12,i=>rect(2+i*23,110-[25,58,77,46,91,67][i%6],14,[25,58,77,46,91,67][i%6],color,4,.85)))+'</g>'+
  rect(345,174,171,172,'#122438')+txt(361,202,id===1?'Prazos':'Situação',14)+'<circle cx="430" cy="270" r="46" stroke="#334665" fill="none" stroke-width="17"/><circle cx="430" cy="270" r="46" fill="none" stroke="'+color+'" stroke-dasharray="211 289" transform="rotate(-90 430 270)" stroke-width="17"/>';
 } else{
  pane=txt(24,75,'Planejamento de lives',21)+rect(425,54,87,26,'#49366f')+txt(442,72,'Agenda',13)+
  repeat(5,i=>rect(23+i*100,100,92,195,'#17223e')+txt(36+i*100,127,['QUI','SEX','SÁB','DOM','SEG'][i],13,muted)+txt(36+i*100,157,['12','13','14','15','16'][i],22))+
  rect(129,171,80,58,color,7,.3)+txt(137,195,'Preparar',14)+txt(137,212,'tarefas',14)+rect(429,171,80,58,color)+txt(442,204,'Live',16,'#12132b')+'<path d="M207 200H428" stroke="'+color+'" stroke-dasharray="6 6" stroke-width="3"/>';
 }
 return '<svg viewBox="0 0 640 315" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="chart'+id+'" x2="0" y2="1"><stop stop-color="'+color+'" stop-opacity=".45"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></linearGradient><linearGradient id="bg'+id+'" x2="1" y2="1"><stop stop-color="'+item.bg+'"/><stop offset="1" stop-color="#101b2e"/></linearGradient><pattern id="dot'+id+'" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1" fill="#fff" opacity=".19"/></pattern></defs>'+rect(0,0,640,315,'url(#bg'+id+')',0)+rect(0,0,640,315,'url(#dot'+id+')',0)+'<g transform="translate(50 41) rotate('+(id%2?4:-4)+' 270 160)">'+rect(-6,-6,552,385,color,20,.22)+rect(0,0,540,375,'#0b1728',15)+dots+txt(79,24,['Workspace','AnyMarket  /  Power BI','Automação de tarefas','Garantias  /  Power BI'][id],12,muted)+rect(0,38,540,1,'#ffffff',0,.13)+pane+'</g></svg>';
}

// Each chart depicts the initial scenario or the result of the action shown.
function labArt(item,id){
  const c=item.color;
  const text=(x,y,label,size=20,fill='#ecf4ff',weight=700)=>
    `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}">${label}</text>`;
  const rect=(x,y,w,h,fill='#172942',r=10)=>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const dot=(x,y,r,fill=c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const muted='#adbed4';
  let chart='';
  if(item.render===stockLab){
    chart=text(67,111,tr('Canecas','Mugs'),21,c)+text(231,111,tr('Copos','Glasses'),21,muted)+
      repeat(2,i=>text(67,167+64*i,'AB'[i],26)+repeat(10,j=>rect(112+j*39,138+64*i,32,36,j<8-2*i?c:'#486080',5))+text(522,167+64*i,'10',26));
  } else if(item.render===eventLab){
    chart=rect(109,151,405,4,'#486080')+
      tr(['Confirmar','Preparar','Cancelar'],['Confirm','Prepare','Cancel']).map((s,k)=>{
        const x=123+190*k;
        return dot(x,153,39,'#233d60')+dot(x,153,29,k===2?c:'#101f35')+
          `<path d="${k===2?'M-10 -10L10 10M10 -10L-10 10':'M-12 0L-3 9L12 -8'}" transform="translate(${x} 153)" stroke="${k===2?'#132342':c}" stroke-width="5" stroke-linecap="round" fill="none"/>`+
          '<g text-anchor="middle">'+text(x,229,s,22)+'</g>';
      }).join('');
  } else if(item.render===importLab){
    chart=text(68,121,tr('6 linhas','6 rows'),32)+text(435,120,tr('1º lote','First run'),21,muted)+
      repeat(6,i=>rect(68+i*85,144,76,52,[c,c,c,'#55deca','#788dac','#ffad76'][i],8))+
      text(68,238,tr('3 inclusões','3 inserted'),22,c)+text(324,238,tr('1 rejeição','1 rejected'),22,'#ffad76');
  } else if(item.render===noticeLab){
    chart=tr(['Azul','Verde'],['Blue','Green']).map((s,i)=>{
      const x=68+267*i;
      return rect(x,100,235,141)+text(x+19,144,s,25)+dot(x+200,136,9,i?c:'#4ce5c9')+
        rect(x+19,166,196,2,'#344b66',1)+text(x+19,213,i?tr('1 pendente','1 unread'):tr('1 lido','1 read'),25,i?c:'#4ce5c9');
    }).join('');
  } else {
    chart=text(69,123,'R$ 100',40)+text(281,122,'+',32,muted)+text(342,123,'R$ 20',40,c)+
      rect(69,153,499,2,'#344b66',1)+text(69,220,'Total',26,muted)+text(339,222,'R$ 120',51,c);
  }
  return `<svg viewBox="0 0 640 315" aria-hidden="true" font-family="DM,Arial,sans-serif">
    <defs><linearGradient id="surface${id}" x2="1" y2="1"><stop stop-color="${item.bg}"/><stop offset="1" stop-color="#101b2e"/></linearGradient>
    <pattern id="grid${id}" width="20" height="20" patternUnits="userSpaceOnUse">${dot(3,3,1.2,'#ffffff30')}</pattern></defs>
    ${rect(0,0,640,315,'url(#surface'+id+')',0)}${rect(0,0,640,315,'url(#grid'+id+')',0)}
    <g stroke="${c}" stroke-opacity=".34" stroke-width="2">${rect(36,25,568,265,'#0b1728',18)}</g>
    ${repeat(3,i=>dot(68+i*16,59,4,i?muted:c))}${text(122,66,item.repo,19,muted)}${chart}</svg>`;
}

const firstLab=cases.length;
cases.push(...projects(tr));
const order=cases.map((_,i)=>i);
const displayOrder=order.slice(firstLab).concat(order.slice(0,firstLab));
$('#lista').innerHTML=displayOrder.map(i=>{
 const item=cases[i];
 const action=item.repo?tr('Testar exemplo','Try demo'):tr('Ver projeto','View project');
 const source=item.repo?codeRoot+item.repo:item.file+'.pdf';
 const label=item.repo?'GitHub':'PDF';
 return `<article class="card" data-id="${i}">
  <div class="art">${item.repo?labArt(item,i):artwork(item,i)}</div>
  <div class="copy">
    <span class="tags">${item.tags}</span>
    <h3>${item.name}</h3><span class="desc">${item.desc}</span>
    <div class="card-actions">
     <button class="inline" aria-haspopup="dialog" aria-label="${action} · ${item.name}">${action} →</button>
     <a class="source" href="${source}" aria-label="${label} · ${item.name}" target="_blank" rel="noopener">${label} ↗</a>
    </div>
  </div></article>`;
}).join('');
function pressed(node){[...node.parentElement.children].forEach(b=>b.setAttribute('aria-pressed',b===node))}
$$('.filters button').forEach(b=>b.onclick=()=>{pressed(b);$$('.card').forEach((el,i)=>el.hidden=b!==b.parentNode.firstElementChild&&cases[el.dataset.id].type!==b.textContent)});
const modal=$('dialog');
function toggle(set,draw){
 const group=$('.toggle');
 group.innerHTML=set.map(label=>'<button>'+label+'</button>').join('');
 [...group.children].forEach((b,i)=>b.onclick=()=>{pressed(b);draw(i)});
 group.firstChild.click();
}
function showCase(i){
 const item=cases[i];
 $('#area').textContent=item.type;
 if(item.repo){
  $('#conteudo').innerHTML=`<h2 id="case-title">${item.name}</h2><p>${item.note}</p>
   <div class="demo"><h3>${item.prompt}</h3>
   <small>${tr('Simulação local com dados fictícios','Local simulation with fictional data')}</small>
   <div id="controls"></div><div id="results" aria-live="polite"></div></div>
   <a class="btn primary" href="${codeRoot+item.repo}" target="_blank" rel="noopener">${tr('Ver código e testes','View code and tests')} ↗</a>`;
  item.render($('#controls'),$('#results'));
  modal.showModal();modal.scrollTop=0;
  return;
 }
 $('#conteudo').innerHTML='<h2 id="case-title">'+item.name+'</h2>'+item.info.map(s=>'<p>'+s+'</p>').join('')+'<div class="demo"></div><a class="btn" target="_blank" rel="noopener" href="'+item.file+'.pdf"><svg class="icon"><use href="#pdf"/></svg>'+tr("Abrir projeto em PDF","Open project PDF")+'</a>';
 const demo=$('.demo');
 if(item.metrics){
  demo.innerHTML='<h3>'+tr("Onde há mais "+item.subject+"?", "Which "+(i===1?"channel":"branch")+" has the most "+item.subject+"?")+'</h3><small>'+tr("Demonstração com dados fictícios","Demo with fictional data")+'</small><div class="toggle"></div><div id="valores" aria-live="polite"></div>';
  toggle(tr(['Percentual','Quantidade'],['Percentage','Count']),mode=>{
   const nums=item.metrics.map(([a,b])=>mode?a:100*a/b);
   $('#valores').innerHTML=nums.map((v,k)=>'<div class="metric"><span>'+item.unit+' '+'ABC'[k]+'</span><div class="meter"><i style="width:'+v*100/(mode?Math.max(...nums):100)+'%"></i></div><b>'+(mode?v+tr(' de ',' of ')+item.metrics[k][1]:v+'%')+'</b></div>').join('')+
   '<p>'+(english ? (mode ? item.unit+' B has the most '+item.subject+' ('+nums[1]+').' : item.unit+' A has the highest share of '+item.subject+' at '+nums[0]+'%.') : mode?'Em volume, '+(i===1?'o canal B':'a filial B')+' tem mais '+item.subject+' ('+nums[1]+').':'Em proporção, '+(i===1?'o canal A':'a filial A')+' lidera com '+nums[0]+'% de '+item.subject+'.')+'</p>';
  });
 }else if(i===0){
  demo.innerHTML='<h3>'+tr("Envio de uma imagem","Attaching an image")+'</h3><small>'+tr("Fluxo ilustrativo da central de chamados","Example support ticket workflow")+'</small><div class="toggle"></div><div aria-live="polite" id="passos"></div>';
  toggle(tr(['Antes','Com a melhoria'],['Before','After']),mode=>{$('#passos').innerHTML='<ol class="steps">'+(english ? (mode ? ['Describe the issue and paste or drag in an image.','Submit the ticket with the attachment.'] : ['Create and submit a ticket.','Open the ticket again to edit it.','Attach the image and save.']) : mode?['Descrever o problema e colar ou arrastar a imagem.','Enviar o chamado com o anexo.']:['Abrir e enviar o chamado.','Voltar ao registro para editar.','Adicionar a imagem e salvar.']).map(t=>'<li>'+t+'</li>').join('')+'</ol>'});
 }else{
  const days=english ? ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'] : ['segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado','domingo'];
  demo.innerHTML='<h3>'+tr('Quando criar as tarefas?','When should the tasks be created?')+'</h3><small>'+tr('Simulação com calendário fictício','Simulation with a fictional calendar')+'</small><label>'+tr('Dia da transmissão','Livestream day')+'<select>'+days.map(d=>'<option>'+d+'</option>').join('')+'</select></label><label><input type="checkbox"> <span id="feriado"></span></label><output aria-live="polite"></output>';
  function update(){
   const prior=d=>{do{d=(d+6)%7}while(d>4);return d};
   const d=$('.demo select').selectedIndex, p=prior(d);
   $('#feriado').textContent=english ? 'Treat '+days[p]+' as a holiday' : 'Considerar '+days[p]+' como feriado';
   const n=$('.demo input').checked?prior(p):p;
   $('output').textContent=english ? 'Create the tasks on '+days[n]+(d<=n?' of the previous week.':'.') : 'Criar as tarefas na '+days[n]+(d<=n?' da semana anterior.':'.');
  }
  demo.onchange=update;update();
 }
 modal.showModal();modal.scrollTop=0;
}
$$('.card').forEach(el=>{
 const i=Number(el.dataset.id);
 el.querySelector('button').onclick=()=>{
   if(cases[i].repo){
     const url=new URL(location.href);
     if(!english) url.searchParams.set('lang','pt');
     url.searchParams.set('project',cases[i].repo);
     url.searchParams.delete('category');
     url.hash='projetos';
     history.replaceState(null,'',url);
   }
   showCase(i);
 };
});
modal.addEventListener('close',()=>{
 const url=new URL(location.href);
 if(url.searchParams.has('project')){
   url.searchParams.delete('project');
   history.replaceState(null,'',url);
 }
});
$('#fechar').onclick=()=>modal.close();
modal.onclick=e=>{const b=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))modal.close()};
function menu(open){$('#menu').classList.toggle('open',open);$('#hamb').setAttribute('aria-expanded',open)}
$('#hamb').onclick=()=>menu(!$('#menu').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#hamb'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const sections=$$('main>section'),links=$$('#menu a');
function navActive(){
 let idx=sections.reduce((r,el,i)=>el.getBoundingClientRect().top<innerHeight*.32?i:r,0);
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)idx=3;
 links.forEach((a,i)=>{if(i===idx)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
window.addEventListener('scroll',navActive,{passive:true});navActive();

// Keep the current section and project category when switching languages.
const localeLinks = $$('.languages a');
const categories = $$('.filters button');
const selected = new URLSearchParams(location.search).get('category');
if (['1','2','3'].includes(selected)) categories[+selected].click();
function syncLanguages(){
 const idx = links.findIndex(a=>a.hasAttribute('aria-current'));
 const filter = categories.findIndex(b=>b.getAttribute('aria-pressed')==='true');
 for (const a of localeLinks) {
  const url = new URL(a.lang === 'en' ? 'en/' : '?lang=pt', new URL(english ? '../' : './', location.href));
  if(filter>0) url.searchParams.set('category',String(filter));
  if(idx>0) url.hash=links[idx].hash;
  a.href=url.pathname+url.search+url.hash;
 }
}
localeLinks.forEach(a=>a.addEventListener('click',e=>{
 if(a.hasAttribute('aria-current')) { e.preventDefault(); return; }
 syncLanguages();
}));

const requested=new URLSearchParams(location.search).get('project');
const deepLink=cases.findIndex(item=>item.repo===requested);
if(deepLink>=0) showCase(deepLink);
