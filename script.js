"use strict";
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var BRL=function(v){return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0})};
var BRL2=function(v){return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})};
var initials=function(n){return n.split(" ").map(function(p){return p[0]}).slice(0,2).join("").toUpperCase()};
var GRADS=["linear-gradient(135deg,#7c3aed,#a855f7)","linear-gradient(135deg,#ec4899,#f472b6)","linear-gradient(135deg,#0891b2,#22d3ee)","linear-gradient(135deg,#d97706,#fbbf24)","linear-gradient(135deg,#059669,#34d399)","linear-gradient(135deg,#4f46e5,#818cf8)"];

/* ---------------- Dados de exemplo ---------------- */
var ORDERS=[
 {id:"#10482",client:"Maria Clara Souza",product:"Fone Bluetooth Pro",date:"18/12/2026",value:349,status:"Pendente"},
 {id:"#10481",client:"Lucas Almeida",product:"Tênis Runner Air",date:"18/12/2026",value:529,status:"Enviado"},
 {id:"#10480",client:"Ana Beatriz Lima",product:"Kit Skincare Vitamina C",date:"18/12/2026",value:219,status:"Pendente"},
 {id:"#10479",client:"Rafael Torres",product:"Smartwatch Fit X2",date:"17/12/2026",value:899,status:"Entregue"},
 {id:"#10478",client:"Juliana Castro",product:"Mochila Urban Couro",date:"17/12/2026",value:459,status:"Enviado"},
 {id:"#10477",client:"Pedro Henrique Melo",product:"Teclado Mecânico RGB",date:"17/12/2026",value:389,status:"Entregue"},
 {id:"#10476",client:"Fernanda Rocha",product:"Luminária Aurora LED",date:"16/12/2026",value:279,status:"Entregue"},
 {id:"#10475",client:"Gabriel Santos",product:"Camiseta Oversized Preta",date:"16/12/2026",value:119,status:"Cancelado"},
 {id:"#10474",client:"Camila Ferreira",product:"Perfume Flor de Liz 100ml",date:"15/12/2026",value:329,status:"Entregue"},
 {id:"#10473",client:"Thiago Barbosa",product:"Caixa de Som Pulse 360",date:"15/12/2026",value:649,status:"Pendente"},
 {id:"#10472",client:"Larissa Mendes",product:"Relógio Minimalista Rosé",date:"14/12/2026",value:579,status:"Entregue"},
 {id:"#10471",client:"Bruno Carvalho",product:"Cadeira Gamer Vortex",date:"14/12/2026",value:1299,status:"Enviado"}
];
var PRODUCTS=[
 {name:"Fone Bluetooth Pro",cat:"Eletrônicos",price:349,sold:44,stock:64,icon:"head"},
 {name:"Smartwatch Fit X2",cat:"Eletrônicos",price:899,sold:20,stock:38,icon:"watch"},
 {name:"Tênis Runner Air",cat:"Moda",price:529,sold:30,stock:92,icon:"shoe"},
 {name:"Kit Skincare Vitamina C",cat:"Beleza",price:219,sold:48,stock:8,icon:"spark"},
 {name:"Mochila Urban Couro",cat:"Moda",price:459,sold:17,stock:47,icon:"bag"},
 {name:"Luminária Aurora LED",cat:"Casa",price:279,sold:28,stock:71,icon:"lamp"},
 {name:"Caixa de Som Pulse 360",cat:"Eletrônicos",price:649,sold:8,stock:25,icon:"speaker"},
 {name:"Perfume Flor de Liz 100ml",cat:"Beleza",price:329,sold:5,stock:54,icon:"drop"},
 {name:"Jogo de Panelas Granito",cat:"Casa",price:749,sold:12,stock:19,icon:"pot"}
];
var CLIENTS=[
 {name:"Maria Clara Souza",city:"Ponta Grossa · PR",seg:"VIP",orders:34,spent:12840,since:"2023"},
 {name:"Rafael Torres",city:"Curitiba · PR",seg:"VIP",orders:28,spent:10420,since:"2023"},
 {name:"Ana Beatriz Lima",city:"São Paulo · SP",seg:"Frequente",orders:17,spent:6230,since:"2024"},
 {name:"Lucas Almeida",city:"Londrina · PR",seg:"Frequente",orders:15,spent:5980,since:"2024"},
 {name:"Juliana Castro",city:"Belo Horizonte · MG",seg:"Frequente",orders:12,spent:4710,since:"2024"},
 {name:"Pedro Henrique Melo",city:"Joinville · SC",seg:"Novo",orders:2,spent:768,since:"2026"},
 {name:"Fernanda Rocha",city:"Florianópolis · SC",seg:"Novo",orders:1,spent:279,since:"2026"},
 {name:"Camila Ferreira",city:"Porto Alegre · RS",seg:"Frequente",orders:11,spent:4125,since:"2025"},
 {name:"Gabriel Santos",city:"Maringá · PR",seg:"Novo",orders:3,spent:1047,since:"2026"}
];
var NOTIFS=[
 {title:"Novo pedido recebido",text:"Maria Clara Souza comprou um Fone Bluetooth Pro por R$ 349.",time:"há 12 min",color:0},
 {title:"Estoque baixo",text:"Kit Skincare Vitamina C tem apenas 8 unidades restantes.",time:"há 1 h",color:3},
 {title:"Meta quase batida 🎯",text:"Você alcançou 78% da meta de receita de dezembro.",time:"há 3 h",color:1}
];
var ICONS={
 head:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 15v-2a8 8 0 0116 0v2"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/></svg>',
 watch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="7" y="6" width="10" height="12" rx="3"/><path d="M10 6l.7-3h2.6L14 6M10 18l.7 3h2.6L14 18M12 10v2.5l1.8 1"/></svg>',
 shoe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 16c4 0 6-1 8-3l3-3 3 2c2 1.2 4 1.6 6 2v3H2v-1z"/><path d="M2 20h20"/></svg>',
 spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/></svg>',
 bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 12H6.2L5 8z"/><path d="M8.5 10V6.5a3.5 3.5 0 017 0V10"/></svg>',
 lamp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6l3 8H6L9 3zM12 11v7M8 21h8M12 18v3"/></svg>',
 speaker:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="6" y="3" width="12" height="18" rx="3"/><circle cx="12" cy="14.5" r="3.4"/><circle cx="12" cy="7.5" r="1.3"/></svg>',
 drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3s6 6.6 6 11a6 6 0 01-12 0c0-4.4 6-11 6-11z"/></svg>',
 pot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 10h16v3a8 8 0 01-16 0v-3zM2 10h20M9 6.5c1-1.4 5-1.4 6 0"/></svg>'
};

