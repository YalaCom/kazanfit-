/* FitNaeb: independent virtual-credit reels, exact RTP and hit frequency. */
const slots=[
  {
    "id": "olympus",
    "name": "Гнев Олимпа",
    "en": "OLYMPUS",
    "tag": "Мифология",
    "color": "#e5b45b",
    "dark": "#231828",
    "icon": "⚡",
    "symbols": [
      "♠",
      "♣",
      "♦",
      "♥",
      "🏺",
      "🦅",
      "⚡"
    ],
    "weights": [
      28,
      23,
      18,
      14,
      9,
      5,
      3
    ],
    "target": 0.965,
    "chance": 0.010526315789473684,
    "bonus": {
      "name": "Гром Зевса",
      "mode": "sum",
      "steps": 4,
      "values": [
        1,
        2,
        3,
        5,
        8,
        15
      ],
      "labels": [
        "Облако",
        "Молния",
        "Небеса",
        "Олимп"
      ],
      "hint": "Четыре молнии складывают множители."
    }
  },
  {
    "id": "pharaoh",
    "name": "Гробница фараона",
    "en": "PHARAOH",
    "tag": "Приключения",
    "color": "#e7ad45",
    "dark": "#342214",
    "icon": "𓂀",
    "symbols": [
      "9",
      "10",
      "J",
      "Q",
      "𓂀",
      "𓆣",
      "𓁹"
    ],
    "weights": [
      27,
      24,
      19,
      14,
      9,
      5,
      2
    ],
    "target": 0.958,
    "chance": 0.00909090909090909,
    "bonus": {
      "name": "Тайна саркофага",
      "mode": "pick",
      "steps": 1,
      "values": [
        3,
        5,
        8,
        12,
        25,
        40
      ],
      "labels": [
        "Саркофаг"
      ],
      "hint": "Выбери один из шести закрытых саркофагов."
    }
  },
  {
    "id": "neon",
    "name": "Neon District",
    "en": "NEON / 2077",
    "tag": "Киберпанк",
    "color": "#eb65cf",
    "dark": "#251036",
    "icon": "◈",
    "symbols": [
      "9",
      "10",
      "J",
      "Q",
      "💾",
      "🤖",
      "◈"
    ],
    "weights": [
      29,
      22,
      18,
      13,
      9,
      6,
      3
    ],
    "target": 0.962,
    "chance": 0.01,
    "bonus": {
      "name": "Взлом сети",
      "mode": "product",
      "steps": 3,
      "values": [
        1,
        1,
        2,
        2,
        3,
        4
      ],
      "labels": [
        "Шлюз",
        "Сервер",
        "Ядро"
      ],
      "hint": "Три взломанных узла перемножают коэффициенты."
    }
  },
  {
    "id": "fruit",
    "name": "Fruit Club",
    "en": "FRUIT CLUB",
    "tag": "Классика",
    "color": "#ff6475",
    "dark": "#321020",
    "icon": "🍒",
    "symbols": [
      "🍒",
      "🍋",
      "🍊",
      "🍇",
      "🍉",
      "🔔",
      "7️⃣"
    ],
    "weights": [
      25,
      23,
      19,
      15,
      10,
      6,
      2
    ],
    "target": 0.97,
    "chance": 0.0125,
    "bonus": {
      "name": "Фруктовый барабан",
      "mode": "wheel",
      "steps": 1,
      "values": [
        2,
        4,
        6,
        8,
        12,
        20
      ],
      "labels": [
        "Колесо"
      ],
      "hint": "Равновероятные секторы дают приз."
    }
  },
  {
    "id": "pirate",
    "name": "Чёрный флаг",
    "en": "BLACK FLAG",
    "tag": "Приключения",
    "color": "#e9bd7a",
    "dark": "#102c30",
    "icon": "☠",
    "symbols": [
      "9",
      "J",
      "Q",
      "K",
      "⚓",
      "🗡️",
      "☠"
    ],
    "weights": [
      30,
      22,
      17,
      13,
      9,
      6,
      3
    ],
    "target": 0.955,
    "chance": 0.008,
    "bonus": {
      "name": "Клад капитана",
      "mode": "treasure",
      "steps": 5,
      "values": [
        1,
        2,
        3,
        4,
        6,
        12
      ],
      "labels": [
        "Песок",
        "Пальма",
        "Скала",
        "Карта",
        "Сундук"
      ],
      "hint": "Открой пять тайников; последний сундук оплачивается втройне."
    }
  },
  {
    "id": "space",
    "name": "Void Station",
    "en": "VOID STATION",
    "tag": "Космос",
    "color": "#84aaff",
    "dark": "#111c40",
    "icon": "🪐",
    "symbols": [
      "9",
      "10",
      "J",
      "Q",
      "☄️",
      "🚀",
      "🪐"
    ],
    "weights": [
      28,
      22,
      19,
      14,
      9,
      5,
      3
    ],
    "target": 0.964,
    "chance": 0.008695652173913044,
    "bonus": {
      "name": "Прыжок в гиперпространство",
      "mode": "max",
      "steps": 4,
      "values": [
        2,
        3,
        5,
        10,
        20,
        45
      ],
      "labels": [
        "Альфа",
        "Бета",
        "Гамма",
        "Омега"
      ],
      "hint": "Исследуй четыре сектора. Выплачивается крупнейшая находка."
    }
  },
  {
    "id": "wild",
    "name": "Дикий Запад",
    "en": "WILD WEST",
    "tag": "Приключения",
    "color": "#e4a36a",
    "dark": "#372319",
    "icon": "🤠",
    "symbols": [
      "9",
      "J",
      "Q",
      "K",
      "🌵",
      "⭐",
      "🤠"
    ],
    "weights": [
      27,
      23,
      18,
      15,
      9,
      6,
      2
    ],
    "target": 0.96,
    "chance": 0.009523809523809525,
    "bonus": {
      "name": "Дуэль",
      "mode": "duel",
      "steps": 3,
      "values": [
        1,
        2,
        3,
        5,
        8,
        10
      ],
      "labels": [
        "Первый выстрел",
        "Второй выстрел",
        "Финал"
      ],
      "hint": "Три дуэли. Твой результат v, соперника 11−v; выплачивается большее число каждого раунда."
    }
  },
  {
    "id": "jade",
    "name": "Нефритовый дракон",
    "en": "JADE DRAGON",
    "tag": "Мифология",
    "color": "#6de0ac",
    "dark": "#0c2e28",
    "icon": "🐉",
    "symbols": [
      "9",
      "J",
      "Q",
      "K",
      "🪙",
      "🏮",
      "🐉"
    ],
    "weights": [
      29,
      23,
      18,
      12,
      10,
      5,
      3
    ],
    "target": 0.966,
    "chance": 0.008333333333333333,
    "bonus": {
      "name": "Жемчужины дракона",
      "mode": "collect",
      "steps": 4,
      "values": [
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "labels": [
        "Вода",
        "Земля",
        "Огонь",
        "Небо"
      ],
      "hint": "Собери четыре жемчужины; каждая стоит 2× своего номинала."
    }
  },
  {
    "id": "ice",
    "name": "Ледяная корона",
    "en": "FROST QUEEN",
    "tag": "Мифология",
    "color": "#8cdef8",
    "dark": "#142b45",
    "icon": "❄",
    "symbols": [
      "♠",
      "♣",
      "♦",
      "♥",
      "❄",
      "👑",
      "💎"
    ],
    "weights": [
      26,
      24,
      19,
      14,
      10,
      5,
      2
    ],
    "target": 0.959,
    "chance": 0.01,
    "bonus": {
      "name": "Замёрзшие кристаллы",
      "mode": "ladder",
      "steps": 4,
      "values": [
        1,
        2,
        3,
        4,
        6,
        8
      ],
      "labels": [
        "Лёд",
        "Иней",
        "Кристалл",
        "Корона"
      ],
      "hint": "Каждая следующая ступень удваивает вес своего уровня: 1, 2, 4, 8."
    }
  },
  {
    "id": "gold",
    "name": "Золотая шахта",
    "en": "GOLD RUSH",
    "tag": "Приключения",
    "color": "#f5cb62",
    "dark": "#322916",
    "icon": "⛏",
    "symbols": [
      "9",
      "J",
      "Q",
      "K",
      "🪨",
      "⛏",
      "💰"
    ],
    "weights": [
      28,
      24,
      18,
      13,
      9,
      6,
      2
    ],
    "target": 0.963,
    "chance": 0.01,
    "bonus": {
      "name": "Золотая жила",
      "mode": "respins",
      "steps": 5,
      "values": [
        1,
        1,
        2,
        3,
        5,
        8
      ],
      "labels": [
        "Вагон 1",
        "Вагон 2",
        "Вагон 3",
        "Вагон 4",
        "Вагон 5"
      ],
      "hint": "Пять респинов специального барабана: сумма значений плюс 3× за каждое повторение предыдущего значения."
    }
  },
  {
    "id": "sakura",
    "name": "Sakura Spirits",
    "en": "SAKURA",
    "tag": "Мифология",
    "color": "#ff9db7",
    "dark": "#342036",
    "icon": "🌸",
    "symbols": [
      "9",
      "10",
      "J",
      "Q",
      "🌸",
      "🪭",
      "🦊"
    ],
    "weights": [
      27,
      22,
      19,
      15,
      9,
      5,
      3
    ],
    "target": 0.967,
    "chance": 0.010526315789473684,
    "bonus": {
      "name": "Печати духов",
      "mode": "match",
      "steps": 4,
      "values": [
        2,
        3,
        4,
        6,
        8,
        12
      ],
      "labels": [
        "Весна",
        "Лето",
        "Осень",
        "Зима"
      ],
      "hint": "Сумма печатей; за каждую пару одинаковых результатов добавляется 4×."
    }
  },
  {
    "id": "ocean",
    "name": "Глубина",
    "en": "ABYSS",
    "tag": "Приключения",
    "color": "#58cdd9",
    "dark": "#0b293f",
    "icon": "🐙",
    "symbols": [
      "9",
      "J",
      "Q",
      "K",
      "🐚",
      "🐠",
      "🐙"
    ],
    "weights": [
      30,
      23,
      17,
      13,
      9,
      5,
      3
    ],
    "target": 0.956,
    "chance": 0.009523809523809525,
    "bonus": {
      "name": "Сокровища бездны",
      "mode": "min",
      "steps": 3,
      "values": [
        2,
        4,
        6,
        10,
        15,
        30
      ],
      "labels": [
        "Риф",
        "Впадина",
        "Бездна"
      ],
      "hint": "Три находки; сумма плюс удвоенная наименьшая находка."
    }
  },
  {
    "id": "candy",
    "name": "Sugar Storm",
    "en": "SUGAR STORM",
    "tag": "Классика",
    "color": "#f49bdc",
    "dark": "#372047",
    "icon": "🍬",
    "symbols": [
      "🍬",
      "🍭",
      "🍩",
      "🧁",
      "🍫",
      "🍰",
      "🎀"
    ],
    "weights": [
      26,
      23,
      20,
      14,
      9,
      5,
      3
    ],
    "target": 0.969,
    "chance": 0.011111111111111112,
    "bonus": {
      "name": "Сладкая лавина",
      "mode": "cascade",
      "steps": 4,
      "values": [
        1,
        2,
        3,
        4,
        6,
        8
      ],
      "labels": [
        "Волна 1",
        "Волна 2",
        "Волна 3",
        "Волна 4"
      ],
      "hint": "Четыре каскада: коэффициенты умножаются на 1, 2, 3 и 4."
    }
  },
  {
    "id": "inferno",
    "name": "Inferno",
    "en": "INFERNO",
    "tag": "Мифология",
    "color": "#ff7550",
    "dark": "#37161a",
    "icon": "🔥",
    "symbols": [
      "9",
      "J",
      "Q",
      "K",
      "🌋",
      "💀",
      "🔥"
    ],
    "weights": [
      31,
      23,
      16,
      13,
      9,
      5,
      3
    ],
    "target": 0.954,
    "chance": 0.007407407407407408,
    "bonus": {
      "name": "Кузница ада",
      "mode": "forge",
      "steps": 3,
      "values": [
        1,
        2,
        3,
        5,
        8,
        12
      ],
      "labels": [
        "Металл",
        "Горн",
        "Молот"
      ],
      "hint": "Первый и второй результаты складываются и умножаются на третий."
    }
  },
  {
    "id": "diamond",
    "name": "Diamond Society",
    "en": "DIAMOND SOCIETY",
    "tag": "Классика",
    "color": "#d4e5e8",
    "dark": "#232b35",
    "icon": "💎",
    "symbols": [
      "♠",
      "♣",
      "♦",
      "♥",
      "🔔",
      "👑",
      "💎"
    ],
    "weights": [
      25,
      24,
      19,
      15,
      9,
      6,
      2
    ],
    "target": 0.968,
    "chance": 0.007142857142857143,
    "bonus": {
      "name": "Хранилище",
      "mode": "vault",
      "steps": 3,
      "values": [
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "labels": [
        "Код",
        "Ключ",
        "Замок"
      ],
      "hint": "Сумма трёх кодов. За совпадение всех трёх добавляется 60×."
    }
  }
];
function bonusTotal(mode,a){
 const s=a.reduce((x,y)=>x+y,0);
 switch(mode){
 case "treasure":return s+2*a[a.length-1];
 case "respins":return s+3*a.slice(1).filter((v,i)=>v===a[i]).length;
 case "product":return a.reduce((x,y)=>x*y,1);
 case "max":return Math.max(...a);
 case "duel":return a.reduce((x,y)=>x+Math.max(y,11-y),0);
 case "collect":return s*2;
 case "ladder":return a.reduce((x,y,i)=>x+y*2**i,0);
 case "match":return s+4*a.reduce((n,v,i)=>n+a.slice(0,i).filter(w=>w===v).length,0);
 case "min":return s+2*Math.min(...a);
 case "cascade":return a.reduce((x,y,i)=>x+y*(i+1),0);
 case "forge":return (a[0]+a[1])*(a[2]||1);
 case "vault":return s+(a.length===3&&a.every(v=>v===a[0])?60:0);
 default:return s;
 }
}
function bonusMean(b){let sum=0,count=0;function visit(a){if(a.length===b.steps){sum+=bonusTotal(b.mode,a);count++;return;}for(const v of b.values)visit([...a,v]);}visit([]);return sum/count;}

const models={
olympus:{cols:6,rows:4,type:'scatter',min:8,cap:4,label:'6×4 · символы по всему полю · каскады',feature:{mode:'free',steps:5,mults:[2,2,2,2,2],title:'5 фриспинов ×2'}},
pharaoh:{cols:5,rows:3,type:'ways',min:3,label:'5×3 · 243 ways'},
neon:{cols:5,rows:3,type:'lines',n:9,wild:true,label:'5×3 · 9 линий · WILD',feature:{mode:'free',steps:4,mults:[1,2,3,4],title:'4 фриспина с растущим множителем'}},
fruit:{cols:3,rows:3,type:'lines',n:3,label:'3×3 · 3 классические линии'},
pirate:{cols:5,rows:4,type:'ways',min:3,label:'5×4 · 1024 ways'},
space:{cols:5,rows:4,type:'scatter',min:6,label:'5×4 · выплаты за количество символов'},
wild:{cols:5,rows:3,type:'lines',n:5,wild:true,expand:true,label:'5×3 · расширяющийся WILD'},
jade:{cols:5,rows:4,type:'cluster',min:4,label:'5×4 · соседние кластеры от 4'},
ice:{cols:5,rows:4,type:'lines',n:10,wild:true,expand:true,label:'5×4 · 10 линий · расширение WILD',feature:{mode:'free',steps:4,mults:[3,3,3,3],title:'4 фриспина ×3'}},
gold:{cols:5,rows:3,type:'coins',n:3,label:'5×3 · линии + монеты в любом месте',feature:{mode:'hold',steps:5,title:'Hold & Spin · 9 ячеек / 5 респинов'}},
sakura:{cols:5,rows:3,type:'lines',n:7,both:true,label:'5×3 · 7 линий в обе стороны'},
ocean:{cols:6,rows:3,type:'ways',min:3,label:'6×3 · 729 ways'},
candy:{cols:5,rows:5,type:'cluster',min:5,cap:4,label:'5×5 · кластеры от 5 · каскады',feature:{mode:'free',steps:4,mults:[1,2,3,4],title:'4 каскадных фриспина ×1–4'}},
inferno:{cols:5,rows:3,type:'lines',n:5,cap:3,label:'5×3 · 5 линий · огненные каскады'},
diamond:{cols:3,rows:3,type:'lines',n:1,diamond:true,label:'3×3 · центральная линия · алмаз ×3'}
};
function rng(){const a=new Uint32Array(2);crypto.getRandomValues(a);return (a[0]*2097152+(a[1]>>>11))/9007199254740992;}
function weighted(p,r=rng){let u=r();for(let i=0;i<p.length;i++){u-=p[i];if(u<0)return i;}return p.length-1;}
function drawBonus(b,r=rng){return b.values[Math.min(b.values.length-1,Math.floor(r()*b.values.length))];}
function lineSet(m){let R=m.rows,C=m.cols;let out=[];const add=a=>{if(!out.some(b=>b.join()===a.join()))out.push(a);};if(m.n===1)return [Array(C).fill(1)];for(let i=0;i<R;i++)add(Array(C).fill(i));for(let start of [0,R-1])add(Array.from({length:C},(_,i)=>{let x=(start+(start===0?i:-i)+2*(R-1)*C)%(2*(R-1));return x<R?x:2*(R-1)-x;}));for(let k=0;k<R;k++){add(Array.from({length:C},(_,i)=>(k+i%2)%R));add(Array.from({length:C},(_,i)=>(k+(i+1)%2)%R));}return out.slice(0,m.n||5);}
const lines=lineSet(models.neon).slice(0,5);
function makeGrid(g,r){return Array.from({length:g.model.cols},()=>Array.from({length:g.model.rows},()=>weighted(g.p,r)));}
function rawPay(g,s,n){let m=g.model;let d=m.type==='scatter'||m.type==='cluster'?n-m.min:n-3;let v=(1.4*1.6**s)*2.1**Math.min(d,8);return v*(m.diamond&&s===6?3:1);}
function evaluate(g,grid){const m=g.model,R=m.rows,C=m.cols;let hits=[];const add=(s,n,cells,ways=1,kind=m.type,poly=null)=>{hits.push({symbol:s,count:n,cells,ways,kind,poly,raw:rawPay(g,s,n)*ways});};
if(m.type==='lines'||m.type==='coins'){for(let l of g.lines){let dirs=m.both?[1,-1]:[1];for(let dir of dirs){let coords=Array.from({length:C},(_,j)=>{let c=dir===1?j:C-1-j;return [c,l[c]];});let v=coords.map(([c,r])=>grid[c][r]);let best=null;for(let s=0;s<7;s++){let n=0;while(n<C&&(v[n]===s||(m.wild&&v[n]===6)))n++;if(n>=3){let raw=rawPay(g,s,n);if(!best||raw>best.raw)best={s,n,raw};}}if(best){if(dir===-1&&best.n===C&&hits.some(h=>h.poly&&h.poly.length===C&&h.poly.every(([c,r])=>l[c]===r)))continue;let cells=coords.slice(0,best.n);add(best.s,best.n,cells,1,'line',cells);}}}
if(m.type==='coins'){let cells=[];for(let c=0;c<C;c++)for(let r=0;r<R;r++)if(grid[c][r]===6)cells.push([c,r]);if(cells.length>=2)hits.push({symbol:6,count:cells.length,cells,ways:1,kind:'coins',raw:4*2**Math.min(cells.length-2,7)});}}
else if(m.type==='ways'){for(let s=0;s<7;s++){let count=0,ways=1,cells=[];for(let c=0;c<C;c++){let a=[];for(let r=0;r<R;r++)if(grid[c][r]===s)a.push([c,r]);if(!a.length)break;count++;ways*=a.length;cells.push(...a);}if(count>=m.min)add(s,count,cells,ways);}}
else if(m.type==='scatter'){let groups=Array.from({length:7},()=>[]);for(let c=0;c<C;c++)for(let r=0;r<R;r++)groups[grid[c][r]].push([c,r]);groups.forEach((cells,s)=>{if(cells.length>=m.min)add(s,cells.length,cells);});}
else if(m.type==='cluster'){let seen=new Set();for(let c=0;c<C;c++)for(let r=0;r<R;r++){let k=c*R+r;if(seen.has(k))continue;let s=grid[c][r],cells=[[c,r]];seen.add(k);for(let i=0;i<cells.length;i++){let [x,y]=cells[i];for(let [a,b] of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]])if(a>=0&&a<C&&b>=0&&b<R&&grid[a][b]===s&&!seen.has(a*R+b)){seen.add(a*R+b);cells.push([a,b]);}}if(cells.length>=m.min)add(s,cells.length,cells);}}
return hits;}
function rawSpin(g,r=rng,details=true){let m=g.model,grid=makeGrid(g,r),frames=[],raw=0;for(let i=0;i<(m.cap||1);i++){if(m.expand)grid=grid.map(col=>col.includes(6)?col.map(()=>6):col);let hits=evaluate(g,grid),value=hits.reduce((s,h)=>s+h.raw,0)*(i+1);raw+=value;if(details)frames.push({grid,hits,raw:value,multiplier:i+1});if(!hits.length||!m.cap||i===m.cap-1)break;let remove=new Set(hits.flatMap(h=>h.cells.map(([c,y])=>c*m.rows+y)));grid=grid.map((col,c)=>{let keep=col.filter((_,y)=>!remove.has(c*m.rows+y));return [...Array.from({length:m.rows-keep.length},()=>weighted(g.p,r)),...keep];});}return {raw,frames};}
function holdMean(b){let p=1-(1-.12)**5;let avg=b.values.reduce((a,v)=>a+v,0)/b.values.length;return 9*p*avg+25*p**9;}
function prepare(g){let model=models[g.id],p=g.weights.map(w=>w/g.weights.reduce((a,b)=>a+b,0));return {...g,model,p,lines:lineSet(model)};}
function spin(g,r=rng,allowBonus=true){let x=rawSpin(g,r,true);let frames=x.frames.map(f=>({...f,mult:f.raw*g.scale,hits:f.hits.map(h=>({...h,mult:h.raw*g.scale*f.multiplier}))}));const bonus=allowBonus&&r()<g.chance;const bonusCells=[];if(bonus){let columns=Array.from({length:g.model.cols},(_,i)=>i);for(let i=0;i<3;i++){let k=Math.floor(r()*columns.length);let col=columns.splice(k,1)[0];bonusCells.push([col,Math.floor(r()*g.model.rows)]);}bonusCells.sort((a,b)=>a[0]-b[0]);}return {grid:frames[0].grid,hits:frames[0].hits,frames,mult:x.raw*g.scale,bonus,bonusCells};}
function featurePlan(g,r=rng){let f=g.model.feature;if(!f)return null;if(f.mode==='free')return f.mults.map((mult,i)=>{let s=spin(g,r,false);return {mode:'free',grid:s.grid,frames:s.frames,mult,value:s.mult*mult};});let board=Array(9).fill(0);return Array.from({length:f.steps},(_,i)=>{let added=0;board=board.map(v=>{if(v||r()>=.12)return v;let n=drawBonus(g.bonus,r);added+=n;return n;});let extra=i===f.steps-1&&board.every(Boolean)?25:0;return {mode:'hold',board:[...board],value:added+extra,extra};});}
function sample(g,n,seed){let x=seed>>>0;const r=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};let sum=0,sq=0,hit=0;for(let i=0;i<n;i++){let v=rawSpin(g,r,false).raw;sum+=v;sq+=v*v;hit+=v>0;}return {mean:sum/n,hit:hit/n,se:Math.sqrt(Math.max(0,sq/n-(sum/n)**2)/n)};}

