{
/* ---------- Marcas: mude aqui as cores de cada empresa ----------
   escuro = A4 em pé · claro = A4 deitado
   ink: título, nomes e datas · barra/barraTxt: faixa do mês · mes: "do mês" · linha: moldura */
const BRANDS={
  /* Interplan e Interpet saem na mesma arte, no verde da Interplan. O símbolo ao lado do nome diz de qual empresa é a pessoa. */
  interplan:{nome:'Interplan e Interpet',arquivo:'interplan-interpet',juntas:['interplan','interpet'],
    escuro:{bg:['#00652F','#005427'],brilho:'rgba(60,160,90,.42)',ink:'#fff',barra:'#75B900',barraTxt:'#fff',mes:'#7BBF00',linha:'rgba(255,255,255,.85)',
      logo:{'#c7c6c6':'#fff','#026838':'#fff'},folha:'#78B52A',contorno:'#fff',
      logoPet:{'#a78dc1':'#fff','#e0daed':'rgba(255,255,255,.4)'},iconePet:{'#a78dc1':'#fff','#e0daed':'#78B52A'}},
    claro:{bg:'#CFD5D2',cartao:'#CDD3D0',ink:'#1A5C2D',barra:'#69C52F',barraTxt:'#fff',mes:'#69C52F',linha:'#1A5C2D',
      logo:{'#c7c6c6':'#1A5C2D','#026838':'#1A5C2D'},folha:'#69C52F',contorno:'#fff',
      logoPet:{'#a78dc1':'#1A5C2D','#e0daed':'#8DB898'},iconePet:{'#a78dc1':'#1A5C2D','#e0daed':'#fff'}}},
  amax:{nome:'Amax',logoW:500,simbolo:{idx:[0],box:[1085,0,556,510],corte:[[1130,520],[1230,330],[1230,-10],[1660,-10],[1660,520]]},fundo:{w:1.45,x:-.25,y:.62},
    escuro:{bg:['#46691D','#23390D'],brilho:'rgba(150,200,70,.30)',ink:'#fff',barra:'#F07F1A',barraTxt:'#fff',mes:'#F7902F',linha:'rgba(255,255,255,.85)',
      logo:{},icone:{}},
    claro:{bg:'#D8DCD0',cartao:'#D5D9CC',ink:'#2F4A12',barra:'#F07F1A',barraTxt:'#fff',mes:'#F07F1A',linha:'#2F4A12',
      logo:{'#89be30':'#6FA31F'},icone:{'#89be30':'#6FA31F'}}},
  dearo:{nome:'Clínica Dearo',logoW:760,simbolo:{idx:[38,39],box:[0,0,415,332]},fundo:{w:1,x:.4,y:.42},
    escuro:{bg:['#C62F30','#861B1C'],brilho:'rgba(255,130,120,.30)',ink:'#fff',barra:'#fff',barraTxt:'#B32627',mes:'#FFC4BD',linha:'rgba(255,255,255,.85)',
      logo:{'#c12c2d':'#fff','#616160':'rgba(255,255,255,.82)'},icone:{'#c12c2d':'#fff','#616160':'#FFB3AB'}},
    claro:{bg:'#E0DAD9',cartao:'#DDD6D5',ink:'#8A1D1E',barra:'#C12C2D',barraTxt:'#fff',mes:'#C12C2D',linha:'#8A1D1E',
      logo:{},icone:{}}},
  amoreterno:{nome:'Amor Eterno',logoW:800,simbolo:{idx:[0],box:[0,0,415,324]},fundo:{w:1.05,x:.3,y:.44},
    escuro:{bg:['#1D3578','#0A1738'],brilho:'rgba(80,147,236,.34)',ink:'#fff',barra:'#4F93EC',barraTxt:'#fff',mes:'#6FAAF5',linha:'rgba(255,255,255,.85)',
      logo:{'#4f93ec':'#fff','#1a2f6b':'#fff'},icone:{'#4f93ec':'#8FBDF8'}},
    claro:{bg:'#D6DBE4',cartao:'#D2D8E2',ink:'#1A2F6B',barra:'#4F93EC',barraTxt:'#fff',mes:'#3F82DC',linha:'#1A2F6B',
      logo:{'#4f93ec':'#1A2F6B'},icone:{'#4f93ec':'#3F82DC'}}}
};
const ORDEM=['interplan','amax','dearo','amoreterno'];
const EMPRESAS={interplan:'Interplan',interpet:'Interpet'};
const SIMBOLO_PET={idx:[0,1,2,3],box:[0,0,404,407]};
const MESES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const DIAS=[31,29,31,30,31,30,31,31,30,31,30,31];
const FRASE='Vocês fazem parte da nossa família,\ne juntos construiremos uma linda história.';
/* Medidas em px da arte (A4 a 300 dpi) */
const FMT={
  retrato:{W:2480,H:3508,tema:'escuro',cartao:[237,1240,2008,1811],nome:'A4 em pé'},
  paisagem:{W:3508,H:2480,tema:'claro',cartao:[347,550,2814,1565],nome:'A4 deitado'}
};
const BARRA=327,RAIO=118;
const FONTE='"finalsix","Final Six","Livvic","Montserrat",sans-serif';

const $=id=>document.getElementById(id);
const cv=$('cv'),ctx=cv.getContext('2d');
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let pronto=false,dl=null;
const S={brand:'interplan',fmt:'retrato',mes:new Date().getMonth(),frase:FRASE,listas:{}};
const chave=()=>S.brand+'-'+S.mes;
const lista=()=>S.listas[chave()]||(S.listas[chave()]=[]);

/* ---------- Vetores ---------- */
const P2D={};
for(const k in LOGOS)P2D[k]=LOGOS[k].p.map(p=>({path:new Path2D(p.d),f:p.f,r:p.r}));
const T_ANI=new Path2D(TITULO.ani),T_MES=new Path2D(TITULO.mes);
function logo(g,key,x,y,w,map,only,forca){
  const L=LOGOS[key],s=w/L.vb[2];
  g.save();g.translate(x,y);g.scale(s,s);
  P2D[key].forEach((p,i)=>{if(only&&!only.includes(i))return;g.fillStyle=forca||(map&&map[p.f])||p.f;g.fill(p.path,p.r)});
  g.restore();return L.vb[3]*s;
}
function svgLogo(key,map){
  const L=LOGOS[key];
  return `<svg viewBox="0 0 ${L.vb[2]} ${L.vb[3]}" aria-hidden="true">`+L.p.map(p=>`<path d="${p.d}" fill="${(map&&map[p.f])||p.f}" fill-rule="${p.r}"/>`).join('')+'</svg>';
}

/* ---------- Fundo ---------- */
const img=src=>{const i=new Image();i.src=src;return i};
const IMG={confR:img('assets/confete-retrato.webp'),confP:img('assets/confete-paisagem.webp'),baloes:img('assets/baloes.webp')};
const tem=i=>i.complete&&i.naturalWidth>0;
const sorteio=(s=>()=>(s=(s*16807)%2147483647)/2147483647);
function textura(claro){
  const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d'),d=g.createImageData(512,512),r=sorteio(1234567);
  for(let i=0;i<d.data.length;i+=4){const v=r()>.5?255:0;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=r()*(claro?22:20)}
  g.putImageData(d,0,0);return c;
}
function linhas(g,W,H,cor){ /* formas do símbolo Interplan, como no fundo original */
  g.strokeStyle=cor;g.lineWidth=5;
  const u=W/1821,f=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x*u,y*u,w*u,h*u,r.map(v=>v*u));g.stroke()};
  const pet=H>W?0:-250;
  f(-200,-100,660,420,[0,0,90,0]);f(540,-160,560,458,[0,0,110,300]);f(1190,-80,760,400,[0,0,0,0]);
  f(-160,402,620,900,[0,90,90,0]);f(840,672+pet,700,760,[560,90,90,0]);f(1740,560+pet,400,900,[90,0,0,90]);
  f(-200,1500+pet,740,700,[90,540,0,0]);f(460,1890+pet,640,515,[0,0,90,500]);f(836,2510+pet,860,600,[90,90,0,0]);
}
const cache={};
function fundo(key,f){
  const id=key+f;if(cache[id])return cache[id];
  const B=BRANDS[key],{W,H,tema}=FMT[f],C=B[tema],c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  if(tema==='escuro'){
    const gr=g.createLinearGradient(0,0,W*.35,H);gr.addColorStop(0,C.bg[0]);gr.addColorStop(1,C.bg[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
    const b=g.createRadialGradient(-60,H*.5,0,-60,H*.5,W*.62);b.addColorStop(0,C.brilho);b.addColorStop(1,C.brilho.replace(/[\d.]+\)$/,'0)'));g.fillStyle=b;g.fillRect(0,0,W,H);
  }else{g.fillStyle=C.bg;g.fillRect(0,0,W,H)}
  if(B.fundo){
    const m=B.fundo,bx=B.simbolo.box,esc=tema==='claro'?.62:1,w=W*m.w*esc;
    g.globalAlpha=tema==='claro'?.22:.06;
    logo(g,key,W*m.x,H*(tema==='claro'?.3:m.y),w*LOGOS[key].vb[2]/(key==='amax'?1641:bx[2]),null,B.simbolo.idx,'#fff');g.globalAlpha=1;
  }else linhas(g,W,H,tema==='claro'?'rgba(255,255,255,.22)':'rgba(255,255,255,.055)');
  g.fillStyle=g.createPattern(textura(tema==='claro'),'repeat');g.fillRect(0,0,W,H);
  if(tema==='escuro'){ /* fibras de papel */
    const r=sorteio(987654);g.lineCap='round';
    for(let i=0;i<420;i++){const x=r()*W,y=r()*H,a=r()*6.3,l=2+r()*r()*26;g.strokeStyle=`rgba(0,0,0,${.12+r()*.28})`;g.lineWidth=1.5+r()*3.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
  }
  return cache[id]=c;
}

/* ---------- Lista ---------- */
const fonte=(p,t)=>`${p} ${t}px ${FONTE}`;
function largura(t,f){ctx.font=f;return ctx.measureText(t).width}
function duasLinhas(nome){ /* quebra no ponto mais equilibrado; "da/de/dos" fica com o sobrenome */
  const p=nome.trim().split(/\s+/);if(p.length<2)return [p[0]];
  const f=fonte(700,100);let m=null;
  for(let i=1;i<p.length;i++){
    if(/^(d[aeo]s?|e)$/i.test(p[i-1]))continue;
    const l=[p.slice(0,i).join(' '),p.slice(i).join(' ')],w=Math.max(...l.map(x=>largura(x,f)));
    if(!m||w<m.w-1)m={w,l};
  }
  return m?m.l:[nome];
}
const diaOk=d=>{const n=+d;return Number.isInteger(n)&&n>=1&&n<=DIAS[S.mes]};
const dois=n=>String(n).padStart(2,'0');
function itens(){
  return lista().filter(p=>p.n.trim()).map(p=>({pet:!!BRANDS[S.brand].juntas&&p.e==='interpet',linhas:duasLinhas(p.n),dia:diaOk(p.d)?+p.d:null}))
    .sort((a,b)=>(a.dia??99)-(b.dia??99))
    .map(p=>({...p,data:p.dia?dois(p.dia)+'.'+dois(S.mes+1):''}));
}
const IC=168,GAP=62,NOME=108,LH=100,DATA=108,BLOCO=305;
function medir(it){return IC+GAP+Math.max(...it.linhas.map(l=>largura(l,fonte(700,NOME))),largura(it.data||' ',fonte(300,DATA)))}
/* Distribui em colunas. Em pé: última linha centralizada. Deitado: última coluna centralizada na altura. */
function distribuir(its,W,H,deitado){
  const n=its.length;let melhor=null;
  const ws=its.map(medir);
  for(let cols=1;cols<=Math.min(n,deitado?6:4);cols++){
    const rows=Math.ceil(n/cols),pos=[];let cw=[],cheias=cols;
    if(deitado){
      if(Math.ceil(n/rows)!==cols)continue;
      cheias=Math.floor(n/rows);
      for(let i=0;i<n;i++)pos.push(i<cheias*rows?[i%cheias,Math.floor(i/cheias)]:[cheias,i-cheias*rows+(rows-(n-cheias*rows))/2]);
    }else for(let i=0;i<n;i++)pos.push([i%cols,Math.floor(i/cols)]);
    for(let c=0;c<cols;c++)cw[c]=Math.max(0,...ws.filter((_,i)=>pos[i][0]===c));
    const total=cw.reduce((a,b)=>a+b,0),gx=cols>1?Math.min(230,Math.max(120,(W-total)/cols)):0,gy=105;
    const tw=total+gx*(cols-1),th=rows*BLOCO+(rows-1)*gy,s=Math.min(n<3?1.25:1.08,W/tw,H/th);
    if(!melhor||s>melhor.s+.03)melhor={s,cols,rows,pos,cw,gx,gy,tw,th};
  }
  const m=melhor,out=[];
  if(m.cols>1){const t=m.tw-m.gx*(m.cols-1);m.gx=Math.max(m.gx,Math.min(320,(W/m.s-t)/m.cols));m.tw=t+m.gx*(m.cols-1)} /* sobra de largura vira respiro */
  its.forEach((it,i)=>{
    const [c,r]=m.pos[i];let x=m.cw.slice(0,c).reduce((a,b)=>a+b+m.gx,0)-m.tw/2;
    const sobra=n%m.cols;
    if(!deitado&&sobra&&i>=n-sobra&&m.rows>1){
      const us=ws.slice(n-sobra),t=us.reduce((a,b)=>a+b,0)+m.gx*(sobra-1),k=i-(n-sobra);
      x=us.slice(0,k).reduce((a,b)=>a+b+m.gx,0)-t/2;
    }
    out.push({it,x:x*m.s,y:(r*(BLOCO+m.gy)-m.th/2)*m.s,w:ws[i]*m.s,h:BLOCO*m.s});
  });
  return {s:m.s,out};
}
function icone(key,C,x,y,pet){
  const sim=pet?SIMBOLO_PET:BRANDS[key].simbolo;
  if(!sim){ /* folha da Interplan */
    ctx.strokeStyle=C.contorno;ctx.lineWidth=5;ctx.beginPath();ctx.roundRect(x+12,y+20,156,150,[18,14,142,6]);ctx.stroke();
    ctx.fillStyle=C.folha;ctx.beginPath();ctx.roundRect(x,y,113,113,[108,3,16,3]);ctx.fill();return;
  }
  const b=sim.box,s=Math.min(IC/b[2],(IC+2)/b[3]);
  ctx.save();ctx.translate(x+(IC-b[2]*s)/2,y+(170-b[3]*s)/2);ctx.scale(s,s);ctx.translate(-b[0],-b[1]);
  if(sim.corte){ctx.beginPath();sim.corte.forEach(([a,c],i)=>i?ctx.lineTo(a,c):ctx.moveTo(a,c));ctx.clip()}
  const k=pet?'interpet':key;logo(ctx,k,0,0,LOGOS[k].vb[2],pet?C.iconePet:C.icone,sim.idx);ctx.restore();
}

/* ---------- Desenho ---------- */
function draw(){
  if(!pronto)return;
  const F=FMT[S.fmt],{W,H,tema}=F,B=BRANDS[S.brand],C=B[tema],deitado=S.fmt==='paisagem';
  if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
  cv.className=S.fmt;
  ctx.drawImage(fundo(S.brand,S.fmt),0,0);
  const conf=deitado?IMG.confP:IMG.confR;
  if(tem(conf))ctx.drawImage(conf,0,0,W,W*conf.naturalHeight/conf.naturalWidth);

  /* título */
  ctx.save();ctx.translate(deitado?930:416,deitado?172:640);
  ctx.fillStyle=C.ink;ctx.fill(T_ANI,'evenodd');ctx.fillStyle=C.mes;ctx.fill(T_MES,'evenodd');ctx.restore();

  /* logo e frase */
  const alt=k=>LOGOS[k].vb[3]/LOGOS[k].vb[2],ey=deitado?2298:500,e=deitado?.8:1;
  if(B.juntas){ /* os dois logos, com um fio no meio */
    const a=560*e,b=450*e,g=62*e,x0=W/2-(a+b+2*g)/2;
    logo(ctx,'interplan',x0,ey-a*alt('interplan')/2,a,C.logo);
    ctx.fillStyle=C.linha;ctx.globalAlpha=.55;ctx.fillRect(x0+a+g-2,ey-52*e,4,104*e);ctx.globalAlpha=1;
    logo(ctx,'interpet',x0+a+2*g,ey-b*alt('interpet')/2,b,C.logoPet);
  }else{const lw=B.logoW*(deitado?.76:1);logo(ctx,S.brand,W/2-lw/2,ey-lw*alt(S.brand)/2,lw,C.logo)}
  ctx.textBaseline='alphabetic';ctx.textAlign='center';
  if(!deitado){
    const ls=S.frase.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,2);let t=70;
    if(ls.length){const m=Math.max(...ls.map(l=>largura(l,fonte(300,70))));if(m>1760)t=70*1760/m}
    ctx.font=fonte(300,t);ctx.fillStyle=C.ink;ls.forEach((l,i)=>ctx.fillText(l,W/2,(ls.length<2?1108:1070)+i*80));
  }

  /* cartão */
  const [x,y,w,h]=F.cartao;
  if(C.cartao){ctx.beginPath();ctx.roundRect(x,y,w,h,RAIO);ctx.fillStyle=C.cartao;ctx.fill()}
  ctx.beginPath();ctx.roundRect(x,y,w,h,RAIO);ctx.strokeStyle=C.linha;ctx.lineWidth=5;ctx.stroke();
  ctx.beginPath();ctx.roundRect(x,y,w,BARRA,[RAIO,RAIO,RAIO,0]);ctx.fillStyle=C.barra;ctx.fill();
  ctx.fillStyle=C.barraTxt;ctx.font=fonte(700,212);ctx.fillText(MESES[S.mes],W/2,y+BARRA/2+73);

  /* aniversariantes */
  const reais=itens(),its=reais.length?reais:[{linhas:['Nome','Sobrenome'],data:'00.'+dois(S.mes+1)}];
  const ax=w-2*(deitado?150:170),ay0=y+BARRA+(deitado?110:150),ay1=y+h-(deitado?110:140);
  const D=distribuir(its,ax,ay1-ay0,deitado),cx=x+w/2,cy=(ay0+ay1)/2;
  ctx.globalAlpha=reais.length?1:.45;
  let desce=0;const caixas=[[2097,2288],[1955,2755],[1611,2985]];
  for(const o of D.out){
    const ox=cx+o.x,oy=cy+o.y;
    ctx.save();ctx.translate(ox,oy);ctx.scale(D.s,D.s);
    icone(S.brand,C,0,0,o.it.pet);
    ctx.textAlign='left';ctx.fillStyle=C.ink;ctx.font=fonte(700,NOME);
    o.it.linhas.forEach((l,i)=>ctx.fillText(l,IC+GAP,78+i*LH));
    ctx.font=fonte(300,DATA);ctx.fillText(o.it.data,IC+GAP,78+(o.it.linhas.length-1)*LH+125);
    ctx.restore();
    for(const [bx,by] of caixas)if(ox+o.w>bx-30&&oy+o.h>by-30)desce=Math.max(desce,oy+o.h+30-by);
  }
  ctx.globalAlpha=1;
  /* balões na frente da moldura; descem quando a lista cresce, para nunca cobrir um nome */
  if(!deitado&&tem(IMG.baloes)){const bh=W*IMG.baloes.naturalHeight/IMG.baloes.naturalWidth;ctx.drawImage(IMG.baloes,0,H-bh+desce,W,bh)}

  avisos(reais,D.s);
  $('medida').textContent=`${F.nome} · ${W}×${H} px`;
}
function avisos(its,s){
  const m=[],semDia=its.filter(i=>!i.dia).length,semArq=!tem(S.fmt==='paisagem'?IMG.confP:IMG.confR);
  if(semDia)m.push(semDia===1?'Uma pessoa está sem dia válido: a data não aparece na arte.':semDia+' pessoas estão sem dia válido: a data não aparece na arte.');
  if(s<.5)m.push('A lista está longa e os nomes ficaram pequenos. Vale dividir em duas artes.');
  if(semArq)m.push('Os confetes não carregaram. Atualize a página antes de baixar.');
  $('aviso').textContent=m.join(' ');$('aviso').classList.toggle('on',m.length>0);
}

/* ---------- Formulário ---------- */
$('empresas').insertAdjacentHTML('beforeend',ORDEM.map((k,i)=>`<label class="emp${i===ORDEM.length-1&&ORDEM.length%2?' ultimo':''}"><input type="radio" name="empresa" value="${k}"><div class="logos">${(BRANDS[k].juntas||[k]).map(x=>svgLogo(x)).join('')}</div><span>${BRANDS[k].nome}</span></label>`).join(''));
$('mes').innerHTML=MESES.map((m,i)=>`<option value="${i}">${m}</option>`).join('');
const X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const simboloBotao=k=>k==='interpet'
  ?`<svg viewBox="0 0 404 407" aria-hidden="true">${LOGOS.interpet.p.slice(0,4).map((p,i)=>`<path d="${p.d}" fill="currentColor" fill-rule="${p.r}"${i?'':' opacity=".45"'}/>`).join('')}</svg>`
  :'<svg viewBox="0 0 170 172" aria-hidden="true"><path d="M30 22H154a12 12 0 0 1 12 12V48A120 120 0 0 1 46 168H16V36a14 14 0 0 1 14-14Z" fill="none" stroke="currentColor" stroke-width="10"/><path d="M113 0V99a14 14 0 0 1-14 14H0A113 113 0 0 1 113 0Z" fill="currentColor"/></svg>';
function pessoas(foco){
  const l=lista(),J=BRANDS[S.brand].juntas;$('vazio').hidden=l.length>0;
  document.querySelectorAll('.cabeca,#pessoas').forEach(x=>x.classList.toggle('juntas',!!J));
  $('pessoas').replaceChildren(...l.map((p,i)=>{
    const d=document.createElement('div');d.className='pessoa';
    d.innerHTML=`<input type="text" class="nome" autocomplete="off" placeholder="Nome e sobrenome" aria-label="Nome da pessoa ${i+1}">${J?`<div class="qual" role="group" aria-label="Empresa da pessoa ${i+1}">${J.map(k=>`<button type="button" data-e="${k}" title="${EMPRESAS[k]}" aria-label="${EMPRESAS[k]}">${simboloBotao(k)}</button>`).join('')}</div>`:''}<input type="text" class="dia" inputmode="numeric" maxlength="2" autocomplete="off" placeholder="00" aria-label="Dia da pessoa ${i+1}"><button type="button" class="tirar" aria-label="Remover pessoa ${i+1}">${X}</button>`;
    const n=d.querySelector('.nome'),dia=d.querySelector('.dia'),b=d.querySelector('.tirar'),qs=[...d.querySelectorAll('.qual button')],marca=()=>qs.forEach(q=>q.setAttribute('aria-pressed',q.dataset.e===(p.e||'interplan'))),valida=()=>dia.setAttribute('aria-invalid',!!dia.value&&!diaOk(dia.value));
    n.value=p.n;dia.value=p.d;valida();marca();
    qs.forEach(q=>q.onclick=()=>{p.e=q.dataset.e;marca();mudou()});
    n.oninput=()=>{p.n=n.value;mudou()};
    dia.oninput=()=>{p.d=dia.value=dia.value.replace(/\D/g,'');valida();mudou()};
    dia.onkeydown=e=>{if(e.key==='Enter')$('add').click()};
    b.onclick=()=>{l.splice(i,1);pessoas();mudou()};
    return d;
  }));
  if(foco!=null)$('pessoas').children[foco]?.querySelector('input').focus();
}
const salvar=()=>store.set('ip-aniver',S);
function mudou(){draw();salvar()}
function tela(){
  document.querySelector(`input[name=empresa][value=${S.brand}]`).checked=true;
  $('mes').value=S.mes;$('frase').value=S.frase;$('campo-frase').hidden=S.fmt==='paisagem';
  document.querySelectorAll('.abas button').forEach(b=>b.setAttribute('aria-selected',b.dataset.f===S.fmt));
  pessoas();draw();
}
$('empresas').addEventListener('change',e=>{S.brand=e.target.value;tela();salvar()});
$('mes').onchange=()=>{S.mes=+$('mes').value;tela();salvar()};
$('frase').oninput=()=>{S.frase=$('frase').value;mudou()};
document.querySelectorAll('.abas button').forEach(b=>b.onclick=()=>{S.fmt=b.dataset.f;tela();salvar()});
$('add').onclick=()=>{lista().push({n:'',d:'',e:lista().at(-1)?.e||'interplan'});pessoas(lista().length-1);mudou()};
let desfaz=null;
$('limpar').onclick=()=>{
  if(desfaz&&desfaz.k===chave()&&!lista().length){S.listas[desfaz.k]=desfaz.l;desfaz=null;$('limpar').textContent='Limpar lista'}
  else if(lista().length){desfaz={k:chave(),l:lista()};S.listas[chave()]=[];$('limpar').textContent='Desfazer';setTimeout(()=>{$('limpar').textContent='Limpar lista';desfaz=null},8000)}
  pessoas();mudou();
};
function lerLista(t){
  const ok=[];let fora=0;
  for(const bruto of t.split('\n')){
    let l=bruto.trim();if(!l)continue;
    const e=/\binterpet\b/i.test(l)?'interpet':'interplan';l=l.replace(/[(\[]?\binterp(?:et|lan)\b[)\]]?/ig,' ');
    const iso=l.match(/\b\d{4}-(\d{1,2})-(\d{1,2})\b/),br=!iso&&l.match(/\b(\d{1,2})\s*[\/.\-]\s*(\d{1,2})(?:\s*[\/.\-]\s*\d{2,4})?\b/),so=!iso&&!br&&l.match(/\b(\d{1,2})\b/),m=iso||br||so;
    const dia=iso?+iso[2]:m?+m[1]:'',mes=iso?+iso[1]:br?+br[2]:null;
    if(mes&&mes!==S.mes+1){fora++;continue}
    const n=(m?l.replace(m[0],' '):l).replace(/[\t;,|]+/g,' ').replace(/\s+/g,' ').replace(/^[\s•*\-–:]+|[\s\-–:]+$/g,'');
    if(n)ok.push({n,d:dia===''?'':String(dia),e});
  }
  return {ok:ok.sort((a,b)=>(+a.d||99)-(+b.d||99)),fora};
}
$('usar').onclick=()=>{
  const {ok,fora}=lerLista($('colar').value);
  if(ok.length){S.listas[chave()]=ok;$('colar').value='';pessoas();mudou()}
  toast(!ok.length&&!fora?'Cole a lista primeiro':`${ok.length} em ${MESES[S.mes]}`+(fora?` · ${fora} de outro mês ${fora>1?'ficaram':'ficou'} de fora`:''));
};

/* ---------- Modo claro / escuro da página ---------- */
function setModo(m){
  document.documentElement.dataset.modo=m;
  document.querySelectorAll('.modo button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
  document.querySelector('meta[name=theme-color]').content=m==='escuro'?'#0B1A11':'#106134';
  $('logo-topo').innerHTML=svgLogo('interplan',m==='escuro'?{'#026838':'#ffffff'}:null);
}
$('logo-rodape').innerHTML=svgLogo('interplan',{'#026838':'#ffffff','#c7c6c6':'rgba(255,255,255,.55)'});
const modo=store.get('ip-aniver-modo');
setModo(modo==='claro'||modo==='escuro'?modo:matchMedia('(prefers-color-scheme: dark)').matches?'escuro':'claro');
document.querySelectorAll('.modo button').forEach(b=>b.onclick=()=>{setModo(b.dataset.m);store.set('ip-aniver-modo',b.dataset.m)});

/* ---------- Download ---------- */
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),3000)}
const blob=(tipo,q)=>new Promise(r=>cv.toBlob(r,tipo,q));
async function pdf(){ /* PDF A4 de uma página com a arte em 300 dpi */
  const j=new Uint8Array(await (await blob('image/jpeg',.95)).arrayBuffer()),W=cv.width,H=cv.height,p=W>H?[841.89,595.28]:[595.28,841.89];
  const enc=new TextEncoder(),partes=[],pos=[];let n=0;
  const add=x=>{const b=typeof x==='string'?enc.encode(x):x;partes.push(b);n+=b.length},obj=(i,t)=>{pos[i]=n;add(`${i} 0 obj\n${t}`)};
  const c=`q ${p[0]} 0 0 ${p[1]} 0 0 cm /I Do Q`;
  add('%PDF-1.4\n');
  obj(1,'<</Type/Catalog/Pages 2 0 R>>\nendobj\n');
  obj(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>\nendobj\n');
  obj(3,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${p[0]} ${p[1]}]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>\nendobj\n`);
  obj(4,`<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>\nstream\n`);add(j);add('\nendstream\nendobj\n');
  obj(5,`<</Length ${c.length}>>\nstream\n${c}\nendstream\nendobj\n`);
  const x=n;add('xref\n0 6\n0000000000 65535 f \n'+[1,2,3,4,5].map(i=>String(pos[i]).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
  return new Blob(partes,{type:'application/pdf'});
}
async function baixar(ext){
  if(location.protocol==='file:'){toast('Para baixar, abra pelo link do site, não pelo arquivo');return}
  if(!itens().length){toast('Adicione ao menos um aniversariante');return}
  draw();
  const b=ext==='pdf'?await pdf():await blob('image/png');
  if(!b){toast('Não foi possível gerar o arquivo');return}
  const mes=MESES[S.mes].normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const nome=`aniversariantes-${mes}-${BRANDS[S.brand].arquivo||S.brand}-${S.fmt==='paisagem'?'a4-deitado':'a4-em-pe'}.${ext}`;
  if(dl){
    try{await dl.save({filename:nome,data:b});toast('Arte salva')}
    catch(e){toast(e&&e.code==='declined'?'Download cancelado':'Não foi possível salvar aqui')}
  }else{
    const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=nome;document.body.appendChild(a);a.click();
    setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);toast('Arte baixada');
  }
}
$('png').onclick=()=>baixar('png');$('pdf').onclick=()=>baixar('pdf');
(async()=>{try{if(window.claude&&window.claude.use)dl=await window.claude.use('downloads')}catch(e){dl=null}})();

/* ---------- Início ---------- */
function iniciar(d){
  const g=d&&d.listas?d:store.get('ip-aniver');
  if(g&&g.listas){ /* listas antigas da Interpet entram na lista conjunta */
    if(g.brand==='interpet')g.brand='interplan';
    for(const k of Object.keys(g.listas))if(k.startsWith('interpet-')){
      const j=k.replace('interpet-','interplan-');
      g.listas[j]=[...(g.listas[j]||[]),...g.listas[k].map(p=>({...p,e:'interpet'}))];delete g.listas[k];
    }
  }
  if(g&&BRANDS[g.brand]&&FMT[g.fmt]&&g.listas){Object.assign(S,g)}
  tela();
}
const hot=window.claude?.hot;hot?.snapshot?.(()=>S);
hot?.ready?hot.ready(iniciar):iniciar(hot?.data);
const f=t=>document.fonts.load(t,'Açã1').catch(()=>{});
const limite=new Promise(r=>setTimeout(r,4000));
Promise.race([limite,Promise.all([f('700 50px Livvic'),f('300 50px Livvic'),f('700 50px finalsix'),f('300 50px finalsix'),...Object.values(IMG).map(i=>i.decode().catch(()=>{}))])])
  .finally(()=>{pronto=true;draw()});
document.fonts.addEventListener?.('loadingdone',draw);
Object.values(IMG).forEach(i=>i.addEventListener('load',draw));
}