/* ---------------- Navegação ---------------- */
var TITLES={
 visao:["Visão geral","Olá, Jonathan 👋 Aqui está o resumo da sua loja hoje."],
 vendas:["Vendas","Acompanhe o desempenho comercial da loja."],
 produtos:["Produtos","Catálogo, preços e níveis de estoque."],
 clientes:["Clientes","Quem compra na sua loja e quanto já gastou."],
 pedidos:["Pedidos","Busque, filtre e acompanhe cada pedido."],
 config:["Configurações","Perfil da loja, alertas e aparência do painel."]
};
var counted={};
function showView(name){
  $$(".view").forEach(function(v){v.classList.toggle("active",v.id==="view-"+name)});
  $$(".nav-item").forEach(function(b){b.classList.toggle("active",b.dataset.view===name)});
  $("#pageTitle").textContent=TITLES[name][0];
  $("#pageSub").textContent=TITLES[name][1];
  closeSidebar();
  animateIn($("#view-"+name));
  window.scrollTo({top:0,behavior:"smooth"});
}
document.addEventListener("click",function(e){
  var b=e.target.closest(".nav-item"); if(b) showView(b.dataset.view);
});
document.addEventListener("click",function(e){
  var g=e.target.closest("[data-goto]"); if(g) showView(g.dataset.goto);
});

/* sidebar mobile */
function closeSidebar(){$("#mobileNav").classList.remove("open")}
$("#menuBtn").addEventListener("click",function(){$("#mobileNav").classList.toggle("open")});