const calibration=[{"id":"olympus","scale":0.07372873402868078,"base":0.8787834037257501,"mean":8.787834037257502,"rtp":0.9712869199074081,"hit":0.5534210315389457,"calibrationRtp":0.965,"se":0.006979134418055232,"n":100000},{"id":"pharaoh","scale":0.0954712298655666,"base":0.8268238373192198,"mean":15.5,"rtp":0.9677329282283107,"hit":0.5119673636363635,"calibrationRtp":0.958,"se":0.005603449388974052,"n":100000},{"id":"neon","scale":0.4296918401547506,"base":0.8754205975102018,"mean":8.754205975102018,"rtp":0.962962657261222,"hit":0.3771435717720958,"calibrationRtp":0.962,"se":0.006219247369322832,"n":100000},{"id":"fruit","scale":2.7739089489127995,"base":0.8814135267298927,"mean":8.666666666666666,"rtp":0.989746860063226,"hit":0.1247491249999999,"calibrationRtp":0.97,"se":0.009671750799324362,"n":100000},{"id":"pirate","scale":0.022397537661011664,"base":0.6896359552495734,"mean":32.666666666666664,"rtp":0.9509692885829067,"hit":0.738112,"calibrationRtp":0.955,"se":0.0038361421271585648,"n":100000},{"id":"space","scale":0.10297262962716737,"base":0.6971040927538794,"mean":30.630401234567902,"rtp":0.9634554078370785,"hit":0.8152605217391304,"calibrationRtp":0.964,"se":0.004628676326638089,"n":100000},{"id":"wild","scale":0.4455864822826582,"base":0.7154394136461155,"mean":25.5,"rtp":0.9582965565032584,"hit":0.28684723809523804,"calibrationRtp":0.96,"se":0.006850580463989685,"n":100000},{"id":"jade","scale":0.13500869583397507,"base":0.7502396640894632,"mean":28,"rtp":0.9835729974227965,"hit":0.5284525833333333,"calibrationRtp":0.966,"se":0.011178703687110329,"n":100000},{"id":"ice","scale":0.20869880735423968,"base":0.859879860124027,"mean":10.318558321488323,"rtp":0.9630654433389102,"hit":0.4340930582374529,"calibrationRtp":0.959,"se":0.008927518648763188,"n":100000},{"id":"gold","scale":1.4026609076189844,"base":0.8071120216650209,"mean":14.197259613933088,"rtp":0.9490846178043518,"hit":0.16838323175952552,"calibrationRtp":0.963,"se":0.007474951158867363,"n":100000},{"id":"sakura","scale":0.3784591586523564,"base":0.683168127580441,"mean":27.333333333333332,"rtp":0.970887425826055,"hit":0.41384568421052637,"calibrationRtp":0.967,"se":0.00391011842830169,"n":100000},{"id":"ocean","scale":0.03541765695569646,"base":0.5447798261443217,"mean":42.50925925925926,"rtp":0.9496299143277434,"hit":0.5211939047619047,"calibrationRtp":0.956,"se":0.00512550458892632,"n":100000},{"id":"candy","scale":0.1611034190204817,"base":0.89495050368877,"mean":8.9495050368877,"rtp":0.9943894485430779,"hit":0.33168333745685596,"calibrationRtp":0.969,"se":0.018208188884004457,"n":100000},{"id":"inferno","scale":0.5617200883404168,"base":0.5701129036320759,"mean":53.388888888888886,"rtp":0.9655861546608825,"hit":0.22284962962962962,"calibrationRtp":0.954,"se":0.005483149997343821,"n":100000},{"id":"diamond","scale":8.040304700293227,"base":0.8595526708953662,"mean":12.166666666666666,"rtp":0.9464574328001282,"hit":0.047591857142857075,"calibrationRtp":0.968,"se":0.016847483527336105,"n":100000}];

const bonusProfiles={
 olympus:{kind:'reels',style:'storm',spins:10,title:'Гнев небес',detail:'10 фриспинов. На выигрышных спинах молнии могут добавить 1, 2 или 3 к общему множителю (до ×12); он сохраняется до конца.'},
 pharaoh:{kind:'reels',style:'scarab',spins:8,title:'Проклятие фараона',detail:'8 фриспинов. Последний символ (печать фараона) закрепляется до конца бонуса, максимум 3 клетки. Печати участвуют в обычных ways.'},
 neon:{kind:'reels',style:'hack',spins:8,title:'Перехват сети',detail:'8 фриспинов. Первый новый WILD каждого спина может закрепиться; максимум 3. За каждый закреплённый WILD +1 к множителю.'},
 fruit:{kind:'reels',style:'bells',spins:10,title:'Fruit Fever',detail:'10 фриспинов. Каждый колокольчик на поле добавляет 0,5× к выплате спина, а каждые 3 собранных колокольчика повышают общий множитель на 1 (до ×5).'},
 pirate:{kind:'hold',style:'collector',size:15,limit:12,reset:3,title:'Казна капитана',detail:'3 респина. Новые монеты закрепляются и сбрасывают счётчик до 3. Коллектор добавляет себе сумму ранее собранных монет. Максимум 12 респинов; полное поле +25×.'},
 space:{kind:'reels',style:'orbit',spins:8,title:'Гиперпрыжок',detail:'8 фриспинов. Каждая планета на поле повышает множитель этого спина на 1; он начинается с ×1 и ограничен ×5.'},
 wild:{kind:'reels',style:'duel',spins:8,title:'Последняя дуэль',detail:'8 фриспинов. Каждый расширенный WILD-барабан получает два случайных числа от 1 до 4; большее участвует в общем множителе выигрышного спина (до ×10).'},
 jade:{kind:'reels',style:'jade',spins:8,title:'Пробуждение дракона',detail:'8 фриспинов. До 3 нефритовых символов (№5) закрепляются. Множитель спина равен 1 + число выигрышных кластеров (до ×5).'},
 ice:{kind:'reels',style:'freeze',spins:7,title:'Ледяное царство',detail:'7 фриспинов. Первый барабан с WILD замораживается до конца бонуса, максимум 1. За каждый WILD-барабан на текущем спине +1 к множителю, до ×5.'},
 gold:{kind:'hold',style:'mine',size:15,limit:12,reset:3,title:'Золотой состав',detail:'3 респина. Монеты закрепляются; новая монета возвращает 3 респина. Символ кузнеца удваивает одну уже открытую монету. Максимум 12 респинов; полное поле +25×.'},
 sakura:{kind:'reels',style:'mirror',spins:10,title:'Зеркало духов',detail:'10 фриспинов. Выигрыши справа и слева считаются как обычно. Если оба направления выиграли одновременно, весь спин получает ×3.'},
 ocean:{kind:'reels',style:'depth',spins:8,title:'Погружение в бездну',detail:'8 фриспинов. Множитель спина зависит от самой длинной выигрышной комбинации: 3=×1, 4=×2, 5=×3, 6=×4.'},
 candy:{kind:'reels',style:'cascade',spins:10,title:'Sugar Avalanche',detail:'10 фриспинов. Каждый выигрышный каскад повышает сохраняемый множитель на 1, до ×12. Повышение применяется к следующему каскаду.'},
 inferno:{kind:'reels',style:'fire',spins:8,title:'Огненная кузница',detail:'8 фриспинов. Множитель каждого выигрышного каскада удваивается внутри спина: ×1, ×2, ×4. После нового спина сбрасывается.'},
 diamond:{kind:'hold',style:'vault',size:9,limit:10,reset:3,title:'Алмазный сейф',detail:'3 респина. Алмазы закрепляются; новый алмаз возвращает 3 респина. Ключ добавляет 2 к каждой ранее открытой ячейке. Максимум 10 респинов; полное поле +50×.'}
};
function pickN(n,r){return Math.floor(r()*n);}
function v4Frames(g,r,sticky,profile,detail){
 let m=g.model,grid=makeGrid(g,r),frames=[],raw=0;let active=[];
 if(profile.style==='scarab'||profile.style==='hack'||profile.style==='jade'){
  let v=profile.style==='jade'?4:6;
  for(let [c,y] of sticky)grid[c][y]=v;
  let candidates=[];for(let c=0;c<m.cols;c++)for(let y=0;y<m.rows;y++)if(grid[c][y]===v&&!sticky.some(z=>z[0]===c&&z[1]===y))candidates.push([c,y]);
  if(candidates.length&&sticky.length<3)sticky.push(candidates[pickN(candidates.length,r)]);
  active=sticky.map(x=>[...x]);
 }
 if(profile.style==='freeze'){
  for(let [c] of sticky)grid[c]=grid[c].map(()=>6);
  if(!sticky.length){let candidates=grid.map((col,i)=>col.includes(6)?i:-1).filter(i=>i>=0);if(candidates.length)sticky.push([candidates[pickN(candidates.length,r)],0]);}
  for(let [c] of sticky){grid[c]=grid[c].map(()=>6);for(let y=0;y<m.rows;y++)active.push([c,y]);}
 }
 for(let i=0;i<(m.cap||1);i++){
  if(m.expand)grid=grid.map(col=>col.includes(6)?col.map(()=>6):col);
  let hits=evaluate(g,grid),value=hits.reduce((s,h)=>s+h.raw,0)*(i+1)*g.scale;
  raw+=value;if(detail)frames.push({grid,hits,mult:value,multiplier:i+1,sticky:active});else frames.push({grid,hits,mult:value,multiplier:i+1});
  if(!hits.length||!m.cap||i===m.cap-1)break;
  let remove=new Set(hits.flatMap(h=>h.cells.map(([c,y])=>c*m.rows+y)));
  grid=grid.map((col,c)=>{let keep=col.filter((_,y)=>!remove.has(c*m.rows+y));return [...Array.from({length:m.rows-keep.length},()=>weighted(g.p,r)),...keep];});
 }
 return {frames,raw,active};
}
function v4Plan(g,r=rng,detail=true){
 let profile=bonusProfiles[g.id],out=[];
 if(profile.kind==='hold'){
  let board=Array(profile.size).fill(0),remaining=profile.reset,total=0;
  for(let i=0;i<profile.limit&&remaining>0;i++){
   let prev=[...board],fresh=[],events=[],special=[];
   for(let j=0;j<board.length;j++)if(!prev[j]&&r()<.12){let v=[1,2,3,4,6,10][pickN(6,r)];board[j]=v;fresh.push(j);if(r()<.14)special.push(j);}
   for(let j of special){
    let filled=prev.map((v,k)=>v?k:-1).filter(k=>k>=0);
    if(profile.style==='collector'&&filled.length){let val=filled.reduce((s,k)=>s+prev[k],0);board[j]+=val;events.push({cell:j,label:'COLLECT',amount:val});}
    if(profile.style==='mine'&&filled.length){let k=filled[pickN(filled.length,r)];let val=board[k];board[k]*=2;events.push({cell:j,target:k,label:'×2',amount:val});}
    if(profile.style==='vault'&&filled.length){filled.forEach(k=>board[k]+=2);events.push({cell:j,label:'KEY +2',amount:2*filled.length});}
   }
   remaining=fresh.length?profile.reset:remaining-1;
   let full=board.every(Boolean),extra=full?(profile.style==='vault'?50:25):0;
   let next=board.reduce((s,v)=>s+v,0)+extra,delta=next-total;total=next;
   if(full||i===profile.limit-1)remaining=0;
   out.push({mode:'hold4',board:[...board],newCells:fresh,events,remaining,extra,value:delta,rawValue:delta});
  }
  return out;
 }
 let sticky=[],running=1,bells=0;
 for(let i=0;i<profile.spins;i++){
  const q=v4Frames(g,r,sticky,profile,detail),first=q.frames[0].grid;
  let mult=1,extra=0,event='',orbs=[],frameMults=[];
  if(profile.style==='storm'){if(q.raw>0&&r()<.45){let n=1+pickN(2,r);for(let j=0;j<n;j++){let v=1+pickN(3,r);orbs.push(v);running=Math.min(12,running+v);}event='Молнии +'+orbs.join(' +');}mult=running;}
  else if(profile.style==='scarab'){event='Закреплено '+sticky.length+'/3';}
  else if(profile.style==='hack'){mult=1+sticky.length;event='Постоянные WILD: '+sticky.length;}
  else if(profile.style==='bells'){let n=first.flat().filter(x=>x===5).length;bells+=n;mult=Math.min(5,1+Math.floor(bells/3));extra=.5*n;event='Колокольчики '+bells+' · +'+n;}
  else if(profile.style==='orbit'){let n=first.flat().filter(x=>x===6).length;mult=Math.min(5,1+n);event='Планеты: '+n;}
  else if(profile.style==='duel'){let cols=first.map((col,j)=>col.every(v=>v===6)?j:-1).filter(j=>j>=0);let duel=cols.map(col=>{let a=1+pickN(4,r),b=1+pickN(4,r);return {col,a,b,winner:Math.max(a,b)};});mult=duel.length?Math.min(10,duel.reduce((s,d)=>s+d.winner,0)):1;event=duel.map(d=>(d.col+1)+': '+d.a+' / '+d.b).join(' · ');orbs=duel.map(d=>d.winner);}
  else if(profile.style==='jade'){mult=Math.min(5,1+q.frames[0].hits.length);event='Кластеры: '+q.frames[0].hits.length+' · печати '+sticky.length;}
  else if(profile.style==='freeze'){let n=first.filter(col=>col.every(v=>v===6)).length;mult=Math.min(5,1+n);event='Заморожено: '+sticky.length+' · WILD: '+n;}
  else if(profile.style==='mirror'){let hs=q.frames[0].hits;let left=hs.some(h=>h.poly?.[0]?.[0]===0),right=hs.some(h=>h.poly?.[0]?.[0]===g.model.cols-1);mult=left&&right?3:1;event=left&&right?'Два направления':left?'Слева направо':right?'Справа налево':'';}
  else if(profile.style==='depth'){let n=Math.max(0,...q.frames.flatMap(f=>f.hits.map(h=>h.count)));mult=Math.max(1,n-2);event=n?'Длина комбинации: '+n:'';}
  else if(profile.style==='cascade'){for(let f of q.frames){frameMults.push(running);if(f.hits.length)running=Math.min(12,running+1);}mult=running;event='Накопительный ×'+running;}
  else if(profile.style==='fire'){frameMults=q.frames.map((_,j)=>2**j);mult=frameMults.at(-1);event='Огонь ×'+mult;}
  let base=q.frames.reduce((s,f,j)=>s+f.mult*(frameMults[j]??mult),0)+extra;let capped=Math.min(1000,base);
  out.push({mode:'reels4',frames:q.frames.map((f,j)=>({...f,featureMult:frameMults[j]??mult})),mult,running:profile.style==='storm'||profile.style==='cascade'?running:undefined,event,orbs,extra,rawValue:capped,value:capped});
 }
 return out;
}
function estimateV4(g,n,seed){let x=seed>>>0;const r=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};let sum=0,sq=0,zeros=0;for(let i=0;i<n;i++){let v=v4Plan(g,r,false).reduce((s,f)=>s+f.rawValue,0);sum+=v;sq+=v*v;zeros+=v===0;}return {mean:sum/n,se:Math.sqrt(Math.max(0,sq/n-(sum/n)**2)/n),zero:zeros/n};}
function featurePlanV4(g,r=rng){const factor=g.feature.factor;return v4Plan(g,r,true).map(f=>({...f,value:f.rawValue*factor}));}