/* ---------------- Animações ---------------- */
function animateCount(el){
  var target=parseFloat(el.dataset.count),fmt=el.dataset.format,dur=1400,t0=null;
  function frame(t){
    if(!t0)t0=t;
    var p=Math.min((t-t0)/dur,1),ease=1-Math.pow(1-p,3),v=target*ease;
    if(fmt==="currency")el.textContent=BRL(v);
    else if(fmt==="currency2")el.textContent=BRL2(v);
    else if(fmt==="percent")el.textContent=v.toLocaleString("pt-BR",{minimumFractionDigits:1,maximumFractionDigits:1})+"%";
    else if(fmt==="percent0")el.textContent=Math.round(v)+"%";
    else el.textContent=Math.round(v).toLocaleString("pt-BR");
    if(p<1)requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function animateIn(scope){
  $$("[data-count]",scope).forEach(function(el){
    if(!counted[el.dataset.count+el.dataset.format]){counted[el.dataset.count+el.dataset.format]=1;animateCount(el)}
  });
  requestAnimationFrame(function(){
    $$("[data-progress]",scope).forEach(function(i){i.style.width=i.dataset.progress+"%"});
    $$(".bar-col .col",scope).forEach(function(c){c.style.height=c.dataset.h+"%"});
  });
}

/* ---------------- Gráfico de receita (SVG) ---------------- */
var SERIES={
 "7d":{labels:["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"],values:[2840,3120,2690,3580,4210,4890,3850],sub:"Últimos 7 dias"},
 "30d":{labels:["Sem 1","Sem 2","Sem 3","Sem 4"],values:[16800,19450,22100,25450],sub:"Últimos 30 dias (por semana)"},
 "12m":{labels:["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"],values:[42100,38900,45200,51800,49300,55600,61200,58900,67400,72100,83400,93600],sub:"Últimos 12 meses"}
};
function drawChart(period){
  var s=SERIES[period],W=720,H=300,padL=58,padR=18,padT=22,padB=38;
  var max=Math.max.apply(null,s.values)*1.15;
  var x=function(i){return padL+i*(W-padL-padR)/(s.values.length-1)};
  var y=function(v){return padT+(1-v/max)*(H-padT-padB)};
  var pts=s.values.map(function(v,i){return [x(i),y(v)]});
  var line="M"+pts.map(function(p){return p[0].toFixed(1)+","+p[1].toFixed(1)}).join(" L");
  var area=line+" L"+x(s.values.length-1)+","+(H-padB)+" L"+padL+","+(H-padB)+" Z";
  var grid="",i,gv;
  for(i=0;i<=4;i++){gv=max*i/4;
    grid+='<line class="gridline" x1="'+padL+'" x2="'+(W-padR)+'" y1="'+y(gv)+'" y2="'+y(gv)+'"/>'+
          '<text class="axis" x="'+(padL-10)+'" y="'+(y(gv)+4)+'" text-anchor="end">'+(gv>=1000?Math.round(gv/1000)+"k":Math.round(gv))+'</text>';
  }
  var labels=s.labels.map(function(l,i){return '<text class="axis" x="'+x(i)+'" y="'+(H-12)+'" text-anchor="middle">'+l+'</text>'}).join("");
  var dots=pts.map(function(p,i){
    return '<circle class="pt" data-i="'+i+'" cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="#a855f7" stroke="#fff" stroke-width="2.5" style="cursor:pointer;transition:r .2s"/>';
  }).join("");
  var total=s.values.reduce(function(a,b){return a+b},0);
  $("#chartSub").textContent=s.sub+" · total de "+BRL(total);
  $("#revenueChart").innerHTML=
    '<defs><linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">'+
    '<stop offset="0%" stop-color="#a855f7" stop-opacity=".45"/><stop offset="100%" stop-color="#a855f7" stop-opacity="0"/></linearGradient>'+
    '<linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">'+
    '<stop offset="0%" stop-color="#8b5cf6"/><stop offset="60%" stop-color="#a855f7"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs>'+
    grid+
    '<path d="'+area+'" fill="url(#areaGrad)"><animate attributeName="opacity" from="0" to="1" dur="1s" fill="freeze"/></path>'+
    '<path id="revLine" d="'+line+'" fill="none" stroke="url(#lineGrad)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'+
    labels+dots;
  var path=$("#revLine"),len=path.getTotalLength();
  path.style.strokeDasharray=len;path.style.strokeDashoffset=len;
  path.getBoundingClientRect();
  path.style.transition="stroke-dashoffset 1.3s cubic-bezier(.22,1,.36,1)";
  path.style.strokeDashoffset="0";
  var tip=$("#chartTip"),svg=$("#revenueChart");
  $$(".pt",svg).forEach(function(c){
    function show(){
      var i=+c.dataset.i,rect=svg.getBoundingClientRect(),wrap=svg.parentElement.getBoundingClientRect();
      c.setAttribute("r","8");
      tip.innerHTML="<span>"+s.labels[i]+"</span>"+BRL(s.values[i]);
      tip.style.left=(rect.left-wrap.left+pts[i][0]/W*rect.width)+"px";
      tip.style.top=(rect.top-wrap.top+pts[i][1]/H*rect.height-8)+"px";
      tip.classList.add("show");
    }
    c.addEventListener("mouseenter",show);
    c.addEventListener("click",show);
    c.addEventListener("mouseleave",function(){c.setAttribute("r","5");tip.classList.remove("show")});
  });
}
$("#periodSeg").addEventListener("click",function(e){
  var b=e.target.closest("button");if(!b)return;
  $$("button",this).forEach(function(x){x.classList.toggle("active",x===b)});
  drawChart(b.dataset.period);
});

/* ---------------- Donut ---------------- */
var CATS=[
 {name:"Eletrônicos",pct:42,color:"#a855f7"},
 {name:"Moda",pct:27,color:"#ec4899"},
 {name:"Casa",pct:18,color:"#22d3ee"},
 {name:"Beleza",pct:13,color:"#fbbf24"}
];
(function donut(){
  var C=2*Math.PI*76,offset=0,html="";
  CATS.forEach(function(c){
    var seg=C*c.pct/100;
    html+='<circle class="donut-seg" cx="95" cy="95" r="76" fill="none" stroke="'+c.color+'" stroke-width="24" '+
      'stroke-dasharray="0 '+C+'" stroke-dashoffset="'+(-offset)+'" data-seg="'+(seg-4)+' '+C+'"/>';
    offset+=seg;
  });
  $("#donutSegs").innerHTML=html;
  $("#donutLegend").innerHTML=CATS.map(function(c){
    return "<div><i style='background:"+c.color+"'></i>"+c.name+"<span>"+c.pct+"%</span><b>"+BRL(93600*c.pct/100)+"</b></div>";
  }).join("");
  setTimeout(function(){
    $$(".donut-seg").forEach(function(s){s.setAttribute("stroke-dasharray",s.dataset.seg)});
  },250);
})();

/* ---------------- Produtos ---------------- */
function topProducts(){
  var ranked=PRODUCTS.slice().sort(function(a,b){return b.price*b.sold-a.price*a.sold}).slice(0,5);
  var max=ranked[0].price*ranked[0].sold;
  $("#topProducts").innerHTML=ranked.map(function(p,i){
    return '<div class="prod-row"><div class="thumb" style="background:'+GRADS[i%GRADS.length]+'">'+initials(p.name)+'</div>'+
      '<div class="info"><b>'+p.name+'</b><small>'+p.sold.toLocaleString("pt-BR")+' vendidos</small>'+
      '<div class="bar"><i data-progress="'+Math.round(p.price*p.sold/max*100)+'"></i></div></div>'+
      '<div class="amt"><b>'+BRL(p.price*p.sold)+'</b><br><span>▲ '+(6+i*2)+'%</span></div></div>';
  }).join("");
}
function renderProducts(cat){
  var list=PRODUCTS.filter(function(p){return cat==="todos"||p.cat===cat});
  $("#productCount").textContent=list.length+" produtos"+(cat==="todos"?" no catálogo":" em "+cat);
  $("#productGrid").innerHTML=list.map(function(p,i){
    var stockPct=Math.min(100,Math.round(p.stock/1.2));
    return '<article class="card pcard"><div class="cover" style="background:'+GRADS[(i+PRODUCTS.indexOf(p))%GRADS.length]+'">'+
      '<span class="tag">'+p.cat+'</span>'+ICONS[p.icon]+'</div>'+
      '<h3>'+p.name+'</h3><p class="muted" style="font-size:.85rem">'+p.sold.toLocaleString("pt-BR")+' vendidos no mês</p>'+
      '<div class="row"><span class="price">'+BRL(p.price)+'</span>'+
      '<span class="stock'+(p.stock<10?" low":"")+'">'+(p.stock<10?"⚠ ":"")+'Estoque: '+p.stock+'</span></div>'+
      '<div class="bar"><i data-progress="'+stockPct+'"></i></div><small>Nível de estoque</small></article>';
  }).join("");
  animateIn($("#view-produtos"));
}
$("#productFilters").addEventListener("click",function(e){
  var b=e.target.closest(".chip");if(!b)return;
  $$(".chip",this).forEach(function(x){x.classList.toggle("active",x===b)});
  renderProducts(b.dataset.cat);
});

/* ---------------- Clientes ---------------- */
function renderClients(seg){
  var list=CLIENTS.filter(function(c){return seg==="todos"||c.seg===seg});
  $("#clientCount").textContent=list.length+" clientes"+(seg==="todos"?" em destaque":" no segmento "+seg);
  $("#clientGrid").innerHTML=list.map(function(c,i){
    return '<article class="card ccard"><div class="top"><div class="mini" style="background:'+GRADS[i%GRADS.length]+'">'+initials(c.name)+'</div>'+
      '<div><h3>'+c.name+'</h3><small>'+c.city+'</small></div><span class="seg-tag">'+c.seg+'</span></div>'+
      '<div class="stats"><div><b>'+c.orders+'</b><span>Pedidos</span></div>'+
      '<div><b>'+BRL(c.spent)+'</b><span>Total gasto</span></div>'+
      '<div><b>'+c.since+'</b><span>Cliente desde</span></div></div></article>';
  }).join("");
}
$("#clientFilters").addEventListener("click",function(e){
  var b=e.target.closest(".chip");if(!b)return;
  $$(".chip",this).forEach(function(x){x.classList.toggle("active",x===b)});
  renderClients(b.dataset.seg);
});

/* ---------------- Pedidos ---------------- */
function statusClass(s){return "st-"+s.toLowerCase()}
function orderRow(o,full,i){
  var cells='<td><div class="who"><span class="mini" style="background:'+GRADS[i%GRADS.length]+'">'+initials(o.client)+'</span>'+
    '<span>'+o.client+(full?"":"<small>"+o.id+" · "+o.date+"</small>")+'</span></div></td>';
  if(full)cells+='<td data-label="Pedido" class="muted">'+o.id+'</td>';
  cells+='<td data-label="Produto">'+o.product+'</td>';
  if(full)cells+='<td data-label="Data" class="muted">'+o.date+'</td>';
  cells+='<td data-label="Valor" class="money">'+BRL(o.value)+'</td>'+
         '<td data-label="Status"><span class="status '+statusClass(o.status)+'">'+o.status+'</span></td>';
  return "<tr>"+cells+"</tr>";
}
var orderFilter="todos",orderQuery="";
function renderOrders(){
  var list=ORDERS.filter(function(o){
    var okStatus=orderFilter==="todos"||o.status===orderFilter;
    var q=orderQuery.toLowerCase();
    var okQ=!q||(o.client+" "+o.product+" "+o.id).toLowerCase().indexOf(q)>-1;
    return okStatus&&okQ;
  });
  $("#orderCount").textContent=list.length+" de "+ORDERS.length+" pedidos";
  $("#allOrders").innerHTML=list.length?list.map(function(o,i){return orderRow(o,true,i)}).join("")
    :'<tr class="empty-row"><td colspan="6">Nenhum pedido encontrado. Tente outra busca ou filtro. 🔍</td></tr>';
}
$("#orderFilters").addEventListener("click",function(e){
  var b=e.target.closest(".chip");if(!b)return;
  $$(".chip",this).forEach(function(x){x.classList.toggle("active",x===b)});
  orderFilter=b.dataset.status;renderOrders();
});
$("#orderSearch").addEventListener("input",function(){orderQuery=this.value.trim();renderOrders()});

/* ---------------- Vendas: barras ---------------- */
(function weekBars(){
  var days=[["Seg",2840],["Ter",3120],["Qua",2690],["Qui",3580],["Sex",4210],["Sáb",4890],["Dom",3850]];
  var max=4890;
  $("#weekBars").innerHTML=days.map(function(d){
    return '<div class="bar-col"><b>'+BRL(d[1])+'</b><div class="col'+(d[1]===max?" hot":"")+'" data-h="'+Math.round(d[1]/max*78)+'" title="'+d[0]+': '+BRL(d[1])+'"></div><span>'+d[0]+'</span></div>';
  }).join("");
})();

/* ---------------- Notificações ---------------- */
function renderNotifs(){
  $("#notifList").innerHTML=NOTIFS.length?NOTIFS.map(function(n){
    return '<div class="notif"><div class="dot" style="background:'+GRADS[n.color]+';color:#fff">'+
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 9a6 6 0 10-12 0c0 6-2.5 7-2.5 7h17S18 15 18 9zM10 20a2.2 2.2 0 004 0"/></svg></div>'+
      '<div><b>'+n.title+'</b><p>'+n.text+'</p><time>'+n.time+'</time></div></div>';
  }).join(""):'<p class="muted" style="padding:14px 4px">Tudo em dia! Nenhuma notificação nova. ✨</p>';
  $("#bellBadge").style.display=NOTIFS.length?"grid":"none";
  $("#bellBadge").textContent=NOTIFS.length;
}
$("#bellBtn").addEventListener("click",function(e){
  e.stopPropagation();$("#notifPanel").classList.toggle("open");
});
$("#markRead").addEventListener("click",function(){
  NOTIFS=[];renderNotifs();toast("Notificações marcadas como lidas ✓");
});
document.addEventListener("click",function(e){
  if(!e.target.closest("#notifPanel"))$("#notifPanel").classList.remove("open");
  if(!e.target.closest(".search"))$("#searchResults").classList.remove("open");
});

/* ---------------- Busca global ---------------- */
$("#globalSearch").addEventListener("input",function(){
  var q=this.value.trim().toLowerCase(),box=$("#searchResults");
  if(q.length<2){box.classList.remove("open");return}
  var hits=[];
  PRODUCTS.forEach(function(p){if(p.name.toLowerCase().indexOf(q)>-1)hits.push({label:p.name,kind:"Produto · "+BRL(p.price),view:"produtos"})});
  CLIENTS.forEach(function(c){if(c.name.toLowerCase().indexOf(q)>-1)hits.push({label:c.name,kind:"Cliente · "+c.city,view:"clientes"})});
  ORDERS.forEach(function(o){if((o.id+" "+o.product).toLowerCase().indexOf(q)>-1)hits.push({label:"Pedido "+o.id+" — "+o.product,kind:o.status+" · "+BRL(o.value),view:"pedidos"})});
  if(hits.length){
    box.innerHTML=hits.slice(0,7).map(function(h){
      return '<button data-view="'+h.view+'"><span>'+h.label+'</span><small>'+h.kind+'</small></button>';
    }).join("");
  }else{
    box.innerHTML='<div class="empty"></div>';
    box.firstChild.textContent='Nada encontrado para "'+this.value.trim()+'".';
  }
  box.classList.add("open");
});
$("#searchResults").addEventListener("click",function(e){
  var b=e.target.closest("button");if(!b)return;
  this.classList.remove("open");$("#globalSearch").value="";
  showView(b.dataset.view);
});

/* ---------------- Tema ---------------- */
var MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13.5A8.5 8.5 0 1110.5 4a7 7 0 009.5 9.5z"/></svg>';
var SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
function setTheme(t){
  document.documentElement.dataset.theme=t;
  $("#themeIcon").outerHTML=(t==="dark"?SUN:MOON).replace("<svg",'<svg id="themeIcon"');
  $("#themeSwitch").setAttribute("aria-checked",t==="dark"?"true":"false");
}
$("#themeBtn").addEventListener("click",function(){
  var next=document.documentElement.dataset.theme==="dark"?"light":"dark";
  setTheme(next);
  toast(next==="dark"?"Tema escuro ativado 🌙":"Tema claro ativado ☀️");
});
$("#themeSwitch").addEventListener("click",function(){
  setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");
});

/* ---------------- Configurações ---------------- */
$$(".switch.pref").forEach(function(sw){
  sw.addEventListener("click",function(){
    var on=sw.getAttribute("aria-checked")!=="true";
    sw.setAttribute("aria-checked",on?"true":"false");
    if(sw.id==="compactSwitch"){
      document.querySelector("main").style.padding=on?"16px 18px 30px":"";
      toast(on?"Modo compacto ativado":"Modo compacto desativado");
    }
  });
});
$("#applyBtn").addEventListener("click",function(){
  var name=$("#adminName").value.trim()||"Jonathan";
  var store=$("#storeName").value.trim()||"Aurora Store";
  $("#avatarBox").textContent=initials(name);
  $(".brand b").textContent=store.split(" ")[0];
  TITLES.visao[1]="Olá, "+name+" 👋 Aqui está o resumo da sua loja hoje.";
  if($("#view-visao").classList.contains("active"))$("#pageSub").textContent=TITLES.visao[1];
  toast("Alterações aplicadas com sucesso ✓");
});

/* ---------------- Toast ---------------- */
var toastTimer;
function toast(msg){
  var t=$("#toast");t.textContent=msg;t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){t.classList.remove("show")},2800);
}

/* ---------------- Início ---------------- */
topProducts();
$("#recentOrders").innerHTML=ORDERS.slice(0,5).map(function(o,i){return orderRow(o,false,i)}).join("");
renderProducts("todos");
renderClients("todos");
renderOrders();
renderNotifs();
drawChart("7d");
animateIn(document);