const featureCalibration=[{"id":"olympus","factor":0.16988435830941367,"mean":8.282605387901166,"se":0.13322461509581818,"zero":0.0005,"n":4000,"targetMean":8.190576646053733},{"id":"pharaoh","factor":2.690872504341789,"mean":14.444299220533328,"se":0.185616485931645,"zero":0.00975,"n":4000,"targetMean":14.429377894885816},{"id":"neon","factor":0.15897169851766974,"mean":8.471520394918095,"se":0.1479161783372989,"zero":0.015,"n":4000,"targetMean":8.657940248979811},{"id":"fruit","factor":0.4137960225919004,"mean":7.334853615251565,"se":0.12755702620974926,"zero":0,"n":4000,"targetMean":7.0869178616085815},{"id":"pirate","factor":0.3481599663475334,"mean":33.00251841004062,"se":0.4411412155909993,"zero":0.00275,"n":4000,"targetMean":33.17050559380331},{"id":"space","factor":3.7912358364407144,"mean":30.288903985648833,"se":0.34857698170158274,"zero":0,"n":4000,"targetMean":30.693029333303862},{"id":"wild","factor":1.312944383027118,"mean":26.181780766859507,"se":0.9229759370298741,"zero":0.0755,"n":4000,"targetMean":25.678861567157863},{"id":"jade","factor":2.4038252043931303,"mean":26.096863958129603,"se":0.6529211178874645,"zero":0.00725,"n":4000,"targetMean":25.891240309264415},{"id":"ice","factor":0.2569316950672797,"mean":9.814683836576915,"se":0.21126557851998368,"zero":0.015,"n":4000,"targetMean":9.912013987597302},{"id":"gold","factor":0.28519310715229285,"mean":15.455897845564934,"se":0.08588281213467115,"zero":0.0025,"n":4000,"targetMean":15.588797833497903},{"id":"sakura","factor":2.8012323312925864,"mean":26.737831736067047,"se":0.32825482121610783,"zero":0.00525,"n":4000,"targetMean":26.964027879858104},{"id":"ocean","factor":2.9352681115967165,"mean":43.39338112265775,"se":0.8446236750530574,"zero":0.00325,"n":4000,"targetMean":43.17811825484621},{"id":"candy","factor":0.2322436303336358,"mean":6.833601384042739,"se":0.22113566338483442,"zero":0.01775,"n":4000,"targetMean":6.664454668010693},{"id":"inferno","factor":8.559073411445528,"mean":51.75762961830929,"se":1.311945393876839,"zero":0.14675,"n":4000,"targetMean":51.82475800966974},{"id":"diamond","factor":0.5005440109008966,"mean":15.106668520994509,"se":0.15778125011858332,"zero":0.03325,"n":4000,"targetMean":15.182626074648722}];
const bonusBaseHit=[0.5527666666666666,0.5128,0.3732,0.1105,0.7371333333333333,0.8176,0.28473333333333334,0.5191,0.4267666666666667,0.16153333333333333,0.4024333333333333,0.5205333333333333,0.32863333333333333,0.21866666666666668,0.041];
const games=slots.map((s,i)=>{let g={...prepare(s),...calibration[i]};let q=featureCalibration[i];g.feature={...bonusProfiles[g.id],...q};g.mean=q.mean;g.hit=1-(1-bonusBaseHit[i])*(1-g.chance*(1-q.zero));g.rtp=g.base+g.chance*g.mean;g.buyFactor=Math.max(1,Math.ceil(g.mean/.96));return g;});
export {games,lines,bonusTotal,drawBonus,spin,rng,prepare,featurePlan,featurePlanV4,rawPay};
