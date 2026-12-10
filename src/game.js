<script>
{
const PAL={O:"#0d0a1c",S:"#2a2150",M:"#3f3480",L:"#6a5bb8",R:"#e0507a",G:"#f2c45a",g:"#b9832f",y:"#fff0b8",a2:"#2f2660",K:"#edb898",k:"#b97a6e",B:"#e4ddf2",C:"#f3ead6",c:"#c9b9d8",F:"#1b3f63",H:"#2f6a94",W:"#3a2550",w:"#5c3d7a",A:"#161230",a:"#221b47",P:"#1c1638",p:"#120e26",r:"#9c2c52",n:"#7a5520",d:"#a8a0c4",q:"#5e1838",Q:"#ff8fae",E:"#7fd6a0",e:"#3f9a6e",D:"#245c46",X:"#143529",N:"#4a3214",z:"#6e6690",I:"#dfe4ee",i:"#8d95a8",U:"#c08a52",T:"#8a5a36",t:"#5a3622",V:"#ffe27a",0:"#1c1729",1:"#b3a9bf",2:"#857b98",3:"#5b5170",4:"#3a3150",5:"#a7ad95",6:"#767e6c",7:"#4f5649",8:"#30352f",9:"#e8dfcc",b:"#bdb19c",f:"#867b6a",h:"#e9c77a",j:"#b98d45",l:"#7d5a2a",m:"#4d361a",o:"#c4566e",s:"#8a3350",u:"#561f36",v:"#ff6b7f",x:"#d3d9e3",Y:"#97a3b8",Z:"#626d86",J:"#3a4159"};
const SP={
HERO:`....OOOOOOOO....|...OMMMMMMMMO...|...OMLLLLLMMO...|...OMMMMMMMMO...|.OOOGGGGGGGGOOO.|OMMMMMMMMMMMMMMO|.OOOOOOOOOOOOOO.|....OKKKKKKO....|....OKOKKOKO....|....OkKKKKkO....|...OORRRRRROO...|..OMMRRRRRRMMO..|.OMMMMRRRMMMMMO.|.OKOMMMGMMMMOKO.|.OKOMMMMMMMMOCO.|..OOSMMMMMMSOCO.|...OSSSOOSSSOO..|...OSSO..OSSO...|...OSSO..OSSO...|...OOOO..OOOO...`,
MAGICIAN:`.......OO.......|......OMMO......|.....OMMGMO.....|.....OMLMMO.....|....OMLMMMMO....|..OOOOOOOOOOOO..|....OKKKKKKO....|....OKOKKOKO....|....OBBKKBBO....|...OLOBBBBOLO...|..OLLLOBBOLLLO..|.OLLMMMOOMMMLLO.|.OKOMMMGGMMMOGO.|..OOMMMMMMMMOGO.|...OMMMMMMMMOGO.|...OMMLMMLMMO.O.|..OMMMLMMLMMMO..|..OMMMMMMMMMMO..|..OOOOOOOOOOOO..|...OSSO..OSSO...`,
WITCH:`................|.....OOOOOO.....|....ORRRRRRO....|...ORRRRRRRRO...|...ORROOOORRO...|...OROKKKKORO...|...OROKOOKORO...|...OROKKKKORO...|...ORROkkORRO...|..ORRRROORRRRO..|.ORRRSSSSSSRRRO.|.OKORSSGSSSROyO.|.OOORSSSSSSROOO.|...ORSSSSSSRO...|...ORSSSSSSRO...|..ORRSSSSSSRRO..|..ORSSSSSSSSRO..|.ORRRRRRRRRRRRO.|.OOOOOOOOOOOOOO.|................`,
DEALER:`................|....OOOOOOOO....|...OFFFFFFFFO...|..OHHHHHHHHHHO..|...OBBBBBBBBO...|...OBOOBBOOBO...|...OBORBBORBO...|...OBBBOOBBBO...|....OBOBOBOO....|.....OOOOOO.....|...OOCCRRCCOO...|..OSSCCRRCCSSO..|.OSSSSCCCCSSSSO.|.OBOSSSCCSSSOBO.|.OBOSSSSSSSSOGO.|..OOSSSSSSSSOOO.|...OSSSSSSSSO...|...OMMO..OMMO...|...OMMO..OMMO...|...OOOO..OOOO...`,
SLIME:`................|................|................|................|................|................|................|................|.....OOOOOO.....|...OORRCRRRROO..|..ORRRCRRRCRRRO.|.OCRRRRRRRRRRRO.|.ORRCCCCCCCCRRO.|.ORCOOCCCCOOCRO.|.ORCOBCCCCOBCRO.|.ORRCCCOOCCCRRO.|.OCRRCCCCCCRRCO.|..ORRRCRRRCRRO..|...OORRRCRROO...|.....OOOOOO.....`,
KNIGHT:`....OOOOOOOO....|...OLLLLLLLLO...|...OLOOOOOOLO...|...OLOyOOyOLO...|...OLLLLLLLLO...|..OOOOOOOOOOOO..|..OCCCCCCCCCCO.B|..OCRCCCCCCCCO.B|..OCCCCCCCCCCO.B|..OCCCRRCRRCCO.B|..OCCCRRRRRCCOGG|.KOCCCCRRRCCCOKO|..OCCCCCRCCCCO..|..OCCCCCCCCCCO..|..OCCCCCCCCRCO..|..OCCCCCCCCCCO..|..OOOOOOOOOOOO..|...OSSO..OSSO...|...OSSO..OSSO...|...OOOO..OOOO...`,
MIRROR:`.....OOOOOO.....|....OGGGGGGO....|...OGBBBBBBGO...|..OGBLBBBBBBGO..|..OGBBLBBBBBGO..|..OGBOBBBBOBGO..|..OGBBBBBBBBGO..|..OGBBOOOOBBGO..|..OGBBBBBBBBGO..|...OGBBBBBBGO...|....OGGGGGGO....|......OGGO......|......OGGO......|.....OGGGGO.....|....OMMMMMMO....|...OMMMMMMMMO...|..OKOMMMMMMOKO..|...OMMMMMMMMO...|...OSSO..OSSO...|...OOOO..OOOO...`,
ROGUE:`.....OOOOOO.....|....OFFFFFFO....|...OFFHHHHFFO...|...OFHOOOOHFO...|...OFOKKKKOFO...|...OFOyOOyOFO...|...OFOKKKKOFO...|...OFFOkkOFFO...|..OFFFFOOFFFFO..|.OFFSSSSSSSSFFO.|.OKOSSSGSSSSOCO.|.OOOSSSSSSSSOCO.|...OSSSSSSSSO...|...OSSHSSHSSO...|..OFSSSSSSSSFO..|..OFFSSSSSSFFO..|...OSSSSSSSSO...|...OSSO..OSSO...|...OSSO..OSSO...|...OOOO..OOOO...`,
FOG:`.......OO.......|......OSSO......|.....OSSSSO.....|....OSSLSSSO....|..OOOOOOOOOOOO..|....OBBBBBBO....|....OBOBBOBO....|....OBBRRBBO....|...OLOBBBBOLO...|..OLLLOOOOLLLO..|.OLLSSSSSSSSLLO.|.OBOSSSSSSSSOyO.|.OOOSSSSSSSSOOO.|...OSSSSSSSSO...|..OSSSSSSSSSSO..|.OSSLSSSSSSLSSO.|OLLLLLLLLLLLLLLO|.OLBLLBLLBLLBLO.|..O.O..O..O.O...|................`,
HOUSE:`......OOOOOOOOOOOO......|......OSSSSSSSSSSO......|......OSLSSSSSSSSO......|......OSLSSSSSSSSO......|......OGGGGGGGGGGO......|...OOOOOOOOOOOOOOOOOO...|......OBBBBBBBBBBO......|.....OBBBBBBBBBBBBO.....|.....OBOOOBBBBOOOBO.....|.....OBORoBBBBORoBO.....|.....OBBBBBBBBBBBBO.....|.....OBOBBBBBBBBOBO.....|.....OBBOOOOOOOOBBO.....|......OBBBBBBBBBBO......|.......OOOOOOOOOO.......|....OOMMMMCCCCMMMMOO....|...OMMMMMMCRRCMMMMMMO...|..OMMLMMMMMCCMMMMMLMMO..|.OMMLMMMMMMGGMMMMMMLMMO.|.OKOMMMMMMMMMMMMMMMMOKO.|.OOOMMMMMMMMMMMMMMMMOOO.|...OMMMMMMMMMMMMMMMMO...|...OMMMMMMOOOOMMMMMMO...|...OOOOOOOO..OOOOOOOO...`
};
for(const k in SP) SP[k]=SP[k].replace(/o/g,"O").split("|");
SP.HOUSE2=SP.HOUSE.map((r,i)=>({6:"......OppppppppppO......",7:".....OppppppppppppO.....",8:".....OpRRppppppRRpO.....",9:".....OpRyppppppRypO.....",10:".....OppppppppppppO.....",11:".....OpCpCpCpCpCppO.....",12:".....OpCCCCCCCCCCpO.....",13:"......OppppppppppO......"})[i]||r);
const GL={A:[".O.","O.O","OOO","O.O","O.O"],2:["OOO","..O","OOO","O..","OOO"],3:["OOO","..O",".OO","..O","OOO"],4:["O.O","O.O","OOO","..O","..O"],5:["OOO","O..","OOO","..O","OOO"],6:["OOO","O..","OOO","O.O","OOO"],7:["OOO","..O",".O.",".O.",".O."],8:["OOO","O.O","OOO","O.O","OOO"],9:["OOO","O.O","OOO","..O","OOO"],1:[".O.","OO.",".O.",".O.","OOO"],0:["OOO","O.O","O.O","O.O","OOO"],J:["..O","..O","..O","O.O","OOO"],Q:[".O.","O.O","O.O","OO.",".OO"],K:["O.O","OO.","O..","OO.","O.O"],"?":["OOO","..O",".O.","...",".O."],"!":[".O.",".O.",".O.","...",".O."],skull:[".OOO.","O.O.O","OOOOO",".OOO.",".O.O."],
cup:["OOOOO","OOOOO",".OOO.","..O..",".OOO."],sword:["..O..","..O..","..O..","OOOOO","..O.."],coin:[".OOO.","O...O","O.O.O","O...O",".OOO."],wand:["...OO","...OO","..O..",".O...","O...."]};
const EMB={fool:["........G",".G......G",".GG....G.","GGGGGGGG.",".GGGGGGG.",".GGGGGGG.",".G.G..G.G",".G.G..G.G","........."],
tower:["...GGG...","..G.G.G..","..GGGGG..","..GG.GG..","..GGGGG..","..GGGGG..","..GG.GG..","..GG.GG..",".GGGGGGG."],
moon:["...GGG...","..GG.....",".GG......",".GG......",".GG......",".GG......","..GG.....","...GGG...","........."],
star:["....G....","....G....","...GGG...","GGGGGGGGG",".GGGGGGG.","..GGGGG..","..GG.GG..",".GG...GG.","GG.....GG"],
wheel:["..GGGGG..",".GG.G.GG.","G..GGG..G","G.GG.GG.G","GGG.G.GGG","G.GG.GG.G","G..GGG..G",".GG.G.GG.","..GGGGG.."],
empress:[".........","G...G...G","GG.GGG.GG","GGGGGGGGG","GGGGGGGGG",".GGGGGGG.",".G.G.G.G.",".GGGGGGG.","........."],
hanged:["GGGGGGGGG","....G....","...GGG...","..G.G.G..","....G....","...GGG...","...GGG...","....G....","...GGG..."],
lovers:[".GG...GG.","GGGG.GGGG","GGGGGGGGG","GGGGGGGGG",".GGGGGGG.","..GGGGG..","...GGG...","....G....","........."],
chariot:["GGGGGGGGG","GGGGGGGGG","......GG.",".....GG..","....GG...","...GG....","...GG....","..GG.....","..GG....."],
sun:["G...G...G",".G.GGG.G.","..GGGGG..",".GGGGGGG.","GGGGGGGGG",".GGGGGGG.","..GGGGG..",".G.GGG.G.","G...G...G"]};
const JOKERS={
 fool:{n:"0 · The Fool",d:"A hand of 22 counts as 21."},
 empress:{n:"III · The Empress",d:"Hearts heal double."},
 wheel:{n:"X · Wheel of Fortune",d:"Once per hand, discard the last card you drew."},
 hanged:{n:"XII · The Hanged Man",d:"Standing on 14 or less deals 8 damage first."},
 tower:{n:"XVI · The Tower",d:"When you bust, the enemy takes the damage instead."},
 star:{n:"XVII · The Star",d:"Exact 21 gives an extra +3 mult."},
 lovers:{n:"VI · The Lovers",d:"Pairs give ×2 mult instead of +2."},
 chariot:{n:"VII · The Chariot",d:"+7 chips for each 7 in your hand."},
 moon:{n:"XVIII · The Moon",d:"See the next card in your deck."},
 sun:{n:"XIX · The Sun",d:"Your first win each fight deals double."}};
const UPG={gilded:{n:"Gilded",d:"+3 gold when it's in a winning hand."},heavy:{n:"Heavy",d:"+10 chips when it's in your hand."},
 glass:{n:"Glass",d:"×2 mult. 1 in 4 chance to shatter after a win."},wild:{n:"Wild",d:"Counts as whatever value gets you closest to 21."}};
const HEROES={
 gambler:{n:"The Gambler",sp:"HERO",hp:36,suits:["cup","sword"],d:"Sees the enemy's face-down card. Starting deck: A to 10 of Hearts (heal when you win) and Spades (+4 chips). 36 HP."},
 magician:{n:"The Magician",sp:"MAGICIAN",hp:32,suits:["sword","wand"],d:"Starts with a random joker. Starting deck: A to 10 of Spades (+4 chips) and Clubs (burn 4, even on a loss). 32 HP."},
 witch:{n:"The Moon Witch",sp:"WITCH",hp:34,suits:["cup","coin"],d:"Half damage when busting; Hearts heal 1 extra. Starting deck: A to 10 of Hearts (heal when you win) and Diamonds (+3 gold). 34 HP."}};
const FOES={
 slime:{n:"Chip Stack",sp:"CHIPS",stand:15,skill:"Sticky",d:"glues one of your cards into your next hand"},
 mirror:{n:"Loaded Die",sp:"DIE",stand:16,skill:"Copycat",d:"rolls your last card into its own hand when you stand"},
 rogue:{n:"Pickpocket",sp:"ROGUE",stand:17,skill:"Ace up the sleeve",d:"once per fight, swaps a card for an Ace to steal a win"},
 dealer:{n:"Bone Dealer",sp:"DEALER",stand:17,skill:"Card counter",d:"keeps hitting until it beats your total"},
 knight:{n:"Card Knight",sp:"KNIGHT",stand:19,skill:"Shield",d:"blocks your highest card's chips",block:true},
 fog:{n:"Pit Boss Cigar",sp:"CIGAR",stand:18,skill:"Smoke",d:"your third card onward stays hidden in smoke until you stand"},
 bandit:{n:"One-Armed Bandit",sp:"BANDIT",stand:18,skill:"Jackpot",d:"pulls its lever every hand: three 7s hit double, two 7s hit +3, two cherries heal it 10"},
 widow:{n:"Roulette Widow",sp:"WIDOW",stand:18,skill:"Red or black",d:"spins every hand: hold more of her colour and she hits +3, fewer and you get +2 mult"},
 rake:{n:"Croupier's Rake",sp:"RAKE",stand:18,skill:"The rake",d:"after you win a hand, rakes your highest card away for the rest of the fight"},
 ghost:{n:"Your Last Run",sp:"GHOST",stand:17,skill:"Old habits",d:"plays the exact deck you finished your last run with"},
 house:{n:"The House",sp:"HOUSE",stand:21,skill:"House rules",d:"a new rule every hand, and it wins ties",ties:true}};
const FLOORS=[{pool:["slime"],hp:55,atk:4},{pool:["rogue","dealer","fog"],hp:85,atk:5},{pool:["bandit"],hp:125,atk:7,mini:true},{pool:["widow","rake"],hp:120,atk:6},{pool:["house"],hp:230,atk:9,boss:true}];
const RULES=[{k:"low",n:"Aces are low",d:"your Aces only count as 1"},{k:"royal",n:"Royal court",d:"your J, Q and K count as 5"},{k:"nosword",n:"Blunt blades",d:"Spades give no chips"},{k:"toll",n:"Toll",d:"every hit costs 1 HP"},{k:"lucky",n:"Lucky night",d:"+2 mult on every win"}];
function makeRoute(){const used=[];return FLOORS.map(f=>{const pool=f.pool==="rest"?["slime","rogue","dealer"].filter(k=>!used.includes(k)):f.pool;const k=pickOne(pool);used.push(k);return k})}
function intent(e){const a=[e.boss?"Boss":e.mini?"Mini-boss":null,`${e.skill}: ${e.key==="rogue"?(e.sleeve?"sleeve loaded, it can swap one card for an Ace once":"sleeve spent"):e.d}`];
  if(e.key==="house"&&S.rule)a.push(`Tonight: ${S.rule.n}, ${S.rule.d}`);if(e.limit>21)a.push(`busts over ${e.limit}`);a.push(`hits for ${e.atk}`);return a.filter(Boolean).join(" · ")}
const pickOne=a=>a[Math.random()*a.length|0];
const SUITS=["cup","sword","coin","wand"],SUITC={cup:"R",sword:"M",coin:"g",wand:"F"};
const RANKS=["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
const $=id=>document.getElementById(id);

/* ---------- pixel drawing ---------- */
const mk=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
const rect=(x,X,Y,w,h,k)=>{x.fillStyle=PAL[k]||k;x.fillRect(X,Y,w,h)};
function spr(x,rows,ox,oy,sc=1,flip=false,over=null,dy=null){
  rows.forEach((r,y)=>{const o=dy?dy(y):0;for(let i=0;i<r.length;i++){const ch=flip?r[r.length-1-i]:r[i];if(ch!=="."){x.fillStyle=PAL[over&&ch!=="O"&&ch!=="0"?over:ch];x.fillRect(ox+i*sc,oy+y*sc+o,sc,sc)}}});
}
function glyph(x,rows,ox,oy,k,sc=1){rows.forEach((r,y)=>{for(let i=0;i<r.length;i++)if(r[i]!==".")rect(x,ox+i*sc,oy+y*sc,sc,sc,k)})}
function frame(x,k,dotted){for(let i=1;i<23;i++)for(const j of [1,30])if(!dotted||i%2)rect(x,i,j,1,1,k);for(let j=1;j<31;j++)for(const i of [1,22])if(!dotted||j%2)rect(x,i,j,1,1,k)}
/* Card faces and backs: "Pixel Playing Cards" by Art_Bickles (art-bickles.itch.io/playing-cards), whites warmed to the game's cream */
const CARDS=new Image(),CW=57,CH=79;let cardsReady=false;CARDS.onload=()=>{cardsReady=true;try{if(S&&S.hand&&scr.hidden)render()}catch(e){}};CARDS.src="data:image/png;base64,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";
const SUITROW={cup:0,sword:1,coin:2,wand:3},RANKCOL={A:0,J:10,Q:11,K:12};
function cardCanvas(cd){
  if(cardsReady&&!cd.joker)return cardArt(cd);
  return cardPix(cd)}
function cardArt(cd){const c=mk(CW,CH),x=c.getContext("2d");x.imageSmoothingEnabled=false;
  if(cd.down){x.drawImage(CARDS,13*CW,3*CH,CW,CH,0,0,CW,CH);return c}
  if(cd.s==="blight"){rect(x,1,0,55,79,"O");rect(x,0,1,57,77,"O");rect(x,2,2,53,75,"S");x.drawImage(cardPix(cd),0,0,24,32,4,8,48,64);
    for(let i=2;i<55;i++)if(i%3)rect(x,i,2,1,1,"R"),rect(x,i,76,1,1,"R");return c}
  const col=RANKCOL[cd.r]??(+cd.r-1);x.drawImage(CARDS,col*CW,SUITROW[cd.s]*CH,CW,CH,0,0,CW,CH);
  const fr=(k,ins,dot)=>{for(let i=ins;i<CW-ins;i++)for(const j of [ins,CH-1-ins])if(!dot||i%2)rect(x,i,j,1,1,k);for(let j=ins;j<CH-ins;j++)for(const i of [ins,CW-1-ins])if(!dot||j%2)rect(x,i,j,1,1,k)};
  if(cd.up==="glass"){x.globalAlpha=.32;rect(x,2,2,53,75,"B");x.globalAlpha=1;for(let i=0;i<10;i++){rect(x,36+i,4+i,1,1,"y");rect(x,40+i,4+i,1,1,"y")}fr("B",2)}
  if(cd.up==="wild"){rect(x,2,2,11,20,"C");rect(x,44,57,11,20,"C");glyph(x,GL["?"],4,5,"R",2);glyph(x,GL["?"],46,60,"R",2);fr("R",2,true)}
  if(cd.up==="gilded"){fr("G",2);fr("g",3)}
  if(cd.up==="heavy"){fr("L",2);fr("L",3);[[2,2],[49,2],[2,71],[49,71]].forEach(([a,b])=>rect(x,a,b,6,6,"L"))}
  if(cd.sticky){rect(x,2,2,53,6,"H");[[6,8,4],[9,8,2],[20,8,3],[33,8,5],[34,13,1],[46,8,3],[50,8,6]].forEach(([a,b,h])=>rect(x,a,b,2,h,"H"))}
  if(cd.cracked){const pts=[[28,1],[24,16],[32,28],[22,42],[30,58],[26,78]];for(let i=0;i<pts.length-1;i++){const[a,b]=pts[i],[c2,d]=pts[i+1],n=Math.max(Math.abs(c2-a),Math.abs(d-b));for(let s=0;s<=n;s++)rect(x,Math.round(a+(c2-a)*s/n),Math.round(b+(d-b)*s/n),1,1,"O")}}
  return c}
function cardPix(cd){
  const c=mk(24,32),x=c.getContext("2d");
  rect(x,0,0,24,32,"O");
  if(cd.down){rect(x,1,1,22,30,"S");rect(x,2,2,20,28,"g");rect(x,3,3,18,26,"A");
    for(let yy=3;yy<29;yy++)for(let xx=3;xx<21;xx++)if((xx+yy)%4===0||(xx-yy+40)%4===0)rect(x,xx,yy,1,1,"a2");
    rect(x,8,11,8,10,"A");glyph(x,EMB.moon,9,12,"G");return c}
  if(cd.joker){rect(x,1,1,22,30,"M");rect(x,2,2,20,28,"g");rect(x,3,3,18,26,"M");rect(x,3,3,18,1,"L");glyph(x,EMB[cd.joker],3,7,"G",2);
    [[5,26],[18,26],[5,5],[18,5]].forEach(([a,b])=>rect(x,a,b,1,1,"y"));return c}
  if(cd.s==="blight"){rect(x,1,1,22,30,"S");frame(x,"R",true);let bx=2;for(const ch of cd.r){glyph(x,GL[ch],bx,2,"R");bx+=4}glyph(x,GL.skull,7,11,"c",2);
    bx=22-4*cd.r.length;for(const ch of cd.r){glyph(x,GL[ch],bx,25,"R");bx+=4}return c}
  rect(x,1,1,22,30,cd.up==="glass"?"B":"C");rect(x,1,30,22,1,"c");
  if(cd.up==="glass")for(let i=0;i<5;i++){rect(x,16+i,2+i,1,1,"y");rect(x,18+i,2+i,1,1,"y")}
  const k=SUITC[cd.s],rk=cd.up==="wild"?"?":cd.r;let ox=2;for(const ch of rk){glyph(x,GL[ch],ox,2,k);ox+=4}
  glyph(x,GL[cd.s],2,8,k);glyph(x,GL[cd.s],7,11,k,2);glyph(x,GL[cd.s],17,20,k);
  ox=22-4*rk.length;for(const ch of rk){glyph(x,GL[ch],ox,25,k);ox+=4}
  if(cd.up==="gilded")frame(x,"G");if(cd.up==="heavy"){frame(x,"L");rect(x,1,1,3,3,"L");rect(x,20,1,3,3,"L");rect(x,1,27,3,3,"L");rect(x,20,27,3,3,"L")}
  if(cd.up==="wild")frame(x,"R",true);
  if(cd.sticky){rect(x,1,1,22,3,"H");[[3,4],[4,5],[4,6],[9,4],[15,4],[16,5],[20,4],[20,5],[20,6],[20,7]].forEach(([a,b])=>rect(x,a,b,1,1,"H"))}
  if(cd.cracked){const pts=[[12,1],[10,7],[14,12],[9,18],[13,24],[11,30]];for(let i=0;i<pts.length-1;i++){const[a,b]=pts[i],[c2,d]=pts[i+1],n=Math.max(Math.abs(c2-a),Math.abs(d-b));for(let s=0;s<=n;s++)rect(x,Math.round(a+(c2-a)*s/n),Math.round(b+(d-b)*s/n),1,1,"O")}}
  return c;
}
const BLIGHT={"0":{n:"Hollow",d:"worth 0, but your mult can't rise above 1"},"13":{n:"Rotten 13",d:"worth 13"},"!":{n:"Screamer",d:"forces you to hit again when drawn"}};
const SUITNAME={cup:"hearts",sword:"spades",coin:"diamonds",wand:"clubs"};
const cardName=cd=>cd.s==="blight"?"Curse: "+BLIGHT[cd.r].n:cd.down?"Face-down card":(cd.sticky?"Stuck ":"")+(cd.up?UPG[cd.up].n+" ":"")+({A:"Ace",J:"Jack",Q:"Queen",K:"King"}[cd.r]||cd.r)+" of "+(SUITNAME[cd.s]||cd.s).replace(/^./,m=>m.toUpperCase());
function spriteCanvas(name){const r=SP[name],c=mk(r[0].length,r.length);spr(c.getContext("2d"),r,0,0);return c}

/* ---------- casino puppets (original, drawn at 1x scene pixels) ---------- */
function buildSp(w,h,draw){const g=Array.from({length:h},()=>Array(w).fill("."));
  const P=(x,y,k)=>{x=Math.floor(x);y=Math.floor(y);if(x>=0&&y>=0&&x<w&&y<h)g[y][x]=k};
  const R=(x,y,ww,hh,k)=>{for(let j=0;j<hh;j++)for(let i=0;i<ww;i++)P(x+i,y+j,typeof k==="function"?k(x+i,y+j):k)};
  const E=(cx,cy,rx,ry,k)=>{for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const d=((x+.5-cx)/rx)**2+((y+.5-cy)/ry)**2;if(d<=1)P(x,y,typeof k==="function"?k(x,y,d):k)}};
  const L=(x0,y0,x1,y1,k)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;for(let s=0;s<=n;s++)P(Math.round(x0+(x1-x0)*s/n),Math.round(y0+(y1-y0)*s/n),k)};
  draw({P,R,E,L,w,h,g});
  const o=g.map(r=>r.slice());for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(g[y][x]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const v=g[y+b]&&g[y+b][x+a];return v&&v!=="."&&v!=="O"}))o[y][x]="O";
  return o.map(r=>r.join(""))}
const SPSC={};
SP.CHIPS=["........................................", "........................................", ".................000000.................", "..............000oooooo000..............", ".............0oooooo9999oo0.............", "............0ooooooo999999o0............", "...........0oooooooooooo999o0...........", "..........0ooooooooooooooo9oo0..........", ".........0o99ooo99999999ooooos0.........", "........0o99ooo9999999999ooooss0........", "....00..0o99oo999999999999oooss0..00....", "...0990.099oo9999999999999bosss0.0990...", "..099990o99oo999h39999h3999oossu099990..", "..0999b0o99oo99933999933999oossu0999b0..", "..099bs0o99oo9994499994499bsossu099bs0..", "...0bsl0oooso9999999999999bss99u00bsl0..", "...0hjl0oooso909999999999b0ss99u00hjl0..", "...0hjl0oooso9909o9999990bbssbbu00hjl0..", "...0hjl00ooos999000o0o0o00fsubb0.0hjl0..", "..0hjl0.0oooso9999000000bfssbbu0..0hjl0.", "..0hjl0.0ooooso999999bbbfssubbu0..0hjl0.", "..0hjl0..0oooosobbbbbbffssubbu0...0hjl0.", "..0hjl0...0oobossosssssssuuuu0....0hjl0.", "..0jjjj0...0sbbbsssssssuuuuu0....0hjll0.", "...0jjjj0...0sbbbbbbsuuuuuu0....0hhjl0..", "....0jjj0.0000ssbbbbuuuuuu0000..0hjl0...", "....0jjjj0ooooooouuuuuuooooooo00hjll0...", ".....0joooooooooooooooooooooooooojl0....", ".....0joooooooooooooooooooooooossll0....", "......0ooooooooooooooooooosssussul0.....", "......0ooo99ooooo99oooosbbssssuuu0......", "......0ooo99ooooo99ooossbbsssuuuu0......", "......0ooooooooooooossssssssuuuuu0......", "......0YYYYYYYYYYYYYYYYYYYYZZZZ330......", "......0YYYYYYYYYYYYYZZZZZZ33343340......", "......0YYY99YYZZZ99ZZZZ3bb33334440......", "......0YYY99ZZZZZ99ZZZ33bb33344440......", "......0YYYZZZZZZZZZZ33333333444440......", "......0ooooooooooooooooooooooooss0......", "......0ooooooooooooooooooosssussu0......", "......0ooo99ooooo99oooosbbssssuuu0......", "......0ooo99ooooo99ooossbbsssuuuu0......", "......0ooooooooooooossssssssuuuuu0......", "......0111111111111111111112222330......", "......0111111111111122222233343340......", "......011199112229922223bb33334440......", "......011199222229922233bb33344440......", "......0111222222222233333333444440......", "......0ooooooooooooooooooooooooss0......", "......0ooooooooooooooooooosssussu0......", "......0ooo99ooooo99oooosbbssssuuu0......", "......0ooo99ooooo99ooossbbsssuuuu0......", "......0ooooooooooooossssssssuuuuu0......", ".......00000000000000000000000000......."];
SP.DIE=["............................................", "................O...........O...............", "...............OgO.........OgO..............", "...............OGOOOOOOOOOOOGOOOOOO.........", "...............OQQQQQQQQQQQQQQQQQQQO........", "..............OQQQyCQQQQQyCQQQQQQQO.........", ".............OQQQQcdQQQQQCdQQQQQQqO.........", "............OQQQQQQQQQQQQQQQQQQQqqO.........", "...........OQQQQQQQQQQQQQQQQQQQqqqO.........", "...........OQRQRQRQRQRQRQRQRQRqqqqO.........", "...........OQqqRRRRRRRRRRRRRqqqCdqO.........", "...........OQRRqqqRRRRRRyqqqRRqddqO.........", "...........OQRyyOyqqRRRqqOyCRRqqqqO.........", "...........OQRyyOVCRRRRyyOVcRRqqqqO.OOO.....", "...........OQRyyOCcRRRRyyOCcRRqqqqOOGGgO....", "...........OQRCCOcdRRRRCCOcdRRqqqqOGGGgnO...", "...........OQRRccdRRRRRRccdRRRqqqqOGGgnnO...", "...........OQRRRRRRRRRRRRRRRRRqqqqOggnnNO...", "...........OQRRRRRRRRRRRRRRRRRqCdqOONNNO....", "...........OQrRqqrRrRrRrRrRqRrqddqOOyCcO....", "...........OQRrOORrRrRrRrRrOrRqqqqOOyCcO....", "...........OQrRrROOORrRrOOOrRrqqqqOyyCcO....", "...........OQRrRrCOOOOOOOOCRrRqqqOOyCcO.....", "...........OQrrrrcrrOOOOrrcrrrqqO.OyCcO.....", "...........OQrrrrrrrrrrrrrrrrrqO.OyyCcO.....", "............OOOOOVVVVGGggggOOOO..OyCccO.....", "................OVGGGGgggnnO....OyCccO......", "............OOOOROOOOOOOOOOrOOOOyRRcO.......", "...........OEEEERRRRCQrRrrrrDDDDyCcO........", "..........OyEEEERRRRRrrrrrrrDDDXCcO.........", "..........OyEEEERRRRCrqrrrrrDDDDccO.........", ".........OyCEEEEREXXCCCCCXXrDDDXcO..........", "........OyyCEEEEEEEXCCCCCXDDDDDDO...........", ".......ORRCcEEEEEEEXXCCCXXeDDDDXO...........", ".......OyRCcEEEEEEeEXCCCXeDDDDXXO...........", ".......OyCcOEEEEEEEeXXCXXDDDDDDXO...........", "......OyCccOEEEEEEeeeXCXDeDDDDXXO...........", ".....OyyCcOOEEEEEeEeeXXXeDDDDXDXO...........", "....OGGgcO.OEEEEeEeeeeXeDDDDDDXXO...........", "..OOGGGgnO.OEEEeEeeeeeXVeDDDDXXXO...........", ".OQRRRrnNO.OEXXXXeeeeeXgDDDXXXXXO...........", ".ORCRrrNO..OEEEeEeeeeeXDDDDDDXXXO...........", ".ORRrrrO...OEEeEeeeeeeXVDDDDXXXXO...........", ".ORrrCrO...OEeEeeeeeeDXgDDDDDXXXO...........", ".OrrrrqO...OXXXXXXXXXXXXXXXXXXXXO...........", "..OOOOO.....OOOMMSSaOOOOMMSaaOOO............", "..............OMSSaaO..OMMSaAO..............", "..............OMMSaAO..OMSSaaO..............", "..............OMSSaAO..OMSSaAO..............", "..............OMSSaAO..OMSSaAO..............", "..............OMSSaAO..OSSaaAO..............", "..............OSSaaAO..OMSSaAO..............", ".............OGGGGGGGOOGGGGGGGO.............", ".............OSaSaSaSOOaSaSaSaO.............", ".............OaaaaaaaOOaaaaaaaO.............", "..............OOOOOOO..OOOOOOO..............", "............................................", "............................................"];
SP.CIGAR=[".............0xx0.............", "............00bf0.............", "...........0xx00..............", "...........0bf0...............", "............0xx00.............", "............0bfxx0............", ".............00bf0............", "..............00xx0...........", ".............0xxbf0...........", ".............0bf00............", "...........00000000...........", ".........00xxhhhhxx00.........", "........0xxxhhhhhhxbf0........", ".......0Uxxxxxooxbbffm0.......", ".......0UUUbbbbbffZTtt0.......", ".......0UUtUUUUTTTTttt0.00....", ".......0UUUUUUUTTTtttt00990...", ".......0UUUUUUUtTTTttt099990..", ".......0UUUUtUUTTTTttt0999b0..", ".......0UUUUUUUTTTTttt099bs0..", ".......0UUttttUTTttttt00ssl0..", ".......0UU00UUtTTTT00t00hjl0..", ".......0UUUt00TTT00ttt00hjl0..", ".......0UUUUhUTTTThttt00hjll0.", ".......0UUUUUUTTtTtttt0.0hjl0.", ".......0UUU0UtTTTTtttt0.0hjl0.", ".......0UUt00000TTtttt00hhjl0.", ".......0UUUUUUT00h00tt00hjll0.", ".......0UUUUUUTtTTtttmhhjll0..", "......0hUUUUtTTTTTtttmhjl00...", ".....0hhhhhhhhhhhhhhjjjll0....", ".....0hhhhoooooooooojjjl0.....", "....0hjhhhoooooooooojjj0......", "...0hhjhhhooooohoooojjj0......", "..0hhjlhhhoooohohooojjl0......", ".0hhjl0hhhoooooooooojjl0......", "0999bl0hhhoooooooooojll0......", "0999b00hhhhhhhhhjjjjjll0......", "0999b0.0UUUUTTTTTttttm0.......", "0bbbs0.0UUUUTTTtTttttm0.......", ".0000..0UUUUtTTTTtttmm0.......", ".......0UUUUTTTTTtttmm0.......", ".......0UUUTTTTTttttmm0.......", ".......0UUUTTTtTttttmm0.......", ".......0UUUtTTTTttttmm0.......", ".......0UUUTTTTTttttmm0.......", ".......0UUUTTTTTttttmm0.......", ".......0UUUTTtTTttttmm0.......", ".......0UUtTTTTTttttmm0.......", ".......0UUTTTTTTttttmm0.......", "........09999900999990........", "........09999900999990........", "........09999900999990........", "........0bbbbb00bbbbb0........", ".......0333333333333330.......", ".......0444444444444440.......", "........00000000000000........", ".............................."];
SP.BANDIT=["..............................................", "..............................................", "..............................................", "..............................................", "..............................................", "...............0000000000................0....", "...........0000oooooooooo0000..........00o00..", ".........00oooohoooo9ooohoooo00.......0ooooo0.", "........0ooooooooooooooooooooos0......0ooooo0.", ".......0ooo9oooooooooooooooo9oos0....0ooooosu0", "......0ohoooooooooooooooooooooohs0....0oooos0.", ".....0ooooooooooooooooooooooooosss0...0oossu0.", "....0oo9ooooooooooooooooooooooss9su0...0YuY0..", "....0oooooooooooooooooooooooossssuu00..0Y0Y0..", "...0hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh0.0Y0Y0..", "...0jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj0.0Y0Y0..", "....0h0000000000000000000000000000j00..0Y0Y0..", "....0hh0.0000000000000000000000.0hj0...0Y0Y0..", "....0hh10hhhhhhhhhhhhhhhhhhhhhh03hj0...0Y0Y0..", "....0hh11499999b499999b499999b433hj0...0Y0Y0..", "....0hh11499999b499999b499999b433hj0...0Y0Y0..", "....0hh11499999b499999b499999b433hj0...0Y0Y0..", "....0hh11499999b49oooob499999b433hj0...0YZY0..", "....0hh11499o39b4999sob499o39b433hj0...0xZ0...", "....0hh11099339b0999s9b099339b033hj0..0xxZ0...", "....0hh11099449b099ssbb099449b033hj0..0xZ0....", "....0hh110999bbb099sobb0999bbb033hj0.0xxZ0....", "....0hh1109999bb099s9bb09999bb033hj000xZ0.....", "....0hh1109999bb09999bb09999bb033hjhhhjZ0.....", "....0hh1109999bf09999bf09999bf033hjhhhj0......", "....0hh11000000000000000000000033hjhhhj0......", "....0hh11111111112222222222333333hjhhjj0......", "....0hh11111111112222222222333333hlhhjl0......", "....0hh11111111112222222223333333hlhhjl0......", "....0hh11111494949494949494933333hl0000.......", "....0hh111110b0b0b0b0b0b0b0b33333hl0..........", "....0hh11111000000000000000033333hl0..........", "....0hh11111000000000000000033333hl0..........", "....0hh11111000000000000000033333hl0..........", "....0hh11111009009009009009033333hl0..........", "....0hj11111111222222222233333333hl0..........", "....0hj11111112222222222233333333hl0..........", "....0hj111hhhhhhhhhhhhhhhhhhhh334hl0..........", "....0hj11114114224224224334334334hl0..........", "....0hj11114124224224224334334334hl0..........", "....0hj11114124224224224334334334hl0..........", "....0hj11114124224224224334334334hl0..........", "....0hj11114124224224224334334344hl0..........", "....0hj11111222222222223333333344hl0..........", "....0hj11111222222222223333333344hl0..........", "....0hjhhhhhhhhhhhhhhhhhhhjjjjjjjhl0..........", "....0hjhhhhhhhhhhhhhhjjjjjjjjjllljl0..........", ".....000022334000000000000223340000...........", "........0223440..........0223440..............", "........0233400..........0233400..............", ".......0hhhhhhh0........0hhhhhhh0.............", ".......0jjjjjjj0........0jjjjjjj0.............", "........0000000..........0000000.............."];
SP.WIDOW=["..............................................", "..............................................", "..............................................", ".........................0....................", ".......................0020...................", "....................00022220..................", "...................011122220..................", "..................01111222220.................", ".................011111222220.................", ".................0111112222230................", "................01111144222230................", "...............0111144444322330...............", "...............0111444444032330...............", "...............0111444440302330...............", "...............0111444443032330...............", "...............011144v400v02330...............", "...............011144s000s02330...............", "...............0111000000002330...............", "...............01110099bf002330...............", "...............011110bbs4022330...............", "...............0111111002222330...............", "...............0111111122222330...............", "..............011111111222222230..............", ".............01111111112222222330.............", "............0111111111122222223330............", "...........011111111111222222233330...........", "..........01114111111112222222332330..........", ".........0122241111111122222223322340.........", ".........01222411111hhhhhh222233223440........", ".........011222411hhhhhhhhhh2232234440........", "..........0122244hhh33ooj3hhh44223440.........", "..........012224hhoj33ooj33ohh3223440.........", "..........01122hhooo33oo33o9ohh233440.........", "..........01122hhjooo3jo3oooohh23440..........", "..........01122h3333olllloj333j23440..........", "..........01199b33333lhhl3333399b440..........", "..........01999bfsssslhhlssss999bf30..........", "..........0199bf4ssj0llll0sss99bf430..........", "..........011bf4j0000s0js000jlbf4430..........", ".........011111jj000ss00ss000ll333340.........", ".........0111111jj0ssj00ssj0ll3333340.........", ".........01111113jjjsj00sslll43333340.........", ".........011111132llllllllll243333340.........", ".........01111113222llllll3j243333340.........", "........011111113222jossuu3j2433333440........", "........011111113222jossuu3j2433333440........", "........011111113222jossuu3j2433333440........", "........011111113222jossuu4j2433333440........", "........01111111322joossuu43j433333440........", "........01111111322joossuu43j433333440........", ".......011111111322joossuu43j4333334440.......", ".......011111111322joossuu43j4333334440.......", ".......011111111322joossuu43j4333334440.......", "........00100001000jo0000u00j030000400........", "..........0....0.00000000000000....0..........", "..................00000..00000................", "..............................................", ".............................................."];
SP.RAKE=["..............................................", "..............................................", ".......................0000000000000000.......", "......................0hhhhhhhhhjjjjjll0......", "......................0hhhhhhhhjjjjllll0......", "....................0.0hhhhhhjjjjjllllm0......", "...................0500hhhhhjjjjjllllmm0......", "..................055560l00l00l00ll0l00.......", ".................0555566l00l00l00ll0l0........", ".................0555566660l00l00ll0l0........", "................055554466660..0.0ll00.........", "...............05554444EEEE70...0ll0..........", "..............05EEEEEEEEEEEEE0..0ll0..........", ".............0eeeeeeeeeeeee770..0ll0..........", "..............0DDDDD4440006770..0ll0..........", "..............055544h400h06770..0ll0..........", "..............055544l990l06770..0ll0..........", "..............055509999bf06770..0ll0..........", "..............05550999bbf06770..0ll0..........", "..............05555b0909066770..0ll0..........", ".............05555555446666770..0ll0..........", "............055555555566666770..0ll0..........", "...........055555555666666670...0ll0..........", "..........05555555556666666770...0ll0.........", "..........05555555556666666770...0ll0.........", ".........0555555555566666667770000ll0.........", "........05565555555566666667777770ll0.........", ".......055656555555566666667777999bl0.........", ".......056666665555566666667777999fl0.........", "........0886666655556666666777799bfl0.........", "........08886666665588888888877fff4l0.........", ".........05588666666536j7687777700ll0.........", ".........05555886666655j76877700.0ll0.........", ".........0555558866666655687770..0ll0.........", ".........0555756688666665587770..0ll0.........", "........055557566688666666667780.0ll0.........", "........0555575666j2886j67776680.0ll0.........", "........055557566j1228868777776600ll0.........", "........055557566j122338j8877777669b0.........", "........055557566j122337j6888777776fl0........", "........055557566j122337j687788777bfl0........", "........055557566j122337j68777888ff4l0........", ".......0555557566j122337j6877788000ll0........", ".......0555557566j122337j68777880.0ll0........", ".......0555557566j122337j68777880.0ll0........", ".......0555557566j122337j68777880.0ll0........", ".......0555557566j122337j68777880.0ll0........", ".......0555557566j122334j68777880.0ll0........", ".......055555756j11223347j8777880.0ll0........", "......0555555756j11223347j877788800ll0........", "......0555555756j11223347j877788800ll0........", "......0555555756j11223347j877788800ll0........", "......0555555756j11223347j877788800ll0........", ".......000500006j00020000j0000800.0ll0........", "..........0...00000000000000..0...0ll0........", "...............00000..00000.......0ll0........", "...................................00.........", ".............................................."];
Object.assign(SPSC,{HOUSE:1,HOUSE2:1,ROGUE:1,DEALER:1,CHIPS:1,DIE:1,CIGAR:1,BANDIT:1,WIDOW:1,RAKE:1});
SP.ROGUE=["..........................................", "..........................................", "..........................................", "........................0.................", ".....................000s0................", "..................000ssss0................", ".................0ooosssss0...............", "................0oooosssss0...............", "...............0ooooosssss0...............", "...............0ooooosssssu0..............", "..............0ooooo44ssssu0..............", ".............0oooo444440ssuu0.............", ".............0ooo44444000suu0.............", ".............0ooo44444000suu0.............", ".............0ooo44444000suu0.............", ".............0ooo44h400h0suu0.............", ".............0ooo40l000l0suu0.............", ".............0ooo00000000suu0.............", ".............0ooo00003330suu0.............", ".............0oooo033300ssuu0.............", ".............0oooooo00ssssuu0.............", ".............0ooooooosssssuu0.............", "............0oooooooossssssuu0............", "...........01111111111122223330...........", "...........01111111121222233330...........", "..........001111111222222322240.0.........", ".........0oo111111222222332224u0u00000....", ".......00b9999ooooooossssss22uuuu099990...", "......09999999boooooossssss2uuuuuu99990...", ".....0999999o9boooooossssss22uuuuu9o990...", "......09999999b44444444444422uuuuub9b90...", "......09o9999bboossj223sjus422uuuubbbb0...", ".......099999booossj223sjus422u999bbbb0...", "......0oo9999booossj223sjus4u2299bf000....", "......0999f44buoossj223sjus4u229bb40......", "......099bf4oouoossj223sjus4uuuff440......", "......09bb44oouoossj2233jus4uuu0000.......", "......0ff44ooouoosj12233ujs4uuu0..........", ".......0000ooouoosj12233ujs4uuu0..........", "..........0ooouoosj12233ujs4uuu0..........", "..........0ooouoosj12233ujs4uuu0..........", "..........0ooouoosj12233ujs4uuu0..........", ".........0oooouoosj12233ujs4uuu40.........", ".........0oooouoosj12233ujs4uuu40.........", ".........0oooouoosj12233ujs4uuu40.........", ".........0oooouoosj12233ujs4uuu40.........", ".........0oooouoosj12233ujs4uuu40.........", ".........0oooouoosj122334js4uuu40.........", ".........0oooouooj1122334uj4uuu40.........", "........0ooooouooj1122334uj4uuu440........", "........0ooooouooj1122334uj4uuu440........", "........0ooooouooj1122334uj4uuu440........", "........0ooooouooj1122334uj4uuu440........", ".........0o0000o0j0020000uj000u00.........", "..........0....00000000000000.0...........", "................00000..00000..............", "..........................................", ".........................................."];
SP.DEALER=["...............01122223333440...............", "...............01222232334440...............", "...............02222223333440...............", "...............02222233334440...............", "...............02222333344440...............", "...............02223233334440...............", ".............000ssssssssssss000.............", "..........000333susususususu344000..........", ".........03333332233334444444444000.........", ".........03333333333333444444000000.........", "..........000444444444040000000000..........", ".............000099999999bb0000.............", "................09999999bbf0................", "...............09900099000f40...............", "...............09900099000ff0...............", "...............0990v0990v0f40...............", "...............0b90009b000440...............", "................0b9bbbbfff40................", "................0bbbbb0ff440................", ".................0bfbfff440.................", "................0000b0b0b000................", "...............01110f0f0f0230...............", "..............0111112222222330..............", ".............011111122222223330.............", "............01111111222222233330...0000.....", "...........0111111112222222333330.099990....", "..........011111111122222223333330499990....", ".........011244111112222222333333349o990....", ".........011244111112222222333233339b9b0....", "......00001124411111222222233332333bbbb0....", ".....09999bbf4411111222222233332999bbbb0....", ".....0bbbbbbb442222hhhjjl3334442999f400.....", ".....099bbbf4422222hhhjjl333444499bf0.......", ".....0999bbff4222222hhmj33334444fff40.......", ".....099bbff44214222hhhj333344440000........", "......00099bf4214222hhhh333344440...........", "........09bb44214222hhjjh33344440...........", "........0ff441214222hhjj333344440...........", ".........00011214222hhmj333344440...........", "..........0111214222hhjj3333444440..........", "..........0111214222hhjj3333444440..........", "..........0111214222hhjj3333444440..........", "..........011121422223333333444440..........", "..........011121422223333333444440..........", "..........011121422223333333444440..........", "..........011121422223333333444440..........", "..........011121422223333333444440..........", "..........011121422223333333444440..........", ".........01111214222233333334444440.........", ".........01111214222233333334444440.........", ".........01111214222233333334444440.........", ".........01111214222233333334444440.........", ".........01111214222233333334444440.........", "..........000000000000000000000000..........", "................00000000000000..............", ".................00000..00000...............", "............................................", "............................................"];
SP.HOUSE=["....00000000000000000000000000000000000000000000....", "...0hhhhhhhhhhhhhhhhhhhhhjhjjjjjjjjjjljljllllllm0...", "...0hhhh99hhhhhhhhhhjhjjjjjjjjjjjjljllllll99llmm0...", "...0hhh999bhhjhjhjjjjjjjjjjjjljljllllllll999bmmm0...", "....01099bf00000000000000000000000000000099bf010....", "....010bbf40.........0000000000.........0bbf4010....", "....0102f400........022233344400.........0f40010....", "....01023300........022333344000.........0344010....", "....01023300........023333444400.........0344010....", "....01023300........032334444000.........0344010....", ".....0023300........023333440000.........034400.....", "......023300........0sososososo0.........034400.....", "......023300........0ssssssssss0.........034400.....", "......023300.....000033334400000000......034400.....", "......023300....03333333444400044400.....034400.....", "......023300....03333333343444400000.....034400.....", ".....02333000....000000000000000000.....03334000....", "......0233300......0999999o99bbf0.......0334000.....", "......0233300......099999j9j99bb0.......0334000.....", "......02333300.....0999999999bbf0......03340000.....", ".......0233300....0990009999b00040.....0334000......", ".......02333000...09999h00900hbff0....03344000......", ".......02233300...0999999999bbff40....03340000......", "........02333000..099999999bbfff40...03334000.......", "........02333300.0229999b9bbfff4330..03340000.......", ".........023330002229b0bbbbfff043330.0334000........", ".........02333302222bb0000000004333303334000........", "..........02333022222fb90909094333334334000.........", "..........023330222222ffffff443333334334000.........", "..........023333022222224444333333333344000.........", "...........0233322222222222333333333434000..........", "...........0222222222222222333333333444400..........", "............02222222222222233333333344400...........", "............0jjjjjjjjjjjjjjjjjjjjjjjjjjj0...........", ".............0022222233jossu3j4430444000............", "..............022222233jossu3j44304440..............", ".............0222242233jossu3j443044440.............", ".............0222242233jossu3j443044440.............", ".............022224223jjossu4jj43044440.............", ".............022224223joossu43j43044440.............", ".............022224223joossu43j43044440.............", ".............022224223joossu43j43044440.............", "............0222224223joossu43j430444440............", "............0222224223joossu43j430444440............", "............0222224223joossu43j430444440............", "............0222224223joossu43j430444440............", "............0222224223joossu43j430444440............", "...........02222224223joossu43j4304444400...........", "...........02222224223joossu43j4304444400...........", "...........02222224223joossu43j4304444400...........", "...........0222222422jjoossu44jj304444400...........", "...........0222222422jooossu444j304444400...........", "...........0222222422jooossu444j304444400...........", "..........02222222422jooossu444j3044444000..........", "..........02222222422jooossu444j3044444000..........", "..........02222222422jooossu444j3044444000..........", "...........0000000000j000000000j000000000...........", "...................0000000000000000.................", "....................000000..000000..................", "...................................................."];
SP.HOUSE2=["....00000000000000000000000000000000000000000000....", "...0hhhhhhhhhhhhhhhhhhhhhjhjjjjjjjjjjljljllllllm0...", "...0hhhh99hhhhhhhhhhjhjjjjjjjjjjjjljllllll99llmm0...", "...0hhh999bhhjhjhjjjjjjjjjjjjljljllllllll999bmmm0...", "....01099bf00000000000000000000000000000099bf010....", "....010bbf40.........0000000000.........0bbf4010....", "....0102f400........022233344400.........0f40010....", "....01023300........022333344000.........0344010....", "....01023300........023333444400.........0344010....", "....01023300........032334444000.........0344010....", ".....0023300........023333440000.........034400.....", "......023300........0sososososo0.........034400.....", "......023300........0ssssssssss0.........034400.....", "......023300.....000033334400000000......034400.....", "......023300....03333333444400044400.....034400.....", "......023300....03333333343444400000.....034400.....", ".....02333000....000000000000000000.....03334000....", "......0233300......0999990o0000000......0334000.....", "......0233300......099999jfj000000......0334000.....", "......02333300.....0999990ff000000.....03340000.....", ".......0233300....099000900f000000.....0334000......", ".......02333000...09999h00000vv000....03344000......", ".......02233300...099999990000s000....03340000......", "........02333000..0999999990000000...03334000.......", "........02333300.0229999b9bb0000030..03340000.......", ".........023330002229b0bbbbf00000330.0334000........", ".........02333302222bbb000090909033303334000........", "..........02333022222fbbbff0000003334334000.........", "..........023330222222fffff0003333334334000.........", "..........023333022222224444333333333344000.........", "...........0233322222222222333333333434000..........", "...........0222222222222222333333333444400..........", "............02222222222222233333333344400...........", "............0jjjjjjjjjjjjjjjjjjjjjjjjjjj0...........", ".............0022222233jossu3j4430444000............", "..............022222233jossu3j44304440..............", ".............0222242233jossu3j443044440.............", ".............0222242233jossu3j443044440.............", ".............022224223jjossu4jj43044440.............", ".............022224223joossu43j43044440.............", ".............022224223joossu43j43044440.............", ".............022224223joossu43j43044440.............", "............0222224223joossu43j430444440............", "............0222224223joossu43j430444440............", "............0222224223joossu43j430444440............", "............0222224223joossu43j430444440............", "............0222224223joossu43j430444440............", "...........02222224223joossu43j4304444400...........", "...........02222224223joossu43j4304444400...........", "...........02222224223joossu43j4304444400...........", "...........0222222422jjoossu44jj304444400...........", "...........0222222422jooossu444j304444400...........", "...........0222222422jooossu444j304444400...........", "..........02222222422jooossu444j3044444000..........", "..........02222222422jooossu444j3044444000..........", "..........02222222422jooossu444j3044444000..........", "...........0000000000j000000000j000000000...........", "...................0000000000000000.................", "....................000000..000000..................", "...................................................."];
/* one look for every puppet: light from the top-left, two-tone shadow, rim highlight */
const SH_D={C:"d",B:"d",d:"L",c:"L",y:"G",G:"g",g:"n",n:"W",K:"k",k:"W",R:"r",r:"W",L:"M",M:"S",S:"A",H:"F",F:"A",W:"P",w:"W"},SH_L={C:"B",d:"c",c:"B",L:"c",M:"L",S:"M",g:"G",G:"y",R:"K",r:"R",k:"K",W:"w",F:"H",n:"g"};
function shadeSp(rows){const h=rows.length,w=rows[0].length,g=rows.map(r=>r.split("")),at=(x,y)=>(y<0||y>=h||x<0||x>=w)?".":rows[y][x],edge=v=>v==="."||v==="O";
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=rows[y][x];if(edge(v))continue;
    const dr=edge(at(x+1,y))||edge(at(x,y+1))||edge(at(x+1,y+1)),dr2=edge(at(x+2,y))||edge(at(x,y+2)),ul=edge(at(x-1,y))||edge(at(x,y-1));
    if(dr&&SH_D[v])g[y][x]=SH_D[v];else if(dr2&&SH_D[v]&&(x+y)%2===0)g[y][x]=SH_D[v];else if(ul&&SH_L[v]&&!edge(at(x-1,y-1))===false)g[y][x]=SH_L[v]}
  return g.map(r=>r.join(""))}
function epx(rows){const h=rows.length,w=rows[0].length,o=Array.from({length:h*2},()=>Array(w*2).fill(".")),at=(x,y)=>(y<0||y>=h||x<0||x>=w)?".":rows[y][x];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const P=at(x,y),A=at(x,y-1),B=at(x+1,y),C=at(x-1,y),D=at(x,y+1);let p1=P,p2=P,p3=P,p4=P;
    if(C===A&&C!==D&&A!==B)p1=A;if(A===B&&A!==C&&B!==D)p2=B;if(D===C&&D!==B&&C!==A)p3=C;if(B===D&&B!==A&&D!==C)p4=D;
    o[y*2][x*2]=p1;o[y*2][x*2+1]=p2;o[y*2+1][x*2]=p3;o[y*2+1][x*2+1]=p4}
  return o.map(r=>r.join(""))}

["KNIGHT","SLIME","MIRROR","FOG"].forEach(k=>{if(SP[k]){SP[k]=shadeSp(epx(SP[k]));SPSC[k]=1}});

/* ---------- The Gambler: a spectral skeleton cowboy (original, posable) ---------- */
function gamblerSp(pose,f){return buildSp(62,62,({R,E,P,L})=>{
  const bust=pose==="bust",win=pose==="win",hurt=pose==="hurt",atkP=pose==="attack",idle=pose==="idle";
  const fl=idle?[0,0,1,1,1,0][f%6]:0,sink=bust?[0,2,4,6][f]:0,X=10+(hurt?-2:0),by=fl+sink,tilt=hurt?-1:0;
  // ghost wisps (legs fade into smoke)
  const wph=idle?f:atkP?f*2:0;
  for(let y=40;y<61;y++){const fade=(y-40)/21;for(let x=X+5;x<X+23;x++){const wav=Math.sin((y*0.55)+(x*0.35)+wph*0.9);
      if(wav>fade*1.6-0.4&&((x+y+wph)%(y>52?3:2)===0||y<45))P(x,y+sink*0,y<46?"L":y<53?"c":"M")}}
  for(const [sx0,len] of [[X+7,18],[X+13,21],[X+19,16]])for(let y=0;y<len;y++){const xx=sx0+Math.round(Math.sin((y+wph*2)*0.4)*1.6);if(y%3!==2)P(xx,40+y,y<8?"B":"c")}
  // serape / poncho with stripes and fringe
  const py0=22+by;
  for(let y=0;y<18;y++){const half=7+Math.floor(y*0.42),l=X+14-half,r=X+14+half;
    for(let x=l;x<=r;x++){let k="R";const row=y;if(row===6||row===12)k="C";else if(row===7||row===13)k="G";else if(row===9)k=(x%4<2)?"S":"R";
      if(x>=r-1&&k==="R")k="W";if(x<=l+1&&k==="R")k="w";P(x,py0+y,k)}}
  for(let x=X+6;x<=X+22;x+=2){P(x,py0+18,x%4===2?"C":"R");P(x,py0+19,"R")}
  R(X+11,py0,7,2,"S");R(X+12,py0,5,1,"M");
  // skull
  const hx=X+14+(bust?1:0),hy=12+by+(bust&&f>=2?2:0)+tilt;
  E(hx,hy,7,6.6,(x,y,d)=>{const dx=x+.5-hx,dy=y+.5-hy;if(d>.62&&dx>2)return"c";if(dx<-2&&dy<-1&&d<.75&&d>.35)return"B";return"C"});
  R(hx-3,hy+5,8,3,"C");R(hx+3,hy+5,2,3,"c");
  E(hx+2.5,hy,2.2,2.4,"O");E(hx-3.5,hy,1.8,2.2,"O");P(hx+2,hy-1,"y");P(hx+3,hy-1,"L");P(hx-4,hy-1,"L");
  if(hurt){P(hx+2,hy-1,"R");P(hx+3,hy-1,"R")}
  P(hx,hy+3,"O");P(hx+1,hy+3,"O");
  const jaw=bust&&f>=2?2:0;R(hx-3,hy+5+jaw,8,1,"O");for(let i=-3;i<5;i+=2)P(hx+i,hy+6+jaw,"O");R(hx-3,hy+7+jaw,8,1,"c");
  // hat
  const hatY=hy-9-((win&&(f===1||f===2))?3:0)-(bust&&f>=3?-2:0);
  R(hx-15,hatY+5,31,2,"k");R(hx-15,hatY+5,31,1,"K");P(hx-16,hatY+4,"k");P(hx-17,hatY+3,"k");P(hx+16,hatY+4,"k");P(hx+17,hatY+3,"k");R(hx-14,hatY+7,29,1,"W");
  R(hx-7,hatY-3,15,8,"k");R(hx-7,hatY-3,15,1,"K");R(hx-1,hatY-3,3,2,"W");R(hx+5,hatY-2,3,7,"W");R(hx-7,hatY+2,15,2,"S");R(hx-7,hatY+2,15,1,"M");
  R(hx+3,hatY-7,5,8,"C");R(hx+3,hatY-7,5,1,"B");R(hx+7,hatY-7,1,8,"c");P(hx+5,hatY-5,"R");R(hx+4,hatY-4,3,1,"R");P(hx+5,hatY-3,"R");
  // back arm
  R(X+2,py0+4,3,9,"R");R(X+2,py0+12,2,4,"C");R(X+1,py0+15,3,2,"c");
  // front arm
  const bone=(x0,y0,x1,y1)=>{L(x0,y0,x1,y1,"C");L(x0,y0+1,x1,y1+1,"c")};
  if(atkP){const ay=py0+4-(f===3?2:0),ext=[6,12,14,14,10][f];R(X+22,ay-1,4,4,"R");bone(X+25,ay,X+25+ext,ay);R(X+26+ext,ay-1,3,3,"C");
    R(X+28+ext,ay-2,7,2,"g");R(X+28+ext,ay-2,7,1,"G");R(X+33+ext,ay-2,2,1,"c");R(X+29+ext,ay,2,2,"g");
    if(f===2){R(X+36+ext,ay-4,3,6,"y");R(X+35+ext,ay-3,5,4,"G");P(X+40+ext,ay-2,"y");P(X+39+ext,ay-5,"G");P(X+39+ext,ay+1,"G")}}
  else if(win){if(f===1||f===2){R(X+21,py0+1,4,3,"R");bone(X+24,py0+1,X+25,hatY+8);R(X+24,hatY+5,3,3,"C")}else{R(X+22,py0+4,3,8,"R");R(X+23,py0+11,2,4,"C");R(X+22,py0+14,3,2,"c")}}
  else if(hurt){R(X+21,py0+1,4,3,"R");bone(X+24,py0+1,X+27,py0-4);R(X+26,py0-6,3,3,"C")}
  else{R(X+22,py0+4,3,8,"R");R(X+23,py0+11,2,4,"C");R(X+22,py0+14,3,2,"c");if(!bust){R(X+23,py0+16,2,3,"g");P(X+24,py0+19,"c")}}
})}
/* The Card Sharp: original purple gunslinger (posable) */
function sharpSp(pose,f){return buildSp(60,56,({R,E,P,L})=>{
  const bust=pose==="bust",win=pose==="win",hurt=pose==="hurt",atkP=pose==="attack";
  const by=pose==="idle"?(f%6<3?0:1):bust?Math.min(f,3)*2:0,lean=hurt?-2:bust?1:0,X=8+lean,sway=pose==="idle"?[0,0,1,1,0,-1][f%6]:hurt?2:0;
  const ly=37;
  if(bust&&f>=2){R(X+4,ly+5+by-2,6,8,"S");R(X+13,ly+7,6,6,"S");R(X+3,ly+11,8,4,"W");R(X+12,ly+11,9,4,"W")}
  else{R(X+5,ly,5,13,"S");R(X+14,ly,5,13,"S");R(X+5,ly,1,13,"M");R(X+4,ly+12,7,4,"W");R(X+13,ly+12,8,4,"W");R(X+4,ly+12,7,1,"w");R(X+13,ly+12,8,1,"w");P(X+3,ly+14,"g");P(X+12,ly+14,"g")}
  const cy=20+by;
  R(X,cy,24,19,"M");R(X-1,cy,26,3,"M");R(X-1,cy,26,1,"L");R(X+sway,cy+12,4,12,"M");R(X+20+sway,cy+12,4,12,"M");R(X+1,cy,1,19,"S");R(X+3,cy+1,1,17,"L");
  R(X+8,cy,8,14,"C");R(X+8,cy,1,14,"c");R(X+9,cy,6,4,"R");R(X+10,cy+4,4,2,"R");P(X+11,cy+1,"y");
  [[6,cy+4],[6,cy+8],[17,cy+4],[17,cy+8]].forEach(([a,b])=>P(X+a,b,"g"));
  R(X+5,cy+13,14,2,"g");R(X+11,cy+13,2,2,"G");
  const hy=(bust?10+by:9+by),hx=X+12+(bust?2:0);
  E(hx,hy+5,6,6,"K");R(hx+3,hy+2,3,9,"k");R(hx-6,hy+1,4,5,"O");
  if(bust){L(hx+1,hy+5,hx+3,hy+5,"O")}else{R(hx+2,hy+4,1,2,"O");P(hx+2,hy+3,"y")}
  L(hx,hy+8,hx+3,hy+8,"k");R(hx-2,hy+9,5,1,"k");
  const hatY=(win&&f>=1&&f<=2)?hy-4:hy-3;
  R(hx-14,hatY+5,29,2,"S");R(hx-14,hatY+5,29,1,"M");P(hx-15,hatY+4,"S");P(hx+15,hatY+4,"S");R(hx-7,hatY-4,15,9,"S");R(hx-6,hatY-4,13,1,"M");R(hx-7,hatY+2,15,2,"g");R(hx-7,hatY+2,15,1,"G");
  R(hx+4,hatY-7,5,8,"C");R(hx+4,hatY-7,5,1,"B");P(hx+6,hatY-5,"R");R(hx+5,hatY-4,3,1,"R");P(hx+6,hatY-3,"R");
  R(X,cy+1,4,10,"S");R(X,cy+10,3,3,"K");
  if(atkP){const ext=[4,9,12,12,8][f]||8,ay=cy+3-(f===1?1:0);R(X+18,ay,ext,4,"M");R(X+18,ay,ext,1,"L");R(X+18+ext,ay,3,3,"K");R(X+20+ext,ay-1,6,2,"g");R(X+24+ext,ay-1,2,1,"c");
    if(f===2){R(X+27+ext,ay-3,3,6,"y");R(X+26+ext,ay-2,5,4,"G");P(X+31+ext,ay-1,"y")}
    if(f===3){R(X+30+ext,ay-4,4,6,"C");P(X+31+ext,ay-2,"R");R(X+30+ext,ay-4,4,1,"B")}}
  else if(win){const up=[0,1,1,0][f];if(up){R(X+18,cy-6,4,8,"M");R(X+18,cy-6,4,1,"L");R(X+17,cy-9,4,3,"K")}else{R(X+19,cy+1,4,10,"M");R(X+19,cy+10,3,3,"K")}}
  else if(hurt){R(X+19,cy-2,4,8,"M");R(X+20,cy-5,3,3,"K")}
  else{R(X+19,cy+1,4,10,"M");R(X+19,cy+1,1,10,"L");R(X+19,cy+10,3,3,"K");if(!bust){R(X+20,cy+13,2,3,"g");P(X+21,cy+16,"c")}}
})}
const SHARP={idle:[0,1,2,3,4,5].map(f=>sharpSp("idle",f)),attack:[0,1,2,3,4].map(f=>sharpSp("attack",f)),hurt:[0,1].map(f=>sharpSp("hurt",f)),win:[0,1,2,3].map(f=>sharpSp("win",f)),bust:[0,1,2,3].map(f=>sharpSp("bust",f))};
function sharpCanvas(){const r=SHARP.idle[0],c=mk(r[0].length,r.length);spr(c.getContext("2d"),r,0,0);return c}
/* The Gambler sprite: "8-Bit Heroes2) Gunner" demo idle frames by Sagak Art (Pururu), repainted as a skeleton (modification allowed by its licence) */
const SKEL=new Image(),SKW=32,SKH=59;let SKHIT=null;SKEL.onload=()=>{const c=mk(SKEL.width,SKEL.height),x=c.getContext("2d");x.drawImage(SKEL,0,0);x.globalCompositeOperation="source-atop";x.fillStyle="#fff0b8";x.fillRect(0,0,c.width,c.height);SKHIT=c;try{if(!scr.hidden&&scr.querySelector(".titlemask"))showTitle()}catch(e){}};SKEL.src="data:image/png;base64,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";
function skelCanvas(){const c=mk(SKW,SKH),x=c.getContext("2d");if(SKEL.complete&&SKEL.naturalWidth){x.drawImage(SKEL,0,0,SKW,SKH,0,0,SKW,SKH);x.drawImage(SKEL,0,SKH,SKW,SKH,0,0,SKW,SKH)}return c}
function burst(x,y,n,cols,spd=1,up=0){if(reduce)return;for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(.03+Math.random()*.09)*spd;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-up,g:.00025,life:500+Math.random()*600,col:pickOne(cols),sz:Math.random()<.35?2:1})}}
let jackpotUntil=0;
function punch(s=1.035){if(reduce||!SET.shake)return;scene.animate([{transform:`scale(${s})`},{transform:"scale(1)"}],{duration:180,easing:"cubic-bezier(.2,.8,.3,1)"})}
const HERO={idle:[0,1,2,3,4,5].map(f=>gamblerSp("idle",f)),attack:[0,1,2,3,4].map(f=>gamblerSp("attack",f)),hurt:[0,1].map(f=>gamblerSp("hurt",f)),win:[0,1,2,3].map(f=>gamblerSp("win",f)),bust:[0,1,2,3].map(f=>gamblerSp("bust",f))};
try{window.__bust={eb:()=>ebox,attack:(w)=>attack(w),HERO,SP,spr,mk,S:()=>S,R:()=>render(),newCard:(r,s)=>newCard(r,s)}}catch(e){}
const GHOSTMAP={};function ghostRows(rows){return rows.map(r=>r.replace(/[^.]/g,ch=>{if(GHOSTMAP[ch])return GHOSTMAP[ch];const h=(PAL[ch]||"#888888").replace("#",""),v=(parseInt(h.slice(0,2),16)*.3+parseInt(h.slice(2,4),16)*.55+parseInt(h.slice(4,6),16)*.15)/255;return GHOSTMAP[ch]=v<.12?"p":v<.22?"a":v<.34?"M":v<.5?"L":v<.72?"d":"c"}))}
SP.GHOST=ghostRows(HERO.idle[0]);SPSC.GHOST=1;
function ghostCard(){const r=SP.GHOST,cols=r[0].split("").map((_,i)=>r.some(row=>row[i]!==".")),x0=cols.indexOf(true),x1=cols.lastIndexOf(true),rows=r.map(row=>row.slice(x0,x1+1)),top=rows.findIndex(row=>/[^.]/.test(row)),
  body=rows.slice(top),H=body.length+2,W=Math.max(body[0].length,Math.ceil(H*32/59)),c=mk(W,H);spr(c.getContext("2d"),body,Math.floor((W-body[0].length)/2),1,1,true);return c}
function heroCanvas(){const r=HERO.idle[0],c=mk(r[0].length,r.length);spr(c.getContext("2d"),r,0,0);return c}

/* ---------- scene ---------- */
const scene=$("scene"),sx=scene.getContext("2d");
const SLOTS=[50,71,232,253];
function makeBg(stage){const c=mk(320,200),x=c.getContext("2d");
  rect(x,0,0,320,100,"A");
  for(let yy=36;yy<100;yy++)for(let xx=0;xx<320;xx++)if(((xx*3+yy*7)%11)<((yy-36)/64*7))rect(x,xx,yy,1,1,"a");
  rect(x,0,34,320,1,"S");
  const PIL=[2,310];
  SLOTS.forEach((sxp,si)=>{const dead=stage>=1&&si%3===0,X=(a,b,w,h,c)=>rect(x,sxp+a,b,w,h,c);
    X(1,53,15,1,"O");X(0,54,17,3,"O");X(1,54,15,2,"W");for(let i=0;i<7;i++)X(2+i*2,55,1,1,dead?"P":i%2?"G":"R");
    X(-1,57,19,39,"O");X(0,57,17,38,"S");X(0,57,1,38,"M");X(1,57,1,38,"w");X(15,57,2,38,"a");
    X(0,57,17,1,"g");X(1,58,15,5,"W");X(2,59,13,3,"P");for(let i=0;i<3;i++){X(4+i*4,60,2,1,dead?"S":"G")}
    X(0,63,17,1,"g");X(2,65,13,10,dead?"n":"g");X(2,65,13,1,"G");X(3,66,11,8,"O");
    const jp=performance.now()<jackpotUntil&&!dead&&((performance.now()/120|0)+si)%2;X(4,67,3,6,dead?"O":jp?"G":"P");X(7,67,3,6,dead?"O":jp?"y":"P");X(10,67,3,6,dead?"O":jp?"G":"P");if(!dead)for(let r=0;r<3;r++){X(4+r*3,69,3,2,"a2");X(5+r*3,69,1,1,r===1?"g":"r")}
    X(2,76,13,1,"g");X(4,78,2,1,dead?"S":"R");X(8,78,2,1,dead?"S":"G");X(12,78,2,1,dead?"S":"H");
    X(3,82,11,1,"w");X(3,84,11,1,"w");X(3,87,11,4,"O");X(4,87,9,1,"n");if(!dead){X(5,89,2,1,"g");X(9,89,1,1,"G")}
    X(0,93,17,2,"W");X(-1,95,19,1,"O");
    X(17,65,2,12,"O");X(17,66,1,10,"g");X(17,76,2,2,"n");X(16,61,3,4,"O");X(17,62,1,2,dead?"S":"R");X(16,62,1,1,dead?"S":"r");
    if(stage>=2&&dead){X(1,88,15,7,"P")}});
  PIL.forEach(px=>{rect(x,px,35,8,65,"S");rect(x,px,35,1,65,"g");rect(x,px+7,35,1,65,"p");
    if(stage>=1){rect(x,px+3,40+px%20,1,6,"O");rect(x,px+4,46+px%20,1,4,"O")}});
  [116,204].forEach(c=>{rect(x,c-1,15,2,7,"g");rect(x,c-10,22,20,3,"g");rect(x,c-9,25,18,1,"w");for(const bx of [c-9,c-4,c+1,c+6])rect(x,bx,25,2,4,"w")});
  rect(x,0,96,320,4,"a");
  for(let yy=100;yy<150;yy++)for(let xx=0;xx<320;xx++){const m=((xx+yy*2)%14+14)%14,n=((xx-yy*2)%14+14)%14;rect(x,xx,yy,1,1,m===0||n===0?"w":(xx*7+yy*5)%23===0?"g":"W")}
  for(let i=0;i<320;i++)if((i*13)%5<3)rect(x,i,100,1,1,"a");
  {const tx=104,ty=92;for(let yy=0;yy<16;yy++){const w=Math.round(56*Math.sqrt(1-((yy-8)/8.6)**2));rect(x,160-w,ty+yy,w*2,1,yy<1||yy>14?"g":"W")}
   for(let yy=2;yy<14;yy++){const w=Math.round(50*Math.sqrt(1-((yy-8)/7)**2));rect(x,160-w,ty+yy,w*2,1,"F")}
   for(let i=0;i<9;i++)for(let j=0;j<3;j++)if((i+j)%2===0)rect(x,148+i*4,ty+5+j*2,3,1,"H");
   const wx=126,wy=ty+8;for(let yy=-6;yy<=6;yy++)for(let xx=-9;xx<=9;xx++){const d=Math.hypot(xx/1.5,yy);if(d>6.2)continue;const ang=Math.atan2(yy,xx/1.5);rect(x,wx+xx,wy+yy,1,1,d>5.4?"g":d>2.2?(((ang+Math.PI)*4|0)%2?"R":"O"):d>1.2?"W":"G")}
   rect(x,tx+4,ty+16,4,10,"P");rect(x,tx+104,ty+16,4,10,"P");rect(x,tx+50,ty+16,12,4,"P");rect(x,0,0,0,0,"O")}
  if(stage>=1)[[60,112,16,5],[150,124,22,6],[232,110,13,4],[104,138,18,4]].slice(0,stage>=2?4:2).forEach(([a,b,w,hh])=>{rect(x,a,b,w,hh,"P");rect(x,a+2,b-1,w-4,1,"P");rect(x,a+3,b+hh,w-6,1,"P")});
  rect(x,0,150,320,2,"g");rect(x,0,152,320,3,"W");rect(x,0,155,320,45,"F");for(let yy=156;yy<200;yy++)for(let xx=(yy*5)%7;xx<320;xx+=7)rect(x,xx,yy,1,1,(xx+yy)%3?"H":"F");rect(x,0,155,320,1,"p");rect(x,0,158,320,1,"g");
  return c}
const CHIP=`<svg class="chip" viewBox="0 0 8 8" aria-hidden="true" shape-rendering="crispEdges"><path fill="#0d0a1c" d="M2 0h4v1h1v1h1v4H7v1H6v1H2V7H1V6H0V2h1V1h1z"/><path fill="#f2c45a" d="M2 1h4v1h1v4H6v1H2V6H1V2h1z"/><path fill="#b9832f" d="M3 2h2v1h1v2H5v1H3V5H2V3h1z"/><path fill="#fff0b8" d="M2 2h1v1H2z"/></svg>`;
const BGS=[makeBg(0),makeBg(1),makeBg(2)];
const TEARS=[[32,25],[120,47],[204,19],[264,53],[88,69],[168,33]];
const rotStage=()=>{if(S.devRot!=null)return S.devRot;const r=(S.fight||0)+(S.asc||0)*2;return r>=4?2:r>=2?1:0};
let flickerUntil=0;
const STARS=[[40,30],[92,22],[210,26],[268,36],[300,20],[18,60],[126,64],[240,58],[170,74]];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
let ebox=null,ecxLast=252,bob=0,bobT=0,hitFx={hero:0,en:0},knock=0,frozenUntil=0,parts=[],last=0,atk=null;
const mote=init=>({x:Math.random()*320,y:init?14+Math.random()*86:100,vx:(Math.random()-.5)*.004,vy:-(.003+Math.random()*.005),life:1e12,col:Math.random()<.5?"y":"c",mote:true});
if(!reduce)for(let i=0;i<16;i++)parts.push(mote(true));
function burst(x,y,n){for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*.2,vy:-Math.random()*.24-.04,g:.0006,life:1300+Math.random()*700,col:pickOne(["R","C","G","C","R","y"]),sz:Math.random()<.4?2:1})}
function drawScene(){
  const stg=rotStage();sx.drawImage(BGS[stg],0,0);
  const t=performance.now();
  [107,112,117,122,195,200,205,210].forEach((bx,i)=>{const off=stg>=1&&((t/(300+i*170)+i)|0)%(stg>=2?3:7)===0;rect(sx,bx,29,2,2,off?"S":"y");if(!off)rect(sx,bx,31,2,1,"g")});
  SLOTS.forEach((sxp,i)=>{if(stg>=1&&(i%3===0))return;const dq=(S.dread||0)>=35;if(((t/(dq?700:1300)+i*.7)|0)%(dq?2:4)===0){rect(sx,sxp+4,67,3,6,dq?"R":"a2");rect(sx,sxp+7,67,3,6,dq||i%2===0?"R":"a2");rect(sx,sxp+10,67,3,6,dq?"R":"a2")}});
  {const f=(S.fight||0)+(S.asc||0),EY=[[64,28],[250,22],[122,42],[196,36],[34,50],[288,46],[96,20],[226,48]],dr=S.dread||0,n=Math.min(EY.length,1+f*2+(dr>=35?2:0)+(dr>=75?3:0));
    EY.slice(0,n).forEach(([a,b],i)=>{if(((t/1800+i*1.37)%3)<.12)return;const s=f>=3?2:1,y=b+f*3,col=f>=2?"R":"G";rect(sx,a,y,s*2,s,col);rect(sx,a+s*4,y,s*2,s,col)});
    if(S.enemy&&S.enemy.boss){const open=((t/2600)%3)>.08;if(open){rect(sx,100,36,10,4,"R");rect(sx,210,36,10,4,"R");rect(sx,104,37,2,2,"y");rect(sx,214,37,2,2,"y")}}}
  const sh=(cx,w)=>{rect(sx,cx-w,131,w*2,2,"p");rect(sx,cx-w+4,133,w*2-8,1,"p")};
  let ho=0,eo=0,slash=null,eshot=null;
  let shot=null;
  if(atk){const a=t-atk.t0;if(atk.who==="hero"){if(a>470)atk=null;else{ho=a>190&&a<300?-3*(1-(a-190)/110):0;if(a>=190&&a<330)shot=(a-190)/140;if(a>=330&&a<470)slash={who:"hero",k:(a-330)/140}}}
    else{const pk=projKind();if(pk){if(a>760)atk=null;else{eo=a<180?-8*(a/180):a<320?-8+12*((a-180)/140)*(1-(a-180)/140)*2:0;if(a>=180&&a<580)eshot={kind:pk,k:(a-180)/400};if(a>=540&&a<720)slash={who:atk.who,k:(a-540)/180}}}
    else{const off=a<110?-10*(a/110):a<230?-10+190*((a-110)/120):a<470?180*(1-(a-230)/240):null;if(off===null)atk=null;else{eo=off;if(a>=225&&a<420)slash={who:atk.who,k:(a-225)/195}}}}}
  sh(32+Math.round(ho/2),12);if(S.hero==="magician"){let set=SHARP.idle,fi=reduce?0:((t/150)|0)%6;
    if(atk&&atk.who==="hero"){set=SHARP.attack;fi=Math.min(4,Math.floor((t-atk.t0)/95))}
    else if(hitFx.hero>0){set=SHARP.hurt;fi=((t/90)|0)%2}
    else if(S.heroPose==="win"&&t<S.poseUntil){set=SHARP.win;fi=Math.min(3,Math.floor((t-S.poseT0)/220))}
    else if(S.heroPose==="bust"){set=SHARP.bust;fi=Math.min(3,Math.floor((t-S.poseT0)/140))}
    const k=S.heroPose==="win"&&t<S.poseUntil?t-S.poseT0:9999,hop=k<700?Math.round(Math.abs(Math.sin(k/700*Math.PI*2))*6):0;
    if(k<9999){if(!S.landed1&&k>350){S.landed1=1;burst(36,133,6,["c","S","B"],.6)}if(!S.landed2&&k>700){S.landed2=1;burst(36,133,8,["c","S","B"],.7)}}
    spr(sx,set[fi],10+Math.round(ho)-(hitFx.hero>0?2:0),133-56-hop,1,false,hitFx.hero>0?"y":null)}
  else if((S.hero||"gambler")==="gambler"&&SKEL.complete&&SKEL.naturalWidth){const img=hitFx.hero>0&&SKHIT?SKHIT:SKEL,fi=reduce?0:((t/140)|0)%6;let bx=16+Math.round(ho),byy=133-SKH,hatDy=0,hatDx=0,rot=0;
    if(hitFx.hero>0)bx-=2;
    if(S.heroPose==="win"&&t<S.poseUntil){const k=t-S.poseT0,hop=k<700?Math.abs(Math.sin(k/700*Math.PI*2)):0;byy-=Math.round(hop*7);
      if(k<900){const h=k/900;hatDy=-Math.round(Math.sin(h*Math.PI)*22);rot=h*Math.PI*2}
      if(!S.landed1&&k>350){S.landed1=1;burst(bx+16,133,6,["c","S","B"],.6)}if(!S.landed2&&k>700){S.landed2=1;burst(bx+16,133,8,["c","S","B"],.7)}}
    else if(S.heroPose==="bust"){const k=t-S.poseT0;byy+=2;hatDy=3;bx+=k<500?Math.round(Math.sin(k/22)):0}
    sx.drawImage(img,fi*SKW,0,SKW,SKH,bx,byy,SKW,SKH);
    if(S.heroPose==="win"&&t<S.poseUntil&&S.hand.length&&!reduce){const k=t-S.poseT0,n=Math.min(6,S.hand.length),px0=bx+30,py0=byy+36,fo=k<100?0:Math.min(1,(k-100)/170),e2=1-Math.pow(1-fo,3);
      const tx=ebox?ebox.x+ebox.w*.42:ecxLast,ty=ebox?ebox.y+ebox.h*.42:100;
      const card=(cd,y0)=>{const red=cd.s==="cup"||cd.s==="coin";sx.fillStyle=PAL.O;sx.fillRect(-4,y0-1,8,11);sx.fillStyle=PAL.C;sx.fillRect(-3,y0,6,9);sx.fillStyle=PAL.c;sx.fillRect(-3,y0+8,6,1);sx.fillStyle=red?PAL.R:PAL.O;sx.fillRect(-1,y0+3,2,2);sx.fillRect(-2,y0+1,1,1)};
      if(fo>0)S.hand.slice(0,n).forEach((cd,i)=>{const a0=(n===1?0:(i/(n-1)-.5))*1.2*e2+.35,y0=-4-Math.round(10*e2),st=290+i*55,q=Math.max(0,Math.min(1,(k-st)/280));
        if(q>=1){if(!((S.fanHit||0)&(1<<i))){S.fanHit=(S.fanHit||0)|(1<<i);burst(tx+(i%3-1)*4,ty+((i*7)%9-4),7,["G","y","C","R"],.8);tone(1900-i*140,.04,"square",-700,.035);hitFx.en=Math.max(hitFx.en,60)}return}
        if(q===0){sx.save();sx.translate(px0,py0);sx.rotate(a0);card(cd,y0);sx.restore();return}
        const ex0=px0+Math.sin(a0)*(9-y0),ey0=py0-Math.cos(a0)*(9-y0),qe=q*q*(3-2*q),X=ex0+(tx-ex0)*qe,Y=ey0+(ty-ey0)*qe-Math.sin(q*Math.PI)*(16+i*3);
        sx.save();sx.translate(Math.round(X),Math.round(Y));sx.rotate(a0+q*Math.PI*(5+i%2));card(cd,-5);sx.restore();
        if(((t/40)|0)%2)rect(sx,Math.round(X-(tx-ex0)*.06),Math.round(Y+2),1,1,"y")});
      if(k>=290&&!S.fanSpark){S.fanSpark=1;tone(900,.12,"sawtooth",900,.03);setTimeout(()=>tone(1300,.1,"sawtooth",700,.025),60)}}
    if(rot){sx.save();sx.translate(bx+16,byy+8+hatDy);sx.rotate(rot);sx.drawImage(img,fi*SKW,SKH,SKW,15,-16,-8,SKW,15);sx.restore()}else sx.drawImage(img,fi*SKW,SKH,SKW,15,bx+hatDx,byy+hatDy,SKW,15);
    if(atk&&atk.who==="hero"){const a=t-atk.t0;if(a>180&&a<260){rect(sx,bx+30,byy+39,4,3,"y");rect(sx,bx+33,byy+38,3,5,"G");rect(sx,bx+36,byy+40,2,1,"y")}}}else spr(sx,SP[HEROES[S.hero||"gambler"].sp],16+Math.round(ho),92,2,false,hitFx.hero>0?"y":null,y=>y<10&&bob?1:0);
  let ecx=252;ecxLast=ecxLast||252;
  if(S.enemy&&(S.enemy.hp>0||t<(S.enemy.dying||0))){const e=S.enemy,r=SP[e.revealed?"HOUSE2":e.sp],esc=SPSC[e.revealed?"HOUSE2":e.sp]||2,w=r[0].length*esc,h=r.length*esc,ex=304-w+Math.round(knock)-Math.round(eo)-Math.round(puppetMood(t));ecx=ex+w/2;ecxLast=ecx;ebox={x:ex,y:132-h,w,h};
    const dying=e.hp<=0,dt0=dying?t-(e.dying-1000):0,fall=dying?Math.max(0,Math.min(1,(dt0-300)/700)):0,top=132-h+(e.sp==="SLIME"&&!bob?2:0);
    {const sway=Math.round(Math.sin(t/800)*2)-Math.round(eo*.5),cbx=ex+w/2+sway,cby=dying?-20:6,col="c";
      const pts=e.sp==="SLIME"?[[ex+5,top+16],[ex+w-5,top+16]]:[[ex+4,top+Math.round(h*.62)],[ex+w/2,top+1],[ex+w-4,top+Math.round(h*.62)]];
      if(!dying)rect(sx,cbx-14,cby,28,2,"g");
      pts.forEach(([px,py],k)=>{const sxs=cbx-12+k*(24/(pts.length-1)),n=Math.max(Math.abs(px-sxs),Math.abs(py-cby));const lim=dying?(dt0<95*(k+1)?n:Math.floor(n*Math.max(0,.3-fall*.3))):n;
        for(let s=0;s<=lim;s++)rect(sx,Math.round(sxs+(px-sxs)*s/n),Math.round(cby+2+(py-cby-2)*s/n),1,1,col)})}
    if(dying){sx.save();sx.translate(0,Math.round(fall*fall*18))}
    sh(ex+w/2,e.boss?18:12);
    if(e.sp==="SLIME")spr(sx,r,ex,132-h+puppetY(t)+(bob?0:2),2,true,hitFx.en>0?"y":null);
    else{const laugh=S.laughUntil&&t<S.laughUntil;spr(sx,r,ex+(laugh?Math.round(Math.sin(t/35)):0),132-h+puppetY(t)+(laugh?Math.round(Math.abs(Math.sin(t/70))*-3):0),esc,true,hitFx.en>0?"y":null,y=>laugh?(y<(e.boss?15:10)*(2/esc)?Math.round(Math.sin(t/45)*1.5):0):(y<(e.boss?15:10)*(2/esc)&&!bob?1:0))}
    if(dying)sx.restore()}
  {const dr=S.dread||0;
    if(dr>=55&&!reduce){const ph=(t%16000)/16000;if(ph<.55){const hxp=Math.round(-30+ph/.55*380),r=SP.HOUSE;for(let y=0;y<12;y++)for(let i=0;i<24;i++)if(r[y][i]!==".")rect(sx,hxp+i,45+y,1,1,"O");if(((t/700)|0)%6){rect(sx,hxp+8,51,2,1,"R");rect(sx,hxp+14,51,2,1,"R")}}}
    if(dr>=75){const c=dr>=100?"R":"c";[[22,116],[44,116]].forEach(([px,py])=>{const X=px+Math.round(ho);for(let y=0;y<py;y+=1)rect(sx,X+Math.round(Math.sin((t/700)+y*.05)),y,1,1,c)});if(S.puppet)rect(sx,14+Math.round(ho),5,36,2,"g")}}
  if(S.dread>0){const hy=Math.round(4+(72-4)*Math.min(1,S.dread/100)),hx=32+Math.round(ho)+Math.round(Math.sin(t/650)*2);for(let y=0;y<hy;y++)rect(sx,hx,y,1,1,S.dread>=75?"R":"c");rect(sx,hx-1,hy,3,1,S.dread>=75?"R":"c")}
  drawPile(t);drawMood(t);
  if(eshot)drawEShot(eshot.kind,eshot.k,t);
  if(shot!==null){const x0=50,y0=99,x1=ecx,y1=104,px=Math.round(x0+(x1-x0)*shot),py=Math.round(y0+(y1-y0)*shot-Math.sin(shot*Math.PI)*8),sp=((t/40)|0)%4;
    for(let k=1;k<5;k++)rect(sx,px-k*6,py+Math.round(Math.sin((shot-k*.03)*Math.PI)*k),2,1,k<3?"y":"c");
    if(sp%2===0){rect(sx,px-2,py-3,5,7,"O");rect(sx,px-1,py-2,3,5,"C");rect(sx,px,py-1,1,2,"R")}else{rect(sx,px-1,py-3,3,7,"O");rect(sx,px,py-2,1,5,"C")}}
  if(slash){const cx=slash.who==="hero"?ecx:32,cy=110,n=Math.floor(slash.k*30);
    for(let s=Math.max(0,n-12);s<Math.min(n,30);s++){const px=cx-15+s,py=cy-16+Math.round(s*1.1);rect(sx,px,py,2,1,s>n-4?"y":"G")}}
  if((S.dread||0)>=75&&!reduce&&(t%3400)<90){const y0=30+(((t/3400)|0)*37)%110;sx.drawImage(scene,0,y0,320,5,3,y0,320,5)}
    for(const p of parts)rect(sx,p.x|0,p.y|0,p.sz||1,p.sz||1,p.mote&&stg>=1?(stg>=2&&p.col==="y"?"R":"c"):p.col);
  if(stg>=1){sx.globalCompositeOperation="multiply";sx.fillStyle=stg>=2?"#c4909c":"#ddcdda";sx.fillRect(0,0,320,200);sx.globalCompositeOperation="source-over";
    if(!reduce&&t>flickerUntil+400&&Math.random()<.003*stg)flickerUntil=t+90;if(t<flickerUntil){sx.fillStyle="rgba(13,10,28,.45)";sx.fillRect(0,0,320,200)}}
}
let gShown=0;const gcv=$("gaugeCv"),gx=gcv.getContext("2d");
function drawGauge(){const d=S.dread||0,t=performance.now();gShown+=(d-gShown)*.08;if(Math.abs(d-gShown)<.05)gShown=d;
  let v=gShown+(d>=75&&!reduce?Math.sin(t/45)*1.6+Math.sin(t/130)*1.2:0);v=Math.max(3,Math.min(100,v));
  const cx=40,cy=38,RR=36,flash=d>=75&&((t/300)|0)%2;gx.clearRect(0,0,80,46);
  for(let y=0;y<39;y++)for(let x=0;x<80;x++){const dx=x-cx+.5,dy=y-cy+.5,r=Math.hypot(dx,dy);if(r>RR+.5)continue;
    const f=1-Math.atan2(-dy,dx)/Math.PI;let k;
    if(r>RR-.5)k="O";else if(r>RR-3)k=(dx<0&&dy<-RR*.35)?"y":(dx<-RR*.2&&dy<-RR*.1)?"G":"g";else if(r>RR-4)k="O";
    else if(r>RR-8){k=f>=.75?(flash?"y":"R"):f>=.5?"G":"L";if(r>RR-5)k="O"}
    else if(r>RR-14&&[.35,.55,.75].some(m=>Math.abs(f-m)<.012))k=f>.7?"R":"y";
    else if(r>RR-13&&Math.abs(f*10-Math.round(f*10))<(r>RR-11?.09:.06)&&(r>RR-11||Math.round(f*10)%5===0))k="c";
    else{k="O";if(r>RR*.5&&r<RR*.58&&f>.14&&f<.38)k="a2"}
    rect(gx,x,y,1,1,k)}
  rect(gx,2,39,76,7,"O");rect(gx,2,39,76,1,"g");rect(gx,2,45,76,1,"g");rect(gx,2,39,1,7,"g");rect(gx,77,39,1,7,"g");
  const a=Math.PI*(1-v/100),L=RR-7,col=d>=75?"R":"C";
  for(let s=3;s<=L;s++){const px=Math.round(cx-.5+Math.cos(a)*s),py=Math.round(cy-.5-Math.sin(a)*s),c=s>L-4?"R":col;rect(gx,px,py,1,1,c);if(s<L*.6)rect(gx,px+(Math.abs(Math.cos(a))>.7?0:1),py+(Math.abs(Math.cos(a))>.7?1:0),1,1,c)}
  rect(gx,cx-3,cy-3,6,5,"O");rect(gx,cx-2,cy-2,4,3,"g");rect(gx,cx-2,cy-2,2,1,"y");
  const g=$("gauge");g.classList.toggle("high",d>=75);g.setAttribute("aria-valuenow",Math.round(d));g.setAttribute("aria-valuetext",d>=100?"Full: The House takes your strings":d>=75?`${Math.round(d)}, danger`:`${Math.round(d)}`)}
const WHISPERS=["one more hand","stay","you were winning","it sees your cards","don't stand","the house remembers","hit me","we're almost there"];let nextWhisper=0;
function whisper(){const w=document.createElement("div");w.className="whisper";w.setAttribute("aria-hidden","true");w.textContent=pickOne(WHISPERS);
  w.style.left=(scene.offsetLeft+scene.offsetWidth*(.2+Math.random()*.5))+"px";w.style.top=(scene.offsetTop+scene.offsetHeight*(.36+Math.random()*.14))+"px";stage.appendChild(w);setTimeout(()=>w.remove(),3300)}
function frameStep(t){const dt=Math.min(50,t-last||16);last=t;
  if(t>=frozenUntil){bobT+=dt;if(!reduce&&bobT>540){bob^=1;bobT=0}
    hitFx.hero=Math.max(0,hitFx.hero-dt);hitFx.en=Math.max(0,hitFx.en-dt);knock=Math.max(0,knock-dt*.03);
    for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.g)p.vy+=p.g*dt;if(!p.mote&&p.y>131){p.y=131;p.vy*=-.35;p.vx*=.6}p.life-=dt;if(p.mote&&p.y<14)Object.assign(p,mote(false))}
    parts=parts.filter(p=>p.life>0)}
  drawScene();drawGauge();if((S.dread||0)>=75&&!reduce&&scr.hidden&&t>nextWhisper){if(nextWhisper)whisper();nextWhisper=t+6000+Math.random()*6000}requestAnimationFrame(frameStep)}
requestAnimationFrame(frameStep);

/* ---------- sound ---------- */
let ac=null,muted=false;
function tone(f,d=.08,type="square",slide=0,vol=.05){if(muted)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(40,f+slide),ac.currentTime+d);g.gain.value=vol;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
const sfx={swing:()=>tone(900,.12,"sawtooth",-700,.035),chord:()=>[660,830,990,1320].forEach((f,i)=>setTimeout(()=>tone(f,.25,"triangle",0,.04),i*70)),muffle:()=>tone(130,.45,"sine",-50,.07),card:()=>tone(700+S.hand.length*80,.05),hit:()=>tone(160,.18,"square",-90,.07),bust:()=>tone(330,.4,"sawtooth",-260,.05),win:()=>{tone(660,.08);setTimeout(()=>tone(990,.12),90)},coin:()=>tone(1320,.06,"triangle"),crack:()=>{tone(520,.1,"triangle");setTimeout(()=>tone(390,.2,"triangle"),90)},glass:()=>tone(2200,.15,"triangle",-1600,.04)};
$("mute").onclick=()=>{muted=!muted;$("mute").textContent=muted?"Sound: off":"Sound: on";$("mute").setAttribute("aria-pressed",!muted);if(musicEl)fadeTo(musicEl,muted?0:SET.musVol,400)};
{const base={...sfx};sfx.card=()=>sfxPlay("deal",.8)||base.card();sfx.hit=()=>{sfxPlay("impact",1);base.hit()};sfx.coin=()=>sfxPlay("chips",.6)||base.coin()}

/* ---------- state ---------- */
let S={},uid=0;
let best=0;try{best=+localStorage.getItem("bust-best")||0}catch(e){}
const SET={shake:true,flash:true,fast:false,musVol:.5,sfxVol:.8};try{Object.assign(SET,JSON.parse(localStorage.getItem("bust-settings")||"{}"))}catch(e){}
const saveSet=()=>{try{localStorage.setItem("bust-settings",JSON.stringify(SET))}catch(e){}};
/* ---------- audio files (local build only: they sit beside the page) ---------- */
const LOCAL=location.protocol==="file:"||/\.github\.io$/.test(location.hostname);
const TT="JDSherbert - Tabletop Games SFX Pack (FREE)/Stereo/mp3/JDSherbert - Tabletop Games SFX Pack - ",MF="Retro Menu FX OGG/",LM="lost1.2_mp3/";
const MUS={menu:LM+"Alone(loop) - melancholic - slow.mp3",battle1:LM+"Room(Loop) - piano - drone.mp3",battle2:LM+"Echo(loop) - hollow - scary - anxiety.mp3",boss:LM+"Lost(loop) - drone - dark.mp3",
  shop:LM+"Anormal - calming - ambient.mp3",read:LM+"Transfer(loop) - drone - spaces.mp3",over:LM+"Closing - strings - peaceful.mp3",win:"Clement Panchout _ Unsettling victory _ 2019.wav"};
const SFXF={deal:[TT+"Deck Deal - 1.mp3",TT+"Deck Deal - 2.mp3"],shuffle:[TT+"Deck Shuffle - 1.mp3",TT+"Deck Shuffle - 2.mp3"],flip:[TT+"Paper Flip - 1.mp3"],impact:[TT+"Piece Impact - 1.mp3",TT+"Piece Impact - 2.mp3"],
  chips:[TT+"Dice Pickup - 1.mp3",TT+"Dice Pickup - 2.mp3"],dice:[TT+"Dice Roll - 1.mp3"],move:[TT+"Piece Move - 1.mp3",TT+"Piece Move - 2.mp3"],ui:[MF+"Select_Confirm - Softer.ogg"],uiBig:[MF+"Select_ConfirmBIG - Original.ogg"],back:[MF+"Select_GoBack - Softer.ogg"]};
function sfxPlay(k,vol=1,rate=1){if(!LOCAL||muted)return false;try{const a=new Audio(encodeURI(SFXF[k][Math.random()*SFXF[k].length|0]));a.volume=Math.min(1,SET.sfxVol*vol);a.playbackRate=rate;a.play().catch(()=>{})}catch(e){}return true}
let musicEl=null,musicKey=null,musicPending=false;
function fadeTo(a,v,ms){return new Promise(r=>{const v0=a.volume,t0=performance.now();const step=()=>{const k=Math.min(1,(performance.now()-t0)/ms);try{a.volume=Math.max(0,Math.min(1,v0+(v-v0)*k))}catch(e){}k<1?requestAnimationFrame(step):r()};step()})}
function applyDecay(){if(!musicEl)return;const slip=S&&S.enemy&&S.enemy.revealed&&musicKey==="boss";const stg=["battle1","battle2","boss"].includes(musicKey)?rotStage():0;musicEl.playbackRate=slip?.8:[1,.94,.86][stg]}
function music(k){if(!LOCAL)return;if(k===musicKey){applyDecay();return}musicKey=k;const old=musicEl;if(old)fadeTo(old,0,700).then(()=>old.pause());
  if(!k){musicEl=null;return}const a=new Audio(encodeURI(MUS[k]));a.loop=k!=="win";a.volume=0;a.preservesPitch=false;a.mozPreservesPitch=false;a.webkitPreservesPitch=false;musicEl=a;applyDecay();
  a.play().then(()=>fadeTo(a,muted?0:SET.musVol,1000)).catch(()=>{musicPending=true})}
addEventListener("pointerdown",()=>{if(musicPending&&musicEl){musicPending=false;musicEl.play().then(()=>fadeTo(musicEl,muted?0:SET.musVol,1000)).catch(()=>{})}});
addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button");if(b&&!b.closest(".ctrl"))sfxPlay(b.classList.contains("pick")?"uiBig":"ui",.45)});
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const houseDeck=()=>shuffle(SUITS.flatMap(s=>RANKS.map(r=>({r,s}))));
const newCard=(r,s,up=null)=>({id:++uid,r,s,up});
const val=c=>c.s==="blight"?(c.r==="13"?13:0):c.r==="A"?11:["J","Q","K"].includes(c.r)?10:+c.r;
function total(h,limit=21,opt={}){
  let t=0,a=0,w=0;for(const c of h){if(c.up==="wild"){w++;continue}let v=val(c);if(opt.royal&&["J","Q","K"].includes(c.r))v=5;if(opt.low&&c.r==="A")v=1;t+=v;if(c.r==="A"&&!opt.low)a++}
  while(t>limit&&a){t-=10;a--}
  for(let i=0;i<w;i++){const left=w-1-i;t+=Math.max(1,Math.min(11,limit-t-left))}
  return t;
}
const ruleOpt=()=>({low:!!(S.rule&&S.rule.k==="low"),royal:!!(S.rule&&S.rule.k==="royal")});
const has=j=>S.jokers.includes(j);
const withFool=t=>has("fool")&&t===22?21:t;
const pTotal=(h=S.hand)=>withFool(total(h,21,ruleOpt()));
const fogged=()=>S.enemy&&S.enemy.key==="fog"&&!S.fogOpen;
let skipping=false;const SKIPPABLE=["dealer","scoring","puppet","busting"];
const wait=ms=>new Promise(r=>setTimeout(r,skipping?0:SET.fast?ms/2:ms));
function drawP(){if(!S.pile.length){const pool=S.disc.filter(c=>!(S.raked&&S.raked.has(c.id)));if(!pool.length)return null;S.disc=S.disc.filter(c=>S.raked&&S.raked.has(c.id));S.pile=shuffle(pool);sfxPlay("shuffle",.7);floater("Reshuffle","hero","#b4a8d8")}return S.pile.pop()}
function drawE(){if(S.edeck.length<8)S.edeck=S.enemy&&S.enemy.key==="ghost"&&LASTRUN?[...ghostDeck(),...S.edeck]:houseDeck();return S.edeck.pop()}
function bustRisk(){const src=S.pile.length?S.pile:S.disc;if(!src.length)return 0;return src.filter(c=>pTotal([...S.hand,c])>21).length/src.length}

const RIDX=r=>RANKS.indexOf(r);
function isRun(h){if(h.length<3||h.some(c=>c.up==="wild"||c.s==="blight"))return false;const ix=h.map(c=>RIDX(c.r));
  const t=a=>{const s=[...new Set(a)].sort((x,y)=>x-y);return s.length===h.length&&s[s.length-1]-s[0]===s.length-1};return t(ix)||t(ix.map(i=>i===0?13:i))}
function colourCount(h){const red=h.filter(c=>c.s==="cup"||c.s==="coin").length,black=h.filter(c=>c.s==="sword"||c.s==="wand").length;return S.wheel==="red"?red-black:black-red}
function enemyAtk(){const e=S.enemy;let a=e.atk;if(e.key==="bandit"){const s=(S.reels||[]).filter(r=>r==="7").length;if(s===3)a*=2;else if(s===2)a+=3}
  if(e.key==="widow"&&colourCount(S.hand)>0)a+=3;if(S.doubled)a*=2;return a}
function score(h){
  const p=pTotal(h),e=S.enemy,steps=[{label:`Total ${p}`,chips:p}];
  const n=s=>h.filter(c=>c.s===s).length,up=u=>h.filter(c=>c.up===u).length;
  if(n("sword")&&!(S.rule&&S.rule.k==="nosword"))steps.push({label:`Spades +${n("sword")*4}`,chips:n("sword")*4});
  if(up("heavy"))steps.push({label:`Heavy +${up("heavy")*10}`,chips:up("heavy")*10});
  const sev=h.filter(c=>c.r==="7"&&c.up!=="wild").length;if(has("chariot")&&sev)steps.push({label:`The Chariot +${sev*7}`,chips:sev*7,j:"chariot"});
  if(e&&e.block&&h.length){const hi=Math.max(...h.map(c=>c.r==="A"||c.up==="wild"?1:val(c)));steps.push({label:`Blocked −${hi}`,chips:-hi})}
  const counts={};h.filter(c=>c.up!=="wild").forEach(c=>counts[c.r]=(counts[c.r]||0)+1);const gr=Object.values(counts).sort((a,b)=>b-a);
  if(p===21)steps.push({label:"Exact 21 +3",add:3});
  if(S.rule&&S.rule.k==="lucky")steps.push({label:"Lucky night +2",add:2});
  if(has("star")&&p===21)steps.push({label:"The Star +3",add:3,j:"star"});
  if(h.length>=3&&new Set(h.map(c=>c.s)).size===1)steps.push({label:"Flush +3",add:3});
  if(gr[0]>=3)steps.push({label:"Trips +4",add:4});
  else if(gr[0]===2&&has("lovers"))steps.push({label:"The Lovers ×2",times:2,j:"lovers"});
  else if(gr[0]===2&&gr[1]===2)steps.push({label:"Two pair +3",add:3});
  else if(gr[0]===2)steps.push({label:"Pair +2",add:2});
  if(isRun(h))steps.push({label:"Run +3",add:3});
  if(S.doubled)steps.push({label:"Doubled ×2",times:2});
  if(e&&e.key==="widow"&&colourCount(h)<0)steps.push({label:"Off her colour +2",add:2});
  if(h.length===2&&p===21)steps.push({label:"Blackjack ×2",times:2});
  if(h.length>=5&&p<=21)steps.push({label:"Five-card Charlie ×3",times:3});
  if(S.bet===3)steps.push({label:"Blood bet +2",add:2});if(S.bet===6)steps.push({label:"Blood bet ×2",times:2});
  for(let i=0;i<up("glass");i++)steps.push({label:"Glass ×2",times:2});
  let sun=false;if(has("sun")&&!S.sunUsed){steps.push({label:"The Sun ×2",times:2,j:"sun"});sun=true}
  if(h.some(c=>c.s==="blight"&&c.r==="0"))steps.push({label:"Hollow: mult capped at 1",cap:1});
  let chips=0,mult=1;for(const s of steps){if(s.chips)chips+=s.chips;if(s.add)mult+=s.add;if(s.times)mult*=s.times;if(s.cap)mult=Math.min(mult,s.cap)}
  chips=Math.max(1,chips);return {steps,chips,mult,total:Math.round(chips*mult),sun};
}
const popEl=el=>{el.classList.remove("pop");void el.offsetWidth;el.classList.add("pop")};
function reel(el,num,spin){const str=String(num);
  if(el.children.length!==str.length||el.querySelector(".dash"))el.innerHTML=[...str].map(()=>'<span class="dg"><i></i></span>').join("");
  return Promise.all([...str].map((d,i)=>{const st=el.children[i].firstChild,prev=st.dataset.v??"0";st.getAnimations().forEach(a=>a.cancel());
    let seq=spin?Array.from({length:10+i*5},()=>Math.random()*10|0).concat(d):prev===d?[d]:[prev,d];
    st.innerHTML=seq.map(x=>`<b>${x}</b>`).join("");st.dataset.v=d;const end=`translateY(-${(seq.length-1)*1.15}em)`;
    if(reduce||skipping||seq.length<2){st.style.transform=end;return Promise.resolve()}st.style.transform="";
    const an=st.animate([{transform:"translateY(0)"},{transform:end}],{duration:spin?(SET.fast?300:560)+i*(SET.fast?140:260):140,easing:spin?"cubic-bezier(.2,.7,.3,1.06)":"ease-out",fill:"forwards"});
    return an.finished.then(()=>{if(spin){tone(260+i*90,.06,"square",0,.04);sfxPlay("impact",.35,1.2+i*.1)}})}))}
async function runTally(sc,burn){
  const T=$("tally"),step=reduce?60:230;stage.classList.add("tallying");T.classList.remove("out","jackpot");T.hidden=false;
  T.innerHTML=`<div class="reelbox" role="img" aria-label="Payout"><div class="rw"><small>Chips</small><span class="reels" id="rch"></span></div><span class="rx">×</span><div class="rw"><small>Mult</small><span class="reels mult" id="rmu"></span></div><span class="rx">=</span><div class="rw"><small>Payout</small><span class="reels pay" id="rpay"><span class="dg dash"><i><b>-</b></i></span></span></div></div><div class="ticker" id="tick"></div><span class="skiphint">Tap or Space to skip</span>`;
  reel($("rch"),0);reel($("rmu"),1);
  let chips=0,mult=1,pitch=480;
  const tick=(txt,m)=>{const tk=$("tick");[...tk.children].forEach(c=>c.classList.add("old"));while(tk.children.length>=4)tk.firstChild.remove();const t=document.createElement("span");t.textContent=txt;if(m)t.className="m";tk.appendChild(t)};
  for(const s of sc.steps){
    if(s.chips)chips+=s.chips;if(s.add)mult+=s.add;if(s.times)mult*=s.times;if(s.cap)mult=Math.min(mult,s.cap);
    if(s.chips)reel($("rch"),Math.max(1,chips));else reel($("rmu"),mult);
    tick(s.label,!s.chips);if(s.j)jig(s.j);tone(pitch,.06);pitch*=1.12;await wait(step);
  }
  if(burn){tick(`Clubs burn +${burn}`);await wait(step)}
  sfxPlay("dice",.6);await reel($("rpay"),sc.total+burn,true);T.classList.add("jackpot");tone(pitch,.18,"triangle");
  await wait(step*3);
}
function endTally(){const T=$("tally");T.classList.add("out");setTimeout(()=>{T.hidden=true;T.classList.remove("out")},250);setTimeout(()=>stage.classList.remove("tallying"),reduce?300:1500)}
function newRun(){PILE.length=0;pileSeed=0;return newRun0.apply(null,arguments)}
function newRun0(hero,keep){
  const asc=keep?S.asc+1:0;
  const cards=keep?S.cards:HEROES[hero].suits.flatMap(s=>RANKS.slice(0,10).map(r=>newCard(r,s)));
  S={hero,asc,cards,jokers:keep?[...S.jokers]:[],gold:keep?S.gold:5,maxHp:HEROES[hero].hp,hp:HEROES[hero].hp,fight:0,won:keep?S.won:0,removeCost:keep?S.removeCost:5,route:makeRoute(),node:0,
     pile:[],disc:[],edeck:houseDeck(),hand:[],dHand:[],phase:"idle",over:false};
  if(hero==="magician"&&!keep)S.jokers.push(pickOne(Object.keys(JOKERS)));
  if(!keep){try{const h=JSON.parse(localStorage.getItem("bust-heirloom")||"null");if(h){S.cards.push(newCard(h.r,h.s,h.up));localStorage.removeItem("bust-heirloom")}}catch(e){}}
  startFight();
}
let ruleT=0,rulePinned=false;
function showRule(ms){stage.classList.add("showrule");$("foeplate").setAttribute("aria-expanded","true");clearTimeout(ruleT);if(ms)ruleT=setTimeout(hideRule,ms)}
function hideRule(){if(rulePinned)return;stage.classList.remove("showrule");$("foeplate").setAttribute("aria-expanded","false")}
function toggleRule(){rulePinned=!rulePinned;if(rulePinned)showRule();else{clearTimeout(ruleT);hideRule()}}
function startFight(){
  const f=FLOORS[S.fight],key=S.route[S.fight],b=FOES[key],m=1+.25*S.asc;
  const gh=key==="ghost"&&LASTRUN,ghp=gh?Math.min(160,70+LASTRUN.won*12+LASTRUN.asc*20):0,gat=gh?Math.min(9,4+Math.ceil(LASTRUN.floor/1.5)):0;
  S.enemy={...b,key,mini:!!f.mini&&!gh,boss:!!f.boss&&!gh,hp:gh?ghp:Math.round(f.hp*m),max:gh?ghp:Math.round(f.hp*m),atk:gh?gat:Math.round(f.atk*m),limit:gh?21:f.boss?25:f.mini?23:21,stand:b.stand,sleeve:key==="rogue"};
  if(f.boss&&!gh)setTimeout(maskDrop,250);if(innerWidth>760)setTimeout(()=>showRule(4000),f.boss?3400:400);S.nerve=3;S.sunUsed=false;S.stick=null;S.glued=null;S.rule=null;S.raked=new Set();S.reels=null;S.wheel=null;S.dread=Math.min(30,S.fight*6);S.puppet=false;music(f.boss?"boss":S.fight>=2?"battle2":"battle1");sfxPlay("shuffle",.7);S.pile=shuffle([...S.cards]);S.disc=[];S.hand=[];S.dHand=[];S.edeck=gh?ghostDeck():houseDeck();hideScreen();newHand();
}
function newHand(){
  const keep=S.stick&&S.cards.includes(S.stick)?S.stick:null;S.stick=null;
  S.disc.push(...S.hand.filter(c=>c!==keep&&!c.dev));S.hand=keep?[keep]:[];
  while(S.hand.length<2){const c=drawP();if(!c)break;S.hand.push(c)}
  skipping=false;S.splitQ=null;S.handA=null;S.doubled=false;S.yielded=false;S.heroPose=null;S.laughUntil=0;S.dHand=[drawE(),drawE()];S.puppetHand=false;S.wheelUsed=false;S.phase="player";S.reveal=false;S.scattered=false;S.fogOpen=false;S.glued=keep;S.bet=0;S.hitThisHand=false;
  if(S.hand.length===2&&total(S.hand,21,ruleOpt())===21&&!S.handA)setTimeout(natural,500);
  if(S.enemy.key==="bandit"){S.reels=[0,1,2].map(()=>Math.random()<.42?"7":pickOne(["cherry","bar","bell","cherry"]));const sv=S.reels.filter(r=>r==="7").length,ch=S.reels.filter(r=>r==="cherry").length;
    setTimeout(()=>{floater(S.reels.map(r=>r==="7"?"7":r.toUpperCase()).join(" "),"mid",sv>=2?"#f2c45a":"#e4ddf2");sfxPlay("dice",.6);if(sv===3)shake(2);if(ch>=2){S.enemy.hp=Math.min(S.enemy.max,S.enemy.hp+10);floater("+10","en","#7ee0a0");render()}},250);setTimeout(()=>showRule(3000),300)}
  if(S.enemy.key==="widow"){S.wheel=Math.random()<.5?"red":"black";setTimeout(()=>{floater(S.wheel.toUpperCase(),"mid",S.wheel==="red"?"#e0507a":"#c9b9d8");sfxPlay("dice",.5)},250);setTimeout(()=>showRule(3000),300)}
  if(S.enemy.key==="house"){S.rule=pickOne(RULES.filter(r=>r!==S.rule));setTimeout(()=>floater(S.rule.n,"mid","#f2c45a"),150);if(innerWidth>760)setTimeout(()=>showRule(3500),200)}
  render();log(`Your move.`+(keep?` Your <b>${keep.r} of ${SUITNAME[keep.s]}</b> is stuck from last hand.`:""));
  if(S.handNo>=2)setTimeout(()=>coach("nerve","#acts","Spend Nerve on your first two cards: Double for ×2, Split a pair into two hands, or Yield to take half the hit. Exact 21 refunds a point."),9000);coach("goal",".handzone>.who","Get closer to 21 than the puppet without going over. Your total is here, and the line under it says if you're ahead or behind.");
  coach("hit","#hitBtn","Hit draws a card from your own deck. The bust risk under your total is your chance of going over.");

  if(S.hand.some(c=>c.s==="blight"&&c.r==="!")&&pTotal()<21){log("A <b>Screamer</b> shrieks in your hand. You're forced to hit.");setTimeout(()=>hit(true),700)}
  coach("stand","#standBtn","Stand to lock in. The puppet then plays its hand. Win and you hit it; lose and it hits you.");
  if((S.handNo=(S.handNo||0)+1)===2){coach("intent","#foeplate","Every puppet bends one rule. Hover or tap its plate to read it, or press I to pin it open.")}
  if(S.handNo===3)coach("bet","#betBtn","Blood bet: before you hit, stake 3 or 6 HP. Win and the hand gets bonus mult; lose or bust and you lose the stake as well.");
  if(S.handNo===4)coach("trail","#trail","Your route: fights, the Cashier's Cage, the Fortune Machine, then the boss. Tap a stop to see what's there.");
  if(S.puppet){S.puppet=false;setTimeout(puppetPlay,600);return}
  if(pTotal()===21){log("<b>Blackjack!</b>");moment21();setTimeout(stand,650)}
}
async function hit(forced){if(S.phase!=="player")return;S.hitThisHand=true;if(!forced&&pTotal()>=17)addDread(8);
  const fog=fogged(),risky=!fog&&pTotal()>=17&&!reduce;
  if(S.rule&&S.rule.k==="toll"){S.hp=Math.max(0,S.hp-1);floater("-1","hero","#e0507a");if(S.hp<=0){S.phase="done";render();return setTimeout(gameOver,600)}}
  if(risky){S.phase="drawing";render();stage.classList.add("zoom");sfx.muffle();await wait(420)}
  const c=drawP();if(!c){S.phase="player";stage.classList.remove("zoom");render();return}
  S.hand.push(c);S.slowDeal=risky;render("draw");S.slowDeal=false;await drawAnim;
  if(risky){await wait(320);stage.classList.remove("zoom");S.phase="player"}
  if(fog&&S.hand.length>=3){render();return}
  if(has("fool")&&total(S.hand,21,ruleOpt())===22)jig("fool");
  const t=pTotal();
  if(t>=19&&t<=21&&!reduce){frozenUntil=performance.now()+(t===21?140:90);shake(t===21?2:1);tone(t===21?1760:t===20?1320:1175,.09,"triangle",0,.05);punch(t===21?1.035:1.02)}
  if(t>21){await bustFx();if(S.splitQ){await wait(500);await nextSplitHand();return}if(S.handA&&pTotal(S.handA)<=21){S.phase="player";return stand()}resolve()}
  else if(t===21){render();moment21();setTimeout(stand,600)}
  else{if(risky)render();if(c.s==="blight"&&c.r==="!"){sfx.bust();shake(1);floater("It screams!","hero","#e0507a");log("A <b>Screamer</b>! You're forced to hit again.");setTimeout(()=>hit(true),650)}}
}
async function bustFx(){S.phase="busting";S.crack=true;render();{const cs=$("pCards").querySelectorAll("canvas"),last=cs[cs.length-1];if(last&&!reduce)setTimeout(()=>shatterCard(last),260)
  if(!reduce){const m=maskArt({grin:1,eye:"R"});m.className="maskflash";stage.appendChild(m);setTimeout(()=>m.remove(),420)}}log(`<b>Bust on ${pTotal()}!</b>`);S.crack=false;bigResult("bust");
  await wait(240);
  [...$("pCards").children].forEach(c=>{c.style.setProperty("--dx",(Math.random()*160-80)+"px");c.style.setProperty("--dr",(Math.random()*100-50)+"deg");c.classList.add("scatter")});
  shake(3);flash("#e0507a",.4);buzz([60,40,140]);await wait(460);S.scattered=true}
function moment21(){flash("#f2c45a",.3);stamp("21!","#f2c45a");sfx.chord();buzz(30);
  for(let i=0;i<6;i++)setTimeout(()=>floater("✦","hero","#fff0b8"),i*70);if(has("star"))jig("star")}
const NERVEMAX=5;
function canAct(k){if(S.phase!=="player"||S.puppetHand||(S.nerve||0)<1||S.hitThisHand||S.hand.length!==2||pTotal()>=21)return false;
  if(k==="split")return !S.splitQ&&!S.handA&&S.hand[0].r===S.hand[1].r&&S.hand[0].s!=="blight";return !S.handA||k==="double"}
function spendNerve(){S.nerve--;tone(520,.08,"square",120,.05);render()}
async function doubleDown(){if(!canAct("double"))return;spendNerve();S.doubled=true;stamp("DOUBLE","#f2c45a");shake(1);log("You <b>double down</b>: one card, then you stand.");await wait(500);await hit(true);if(S.phase==="player")stand()}
async function yieldHand(){if(!canAct("yield"))return;spendNerve();S.yielded=true;S.phase="done";S.reveal=true;render(true);const dmg=Math.floor(enemyAtk()/2);
  addDread(2);await attack("en");dmgHero(dmg);log(`You <b>yield</b> the hand. ${S.enemy.n} takes the pot; you take <b>${dmg}</b>, half its hit.`+(S.bet?" Your blood bet is returned.":""));S.bet=0;render();if(S.hp<=0)setTimeout(gameOver,900)}
function splitHand(){if(!canAct("split"))return;spendNerve();S.splitQ=S.hand.pop();const c=drawP();if(c)S.hand.push(c);sfx.card();stamp("SPLIT","#e4ddf2");render("draw");log("You <b>split</b> the pair. Playing hand 1 of 2.")}
async function nextSplitHand(){if(!S.splitQ)return false;S.handA=S.hand;const t1=pTotal(S.handA);S.hand=[S.splitQ];S.splitQ=null;S.crack=false;S.hitThisHand=false;
  const c=drawP();if(c)S.hand.push(c);S.phase="player";render("draw");log(`Hand 1 ${t1>21?"busts on":"stands on"} <b>${t1}</b>. Now hand 2.`);if(pTotal()===21){moment21();setTimeout(stand,600)}return true}
function discard(){if(S.phase!=="player"||!has("wheel")||S.wheelUsed||S.hand.length<3)return;S.disc.push(S.hand.pop());S.wheelUsed=true;sfx.coin();jig("wheel");render();log("The Wheel turns. Last card discarded.")}
async function stand(){
  if(S.phase!=="player")return;
  if(S.splitQ){await nextSplitHand();return}
  if(fogged()&&S.hand.length>2){S.fogOpen=true;S.phase="dealer";render(true);sfx.card();log("The fog lifts…");await wait(600);
    if(pTotal()>21){await bustFx();return resolve()}if(pTotal()===21)moment21()}
  S.phase="dealer";S.reveal=true;render();
  const t=pTotal();log(S.puppetHand?`The House stands you on <b>${t}</b>.`:`You stand on <b>${t}</b>. ${S.enemy.n} plays…`);
  if(has("hanged")&&t<=14){dmgEnemy(8,"gold");jig("hanged");log("The Hanged Man strikes for <b>8</b>.");await wait(450);if(S.enemy.hp<=0)return resolve()}
  if(S.enemy.key==="mirror"&&S.hand.length){const c=S.hand[S.hand.length-1];S.dHand.push({r:c.r,s:c.s});sfx.glass();floater("Copied!","en","#e4ddf2");log(`The Loaded Die rolls your <b>${c.r}</b> into its hand.`);render(true);await wait(550)}
  const counter=S.enemy.key==="dealer";
  while(true){const d=total(S.dHand,S.enemy.limit);if(d>S.enemy.limit)break;if(counter?d>t:d>=S.enemy.stand)break;await wait(480);S.dHand.push(drawE());sfx.card();render(true)}
  await wait(350);resolve();
}
function floater(txt,who,color){if(who==="mid")return centre(()=>floatNow(txt,who,color),750);floatNow(txt,who,color)}
function floatNow(txt,who,color){const f=document.createElement("div");f.className="float";f.textContent=txt;f.style.color=color;
  {const sr=scene.getBoundingClientRect(),st=stage.getBoundingClientRect(),k=sr.width/320,j=sr.height/200;let px,py;
    if(who==="en"&&ebox){px=(ebox.x+ebox.w/2)*k;py=(ebox.y+8)*j}else if(who==="hero"){px=40*k;py=58*j}else{px=160*k;py=(60+Math.random()*24)*j}
    px+=sr.left-st.left;py+=sr.top-st.top;f.style.left=Math.max(70,Math.min(st.width-70,px))+"px";f.style.top=Math.max(20,py)+"px";f.classList.add("onplate")}$("stage").appendChild(f);setTimeout(()=>f.remove(),1150)}
const stage=$("stage");
function houseLaugh(){S.laughUntil=performance.now()+1800;setTimeout(()=>floater("HA! HA! HA!","en","#f2c45a"),150);
  [0,180,360,560].forEach((d,i)=>setTimeout(()=>{tone(320-i*40,.14,"sawtooth",-60,.05);tone(160-i*20,.14,"square",-30,.03)},d));setTimeout(()=>log(`${$("log").innerHTML} <b>The House laughs.</b>`),700)}
const PROJ={DIE:"dice",CHIPS:"chips",CIGAR:"smoke",BANDIT:"coins",WIDOW:"ball",RAKE:"rake",ROGUE:"cards",DEALER:"cards"};
const projKind=()=>S.enemy&&!S.enemy.revealed?PROJ[S.enemy.sp]:null;
function attack(who){if(reduce)return Promise.resolve();atk={who,t0:performance.now()};const pk=who!=="hero"&&projKind();
  if(who==="hero"){setTimeout(()=>{tone(1400,.05,"square",-900,.05);sfx.swing()},190)}else if(pk){setTimeout(()=>{sfx.swing();tone(pk==="coins"?1800:pk==="smoke"?180:pk==="rake"?260:900,.08,pk==="smoke"?"sawtooth":"square",pk==="coins"?600:-400,.04)},180);if(pk==="coins"||pk==="chips")setTimeout(()=>tone(2400,.05,"triangle",-200,.03),340)}else sfx.swing();
  return new Promise(r=>setTimeout(r,who==="hero"?330:pk?560:230))}
const EOFF=mk(28,28),EOX=EOFF.getContext("2d");
function drawEShot(kind,k,t){const x0=ecxLast-14,y0=96,x1=40,y1=102,fr=((t/70)|0)%4;let X=sx;const P=(x,y,c)=>rect(X,x,y,1,1,c);
  const at=(kk,arc,o=0)=>[Math.round(x0+(x1-x0)*kk),Math.round(y0+(y1-y0)*kk-Math.sin(kk*Math.PI)*arc)+o];
  const blit=(px,py,fn)=>{EOX.clearRect(0,0,28,28);X=EOX;fn(14,14);X=sx;sx.drawImage(EOFF,px-28,py-28,56,56)};const each=(list,fn)=>list.forEach(([d,arc,o],i)=>{const kk=k*1.25-d;if(kk<0||kk>1)return;const[px,py]=at(kk,arc,o);blit(px,py,(cx,cy)=>fn(cx,cy,i,kk))});
  if(kind==="dice")each([[0,16,0],[.18,8,5]],(px,py,i)=>{const f=(fr+i)%2;rect(X,px-3,py-3,7,7,"O");rect(X,px-2,py-2,5,5,f?"R":"Q");rect(X,px-2,py+2,5,1,"r");rect(X,px+2,py-2,1,5,"r");
    if(f){P(px-1,py-1,"C");P(px+1,py+1,"C")}else{P(px,py,"C");P(px-1,py-1,"C");P(px+1,py+1,"C")};P(px-5,py+1,"c");P(px-8,py+2,"d")});
  else if(kind==="chips")each([[0,6,0],[.1,14,-3],[.2,20,3]],(px,py,i)=>{const col=["R","H","R"][i],f=(fr+i)%2;
    if(f){rect(X,px-3,py-1,7,3,"O");rect(X,px-2,py,5,1,col);P(px,py,"C")}else{rect(X,px-2,py-3,5,7,"O");rect(X,px-3,py-2,7,5,"O");rect(X,px-2,py-2,5,5,col);rect(X,px-1,py-1,3,3,"C");P(px,py,col)}});
  else if(kind==="coins")each([[0,10,0],[.07,18,-2],[.14,4,3],[.21,14,1]],(px,py,i)=>{const f=(fr+i)%3;
    if(f===0){rect(X,px-2,py-2,5,5,"O");rect(X,px-1,py-1,3,3,"G");P(px-1,py-1,"V")}else if(f===1){rect(X,px-1,py-2,3,5,"O");rect(X,px,py-1,1,3,"G")}else{rect(X,px-2,py-2,4,5,"O");rect(X,px-1,py-1,2,3,"g");P(px-1,py-1,"V")}});
  else if(kind==="ball")each([[0,22,0],[.16,10,4]],(px,py,i)=>{if(i===0){for(let j=1;j<5;j++)P(px+j*3,py-Math.round(j*.8),j<3?"C":"c");rect(X,px-2,py-2,4,4,"O");rect(X,px-1,py-1,2,2,"C");P(px-1,py-1,"y")}
    else{const f=fr%2;if(f){rect(X,px-3,py-1,7,3,"O");rect(X,px-2,py,5,1,"R")}else{rect(X,px-3,py-3,7,7,"O");rect(X,px-2,py-2,5,5,"r");rect(X,px-1,py-1,3,3,"C");P(px,py,"G")}}});
  else if(kind==="smoke"){each([[0,4,-2],[.12,8,2],[.24,2,0]],(px,py,i,kk)=>{const r=2+Math.round(kk*3)+i%2;for(let a=0;a<12;a++){const an=a/12*Math.PI*2,xx=px+Math.round(Math.cos(an)*r),yy=py+Math.round(Math.sin(an)*r*.7);P(xx,yy,a%3?"B":"d")}});
    const kk=Math.min(1,k*1.4);if(kk<1){const[px,py]=at(kk,2,-1);blit(px,py,(cx,cy)=>{rect(X,cx-1,cy-1,3,2,"O");P(cx,cy-1,"V");P(cx-1,cy-1,"R")})}}
  else if(kind==="rake"){const kk=k<.75?Math.sin(k/.75*Math.PI/2):1,hx=Math.round(x0-6-(x0-6-44)*kk),yy=116;rect(X,hx,yy-2,x0-hx,5,"O");rect(X,hx,yy-1,x0-hx,2,"g");rect(X,hx,yy-1,x0-hx,1,"G");
    rect(X,hx-5,yy-14,7,24,"O");rect(X,hx-4,yy-13,4,22,"G");rect(X,hx-1,yy-13,1,22,"g");for(let j=0;j<6;j++)rect(X,hx-7,yy-12+j*4,3,2,"n")}
  else if(kind==="cards")each([[0,12,0],[.15,6,4]],(px,py,i)=>{const f=(fr+i)%2;if(f){rect(X,px-2,py-3,5,7,"O");rect(X,px-1,py-2,3,5,"C");P(px,py-1,"R")}else{rect(X,px-1,py-3,3,7,"O");rect(X,px,py-2,1,5,"C")}})}
function shake(l){if(!SET.shake||reduce)return;stage.classList.remove("sh1","sh2","sh3");void stage.offsetWidth;stage.classList.add("sh"+l)}
function flash(col,a=.35){if(!SET.flash)return;const f=$("fx");f.style.background=col;f.style.setProperty("--a",a);f.classList.remove("go");void f.offsetWidth;f.classList.add("go")}
function vig(){if(!SET.flash)return;const v=$("vig");v.classList.remove("go");void v.offsetWidth;v.classList.add("go")}
function buzz(p){try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}
function jig(j){const b=document.querySelector(`.jk[data-j="${j}"]`);if(b){b.classList.remove("jig");void b.offsetWidth;b.classList.add("jig")}}
let centreQ=Promise.resolve();
const tallyClear=()=>new Promise(r=>{const ck=()=>$("tally").hidden?r():setTimeout(ck,80);ck()});
function centre(fn,ms){centreQ=centreQ.then(tallyClear).then(()=>{stage.classList.add("stamping");fn();return new Promise(r=>setTimeout(()=>{stage.classList.remove("stamping");r()},skipping?ms*.35:SET.fast?ms*.6:ms))});return centreQ}
function stamp(txt,col,kind=""){return centre(()=>stampNow(txt,col,kind),kind?1450:1100)}
function stampNow(txt,col,kind=""){const s=document.createElement("div");s.className="stamp"+(kind?" st-"+kind:"");s.setAttribute("aria-hidden","true");
  s.innerHTML=kind==="bust"?`<span class="sl">${txt}</span><span class="sl b">${txt}</span>`:txt;s.style.color=col;s.style.top=(scene.offsetTop+scene.offsetHeight*.42)+"px";stage.appendChild(s);setTimeout(()=>s.remove(),kind?1500:1150)}
function bigResult(kind){if(kind==="win"&&!reduce)setTimeout(()=>fireworks(.6,.42,["#f2c45a","#fff0b8","#e0507a","#e4ddf2"],38,.8),140);if(kind==="bust"){stamp("BUST","#e0507a","bust");tone(220,.5,"sawtooth",-180,.06)}
  else if(kind==="win"){stamp("WIN","#f2c45a","win");flash("#f2c45a",.2);sfx.chord()}
  else if(kind==="defeat"){stamp("LOST","#f3ead6","defeat");const st=stage;st.classList.remove("dim");void st.offsetWidth;st.classList.add("dim");tone(196,.9,"triangle",-90,.05)}}
function addDread(n,why){if(n>0&&!S.fight&&!S.asc)n=Math.round(n*.6);const before=S.dread||0;S.dread=Math.max(0,Math.min(100,before+n));const dd=Math.round(S.dread-before);if(dd)dreadFloat(dd);
  if(n>0)setTimeout(()=>coach("dread","#gauge","Dread rises when you push your luck, bust or lose. When it fills, The House takes your strings and plays a hand to bust you. Wins and exact 21s calm it."),900);
  if(before<75&&S.dread>=75){tone(70,1,"sine",-10,.07);vig();floater("The strings draw closer","hero","#e0507a")}
  if(before<100&&S.dread>=100&&!S.puppet){S.puppet=true;setTimeout(()=>{tone(55,1.4,"sawtooth",-15,.07);floater("Your strings tighten","mid","#f28aa6");render()},1100)}}
async function dreadFloat(n){const g=$("gauge");if(!g||!g.offsetParent)return;const r=g.getBoundingClientRect(),sr=stage.getBoundingClientRect(),f=document.createElement("div");f.className="float dfl";f.textContent=(n>0?"+":"")+n+" dread";f.style.color=n>0?"#f28aa6":"#b4e3c8";f.style.left=(r.left-sr.left+r.width/2)+"px";f.style.top=(r.top-sr.top-8)+"px";stage.appendChild(f);setTimeout(()=>f.remove(),1150);g.classList.remove("bump");void g.offsetWidth;g.classList.add("bump")}
async function puppetPlay(){S.phase="puppet";S.puppets=(S.puppets||0)+1;render();S.puppetHand=true;stamp("PUPPETED","#ffd7e3","puppet");shake(2);log("The strings pull taut… <span class=\"skiphint\">Tap or Space to skip</span>");
  await wait(1300);while(pTotal()<21){const c=drawP();if(!c)break;S.hand.push(c);shake(1);tone(150,.08,"square",-60,.05);render("draw");if(!skipping)await drawAnim;await wait(380)}
  S.dread=35;S.slack=true;tone(330,.4,"sine",80,.04);if(pTotal()>21){await bustFx();return resolve()}S.phase="player";stand()}
function maskSlip(){const e=S.enemy;if(e.key!=="house"||e.revealed||e.hp<=0||e.hp>e.max/2)return;e.revealed=true;e.atk+=2;applyDecay();
  setTimeout(()=>{flash("#e0507a",.5);shake(3);stamp("THE MASK SLIPS","#e0507a");tone(70,1.2,"sawtooth",-20,.08);buzz([80,60,200]);log("<b>The House's mask slips.</b> Something underneath is grinning. It now hits for "+e.atk+".")},420)}
function dmgEnemy(n,col){S.enemy.hp=Math.max(0,S.enemy.hp-n);maskSlip();const stop=reduce?0:Math.min(160,40+n/3);frozenUntil=performance.now()+stop;sfx.hit();
  setTimeout(()=>{hitFx.en=220;knock=Math.min(14,4+n/20);burst(ecxLast,108,Math.min(24,6+n/8),col==="gold"?["G","y","g"]:["C","y","R","B"],1.2+Math.min(1.5,n/120));punch(1.02+Math.min(.04,n/4000));floater("-"+n,"en",col==="gold"?"#f2c45a":"#f3ead6");shake(n>=150?3:n>=60?2:1)},stop)}
const PILE=[],PCOL=[["R","r","C"],["L","S","C"],["H","F","C"],["G","g","V"]];let pileSeed=0;
function drawPile(t){if(!S.cards||!S.cards.length)return;const want=Math.min(30,Math.ceil((S.gold||0)/3));
  while(PILE.length>want)PILE.pop();
  while(PILE.length<want){const i=PILE.length,first=!pileSeed;PILE.push({c:PCOL[(i*7+3)%4][0]==="G"&&i%5?PCOL[i%3]:PCOL[(i*7+3)%4],land:first?0:t+(PILE.length-(PILE.lastLen||0))*70+380,from:first?null:[ecxLast-20+Math.random()*16,70+Math.random()*16]})}
  pileSeed=1;PILE.lastLen=PILE.length;
  PILE.forEach((p,i)=>{const col=Math.floor(i/8),row=i%8,x=58+col*9+(col%2?0:1),y=131-row*3-(col===1?1:0);
    if(p.land&&t<p.land){const st=p.land-380,k=Math.max(0,(t-st)/380);if(k<=0||!p.from)return;const e=1-Math.pow(1-k,2),px=p.from[0]+(x-p.from[0])*e,py=p.from[1]+(y-p.from[1])*k-Math.sin(k*Math.PI)*34;
      rect(sx,Math.round(px)-3,Math.round(py)-1,7,3,"O");rect(sx,Math.round(px)-2,Math.round(py),5,1,p.c[0]);return}
    if(p.land&&!p.clink){p.clink=1;if(!reduce)tone(2600+row*120,.035,"triangle",-300,.025)}
    rect(sx,x-3,y-1,8,4,"O");rect(sx,x-2,y,6,2,p.c[1]);rect(sx,x-2,y,6,1,p.c[0]);rect(sx,x,y,1,1,p.c[2]);rect(sx,x+2,y+1,1,1,p.c[2])})}
function shatterCard(c){if(!c.isConnected)return;const r=c.getBoundingClientRect(),sr=stage.getBoundingClientRect();
  const halves=[["polygon(0 0,58% 0,44% 46%,62% 100%,0 100%)",-1],["polygon(58% 0,100% 0,100% 100%,62% 100%,44% 46%)",1]];
  halves.forEach(([cp,dir])=>{const h=document.createElement("canvas");h.width=c.width;h.height=c.height;h.getContext("2d").drawImage(c,0,0);h.className="shard";
    Object.assign(h.style,{left:(r.left-sr.left)+"px",top:(r.top-sr.top)+"px",width:r.width+"px",height:r.height+"px",clipPath:cp});stage.appendChild(h);
    h.animate([{transform:"translate(0,0) rotate(0)",filter:"brightness(1.8)"},{transform:`translate(${dir*10}px,-10px) rotate(${dir*6}deg)`,filter:"brightness(1.2)",offset:.2},{transform:`translate(${dir*46}px,${r.height*.9}px) rotate(${dir*38}deg)`,opacity:0,filter:"grayscale(1)"}],{duration:760,easing:"cubic-bezier(.4,0,.8,.6)"}).finished.then(()=>h.remove())});
  c.style.visibility="hidden";sparks(r.left+r.width*.5,r.top+r.height*.45,"#ff6b8a",14);sparks(r.left+r.width*.5,r.top+r.height*.45,"#f3ead6",8);tone(1900,.05,"square",-1500,.05);setTimeout(()=>tone(700,.12,"sawtooth",-500,.04),50)}
const pMoodTotal=()=>S.hand&&S.hand.length&&["player","dealer"].includes(S.phase)&&!S.puppetHand?pTotal():0;
function puppetMood(t){if(atk||reduce||!S.enemy||S.enemy.hp<=0)return 0;
  if(S.ebustUntil&&t<S.ebustUntil){const k=1-(S.ebustUntil-t)/1400;return Math.sin(t/16)*6*(1-k)-5*Math.sin(k*Math.PI)}  // flails when it busts
  const p=pMoodTotal();if(!p||p>21)return 0;
  if(p===21)return -5+Math.sin(t/13)*3.5+(Math.random()-.5)*2.5;   // pure dismay: recoils, violent shake
  if(p>=19)return Math.sin(t/21)*2.4;                               // shakes hard
  if(p===18)return Math.sin(t/38)*1.1;                              // starts to tremble
  if(p>=15&&S.phase==="player")return 3+Math.sin(t/260)*1.2;        // leans in, hungry for a bust
  return 0}
function puppetY(t){if(reduce||!S.enemy||S.enemy.hp<=0)return 0;
  if(S.ebustUntil&&t<S.ebustUntil){const k=1-(S.ebustUntil-t)/1400;return Math.round(Math.sin(k*Math.PI)*7+Math.sin(t/30)*1.5*(1-k))}  // strings go slack, it sags
  const p=pMoodTotal();return p===21?Math.round(Math.sin(t/17)*1.5):p>=19?Math.round(Math.sin(t/29)):0}
function enemyBustFx(){S.ebustUntil=performance.now()+1400;floater("BUST!","en","#e0507a");tone(320,.45,"sawtooth",-260,.05);setTimeout(()=>tone(160,.4,"square",-90,.045),180);setTimeout(()=>tone(90,.5,"triangle",-30,.05),380);
  burst(ecxLast,100,16,["R","C","c","G"],1.1,.05);shake(2)}
function drawMood(t){if(!ebox||reduce||!S.enemy||S.enemy.hp<=0)return;const bust=S.ebustUntil&&t<S.ebustUntil,dis=!bust&&pMoodTotal()===21;if(!bust&&!dis)return;
  const hx=ebox.x+ebox.w/2,hy=ebox.y+puppetY(t),fl=((t/80)|0)%2;
  [[-14,"R"],[-8,"Q"]].forEach(([ox,c],i)=>{const x0=Math.round(ebox.x+ox+(fl^i?1:-1)),y0=Math.round(hy+6+i*3+((fl^i)?0:-2));rect(sx,x0-1,y0-1,4,11,"O");rect(sx,x0,y0,2,6,c);rect(sx,x0,y0+7,2,2,c)});
  if(bust){const k=1-(S.ebustUntil-t)/1400;for(let i=0;i<3;i++){const a=t/160+i*2.1,r=10+k*6;rect(sx,Math.round(hx+Math.cos(a)*r),Math.round(hy+6+Math.sin(a)*r*.4),2,2,i%2?"G":"y")}}}
let hbNext=0;setInterval(()=>{const now=performance.now(),p=S.hand&&S.hand.length?pTotal():0,on=S.phase==="player"&&!S.puppetHand&&scr.hidden&&(p===19||p===20);stage.classList.toggle("heartbeat",!!on&&!reduce);stage.classList.toggle("hb20",on&&p===20);
  if(musicEl&&!muted)musicEl.volume=on?SET.musVol*.4:SET.musVol;if(!on||now<hbNext)return;hbNext=now+(p===20?720:940);
  tone(52,.14,"sine",-8,.12);setTimeout(()=>tone(46,.12,"sine",-8,.09),170);
  if(!reduce)[$("pCards"),document.querySelector(".handzone>.who")].forEach(el=>el&&el.animate([{transform:"scale(1)"},{transform:"scale(1.035)",offset:.15},{transform:"scale(1)",offset:.32},{transform:"scale(1.02)",offset:.45},{transform:"scale(1)"}],{duration:520}))},60);
function natural(){if(S.phase!=="player")return;jackpotUntil=performance.now()+1800;stamp("BLACKJACK","#f2c45a","win");flash("#f2c45a",.3);shake(2);coinFly(12);
  for(let i=0;i<5;i++)setTimeout(()=>burst(60+Math.random()*200,20,12,["G","y","V"],1.1,.12),i*160);[784,988,1175,1568].forEach((f,i)=>setTimeout(()=>tone(f,.1,"square",0,.04),i*80));log("<b>Natural blackjack!</b> The machines go wild.")}
function deathFx(){if(S.enemy&&!S.enemy.dying)setTimeout(fightWonFx,380);const e=S.enemy,r=SP[e.sp],cx=304-r[0].length,cy=132-r.length;e.dying=performance.now()+1000;frozenUntil=performance.now()+(reduce?0:180);
  [95,190,285].forEach((d,i)=>setTimeout(()=>{tone(1900-i*250,.07,"triangle",-1200,.06);if(!reduce)shake(1)},d));
  setTimeout(()=>{burst(cx,cy+16,e.boss?80:44);flash("#fff0b8",.25);shake(2);sfx.chord();coinFly(8);if(!e.boss)stamp("STRINGS CUT","#f2c45a","win")},320);
  if(!e.boss)setTimeout(()=>{floater(`+10 gold · +${Math.min(8,S.maxHp-S.hp)} HP`,"mid","#f2c45a");const g=$("gold");if(g){g.classList.remove("bump");void g.offsetWidth;g.classList.add("bump")}},1350)}
function coinFly(n){const st=stage.getBoundingClientRect(),gd=$("gold").getBoundingClientRect(),x0=st.left+st.width*.9,y0=st.top+st.height*.6;
  for(let i=0;i<n;i++){const c=document.createElement("div");c.className="coin";c.innerHTML=CHIP;c.style.left=x0+"px";c.style.top=y0+"px";document.body.appendChild(c);
    setTimeout(()=>{c.style.transform=`translate(${gd.left-x0}px,${gd.top-y0}px) scale(.6)`;c.style.opacity=".5"},30+i*70);
    setTimeout(()=>{c.remove();sfx.coin();popEl($("gold"))},640+i*70)}}
function dmgHero(n){if(S.god){floater("0","hero","#b4a8d8");return}S.hp=Math.max(0,S.hp-n);hitFx.hero=220;burst(32,104,8+Math.min(12,n),["R","W","c"],1.1);punch(1.025);floater("-"+n,"hero","#e0507a");sfx.hit();shake(n>=10?3:2);vig();buzz(60)}
function heal(n){if(n<=0)return;S.hp=Math.min(S.maxHp,S.hp+n);floater("+"+n,"hero","#7fd3b5")}

async function resolve(){if(S.handA){const A=S.handA,B=S.hand;S.handA=null;S.hand=A;S.splitTag="Hand 1: ";await resolveOne();if(S.hp<=0||S.enemy.hp<=0){S.splitTag="";return}
    await wait(skipping?150:1100);S.hand=B;S.crack=pTotal(B)>21;S.splitTag="Hand 2: ";S.heroPose=null;await resolveOne();S.splitTag="";return}return resolveOne()}
async function resolveOne(){
  const e=S.enemy,p=pTotal(),cnt=s=>S.hand.filter(c=>c.s===s).length,ups=u=>S.hand.filter(c=>c.up===u);
  let d=total(S.dHand,e.limit);
  if(p<=21&&e.sleeve&&e.hp>0&&(d>e.limit||p>d)){let best=null;
    S.dHand.forEach((c,i)=>{const h2=S.dHand.map((x,j)=>j===i?{r:"A",s:x.s}:x),d2=total(h2,e.limit);if(d2<=e.limit&&d2>=p&&(!best||d2>best.d))best={d:d2,h:h2}});
    if(best){e.sleeve=false;S.dHand=best.h;d=best.d;S.reveal=true;render(true);floater("Ace up the sleeve!","en","#f2c45a");sfx.crack();shake(1);await wait(750)}}
  S.phase="done";S.reveal=true;
  let msg="";const slack=S.slack?"The strings go slack. ":"";S.slack=false;
  if(p>21){
    S.busts=(S.busts||0)+1;S.heroPose="bust";S.poseT0=performance.now();if(e.key==="house")houseLaugh();let dmg=enemyAtk()+(p-21);if(S.hero==="witch")dmg=Math.ceil(dmg/2);dmg+=S.bet||0;sfx.bust();addDread(25);
    if(has("tower")){jig("tower");dmgEnemy(dmg,"gold");msg=`<b>Bust on ${p}</b>, but The Tower falls on ${e.n} for <b>${dmg}</b>.`}
    else{dmgHero(dmg);msg=`<b>Bust on ${p}!</b> You take <b>${dmg}</b> (${enemyAtk()} hit + ${p-21} over${S.bet?` + ${S.bet} staked`:""}${S.hero==="witch"?", halved by the Moon":""}).`;coach("bust","#risk","Busting hurts: you take the enemy's hit plus every point you went over 21. Keep an eye on the bust risk.")}
  }else{
    const burn=cnt("wand")*4,dBust=d>e.limit,win=dBust||p>d,tie=p===d&&!dBust;
    if(win){
      if(dBust){enemyBustFx();await wait(900)}
      const sc=score(S.hand);S.phase="scoring";addDread(p===21?-25:-12);render();
      await runTally(sc,burn);endTally();bigResult("win");S.heroPose="win";S.poseT0=performance.now();S.poseUntil=S.poseT0+1700;S.fanSpark=0;S.fanHit=0;S.landed1=S.landed2=0;burst(32,70,26,["R","G","C","y","L"],1.4,.08);await wait(300);S.phase="done";if(sc.sun)S.sunUsed=true;
      const dmg=sc.total;
      await attack("hero");dmgEnemy(dmg+burn);sfx.win();
      if(e.key==="rake"&&e.hp>0){const cand=S.hand.filter(c=>c.s!=="blight");if(cand.length){const hi=cand.reduce((a,c)=>val(c)>=val(a)?c:a);S.raked.add(hi.id);setTimeout(()=>floater("Raked","en","#c9b9d8"),500);msg+=`The rake drags your ${cardName(hi)} off the table for the rest of the fight. `}}coach("score","#proj","Damage is chips × mult, paid out on the reels. Your total gives the chips; patterns like pairs, flushes, runs and exact 21 add mult. This line previews what your hand would hit for.");
      const cups=cnt("cup")*((has("empress")?4:2)+(S.hero==="witch"?1:0));heal(cups);if(cups&&has("empress"))jig("empress");
      const coins=2+cnt("coin")*3+ups("gilded").length*3;S.gold+=coins;setTimeout(sfx.coin,200);
      msg+=dBust?`${e.n} busts on ${d}! You hit for <b>${dmg+burn}</b>.`:`<b>${p}</b> beats ${d}. You hit for <b>${dmg+burn}</b>.`;
      if(cups)msg+=` Hearts heal ${cups}.`;msg+=` +${coins} gold.`;
      const broke=ups("glass").filter(()=>Math.random()<.25);
      if(broke.length){S.cards=S.cards.filter(c=>!broke.includes(c));S.hand=S.hand.filter(c=>!broke.includes(c));setTimeout(()=>{sfx.glass();floater("Shattered","mid","#e4ddf2")},350);msg+=` ${broke.length} glass card${broke.length>1?"s":""} shattered.`}
    }else if(tie&&!e.ties){if(burn)dmgEnemy(burn,"gold");msg=`Push on ${p}.`+(burn?` Clubs burn for ${burn}.`:"")}
    else{if(burn)dmgEnemy(burn,"gold");if(!tie&&d<=e.limit)S.shortLosses=(S.shortLosses||0)+1;addDread(tie?4:12);await attack("en");dmgHero(enemyAtk()+(S.bet||0));bigResult("defeat");if(S.bet)msg+=`Your blood bet of ${S.bet} HP is lost. `;
      msg+=(tie?`Tie on ${p}, and the House wins ties.`:d>21?`${e.n} holds ${d}, under its limit of ${e.limit}. You take <b>${enemyAtk()}</b>.`:`${d} beats your ${p}. You take <b>${enemyAtk()}</b>.`)+(burn?` Clubs burn for ${burn}.`:"")}
    if(p===21&&e.limit>21&&e.hp>0){e.limit--;e.stand--;setTimeout(()=>{sfx.crack();floater("Ceiling cracked","mid","#f2c45a")},250);msg+=` <b>Ceiling cracked:</b> it now busts over ${e.limit}.`}
  }
  const lost=p>21||!(d>e.limit||p>d)&&!(p===d&&!e.ties&&d<=e.limit);
  if(lost&&S.fight>=1&&e.hp>0&&S.hp>0&&S.cards.filter(c=>c.s==="blight").length<4&&Math.random()<.4){const k=pickOne(Object.keys(BLIGHT)),cc=newCard(k,"blight");S.cards.push(cc);S.disc.push(cc);setTimeout(()=>{floater("Cursed!","hero","#e0507a");tone(90,.6,"sawtooth",-30,.06)},500);msg+=` ${e.n} slips a curse into your deck: <b>${BLIGHT[k].n}</b>, ${BLIGHT[k].d}.`;setTimeout(()=>coach("curse","#deckBtn","A curse card joined your deck. Curses stay until you cleanse them at the Cashier's Cage."),1200)}
  if(e.key==="slime"&&e.hp>0&&S.hp>0&&S.hand.length&&p<=21){S.stick=pickOne(S.hand);msg+=` The Chip Stack glues your <b>${S.stick.r} of ${SUITNAME[S.stick.s]}</b> into your next hand.`}
  if(S.phase==='scoring')S.phase='done';skipping=false;log((S.splitTag||"")+slack+msg);if(p===21&&(S.nerve||0)<NERVEMAX){S.nerve++;setTimeout(()=>floater("+1 Nerve","hero","#f2c45a"),400)}if(slack)stamp("STRINGS LOOSEN","#f3ead6","loose");render();
  if(S.hp<=0)return setTimeout(gameOver,900);
  if(e.hp<=0){S.won++;deathFx();return setTimeout(victory,2500)}
}
function victory(){
  S.gold+=10;S.hp=Math.min(S.maxHp,S.hp+8);S.disc.push(...S.hand.filter(c=>!c.dev));S.hand=[];
  if(S.duel){S.phase="idle";duelWin();return}
  if(S.enemy.boss){S.phase="idle";showWin();return}
  if(S.enemy.mini)showReward();else advance();
}
const PATH=["f","shop","f","read","f","slot","shop","f","shop","f"];
function advance(){if(S.node>=PATH.length-1){showWin();return}S.node++;const t=PATH[S.node];if(t==="shop")openShop();else if(t==="read")showReading();else if(t==="slot")showSlots();else{S.fight++;startFight()}}
function nextLabel(){const t=PATH[S.node+1];return t==="read"?"The Fortune Machine":t==="slot"?"The Slot":t==="shop"?"The Cashier's Cage":S.route[S.fight+1]?FOES[S.route[S.fight+1]].n:"The way out"}
let trailKey="",peekT=0;
function peekStop(t){$("floor").textContent=t;clearTimeout(peekT);peekT=setTimeout(()=>{trailKey="";renderTrail()},2600)}
function renderTrail(){const key=S.node+"|"+(S.route||[]).join()+"|"+S.asc;if(key===trailKey)return;trailKey=key;
  const tr=$("trail");tr.innerHTML="";let fi=0;
  if(S.duel){$("floor").textContent="The second seat";return}
  PATH.forEach((t,i)=>{const n=document.createElement("span");n.className="node"+(i<S.node?" done":i===S.node?" now":"");let cv,label;
    if(t==="f"){const k=(S.route||[])[fi]||"slime";cv=spriteCanvas(FOES[k].sp);label=(FLOORS[fi].boss?"Boss: ":FLOORS[fi].mini?"Mini-boss: ":"")+FOES[k].n;if(FLOORS[fi].boss||FLOORS[fi].mini)n.classList.add("big");fi++}
    else{cv=mk(9,9);if(t==="slot"){glyph(cv.getContext("2d"),GL[7],3,2,"R");label="The Slot"}else{glyph(cv.getContext("2d"),t==="shop"?GL.coin:EMB.moon,t==="shop"?2:0,t==="shop"?2:0,"G");label=t==="shop"?"Cashier's Cage":"Fortune Machine"}n.classList.add("room")}
    n.appendChild(cv);n.title=label;n.tabIndex=0;n.onclick=n.onkeydown=ev=>{if(ev.type==="keydown"&&ev.key!=="Enter")return;if(DEV){devJump(i);return}peekStop(label+(i===S.node?" (here)":i<S.node?" (cleared)":""))};n.setAttribute("role","img");n.setAttribute("aria-label",label+(i===S.node?", you are here":i<S.node?", cleared":""));tr.appendChild(n);
    if(i<PATH.length-1){const l=document.createElement("span");l.className="link"+(i<S.node?" done":"");tr.appendChild(l)}});
  const left=PATH.slice(S.node+1).filter(t=>t==="f").length;
  $("floor").textContent=`Floor ${S.fight+1} of ${FLOORS.length}`+(S.asc?` · Ante ${S.asc+1}`:"")+(left?` · Boss in ${left}`:" · Boss fight");
}
const FORTUNES=[
 {n:"The Hermit",t:"common",j:"moon",d:"+6 max HP, and heal 6.",f:()=>{S.maxHp+=6;S.hp+=6}},
 {n:"Wheel of Fortune",t:"common",j:"wheel",d:"+20 gold.",f:()=>{S.gold+=20}},
 {n:"Temperance",t:"common",j:"star",d:"A random card gets a random upgrade.",f:()=>{const c=pickOne(S.cards.filter(c=>!c.up&&c.s!=="blight"));if(c)c.up=pickOne(Object.keys(UPG))}},
 {n:"The Devil",t:"common",j:"hanged",d:"A Glass King of Spades joins your deck, but you lose 10 gold.",f:()=>{S.cards.push(newCard("K","sword","glass"));S.gold=Math.max(0,S.gold-10)}},
 {n:"Death",t:"rare",j:"tower",d:"Your two lowest cards leave your deck.",f:()=>{const lo=[...S.cards].sort((a,b)=>(a.r==="A"?1:val(a))-(b.r==="A"?1:val(b))).slice(0,S.cards.length>9?2:0);S.cards=S.cards.filter(c=>!lo.includes(c))}},
 {n:"Judgement",t:"rare",j:"sun",d:"Gain a random joker, but lose 6 HP.",f:()=>{const free=Object.keys(JOKERS).filter(j=>!S.jokers.includes(j));if(free.length&&S.jokers.length<5)S.jokers.push(pickOne(free));S.hp=Math.max(1,S.hp-6)}},
 {n:"The Lovers",t:"rare",j:"lovers",d:"Two random cards get a random upgrade, and +10 gold.",f:()=>{shuffle(S.cards.filter(c=>!c.up&&c.s!=="blight")).slice(0,2).forEach(c=>c.up=pickOne(Object.keys(UPG)));S.gold+=10}},
 {n:"The Star",t:"legend",j:"star",d:"A free joker, and heal to full.",f:()=>{const free=Object.keys(JOKERS).filter(j=>!S.jokers.includes(j));if(free.length&&S.jokers.length<5)S.jokers.push(pickOne(free));S.hp=S.maxHp}},
 {n:"The World",t:"legend",j:"sun",d:"+10 max HP, heal 10, and +30 gold.",f:()=>{S.maxHp+=10;S.hp=Math.min(S.maxHp,S.hp+10);S.gold+=30}},
 {n:"The Fool",t:"legend",j:"fool",d:"Three random cards get upgrades, and every curse leaves your deck.",f:()=>{S.cards=S.cards.filter(c=>c.s!=="blight");shuffle(S.cards.filter(c=>!c.up)).slice(0,3).forEach(c=>c.up=pickOne(Object.keys(UPG)))}}];
function showReading(){music("read");
  const three=fortuneDraw();revealing=false;
  show(`<h2>The Fortune Machine</h2><div id="mach"></div><p>The machine wheezes awake. Something behind the glass smiles and pushes three cards out of the slot, face down. Take one. It might help. It might not.</p><div class="picks eject" id="picks"></div>`);
  {const m=machineArt();npcAnim(m,machineArt);m.className="machine";m.setAttribute("role","img");m.setAttribute("aria-label","A brass fortune machine with The House behind the glass");$("mach").replaceWith(m)}
  three.forEach(f=>{const b=pickBtn(cardCanvas({down:true}),"jc","?","Turn it over",()=>fortuneReveal(f,b));$("picks").appendChild(b)});
  scr.querySelector(".panel").appendChild(textBtn("Walk past",advance,"btn alt leave"));scr.querySelector(".pick")?.focus();
}

/* ---------- render ---------- */
function log(h){$("log").innerHTML=h?`<span>${h}</span>`:""}
let drawAnim=Promise.resolve();
function cardsInto(el,list,animateLast,gone,fancy){el.innerHTML="";list.forEach((cd,i)=>{const c=cardCanvas(cd);c.__cd=cd;c.setAttribute("role","img");
  c.setAttribute("aria-label",cardName(cd));const last=animateLast&&i===list.length-1;
  if(last&&fancy&&!reduce&&c.animate){el.appendChild(c);drawAnim=flyIn(c,cd);return}
  if(last)c.classList.add(S.slowDeal?"slow":"deal");if(gone)c.classList.add("gone");el.appendChild(c)});
  if(el.id==="pCards"||el.id==="dCards"){const n=el.children.length,d=el.id==="dCards";[...el.children].forEach((c,i)=>{const o=i-(n-1)/2;c.style.rotate=(o*(d?(n>3?5:8):(n>4?4:6)))+"deg";c.style.translate=`${d?(o*-.6).toFixed(2):0}cqw ${(o*o*(d?.35:.45)).toFixed(2)}cqw`;c.style.zIndex=i;if(d)c.style.transformOrigin="50% 120%"})}}
function sparks(x,y,col,n){for(let i=0;i<n;i++){const s=document.createElement("div");s.className="spark";s.style.setProperty("--c",col);s.style.left=x+"px";s.style.top=y+"px";document.body.appendChild(s);
  const a=Math.random()*Math.PI*2,d=30+Math.random()*50;s.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d-20}px) scale(.2)`,opacity:0}],{duration:450+Math.random()*250,easing:"cubic-bezier(.2,.7,.4,1)"}).finished.then(()=>s.remove())}}
async function flyIn(c,cd){
  const slow=S.slowDeal?1.8:1,face=c.getContext("2d"),faceImg=mk(24,32);faceImg.getContext("2d").drawImage(c,0,0);
  face.clearRect(0,0,24,32);face.drawImage(cardCanvas({down:true}),0,0);c.classList.add("landed");
  const from=$("deckBtn").getBoundingClientRect(),to=c.getBoundingClientRect();
  const dx=from.left+from.width/2-(to.left+to.width/2),dy=from.top-(to.top+to.height/2);
  sfxPlay("deal",.7)||tone(520,.08,"triangle",300,.03);
  try{
  await c.animate([{transform:`translate(${dx}px,${dy}px) rotate(-30deg) scale(.55)`,opacity:.6},{transform:`translate(${dx*.4}px,${dy*.4-60}px) rotate(-10deg) scale(.95)`,opacity:1,offset:.55},{transform:"translate(0,-14px) rotate(4deg) scale(1.08)"}],{duration:340*slow,easing:"cubic-bezier(.25,.8,.35,1)"}).finished;
  await c.animate([{transform:"translate(0,-14px) rotate(4deg) scaleX(1.08)"},{transform:"translate(0,-14px) rotate(2deg) scaleX(0)"}],{duration:80*slow,easing:"ease-in"}).finished;
  }catch(e){}
  face.clearRect(0,0,24,32);face.drawImage(faceImg,0,0);sfxPlay("flip",.6,1.2)||tone(900+S.hand.length*90,.05);
  const t=pTotal(),cls=cd.down?"glow-safe":t>21?"glow-hot":t>=18?"glow-warm":"glow-safe";c.classList.add(cls);
  const tt=pTotal(),k=cd.down?.1:tt>21?1:tt>=19?(tt-17)/4+.2:tt>=15?.35:.15;
  try{await c.animate([{transform:"translate(0,-14px) rotate(2deg) scaleX(0)"},{transform:`translate(0,${-10-16*k}px) rotate(-1deg) scale(1.1)`,offset:.35},{transform:`translate(0,${2+2*k}px) rotate(0) scale(${1.1+.12*k},${.92-.1*k})`,offset:.7},{transform:"translate(0,0) scale(1)"}],{duration:(200+90*k)*slow,easing:"cubic-bezier(.5,0,.6,1)"}).finished}catch(e){}
  if(k>.4&&c.parentElement&&!reduce){c.parentElement.animate([{transform:"translateY(0)"},{transform:`translateY(${3*k}px)`},{transform:"translateY(-1px)"},{transform:"translateY(0)"}],{duration:220});const r=c.getBoundingClientRect();sparks(r.left+r.width*.2,r.bottom-6,"#f3ead6",4);sparks(r.right-r.width*.2,r.bottom-6,"#f3ead6",4)}
  if(c.isConnected){const r=c.getBoundingClientRect();sparks(r.left+r.width/2,r.top+r.height*.4,cls==="glow-hot"?"#e0507a":cls==="glow-warm"?"#f2c45a":"#e4ddf2",cls==="glow-safe"?6:12)}
  sfxPlay("impact",.5,1.3)||tone(140,.07,"square",-60,.04);
  setTimeout(()=>{c.classList.remove(cls,"landed")},500);
}
let prevGold=null,prevP=null;
function render(anim){
  const e=S.enemy;
  renderTrail();
  $("gold").innerHTML=CHIP+S.gold;if(prevGold!==null&&S.gold!==prevGold)popEl($("gold"));prevGold=S.gold;
  $("deckBtn").textContent=`Deck ${S.pile.length} / ${S.cards.length}`;
  $("heroName").textContent=HEROES[S.hero].n;$("heroHp").textContent=`${S.hp} / ${S.maxHp}`;$("heroBar").style.width=$("heroGhost").style.width=(S.hp/S.maxHp*100)+"%";hpTrack("hero",S.hp,S.maxHp);
  {const fp=$("foePortrait"),key=e.revealed?"HOUSE2":e.sp;if(fp.dataset.k!==key){const r=SP[key];fp.width=r[0].length+2;fp.height=r.length+2;const fx=fp.getContext("2d");fx.clearRect(0,0,fp.width,fp.height);spr(fx,r,1,1,1,true);fp.dataset.k=key;fp.setAttribute("aria-label",e.n)}}
  drawGauge();
  $("enName").textContent=e.n;$("enRule").textContent=`${e.boss?"Boss · ":e.mini?"Mini-boss · ":"Rule · "}${e.skill}`;$("enHp").textContent=`${e.hp} / ${e.max}`;$("enBar").style.width=$("enGhost").style.width=(e.hp/e.max*100)+"%";hpTrack("en",e.hp,e.max);{const tag=e.boss?"Boss · ":e.mini?"Mini-boss · ":"",desc=e.key==="rogue"?(e.sleeve?"sleeve loaded: it can swap one card for an Ace, once":"sleeve spent"):e.d,ex=[e.key==="house"&&S.rule?`Tonight: ${S.rule.n}, ${S.rule.d}`:null,e.limit>21?`busts over ${e.limit}`:null,`hits for ${e.atk}`,e.key==="bandit"&&S.reels?`Reels: ${S.reels.map(r=>r==="7"?"7":r.toUpperCase()).join(" · ")}`:null,e.key==="widow"&&S.wheel?`The wheel says ${S.wheel.toUpperCase()}`:null].filter(Boolean);$("intent").innerHTML=`<b>${tag}${e.skill}</b><span>${desc[0].toUpperCase()+desc.slice(1)}.</span>`+ex.map(x=>`<em>${x[0].toUpperCase()+x.slice(1)}</em>`).join("")}
  {const taken=S.puppet||S.phase==="puppet";$("intent").classList.toggle("taken",taken);if(taken)$("intent").innerHTML=`<b>The House has your strings</b><span>It plays ${S.phase==="puppet"?"this":"your next"} hand to bust you.</span>`}
  const seeHole=S.reveal||S.hero==="gambler";
  cardsInto($("dCards"),S.dHand.map((c,i)=>i===1&&!seeHole?{down:true}:c),anim&&S.phase==="dealer");
  cardsInto($("pCards"),S.hand.map((c,i)=>fogged()&&i>=2&&S.phase!=="done"?{down:true}:S.crack&&i===S.hand.length-1?{...c,cracked:true}:c===S.glued?{...c,sticky:true}:c),anim&&S.phase!=="dealer",S.scattered,anim==="draw");
  $("pCards").classList.toggle("three",S.hand.length===3);$("pCards").classList.toggle("many",S.hand.length===4);$("pCards").classList.toggle("lots",S.hand.length>=5);
  $("dVal").textContent=seeHole?total(S.dHand,e.limit):"?";
  $("lim").textContent=e.limit>21?`Busts over ${e.limit}`:"";
  const hid=fogged()&&S.hand.length>2&&S.phase!=="done";const p=hid?total(S.hand.slice(0,2),21,ruleOpt()):pTotal();$("pVal").innerHTML=hid?`${p}+?<small> / 21</small>`:`${p}<small> / 21</small>`;const pv=$("pVal");pv.className="v"+(p>21?" over":p===21?" hit21":p>=18?" hot"+(S.phase==="player"?" beat":""):p>=15?" warm":"");if(prevP!==null&&p!==prevP&&!pv.classList.contains("beat"))popEl(pv);prevP=p;
  const play=S.phase==="player";
  {const vs=$("vs");let t="",c="";if(S.dHand.length&&!hid&&p<=21&&S.phase!=="idle"){const dv=seeHole?total(S.dHand,e.limit):null;
    if(dv===null)t=`vs ${S.dHand[0].r} + ?`;else if(dv>e.limit){t=`vs ${dv} · it busts`;c="ahead"}else if(p>dv){t=`vs ${dv} · ahead by ${p-dv}`;c="ahead"}else if(p<dv){t=`vs ${dv} · behind by ${dv-p}`;c="behind"}else t=`vs ${dv} · level`+(e.ties?", House wins ties":"")}
    vs.textContent=t;vs.className="vs "+c}
  const bb=$("betBtn");bb.disabled=!(play&&!S.hitThisHand&&S.hand.length===2&&pTotal()<21);bb.innerHTML=`<span class="key">B</span><span class="btxt"><span class="long">Blood bet</span><span class="short">Bet</span>: ${S.bet?S.bet+" HP":play&&S.hitThisHand?"locked":"none"}</span>`;bb.classList.toggle("on",!!S.bet);
  const soft=!hid&&p<21&&S.hand.length&&p!==withFool(total(S.hand,21,{...ruleOpt(),low:true}));
  const r=play&&!hid?bustRisk():0;$("risk").textContent=play&&hid?"Bust risk: hidden by fog":play&&p<21?`${soft?`Soft ${p} · `:""}Bust risk ${Math.round(r*100)}%`:"";$("risk").className="risk"+(r>.5?" hot":"");
  const sc=!hid&&S.hand.length&&p<=21?score(S.hand):null;{const ok=sc&&S.phase!=="scoring"&&S.phase!=="done"&&S.phase!=="busting",tags=ok&&sc.steps?sc.steps.filter(x=>x.add||x.times).map(x=>x.label).slice(0,2).join(" · "):"";$("proj").textContent=ok?`Win pays ${sc.total} (${sc.chips} × ${sc.mult})`+(tags?` · ${tags}`:""):""}
  $("hitBtn").disabled=!play||p>=21;$("standBtn").disabled=!play;
  {const nv=S.nerve??3;$("nerve").innerHTML=`Nerve ${Array.from({length:NERVEMAX},(_,i)=>`<i class="${i<nv?"on":""}"></i>`).join("")}`;$("nerve").setAttribute("aria-label",`Nerve ${nv} of ${NERVEMAX}`);
    $("dblBtn").disabled=!canAct("double");$("splBtn").disabled=!canAct("split");$("yldBtn").disabled=!canAct("yield");
    $("acts").hidden=!$("nextBtn").hidden&&S.phase==="done"||S.phase==="done";
    const ex=S.splitQ?"Hand 1 of 2 · ":S.handA?`Hand 2 of 2 · hand 1 ${pTotal(S.handA)>21?"bust":"on "+pTotal(S.handA)} · `:"";if(ex&&$("risk").textContent)$("risk").textContent=ex+$("risk").textContent;else if(ex)$("risk").textContent=ex}
  {const pup=S.phase==="puppet"||S.puppetHand,hb=$("hitBtn"),sb=$("standBtn"),hh=pup?'<span class="key ghost"></span><span class="pupl">STRINGS TAKEN</span>':'<span class="key">H</span>HIT',sh=pup?'<span class="key ghost"></span><span class="pupl">HOUSE PLAYS</span>':'<span class="key">S</span>STAND';if(hb.innerHTML!==hh)hb.innerHTML=hh;if(sb.innerHTML!==sh)sb.innerHTML=sh}
  $("wheelBtn").hidden=!has("wheel");$("wheelBtn").disabled=!(play&&!S.wheelUsed&&S.hand.length>2);
  $("nextBtn").hidden=S.phase!=="done"||S.hp<=0||e.hp<=0;
  {const nx=!$("nextBtn").hidden;$("hitBtn").hidden=$("standBtn").hidden=bb.hidden=nx}
  const pk=$("peek");pk.hidden=!has("moon");
  if(has("moon")){pk.querySelector("canvas")?.remove();if(S.pile.length){const c=cardCanvas(S.pile[S.pile.length-1]);c.setAttribute("role","img");c.setAttribute("aria-label","Next card: "+cardName(S.pile[S.pile.length-1]));pk.appendChild(c)}}
  const jw=$("jokers");jw.innerHTML="";
  S.jokers.forEach(j=>{const b=document.createElement("button");b.type="button";b.className="jk";b.dataset.j=j;b.setAttribute("aria-label",JOKERS[j].n+": "+JOKERS[j].d);
    b.onclick=()=>{const o=b.classList.contains("open");document.querySelectorAll(".jk.open").forEach(x=>x.classList.remove("open"));b.classList.toggle("open",!o)};b.appendChild(cardCanvas({joker:j}));const t=document.createElement("span");t.className="tip";t.innerHTML=`<b>${JOKERS[j].n}</b><br>${JOKERS[j].d}`;b.appendChild(t);jw.appendChild(b)});
  drawScene();
}

/* ---------- screens ---------- */
const scr=$("screen");
function show(html){scr.innerHTML=`<div class="panel">${html}</div>`;scr.hidden=false;scr.scrollTop=0;stage.classList.add("ovl");requestAnimationFrame(badges)}
const choices=()=>[...scr.querySelectorAll(".pick,.offer")].filter(b=>b.offsetParent);
function badges(){scr.querySelectorAll(".hk").forEach(k=>k.remove());choices().filter(b=>!b.closest(".nobadge")).slice(0,9).forEach((b,i)=>b.insertAdjacentHTML("afterbegin",`<span class="hk" aria-hidden="true">${i+1}</span>`))}
function escBtn(label,fn,cls){const b=textBtn(label,fn,cls);b.dataset.esc="1";return b}
function escAction(){const c=document.querySelector(".coach .btn");if(c){c.click();return true}const b=scr.hidden?null:scr.querySelector("[data-esc]");if(b){b.click();return true}return false}
function hideScreen(){scr.hidden=true;scr.innerHTML="";stage.classList.remove("ovl")}
function pickBtn(canvas,cls,title,desc,fn){const b=document.createElement("button");b.type="button";b.className="pick";canvas.className=cls;b.appendChild(canvas);
  b.insertAdjacentHTML("beforeend",`<b>${title}</b><span>${desc}</span>`);b.onclick=fn;return b}
function textBtn(label,fn,cls="btn leave"){const b=document.createElement("button");b.type="button";b.className=cls;b.textContent=label;b.onclick=fn;return b}
const sortCards=a=>[...a].sort((x,y)=>SUITS.indexOf(x.s)-SUITS.indexOf(y.s)||RANKS.indexOf(x.r)-RANKS.indexOf(y.r));

function showTitle(){music("menu");
  show(`<div class="titlerow"><span id="tmask"></span><h1 class="neon" aria-label="Bust">B<span class="fl">U</span>ST</h1></div><p>${BEAT.one?"You wake at the card table again. The House let you walk out, and here you are. There are two seats now. One of them is cracked.":"You wake at a card table in a casino that shouldn\'t exist. The House pulls every string here. Beat its puppets at blackjack, floor by floor, and maybe it lets you leave."}</p><div class="picks one" id="picks"></div>
  <p class="howto">Get closer to 21 than the puppet. Win the hand and you hit it; bust or lose and it hits you. Every puppet bends one rule, so read the marquee first.<span class="kbhint"><br><b>H</b> hit · <b>S</b> stand · <b>B</b> blood bet · <b>Space</b> next hand · <b>R</b> rules</span></p><div id="titleRules"></div>
  ${best?`<span class="k">Best: ${best} enemies broken</span>`:""}<span class="sample">v0.1 · casino in limbo · numbers are first-pass and will change</span>`);
  {const m=maskArt();m.className="titlemask";m.id="tmaskCv";m.setAttribute("role","img");m.setAttribute("aria-label","The House's porcelain mask");$("tmask").replaceWith(m)}
  const p=$("picks"),h=HEROES.gambler,hc=skelCanvas();hc.id="tHeroCv";p.classList.add("nobadge","hero1");{const pb=pickBtn(hc,"gun","Take a seat: "+h.n,h.d,()=>newRun("gambler",false));pb.insertAdjacentHTML("beforeend",`<em class="cta">Deal me in <span aria-hidden="true">→</span></em>`);p.appendChild(pb);setTimeout(()=>pb.focus({preventScroll:true}),50)}
  if(BEAT.one){const [st,sd]=seatDesc(),live=LASTRUN&&!LASTRUN.beaten;const sb=pickBtn(live?ghostCard():seatArt(),"gun",st,sd,()=>{if(live){startDuel();return}sb.classList.remove("rattle");void sb.offsetWidth;sb.classList.add("rattle");tone(70,.18,"square",-20,.05);setTimeout(()=>tone(52,.3,"sawtooth",-10,.04),120)});sb.classList.add("cracked");if(!live)sb.setAttribute("aria-disabled","true");p.appendChild(sb)}
  titleLoop();
  $("titleRules").appendChild(textBtn("Read the house rules",()=>showRules(showTitle),"linkbtn"));
}
function maskArt(st={},cv=null){const W=48,H=62,c=cv||mk(W,H),x=c.getContext("2d"),cx=24,bl=st.blink||0,gr=st.grin||0,eg=st.eye||"G",lk=Math.max(-3,Math.min(3,Math.round(st.look||0))),ly=Math.max(-1,Math.min(1,Math.round(st.lookY||0))),ck=st.crack!=null?st.crack:(BEAT.one?2:1);x.clearRect(0,0,W,H);
  for(const p of [15,33]){for(let y=0;y<9;y++)rect(x,p,y,1,1,"c");rect(x,p-1,8,3,1,"g");rect(x,p-1,9,1,2,"g");rect(x,p+1,9,1,2,"g")}
  for(let y=10;y<61;y++)for(let i=0;i<W;i++){const dy=(y-34)/24,tp=y>42?1-(y-42)/34:1,rx=18.5*tp,dx=(i+.5-cx)/rx,d=dx*dx+dy*dy;if(d>1)continue;
    let k=d>.88?"O":dx>.42?"c":"C";if(d>.66&&d<=.88&&dx<-.25&&dy<-.15)k="y";if(dx>.7&&d<=.88)k="M";rect(x,i,y,1,1,k)}
  for(const [ex,tilt] of [[16.5,.38],[31.5,-.38]]){const ey=29;for(let y=ey-6;y<=ey+6;y++)for(let i=ex-8;i<=ex+8;i++){const dx=i+.5-ex,dy=y+.5-ey,u=dx*Math.cos(tilt)+dy*Math.sin(tilt),v=-dx*Math.sin(tilt)+dy*Math.cos(tilt),q=(u/6.2)**2+(v/2.9)**2;
      if(bl){if(q<=1&&Math.abs(v)<.9)rect(x,i,y,1,1,"O");else if(q<=1.45&&v>-1.5)rect(x,i,y,1,1,v<0?"c":"C")}
      else if(q<=1)rect(x,i,y,1,1,q>.62?"S":"O");else if(q<=1.45&&v>0)rect(x,i,y,1,1,"c")}
    if(!bl){const px=Math.round(ex)+lk,py=ey+ly;rect(x,px-1,py,2,1,eg);rect(x,px-1,py+1,1,1,eg==="G"?"y":"Q");if(eg!=="G"){rect(x,px-2,py,1,1,"r");rect(x,px+1,py,1,1,"r")}}}
  for(const ex of [15,32])for(let y=34;y<40;y++)if(y%2===0)rect(x,ex+((y/2)%2),y,1,1,"c");
  [[29,11],[29,13],[30,14],[30,16],[29,17],[30,19],[31,20],[31,22],[32,23]].forEach(([a,b],n)=>{rect(x,a,b,1,2,"g");if(n%2)rect(x,a+1,b,1,1,"G")});
  for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const m=Math.abs(dx)+Math.abs(dy);if(m<=3)rect(x,cx-1+dx+1,19+dy,1,1,m<=1?"R":m===2?"G":"g")}
  for(let i=11-Math.round(gr*2);i<=37+Math.round(gr*2);i++){const t=(i-24)/(13+gr*2),y=40-Math.round(gr)+Math.round((4+gr*2.5)*(1-t*t));rect(x,i,y,1,1,"O");if(Math.abs(t)<.9){rect(x,i,y+1,1,1,(i%3)?"C":"O");rect(x,i,y+2,1,1,"O")}if(Math.abs(t)>.88)rect(x,i,y-1,1,1,"O")}
  for(let y=42;y<54;y++){rect(x,12+Math.round((y-42)*.25),y,1,1,"c");rect(x,36-Math.round((y-42)*.25),y,1,1,"c")}
  if(ck>=2){const cr=(pts)=>pts.forEach(([a,b2],n)=>{rect(x,a,b2,1,1,"O");if(n%2)rect(x,a+1,b2,1,1,n%4===1?"r":"c")});
    cr([[13,13],[14,14],[14,15],[15,16],[15,17],[14,18],[14,19],[15,20],[16,21],[16,22]]);cr([[15,33],[14,34],[14,35],[13,36],[13,37],[12,38],[12,39],[11,40],[11,41],[10,42]]);
    cr([[36,43],[35,44],[35,45],[34,46],[34,47],[33,48],[32,49],[32,50],[31,51],[31,52],[30,53],[29,54],[29,55]]);cr([[33,25],[34,24],[35,23],[37,22],[38,21],[39,20]]);
    for(let y=14;y<21;y++)for(let i=37;i<44;i++){const n=(i-37)+(20-y);if(n>7)x.clearRect(i,y,1,1);else if(n===7)rect(x,i,y,1,1,"O")}}
  return c}

const GAZE={x:null,y:null,t:0};addEventListener("pointermove",e=>{GAZE.x=e.clientX;GAZE.y=e.clientY;GAZE.t=performance.now()},{passive:true});
function titleLoop(){let nextBlink=performance.now()+1800,blinkTo=0,grinTo=0,nextGrin=performance.now()+3200,fr=0,lastFr=0,gx=0,gy=0;
  const step=now=>{const m=$("tmaskCv"),hc=$("tHeroCv");if(!m&&!hc)return;
    if(m){if(now>nextBlink){blinkTo=now+130;nextBlink=now+2200+Math.random()*2600}
      if(now>nextGrin){grinTo=now+900;nextGrin=now+5000+Math.random()*3000}
      const fl=document.querySelector(".neon .fl"),an=fl&&fl.getAnimations&&fl.getAnimations()[0],ph=an&&an.currentTime!=null?(an.currentTime%4500)/4500:0,flash=(ph>=.63&&ph<.66)||(ph>=.68&&ph<.70);
      const g=now<grinTo?Math.sin((1-(grinTo-now)/900)*Math.PI):0;
      let tx=Math.sin(now/2300)*1.5,ty=Math.sin(now/3100)*.6;
      if(GAZE.x!=null&&now-GAZE.t<5000){const r=m.getBoundingClientRect(),dx=GAZE.x-(r.left+r.width/2),dy=GAZE.y-(r.top+r.height*29/62),k=Math.max(60,r.width*1.4);tx=Math.max(-1,Math.min(1,dx/k))*3;ty=Math.max(-1,Math.min(1,dy/k))*1.4}
      if(reduce){gx=tx;gy=ty}else{gx+=(tx-gx)*.18;gy+=(ty-gy)*.18}
      maskArt({blink:now<blinkTo?1:0,grin:reduce?0:g+(g>.3?(Math.sin(now/45)*.25):0),eye:flash?"R":"G",look:gx,lookY:gy},m);
      m.classList.toggle("flare",flash)}
    if(hc&&!reduce&&now-lastFr>140&&SKEL.complete){lastFr=now;fr=(fr+1)%6;const x=hc.getContext("2d");x.clearRect(0,0,SKW,SKH);x.drawImage(SKEL,fr*SKW,0,SKW,SKH,0,0,SKW,SKH);x.drawImage(SKEL,fr*SKW,SKH,SKW,SKH,0,0,SKW,SKH)}
    requestAnimationFrame(step)};requestAnimationFrame(step)}
function maskDrop(){if(reduce)return;const w=document.createElement("div");w.className="maskdrop";w.setAttribute("aria-hidden","true");w.appendChild(maskArt());stage.appendChild(w);tone(55,1.8,"sawtooth",-10,.06);setTimeout(()=>tone(82,.9,"triangle",-20,.05),800);setTimeout(()=>w.remove(),3500)}
function showRules(back){show(`<h2>House rules</h2><div class="rulesbook">
  <section><h3>The hand</h3><p>You and the puppet each start with two cards. Hit to draw from your own deck, stand to lock in. Closest to 21 without going over wins. A soft total has an Ace counting as 11, so one more card can't bust it.</p></section>
  <section><h3>Payout: chips × mult</h3><p>Your total is the chips. Patterns raise the mult.</p><dl><dt>Exact 21</dt><dd>+3 mult</dd><dt>Pair</dt><dd>+2 mult</dd><dt>Two pair</dt><dd>+3 mult</dd><dt>Trips</dt><dd>+4 mult</dd><dt>Flush</dt><dd>+3 mult (3+ cards, every card one suit)</dd><dt>Run</dt><dd>+3 mult (3+ in a row)</dd><dt>Blackjack</dt><dd>×2 mult (21 in two cards)</dd><dt>Charlie</dt><dd>×3 mult (five cards, not bust)</dd></dl></section>
  <section><h3>Suits</h3><dl><dt>Spades</dt><dd>+4 chips each</dd><dt>Clubs</dt><dd>burn 4 damage each, even when you lose</dd><dt>Hearts</dt><dd>heal 2 each on a win</dd><dt>Diamonds</dt><dd>+3 gold each on a win</dd></dl></section>
  <section><h3>Actions (cost Nerve)</h3><p>You get 3 Nerve each fight, and exact 21 gives one back (up to 5). On your first two cards you can:</p><dl><dt>Double</dt><dd>draw one card and stand; a win pays ×2 mult, a loss hits you twice as hard</dd><dt>Split</dt><dd>with a pair, play two hands against the same puppet hand</dd><dt>Yield</dt><dd>give up the hand and take half the hit</dd></dl></section>
  <section><h3>Blood bet</h3><p>Before your first hit, stake 3 HP for +2 mult or 6 HP for ×2 mult. Lose or bust and you lose the stake too.</p></section>
  <section><h3>Dread</h3><p>Hitting on 17+, busting and losing raise it. Wins and exact 21s calm it. When it fills, The House takes your strings and plays your next hand to bust you. It only stops on exactly 21.</p></section>
  <section><h3>Curses and bosses</h3><p>Deeper puppets slip curse cards into your deck; cleanse them at the Cashier's Cage. Bosses can hold over 21. Stand on exactly 21 to crack their ceiling by one.</p></section></div>`);
  scr.querySelector(".panel").appendChild(escBtn("Close",back,"btn alt leave"))}
function boothArt(cv=null,st={}){const c=cv||mk(160,48),x=c.getContext("2d");x.clearRect(0,0,160,48);rect(x,0,0,160,48,"O");
  for(let y=2;y<40;y++)for(let i=2;i<158;i++)if((i+y)%3===0)rect(x,i,y,1,1,"a2");
  for(let i=0;i<5;i++){const lx=20+i*30;rect(x,lx,4,1,36,"S")}
  const r=st.blink?dealerBlink():SP.DEALER;spr(x,r,80-16,2+(st.bob||0),2,false,null,y=>reduce?0:Math.round(Math.sin((performance.now()/400)+y*.02)));
  [[71,0,71,20],[89,0,89,20],[64,0,64,30],[96,0,96,30]].forEach(([a])=>{for(let y=0;y<18;y++)rect(x,a,y,1,1,"c")});
  rect(x,40,2,80,2,"g");rect(x,40,2,80,1,"G");
  for(let b=6;b<156;b+=10){rect(x,b,0,3,41,"g");rect(x,b,0,1,41,"G");rect(x,b+2,0,1,41,"O")}
  rect(x,0,0,160,3,"g");rect(x,0,0,160,1,"G");rect(x,0,38,160,10,"g");rect(x,0,38,160,1,"y");rect(x,0,39,160,1,"G");rect(x,0,46,160,2,"O");
  rect(x,64,33,32,6,"O");rect(x,65,34,30,4,"S");
  [[22,34],[27,35],[130,34],[135,35],[133,32]].forEach(([a,b])=>{rect(x,a,b,5,3,"O");rect(x,a+1,b,3,2,"G")});
  return c}
function machineArt(cv=null,st={}){const c=cv||mk(64,80),x=c.getContext("2d");x.clearRect(0,0,64,80);
  rect(x,10,4,44,72,"O");rect(x,12,6,40,68,"g");rect(x,12,6,40,1,"G");rect(x,13,7,1,66,"G");
  for(let i=0;i<5;i++)rect(x,16+i*8,8,4,4,(i+(st.f||0))%2?"R":"y");
  rect(x,16,14,32,30,"O");rect(x,17,15,30,28,"S");for(let y=15;y<43;y++)for(let i=17;i<47;i++)if((i*3+y)%7===0)rect(x,i,y,1,1,"a2");
  x.save();x.beginPath();x.rect(17,15,30,28);x.clip();spr(x,st.blink?houseBlink():SP.HOUSE,6,8+(st.bob||0),1);x.restore();rect(x,18,16,2,6,"c");rect(x,18,16,6,1,"c");
  rect(x,16,46,32,2,"O");rect(x,18,50,28,10,"O");rect(x,19,51,26,8,"M");rect(x,20,54,24,2,"O");
  rect(x,24,64,16,3,"O");rect(x,26,64,12,1,"y");rect(x,8,74,48,4,"O");rect(x,10,74,44,2,"g");
  return c}
function showReward(){
  const pool=shuffle(Object.keys(JOKERS).filter(j=>!S.jokers.includes(j))).slice(0,3);
  show(`<h2>${S.enemy.n} is broken</h2><p>Mini-boss reward: take a joker for the rest of the run.</p><div class="picks" id="picks"></div>`);
  const p=$("picks");
  pool.forEach(j=>p.appendChild(pickBtn(cardCanvas({joker:j}),"jc",JOKERS[j].n,JOKERS[j].d,()=>{if(S.jokers.length<5)S.jokers.push(j);advance()})));
  p.appendChild(pickBtn(spriteCanvas("KNIGHT"),"sp","Skip","Straight to the shop.",advance));
  scr.querySelector(".pick")?.focus();
}
function rollOffer(){const r=pickOne(RANKS),s=pickOne(SUITS),up=Math.random()<.3?pickOne(Object.keys(UPG)):null;
  return {card:newCard(r,s,up),price:4+(["J","Q","K"].includes(r)?2:0)+(up?4:0)}}
function openShop(){music("shop");
  const free=Object.keys(JOKERS).filter(j=>!S.jokers.includes(j));
  S.shop={cards:[rollOffer(),rollOffer(),rollOffer()],upgrade:pickOne(Object.keys(UPG)),upBought:false,joker:free.length?pickOne(free):null,jokerBought:false,rested:false,reroll:3};
  renderShop();
}
const TUT={on:true,seen:{}};try{const t=JSON.parse(localStorage.getItem("bust-tut")||"null");if(t)Object.assign(TUT,t)}catch(e){}
const saveTut=()=>{try{localStorage.setItem("bust-tut",JSON.stringify(TUT))}catch(e){}};
let coachQ=[],coachOn=false;
function coach(id,sel,text){if(!TUT.on||TUT.seen[id]||coachQ.some(c=>c.id===id))return;coachQ.push({id,sel,text});if(!coachOn)nextCoach()}
function nextCoach(){const c=coachQ.shift();if(!c){coachOn=false;return}coachOn=true;
  const el=document.querySelector(c.sel),gm=$("game");if(!el||!el.offsetParent){nextCoach();return}TUT.seen[c.id]=1;saveTut();
  el.classList.add("spot");const box=document.createElement("div");box.className="coach";box.setAttribute("role","dialog");box.setAttribute("aria-label","Tip");
  box.innerHTML=`<p>${c.text}</p>`;const ok=document.createElement("button");ok.type="button";ok.className="btn sm";ok.textContent="Got it";
  const skip=document.createElement("button");skip.type="button";skip.className="icon";skip.textContent="Skip tips";
  const row=document.createElement("div");row.className="crow";row.append(skip,ok);box.appendChild(row);gm.appendChild(box);
  const r=el.getBoundingClientRect(),gr=gm.getBoundingClientRect(),bw=box.offsetWidth,bh=box.offsetHeight,P=16,T={l:r.left-gr.left,t:r.top-gr.top,r:r.right-gr.left,b:r.bottom-gr.top},H=Math.max(gr.height,innerHeight-gr.top);
  const cands=[[T.l,T.t-bh-P],[T.r+P,T.t],[T.l-bw-P,T.t],[T.l,T.b+P],[T.r+P,T.b-bh],[T.l-bw-P,T.b-bh],[T.r-bw,T.t-bh-P],[T.r-bw,T.b+P]];
  const keep=[T,...["proj","gold"].map(id=>{const k=$(id);if(!k||!k.offsetParent||k===el)return null;const q=k.getBoundingClientRect();return{l:q.left-gr.left,t:q.top-gr.top,r:q.right-gr.left,b:q.bottom-gr.top}}).filter(Boolean)];
  const hits=(x,y)=>keep.some(k=>x<k.r&&x+bw>k.l&&y<k.b&&y+bh>k.t),clamp=([x,y])=>[Math.max(8,Math.min(gr.width-bw-8,x)),Math.max(8,Math.min(H-bh-8,y))];
  const pos=cands.find(([x,y])=>x>=8&&y>=8&&x+bw<=gr.width-8&&y+bh<=H-8&&!hits(x,y))||cands.map(clamp).find(([x,y])=>!hits(x,y))||[Math.max(8,Math.min(gr.width-bw-8,T.l)),T.t>gr.height/2?8:H-bh-8];
  box.style.left=pos[0]+"px";box.style.top=pos[1]+"px";
  const close=()=>{el.classList.remove("spot");box.remove();nextCoach()};ok.onclick=close;skip.onclick=()=>{TUT.on=false;saveTut();coachQ=[];close()};ok.focus({preventScroll:true})}
let offerIdx=0;
function offerBtn(canvas,title,desc,price,fn,disabled){
  const b=document.createElement("button");b.type="button";b.className="offer";if(canvas){canvas.setAttribute("aria-hidden","true");b.appendChild(canvas)}
  const short=price-S.gold;b.insertAdjacentHTML("beforeend",`<b>${title}</b><span>${desc}</span>`+(!disabled&&short>0?`<span class="need">Need ${short} more</span>`:`<span class="price">${CHIP}${price}</span>`));b.disabled=disabled||S.gold<price;b.style.animationDelay=(offerIdx++*55)+"ms";b.onclick=()=>{if(b.disabled)return;b.__from=canvas&&canvas.getBoundingClientRect();sfxPlay("move",.7);b.disabled=true;b.classList.add("fly");setTimeout(fn,200)};return b}
function renderShop(){offerIdx=0;
  const sh=S.shop,curse=S.cards.some(c=>c.s==="blight");
  show(`<div class="booth"><h2>The Cashier's Cage</h2><div id="boothArt"></div><p class="purse">${CHIP}<b id="purseGold">${S.gold}</b> gold · HP ${S.hp} / ${S.maxHp} · Deck <b id="purseDeck">${S.cards.length}</b> cards</p></div>
   <div class="counter" id="shCards" aria-label="On the counter"></div>
   <details class="drawer" id="drawer"${sh.drawer?" open":""}><summary>Services <span>${curse?"cleanse, ":""}remove, upgrade, rest</span></summary><div class="shopgrid" id="shSvc"></div></details>
   <div class="leaverow" id="shLeave"></div>`);
  {const art=boothArt();npcAnim(art,boothArt);art.setAttribute("role","img");art.setAttribute("aria-label","A puppet cashier on strings behind brass bars");$("boothArt").replaceWith(art)}
  $("drawer").ontoggle=()=>{sh.drawer=$("drawer").open;badges()};
  const cg=$("shCards");
  sh.cards.forEach((o,i)=>{if(!o){cg.insertAdjacentHTML("beforeend",`<div class="offer sold" aria-label="Sold"><b>Sold</b></div>`);return}const cd=o.card;
    const ob=offerBtn(cardCanvas(cd),cardName(cd),cd.up?UPG[cd.up].d:"Adds to your deck.",o.price,()=>{S.gold-=o.price;S.cards.push(cd);sh.cards[i]=null;sfx.coin();renderShop();flyToDeck(cardCanvas(cd),ob.__from,true)});cg.appendChild(ob)});
  if(sh.joker===null&&sh.jokerSold)cg.insertAdjacentHTML("beforeend",`<div class="offer sold" aria-label="Sold"><b>Sold</b></div>`);
  if(sh.joker&&S.jokers.length<5){const jk=sh.joker,jb=offerBtn(cardCanvas({joker:jk}),JOKERS[jk].n,JOKERS[jk].d,12,()=>{S.gold-=12;S.jokers.push(jk);sh.joker=null;sh.jokerSold=1;sfx.coin();renderShop();flyToDeck(cardCanvas({joker:jk}),jb.__from,false)});cg.appendChild(jb)}
  const sv=$("shSvc");
  const rm=mk(24,32),rx=rm.getContext("2d");rect(rx,0,0,24,32,"O");rect(rx,1,1,22,30,"S");glyph(rx,EMB.tower,3,7,"R",2);
  if(curse)sv.appendChild(offerBtn(cardCanvas({r:"13",s:"blight"}),"Cleanse a curse","Remove one curse card from your deck.",4,()=>pickCard("Cleanse which curse?",c=>{S.gold-=4;S.cards=S.cards.filter(x=>x!==c);sfx.chord()},c=>c.s==="blight")));
  const thin=S.cards.length<=8;
  sv.appendChild(offerBtn(rm,"Remove a card",thin?"Your deck is at its minimum of 8.":"Thin your deck. Price rises each time.",S.removeCost,()=>pickCard("Remove which card?",c=>{S.gold-=S.removeCost;S.removeCost+=3;S.cards=S.cards.filter(x=>x!==c);sfx.glass()}),thin));
  const up=sh.upgrade,ucv=cardCanvas({r:"7",s:"coin",up});
  sv.appendChild(offerBtn(ucv,"Upgrade: "+UPG[up].n,sh.upBought?"Bought this visit.":UPG[up].d+" Choose the card.",7,()=>pickCard(`Make which card ${UPG[up].n}?`,c=>{S.gold-=7;c.up=up;sh.upBought=true;sfx.coin()},c=>!c.up),sh.upBought));
  const rs=mk(24,32),sx2=rs.getContext("2d");rect(sx2,0,0,24,32,"O");rect(sx2,1,1,22,30,"F");rect(sx2,2,2,20,28,"H");rect(sx2,3,3,18,26,"F");glyph(sx2,GL.cup,7,11,"C",2);
  const full=S.hp>=S.maxHp;
  sv.appendChild(offerBtn(rs,"Rest",sh.rested?"Already rested this visit.":full?"You're at full HP.":"Heal 10 HP.",6,()=>{S.gold-=6;S.hp=Math.min(S.maxHp,S.hp+10);sh.rested=true;sfx.coin();renderShop()},sh.rested||full));
  const lv=$("shLeave");setTimeout(()=>coach("shop","#shCards","Spend gold to shape your deck. Cards and jokers sit on the counter; removing and upgrading cards is in Services."),300);
  const rr=textBtn(S.gold<sh.reroll?`Reroll: need ${sh.reroll-S.gold} more`:`Reroll counter · ${sh.reroll} gold`,()=>{S.gold-=sh.reroll;sh.reroll++;sh.cards=[rollOffer(),rollOffer(),rollOffer()];sfx.card();renderShop()},"btn sm cream leave");rr.disabled=S.gold<sh.reroll;
  lv.appendChild(rr);lv.appendChild(textBtn("View deck",()=>viewDeck(renderShop),"btn alt leave"));
  lv.appendChild(textBtn(`Next: ${nextLabel()} →`,advance));
}
function pickCard(title,apply,filter=()=>true){
  show(`<h2>${title}</h2><div class="deckgrid" id="dg"></div>`);
  const g=$("dg");
  sortCards(S.cards).filter(filter).forEach(c=>{const b=document.createElement("button");b.type="button";b.setAttribute("aria-label",cardName(c));b.appendChild(cardCanvas(c));b.onclick=()=>{apply(c);renderShop()};hoverInfo(b,c);g.appendChild(b)});
  scr.querySelector(".panel").insertAdjacentHTML("beforeend",`<p class="cinfo" id="cinfo">Hover or tab to a card to read it.</p>`);
  scr.querySelector(".panel").appendChild(escBtn("Cancel",renderShop,"btn alt leave"));
}
const SUITFX={cup:"Hearts heal 2 when you win",sword:"Spades add +4 chips",coin:"Diamonds pay +3 gold when you win",wand:"Clubs burn 4 damage, even when you lose"};
function cardInfo(c,state){if(c.s==="blight")return `<b>${cardName(c)}</b>: ${BLIGHT[c.r].d}.`;const v=c.r==="A"?"1 or 11":["J","Q","K"].includes(c.r)?"10":c.r;
  return `<b>${cardName(c)}</b> · worth ${v}. ${SUITFX[c.s]||""}.`+(c.up?` <span class="up">${UPG[c.up].n}: ${UPG[c.up].d}</span>`:"")+(state?` <span class="st">${state}</span>`:"")}
function hoverInfo(el,c,state){const f=()=>{const ci=$("cinfo");if(ci)ci.innerHTML=cardInfo(c,state)};el.addEventListener("mouseenter",f);el.addEventListener("focus",f)}
function viewDeck(back){
  const inPile=new Set(S.pile.map(c=>c.id)),fighting=S.phase==="player"||S.phase==="done";
  const tens=S.pile.filter(c=>val(c)===10).length,lows=S.pile.filter(c=>val(c)<=5&&c.r!=="A").length;
  show(`<h2>Your deck</h2><p>${S.cards.length} cards.${fighting?` ${S.pile.length} left to draw (dimmed cards are in your hand or discard): ${tens} worth 10, ${lows} worth 5 or less.`:""}</p><div class="deckgrid" id="dg"></div>`);
  const g=$("dg");
  sortCards(S.cards).forEach(c=>{const d=document.createElement("div");d.tabIndex=0;d.className="dcard";const cv=cardCanvas(c);cv.setAttribute("role","img");cv.setAttribute("aria-label",cardName(c));d.appendChild(cv);hoverInfo(d,c,fighting&&!inPile.has(c.id)?"In your hand or discard pile.":"");if(fighting&&!inPile.has(c.id))d.className="dcard used";g.appendChild(d)});
  scr.querySelector(".panel").insertAdjacentHTML("beforeend",`<p class="cinfo" id="cinfo">Hover or tab to a card to read it.</p>`);scr.querySelector(".panel").appendChild(escBtn("Close",back,"btn alt leave"));
}
function saveBest(){const n=S.won;if(n>best){best=n;try{localStorage.setItem("bust-best",n)}catch(e){}}}
function stats(){return `<div class="stats"><div><strong>${S.won}</strong><span class="k">Enemies broken</span></div><div><strong>${CHIP}${S.gold}</strong><span class="k">Gold</span></div><div><strong>${S.cards.length}</strong><span class="k">Deck size</span></div><div><strong>${best}</strong><span class="k">Best</span></div></div>`}
function showWin(){saveBest();saveLastRun("won");if(!BEAT.one){firstBeat();return}music("win");
  show(`<h1>THE HOUSE IS BROKE</h1><p>You broke the bank${S.asc?` on ante ${S.asc+1}`:""}. Keep your deck and jokers and go again with enemies 25% tougher, or start fresh.</p>${stats()}<div class="picks" id="picks"></div>`);
  const p=$("picks");
  p.appendChild(pickBtn(spriteCanvas("HOUSE"),"sp","Raise the ante","Same hero, deck and jokers; harder floors.",()=>newRun(S.hero,true)));
  p.appendChild(pickBtn(spriteCanvas(HEROES[S.hero].sp),"sp","New run","Pick a hero and start over.",showTitle));
}
function lesson(){const b=S.busts||0,l=S.shortLosses||0,pp=S.puppets||0;
  if(pp>=2)return `it took your strings ${pp} times. Hitting on 17 or more feeds Dread; wins and exact 21s calm it.`;
  if(b&&b>=l)return `you busted ${b} time${b>1?"s":""}. Once bust risk passes 50%, standing is usually the better bet.`;
  if(l)return `you lost ${l} hand${l>1?"s":""} standing short. Check the "behind by" line under your total before you stand.`;
  return "read each puppet's rule on the marquee before you play. Most deaths start there.";}
function deathScreen(then){if(reduce||$("ydied")){then();return}const me=musicEl;musicKey=null;musicEl=null;if(me)fadeTo(me,0,1400).then(()=>me.pause());
  const drips=Array.from({length:16},(_,i)=>`<i style="left:${(i*6.4+Math.random()*4).toFixed(1)}%;--w:${4+Math.random()*7|0}px;--h:${18+Math.random()*58|0}%;--t:${2.2+Math.random()*2.6}s;--d:${.3+Math.random()*1.8}s"></i>`).join("");
  const bd=Array.from({length:5},(_,i)=>`<i style="left:${34+i*7+Math.random()*3}%;--w:${3+Math.random()*4|0}px;--h:${30+Math.random()*80|0}%;--t:${2+Math.random()*2}s;--d:${2.6+Math.random()*1.2}s"></i>`).join("");
  const d=document.createElement("div");d.className="youdied";d.id="ydied";d.setAttribute("role","alert");d.innerHTML=`<div class="pool"></div>${drips}<div class="band"><h1>BUST</h1>${bd}</div>`;$("game").appendChild(d);
  tone(41,2.6,"sawtooth",-8,.08);setTimeout(()=>tone(30,2.4,"sine",-4,.11),400);setTimeout(()=>{tone(55,1.6,"triangle",-12,.06);buzz(120)},1700);
  let done=false;const go=()=>{if(done)return;done=true;d.classList.add("out");setTimeout(()=>d.remove(),950);then()};
  setTimeout(()=>d.addEventListener("pointerdown",go),2200);setTimeout(go,6500)}
function gameOver(){if(!S.dyingDone){S.dyingDone=true;deathScreen(gameOver);return}S.dyingDone=false;if(S.duel){duelLoss();return}S.over=true;saveBest();saveLastRun("lost");music("over");
  show(`<h1 class="threat">BUSTED</h1><p>${S.enemy.n} takes everything on floor ${S.fight+1}. One more run?</p><p class="lesson"><b>The House notes:</b> ${lesson()}</p>${stats()}<div class="picks" id="picks"></div>`);
  const p=$("picks");
  p.appendChild(pickBtn(skelCanvas(),"gun","Same hero","Straight back in.",()=>newRun("gambler",false)));
  p.appendChild(pickBtn(maskArt(),"sp","Title screen","Leave the table for now.",showTitle));
}

$("hitBtn").onclick=()=>hit();
$("betBtn").onclick=()=>{if($("betBtn").disabled)return;const opts=[0,3,6].filter(v=>v<S.hp);S.bet=opts[(opts.indexOf(S.bet)+1)%opts.length]||0;if(S.bet){addDread(3);sfxPlay("dice",.8);tone(110,.25,"sine",-30,.08);vig();floater(`${S.bet} HP at stake`,"hero","#e0507a")}render()};$("standBtn").onclick=stand;$("wheelBtn").onclick=discard;$("dblBtn").onclick=doubleDown;$("splBtn").onclick=splitHand;$("yldBtn").onclick=yieldHand;$("nextBtn").onclick=()=>{if(S.phase==="done")newHand()};
function showCredits(){show(`<h2>Credits</h2><div class="cred">
  <p><b>Music</b><br>LOST by Makoto Hiramatsu, CC BY 4.0, <a href="https://makotohiramatsu.itch.io/" target="_blank" rel="noopener">makotohiramatsu.itch.io</a><br>Unsettling Victory by Clement Panchout, CC BY 4.0, <a href="https://clement-panchout.itch.io/" target="_blank" rel="noopener">clement-panchout.itch.io</a></p>
  <p><b>Sound effects</b><br>Tabletop Games SFX Pack by JDSherbert, <a href="https://jdsherbert.itch.io/tabletop-games-sfx-pack" target="_blank" rel="noopener">jdsherbert.itch.io</a><br>Retro Menu Sound Effects by NSFRL (Taylor Nickens), CC0</p>
  <p><b>Art</b><br>Playing cards: Pixel Playing Cards by Art_Bickles, <a href="https://art-bickles.itch.io/playing-cards" target="_blank" rel="noopener">art-bickles.itch.io</a><br>The Gambler: repainted from 8-Bit Heroes2) Gunner (demo) by Sagak Art (Pururu), <a href="https://sagak-art-pururu.itch.io/8bitheroes2-gunner" target="_blank" rel="noopener">sagak-art-pururu.itch.io</a></p></div>`);
  scr.querySelector(".panel").appendChild(escBtn("Back",showSettings,"btn alt leave"))}
function showSettings(){const row=(k,l)=>`<button type="button" class="toggle" data-k="${k}" aria-pressed="${SET[k]}"><span>${l}</span><i>${SET[k]?"On":"Off"}</i></button>`;
  show(`<h2>Settings</h2><div style="display:flex;flex-direction:column;gap:12px;align-items:center">${row("shake","Screen shake")}${row("flash","Flashes")}${row("fast","Fast mode")}<button type="button" class="toggle" id="sndT" aria-pressed="${!muted}"><span>Sound</span><i>${muted?"Off":"On"}</i></button><button type="button" class="toggle" id="tutT" aria-pressed="${TUT.on}"><span>Tutorial tips</span><i>${TUT.on?"On":"Off"}</i></button>
   <label class="vol">Music volume<input type="range" id="musV" min="0" max="1" step="0.05" value="${SET.musVol}"></label><label class="vol">Sound effects volume<input type="range" id="sfxV" min="0" max="1" step="0.05" value="${SET.sfxVol}"></label>
   ${LOCAL?"":`<span class="k">Music and sound files play in the local build (Bust.html in your Bust folder).</span>`}<button type="button" class="linkbtn" id="credBtn">Credits</button>${S.enemy&&S.hp>0&&S.cards.length?`<button type="button" class="linkbtn danger" id="quitBtn">Leave the table (abandon this run)</button>`:""}</div>`);
  if($("quitBtn"))$("quitBtn").onclick=e=>{const b=e.currentTarget;if(b.dataset.armed){showTitle();return}b.dataset.armed="1";b.textContent="Abandon the run? Click again to leave";b.classList.add("armed")};
  $("musV").oninput=e=>{SET.musVol=+e.target.value;saveSet();if(musicEl&&!muted)musicEl.volume=SET.musVol};$("sfxV").oninput=e=>{SET.sfxVol=+e.target.value;saveSet()};$("sfxV").onchange=()=>sfxPlay("chips");
  $("credBtn").onclick=showCredits;$("sndT").onclick=()=>{$("mute").click();showSettings()};
  scr.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{SET[b.dataset.k]=!SET[b.dataset.k];saveSet();showSettings()});
  $("tutT").onclick=()=>{TUT.on=!TUT.on;if(TUT.on)TUT.seen={};saveTut();showSettings()};
  scr.querySelector(".panel").appendChild(escBtn("Close",hideScreen,"btn leave"))}
$("setBtn").onclick=()=>{if(scr.hidden)showSettings()};



/* ---------- health bars: low glow, chunks crack off on big hits ---------- */
const HPPREV={};
function hpTrack(k,hp,max){const bar=$(k==="en"?"enBar":"heroBar");if(!bar)return;const wrap=bar.closest(".hpx");hp=Math.max(0,hp);
  if(wrap)wrap.classList.toggle("low",hp>0&&hp/max<=.3);
  const p=HPPREV[k];HPPREV[k]={hp,max};if(!p||p.max!==max||hp>=p.hp||!wrap||reduce)return;
  const lost=(p.hp-hp)/max;if(lost<.1)return;
  const r=bar.parentElement.getBoundingClientRect(),x0=r.left+r.width*hp/max,x1=r.left+r.width*Math.min(1,p.hp/max),n=Math.min(16,5+Math.round(lost*24));
  const cols=k==="en"?["#f28aa6","#e0507a","#9c2c52","#fff0b8"]:["#fff0b8","#f2c45a","#b9832f","#ffe39a"];
  wrap.classList.remove("crack");void wrap.offsetWidth;wrap.classList.add("crack");setTimeout(()=>wrap.classList.remove("crack"),340);
  tone(1500,.05,"square",-1100,.04);setTimeout(()=>tone(420,.12,"sawtooth",-240,.04),40);
  for(let i=0;i<n;i++){const c=document.createElement("i"),sz=3+Math.round(Math.random()*5);c.className="hpchunk";
    Object.assign(c.style,{left:(x0+Math.random()*Math.max(4,x1-x0))+"px",top:(r.top+Math.random()*r.height)+"px",width:sz+"px",height:Math.max(2,sz-1-Math.round(Math.random()*2))+"px",background:cols[i%cols.length]});
    document.body.appendChild(c);const dx=(Math.random()-.3)*70,up=10+Math.random()*26,down=60+Math.random()*90;
    c.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:`translate(${dx*.45}px,${-up}px) rotate(${Math.random()*180}deg)`,opacity:1,offset:.3},{transform:`translate(${dx}px,${down}px) rotate(${200+Math.random()*360}deg)`,opacity:0}],{duration:650+Math.random()*350,easing:"cubic-bezier(.3,.1,.6,1)"}).finished.then(()=>c.remove())}}
/* ---------- juice kit: fireworks ---------- */
const FW={parts:[],cv:null,run:false};
function fwCanvas(){if(FW.cv&&FW.cv.isConnected)return FW.cv;const c=document.createElement("canvas");c.className="fwk";c.setAttribute("aria-hidden","true");$("game").appendChild(c);FW.cv=c;return c}
function fireworks(fx,fy,cols,n=60,spd=1){if(reduce)return;const c=fwCanvas(),W=c.clientWidth/3,H=c.clientHeight/3;
  for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(.5+Math.random()*1.4)*spd;FW.parts.push({x:fx*W,y:fy*H,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.3,life:1,dec:.006+Math.random()*.012,col:cols[i%cols.length],sz:Math.random()<.25?2:1})}
  if(!FW.run){FW.run=true;requestAnimationFrame(fwStep)}}
function fwStep(){const c=fwCanvas(),W=Math.max(1,Math.round(c.clientWidth/3)),H=Math.max(1,Math.round(c.clientHeight/3));if(c.width!==W||c.height!==H){c.width=W;c.height=H}
  const x=c.getContext("2d");x.clearRect(0,0,W,H);
  FW.parts=FW.parts.filter(p=>(p.life-=p.dec)>0);
  for(const p of FW.parts){p.vy+=.025;p.vx*=.985;p.vy*=.985;p.x+=p.vx;p.y+=p.vy;if(p.life<.35&&Math.random()<.4)continue;x.globalAlpha=Math.min(1,p.life*1.6);x.fillStyle=p.col;x.fillRect(Math.round(p.x),Math.round(p.y),p.sz,p.sz)}
  x.globalAlpha=1;if(FW.parts.length)requestAnimationFrame(fwStep);else{FW.run=false;x.clearRect(0,0,W,H)}}
function fwShow(cols,bursts=3,ms=900,n=55){for(let i=0;i<bursts;i++)setTimeout(()=>{fireworks(.2+Math.random()*.6,.18+Math.random()*.35,cols,n,1+Math.random()*.4);tone(1200+Math.random()*900,.06,"square",-900,.025);setTimeout(()=>tone(160,.25,"triangle",-60,.04),60)},i*ms/Math.max(1,bursts-1)*(bursts>1?1:0))}
const GOLDS=["#f2c45a","#fff0b8","#b9832f","#e4ddf2"],RAINBOW=["#e0507a","#f2c45a","#7fd6a0","#7fb2e0","#e4ddf2","#ff8fae","#fff0b8"];
function fightWonFx(){if(reduce)return;fwShow(["#f2c45a","#fff0b8","#e0507a","#e4ddf2"],4,1100,60);coinFly(6);stage.classList.add("zoom");setTimeout(()=>stage.classList.remove("zoom"),900);
  [523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>tone(f,.22,"triangle",0,.045),i*90))}

/* ---------- npc idle animation (cashier, fortune machine) ---------- */
function blinkRows(rows,cells){const g=rows.map(r=>r.split(""));cells.forEach(([y,x0,x1,ch])=>{for(let i=x0;i<=x1;i++)if(g[y]&&g[y][i]!==undefined&&g[y][i]!==".")g[y][i]=ch});return g.map(r=>r.join(""))}
let DBLINK=null,HBLINK=null;
const dealerBlink=()=>DBLINK||(DBLINK=blinkRows(SP.DEALER,[[13,18,20,"9"],[13,23,25,"9"],[14,18,20,"9"],[14,23,25,"9"],[15,18,20,"0"],[15,23,25,"0"],[16,18,20,"9"],[16,23,25,"9"]]));
const houseBlink=()=>HBLINK||(HBLINK=blinkRows(SP.HOUSE,[[20,21,23,"9"],[20,29,31,"9"],[21,21,25,"9"],[21,27,31,"9"],[21,21,23,"0"],[21,29,31,"0"]]));
function npcAnim(cv,draw){let nb=performance.now()+1200,bt=0,last=0;const step=t=>{if(!cv.isConnected)return;if(t-last>70){last=t;if(t>nb){bt=t+150;nb=t+1800+Math.random()*3200;if(Math.random()<.25)nb=t+330}
    draw(cv,{blink:t<bt,bob:reduce?0:Math.round(Math.sin(t/480)*1.4),f:Math.floor(t/320),t})}requestAnimationFrame(step)};requestAnimationFrame(step)}

/* ---------- shop: bought cards fly into the deck ---------- */
function flyToDeck(cv,from,isCard=true){const tgt=$(isCard?"purseDeck":"purseGold");if(!tgt||!from||reduce){if(tgt&&isCard)tgt.textContent=S.cards.length;return}
  const to=tgt.getBoundingClientRect();cv.className="flycard";cv.setAttribute("aria-hidden","true");Object.assign(cv.style,{left:from.left+"px",top:from.top+"px",width:from.width+"px",height:from.height+"px"});document.body.appendChild(cv);
  const dx=to.left+to.width/2-(from.left+from.width/2),dy=to.top+to.height/2-(from.top+from.height/2);
  if(isCard)tgt.textContent=S.cards.length-1;if(!sfxPlay("deal",.8))tone(320,.16,"triangle",520,.04);
  cv.animate([{transform:"translate(0,0) rotate(0) scale(1)"},{transform:`translate(${dx*.4}px,${dy*.4-110}px) rotate(-190deg) scale(.85)`,offset:.45},{transform:`translate(${dx}px,${dy}px) rotate(-360deg) scale(.12)`,opacity:.85}],{duration:720,easing:"cubic-bezier(.45,0,.55,1)"}).finished.then(()=>{
    cv.remove();const t2=$(isCard?"purseDeck":"purseGold");if(t2){if(isCard)t2.textContent=S.cards.length;popEl(t2)}sfx.card();tone(990,.07,"square",250,.04);setTimeout(()=>tone(1320,.09,"triangle",0,.035),70);sparks(to.left+to.width/2,to.top+to.height/2,"#f2c45a",12)})}

/* ---------- fortune machine: tiers, flip and pack rip ---------- */
const FTIER={common:{n:"Common",cols:["#b4a8d8","#e4ddf2","#6a5bb8"]},rare:{n:"Rare",cols:GOLDS},legend:{n:"Legendary",cols:RAINBOW}};
function rollTier(){const r=Math.random();return r<.09?"legend":r<.35?"rare":"common"}
function fortuneDraw(){const used=new Set();return [0,1,2].map(()=>{let t=rollTier(),pool=FORTUNES.filter(f=>f.t===t&&!used.has(f));if(!pool.length)pool=FORTUNES.filter(f=>!used.has(f));const f=pickOne(pool);used.add(f);return f})}
let revealing=false;
async function fortuneReveal(f,btn){if(revealing)return;revealing=true;const from=btn.querySelector("canvas").getBoundingClientRect();scr.querySelectorAll("button").forEach(b=>b.disabled=true);
  const big=f.t!=="common",T=FTIER[f.t];
  const ov=document.createElement("div");ov.className="reveal t-"+f.t;ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Your fortune");
  ov.innerHTML=`<div class="rays"></div><div class="rwrap"><div class="rcard"><div class="rface rback"></div><div class="rface rfront"></div></div>${big?`<div class="pack"><div class="ptop"></div><div class="pbody"><b>?</b></div></div>`:""}</div><div class="rtext"><b class="rtier">${T.n}</b><h2></h2><p></p><div class="rgo"></div></div>`;
  $("game").appendChild(ov);ov.querySelector(".rback").appendChild(cardCanvas({down:true}));ov.querySelector(".rfront").appendChild(cardCanvas({joker:f.j}));
  ov.querySelector("h2").textContent=f.n;ov.querySelector("p").textContent=f.d;
  const wrap=ov.querySelector(".rwrap"),card=ov.querySelector(".rcard"),to=wrap.getBoundingClientRect();
  if(!reduce)await wrap.animate([{transform:`translate(${from.left+from.width/2-(to.left+to.width/2)}px,${from.top+from.height/2-(to.top+to.height/2)}px) scale(${from.width/to.width})`},{transform:"none"}],{duration:420,easing:"cubic-bezier(.2,.8,.2,1)"}).finished;
  if(big){const pack=ov.querySelector(".pack");if(big&&!reduce){card.style.visibility="hidden";
      for(let i=1;i<=3;i++){pack.className="pack charge"+i;tone([220,330,494][i-1]*(f.t==="legend"?1.26:1),.22,"square",80,.05);fireworks(.5,.42,T.cols,8+i*6,.5);await zz(i===3?520:430)}
      ov.appendChild(Object.assign(document.createElement("div"),{className:"rflash"}));tone(1600,.08,"sawtooth",-1200,.06);sfx.glass();
      pack.querySelector(".ptop").animate([{transform:"none"},{transform:"translate(-30%,-260%) rotate(-38deg)",opacity:0}],{duration:650,easing:"cubic-bezier(.2,.7,.3,1)",fill:"forwards"});
      pack.querySelector(".pbody").animate([{transform:"none"},{transform:"translateY(140%) rotate(6deg)",opacity:0}],{duration:700,easing:"cubic-bezier(.5,0,.8,.4)",fill:"forwards"});
      card.style.visibility="";card.animate([{transform:"translateY(30%) scale(.6)"},{transform:"translateY(-12%) scale(1.25)",offset:.55},{transform:"none"}],{duration:620,easing:"cubic-bezier(.2,.9,.3,1.2)"});
      ov.classList.add("burst");await zz(380)}else pack.remove()}
  card.classList.add("flip");if(!sfxPlay("flip",.9))tone(700,.08,"triangle",300,.04);
  await zz(reduce?0:380);
  if(big){fwShow(T.cols,f.t==="legend"?6:3,f.t==="legend"?1500:800,f.t==="legend"?70:50);sfx.chord();if(f.t==="legend")[784,988,1175,1568,1976].forEach((q,i)=>setTimeout(()=>tone(q,.3,"triangle",0,.04),300+i*110));shake(f.t==="legend"?2:1)}
  else{fireworks(.5,.42,T.cols,26,.6);sfx.chord()}
  f.f();ov.querySelector(".rtext").classList.add("on");
  const go=textBtn(`Continue: ${nextLabel()} →`,()=>{ov.remove();revealing=false;advance()});go.className="btn";ov.querySelector(".rgo").appendChild(go);setTimeout(()=>go.focus({preventScroll:true}),200)}

/* ---------- the slot ---------- */
const SYMROWS={
  "7":["..............","..RRRRRRRRRR..",".RyRRRRRRRRRr.",".RRrrrrrrRRRr.","........RRRr..",".......RRRr...","......RRRr....",".....RRRr.....",".....RRRr.....","....RRRr......","....RRRr......","....RRr.......","....rrr.......",".............."],
  cherry:["........gg....",".......g.g....","......g...g...",".....g.....g..","....g......g..","...g.......g..","..RRR.....RRR.",".RRyRR...RRyRR",".RyRRR...RyRRR",".RRRRr...RRRRr",".RRRRr...RRRRr","..RRr.....RRr.","..............",".............."],
  bell:["......gg......",".....gGGg.....","....gGyGGg....","....gGyGGg....","...gGyGGGGg...","...gGyGGGGg...","...gGGGGGGg...","..gGGGGGGGGg..","..gGGGGGGGGg..",".gggggggggggg.",".nnnnnnnnnnnn.","......gg......","......nn......",".............."],
  bar:["..............","..............","..............",".OOOOOOOOOOOO.",".OGGGGGGGGGGO.",".OgOOgOgOOgGO.",".OgOgOgOgOOGO.",".OgOOgOOOgOGO.",".OgOgOgOgOgGO.",".OgOOgOgOgOGO.",".OGGGGGGGGGGO.",".OOOOOOOOOOOO.","..............",".............."],
  mask:["..............","....CCCCCC....","...CCCCCCCc...","..CCCCRCCCCc..","..COOCCCOOCc..","..COGCCCOGCc..","..CCCCCCCCCc..","..CCCCCCCCCc..","..COCCCCCOCc..","...CCOOOOCc...","...CCCCCCcc...","....CCCCcc....",".....cccc.....",".............."],
  skull:["..............","....BBBBBB....","...BBBBBBBB...","..BBBBBBBBBB..","..BOOBBBBOOB..","..BOOBBBBOOB..","..BBBBOOBBBB..","...BBBOOBBB...","....BBBBBB....","....BOBBOB....","....BOBBOB....",".....BBBB.....","..............",".............."]};
const SYMW={"7":2,cherry:5,bell:4,bar:4,mask:1.4,skull:2.6};
function symCanvas(k){const r=SYMROWS[k],c=mk(14,14);spr(c.getContext("2d"),r,0,0);return c}
function rollSym(){let n=Math.random()*Object.values(SYMW).reduce((a,b)=>a+b,0);for(const [k,w] of Object.entries(SYMW)){if((n-=w)<0)return k}return "cherry"}
const SLOTPAY={
  "7":{n:"JACKPOT",d:"+40 gold",f:()=>{S.gold+=40;coinFly(8)},tier:"legend"},
  mask:{n:"The House smiles",d:"a free joker",f:()=>{const free=Object.keys(JOKERS).filter(j=>!S.jokers.includes(j));if(free.length&&S.jokers.length<5)S.jokers.push(pickOne(free));else S.gold+=25},tier:"rare"},
  bar:{n:"Bars",d:"+15 gold",f:()=>{S.gold+=15;coinFly(4)},tier:"rare"},
  bell:{n:"Bells",d:"a random card gets an upgrade",f:()=>{const c=pickOne(S.cards.filter(c=>!c.up&&c.s!=="blight"));if(c)c.up=pickOne(Object.keys(UPG))},tier:"rare"},
  cherry:{n:"Cherries",d:"heal 12 HP",f:()=>{S.hp=Math.min(S.maxHp,S.hp+12)},tier:"common"},
  skull:{n:"Three skulls",d:"a curse joins your deck",f:()=>{const k=pickOne(Object.keys(BLIGHT));S.cards.push(newCard(k,"blight"))},bad:true}};
const slotCost=()=>S.slot.pulls<1?0:3+S.slot.pulls*2;
function showSlots(){music("read");S.slot={pulls:0,busy:false,last:["7","bell","cherry"]};
  show(`<h2>The Slot</h2><div class="slotm" id="slotm"><div class="smtop">${"<i></i>".repeat(9)}</div><div class="reels">${[0,1,2].map(i=>`<div class="reel" id="reel${i}"><div class="strip" id="strip${i}"></div></div>`).join("")}<div class="payline" aria-hidden="true"></div></div><button class="lever" id="lever" type="button" aria-label="Pull the lever"><i></i></button></div>
    <p class="slotmsg" id="slotmsg" aria-live="polite">The first pull is on the House.</p><p class="purse" id="slotPurse"></p><div class="leaverow" id="slLeave"></div>
    <details class="drawer"><summary>Paytable <span>what three of a kind pays</span></summary><div class="paytab">7 7 7: +40 gold<br>Three masks: a free joker<br>Three bars: +15 gold<br>Three bells: upgrade a random card<br>Three cherries: heal 12<br>Any pair: +4 gold (pair of 7s: +10)<br>Three skulls: a curse joins your deck</div></details>`);
  [0,1,2].forEach(i=>slotStrip(i,[rollSym(),S.slot.last[i],rollSym()]));
  $("lever").onclick=slotPull;const lv=$("slLeave");lv.appendChild(Object.assign(textBtn("",slotPull,"btn"),{id:"pullBtn"}));lv.appendChild(textBtn(`Next: ${nextLabel()} →`,advance,"btn alt leave"));slotUi();
  const lights=[...document.querySelectorAll(".smtop i")];let k=0;const lt=setInterval(()=>{if(!lights[0].isConnected){clearInterval(lt);return}k++;lights.forEach((l,i)=>l.classList.toggle("on",S.slot.busy?Math.random()<.5:(i+k)%3===0))},S.slot.busy?90:300);
  setTimeout(()=>$("pullBtn")?.focus({preventScroll:true}),60)}
function slotUi(){const c=slotCost(),pb=$("pullBtn");if(!pb)return;$("slotPurse").innerHTML=`${CHIP}<b id="purseGold">${S.gold}</b> gold · HP ${S.hp} / ${S.maxHp} · Deck ${S.cards.length} cards`;
  const max=S.slot.pulls>=4;pb.textContent=max?"The machine is dry":c?`Pull · ${c} gold`:"Pull · free";pb.disabled=S.slot.busy||max||S.gold<c;$("lever").disabled=pb.disabled}
function slotStrip(i,syms){const st=$("strip"+i),h=$("reel"+i).clientHeight/3;st.innerHTML="";syms.forEach(k=>{const c=symCanvas(k);c.style.height=h+"px";st.appendChild(c)});st.style.transform="translateY(0)";return h}
async function slotPull(){const c=slotCost();if(S.slot.busy||S.slot.pulls>=4||S.gold<c)return;S.slot.busy=true;S.gold-=c;S.slot.pulls++;slotUi();
  $("lever").classList.add("pull");setTimeout(()=>$("lever")?.classList.remove("pull"),450);tone(140,.15,"square",-60,.05);sfxPlay("dice",.7);
  $("slotmsg").className="slotmsg";$("slotmsg").textContent="…";[0,1,2].forEach(i=>$("reel"+i).classList.remove("hit","bad"));
  const res=[rollSym(),rollSym(),rollSym()],tick=setInterval(()=>tone(1800+Math.random()*400,.015,"square",0,.015),70);
  await Promise.all([0,1,2].map(async i=>{const pre=[S.slot.last[i]],L=18+i*6;for(let n=0;n<L;n++)pre.push(rollSym());pre.push(res[i],rollSym());
    const strip=[rollSym(),...pre],h=slotStrip(i,strip),dist=(strip.length-3)*h;
    if(!reduce)await $("strip"+i).animate([{transform:"translateY(0)"},{transform:`translateY(${-dist}px)`}],{duration:1100+i*520,easing:"cubic-bezier(.12,.55,.22,1.04)",fill:"forwards"}).finished;else $("strip"+i).style.transform=`translateY(${-dist}px)`;
    tone(90,.12,"square",-30,.07);shake(1)}));
  clearInterval(tick);S.slot.last=res;
  const cnt={};res.forEach(k=>cnt[k]=(cnt[k]||0)+1);const three=Object.keys(cnt).find(k=>cnt[k]===3),pair=Object.keys(cnt).find(k=>cnt[k]===2);
  const msg=$("slotmsg");
  if(three){const P=SLOTPAY[three];P.f();[0,1,2].forEach(i=>$("reel"+i).classList.add(P.bad?"bad":"hit"));
    if(P.bad){msg.className="slotmsg bad";msg.innerHTML=`<b>${P.n}.</b> ${P.d[0].toUpperCase()+P.d.slice(1)}.`;flash("#e0507a",.3);tone(70,.8,"sawtooth",-30,.07);houseLaugh&&setTimeout(()=>floater("HA! HA!","mid","#f2c45a"),100)}
    else{msg.innerHTML=`<b>${P.n}!</b> ${P.d[0].toUpperCase()+P.d.slice(1)}.`;fwShow(FTIER[P.tier].cols,P.tier==="legend"?6:3,P.tier==="legend"?1600:800,60);sfx.chord();if(three==="7"){stamp("JACKPOT","#f2c45a","win");shake(3);flash("#f2c45a",.35)}}}
  else if(pair){if(pair==="skull"){S.hp=Math.max(1,S.hp-3);msg.className="slotmsg bad";msg.innerHTML="<b>Two skulls.</b> The machine bites you for 3 HP.";tone(90,.4,"sawtooth",-20,.06)}
    else{const g=pair==="7"?10:4;S.gold+=g;coinFly(Math.min(4,g/2));msg.innerHTML=`<b>A pair.</b> +${g} gold.`;fireworks(.5,.35,GOLDS,24,.6);[0,1,2].forEach(i=>{if(res[i]===pair)$("reel"+i).classList.add("hit")});sfx.coin()}}
  else{msg.textContent="Nothing. The House keeps it.";tone(180,.3,"triangle",-90,.04)}
  S.slot.busy=false;slotUi();render()}
/* ---------- the second seat: your last run ---------- */
let LASTRUN=null;try{LASTRUN=JSON.parse(localStorage.getItem("bust-lastrun")||"null")}catch(e){}
function saveLastRun(outcome){if(S.duel||!S.cards)return;LASTRUN={cards:S.cards.map(c=>({r:c.r,s:c.s,up:c.up||null})),jokers:[...S.jokers],floor:S.fight+1,won:S.won,asc:S.asc||0,outcome,beaten:false};try{localStorage.setItem("bust-lastrun",JSON.stringify(LASTRUN))}catch(e){}}
const saveLR=()=>{try{localStorage.setItem("bust-lastrun",JSON.stringify(LASTRUN))}catch(e){}};
const ghostDeck=()=>shuffle(LASTRUN.cards.map(c=>({r:c.r,s:c.s,up:c.up})));
function seatDesc(){if(!LASTRUN||LASTRUN.beaten)return["The second seat","Empty. Finish a run and whoever you were will be waiting here."];
  const L=LASTRUN,curses=L.cards.filter(c=>c.s==="blight").length;
  return["Your last run",`The Gambler you were ${L.outcome==="won"?"when you broke the House":`when ${FOES.house&&L.floor>=5?"the House":"floor "+L.floor} took you`}, holding the ${L.cards.length}-card deck you finished with${curses?`, ${curses} curse${curses>1?"s":""} included`:""}. Beat it to keep one of its cards.`]}
function startDuel(){if(!LASTRUN||LASTRUN.beaten)return;newRun("gambler",false);S.duel=true;S.route=["ghost"];trailKey="";startFight()}
function duelWin(){const L=LASTRUN;L.beaten=true;saveLR();music("win");
  const pool=shuffle(L.cards.filter(c=>c.s!=="blight")).slice(0,3);
  show(`<h1>YOU BEAT YOURSELF</h1><p>The other chair goes still. Take one of its cards into your next run.</p><div class="picks" id="picks"></div>`);
  const p=$("picks");pool.forEach(c=>{const cd=newCard(c.r,c.s,c.up);p.appendChild(pickBtn(cardCanvas(cd),"jc",cardName(cd),cardInfo(cd).replace(/<[^>]+>/g,""),()=>{try{localStorage.setItem("bust-heirloom",JSON.stringify({r:c.r,s:c.s,up:c.up}))}catch(e){}showTitle()}))});
  if(!pool.length)p.appendChild(pickBtn(maskArt(),"sp","Title screen","Nothing worth keeping.",showTitle))}
function duelLoss(){S.over=true;music("over");
  show(`<h1 class="threat">BEATEN BY YOURSELF</h1><p>Your last run takes the pot. It stays in the cracked seat, waiting.</p><div class="picks" id="picks"></div>`);
  const p=$("picks");p.appendChild(pickBtn(seatArt(),"gun","Sit across again","Same deck against you, fresh deck for you.",startDuel));p.appendChild(pickBtn(maskArt(),"sp","Title screen","Leave the table for now.",showTitle))}
/* ---------- story beat 1: the credits stutter ---------- */
const BEAT={one:false};try{BEAT.one=localStorage.getItem("bust-beat1")==="1"}catch(e){}
function setBeat1(on){BEAT.one=on;try{localStorage.setItem("bust-beat1",on?"1":"0")}catch(e){}}
function seatArt(){const W=32,H=59,c=mk(W,H),x=c.getContext("2d");
  for(let y=4;y<34;y++)for(let i=5;i<27;i++){const dx=(i+.5-16)/11,dy=y<15?(y-15)/11:0,d=dx*dx+dy*dy;if(d>1)continue;rect(x,i,y,1,1,d>.8?"g":dx<-.35?"w":"W")}
  for(const [a,b] of [[11,14],[21,14],[16,20],[11,26],[21,26]]){rect(x,a,b,1,1,"G");rect(x,a,b+1,1,1,"n")}
  rect(x,3,34,26,7,"W");rect(x,3,34,26,1,"w");rect(x,3,40,26,1,"g");rect(x,3,34,1,7,"g");rect(x,28,34,1,7,"g");
  for(const [lx,h] of [[5,17],[25,17],[10,13],[21,13]]){rect(x,lx,41,2,h,"g");rect(x,lx+1,41,1,h,"n")}
  const cr=[[17,5],[16,6],[16,7],[17,8],[18,9],[17,10],[16,11],[15,12],[15,13],[16,14],[17,15],[17,16],[16,17],[14,18],[13,19],[14,20],[15,21],[15,22],[14,23],[13,24],[14,25],[15,26],[16,27],[16,28],[15,29],[14,30],[14,31],[15,32],[16,33],[16,34],[17,35],[18,36],[18,37],[17,38],[17,39],[18,40]];
  cr.forEach(([a,b])=>{rect(x,a,b,1,1,"O");rect(x,a+1,b,1,1,"q")});
  [[18,17],[19,18],[20,18],[12,24],[11,25],[10,25],[19,36],[20,37]].forEach(([a,b])=>rect(x,a,b,1,1,"O"));
  [[16,17],[14,23],[15,29],[17,35]].forEach(([a,b])=>rect(x,a,b,1,1,"r"));
  return c}
const zz=ms=>new Promise(r=>setTimeout(r,ms));
let beatOn=false;
async function firstBeat(){if(beatOn)return;beatOn=true;hideScreen();hideTip&&hideTip();if(S)S.phase="idle";S.devAuto=null;music("win");
  const foes=Object.entries(FOES).filter(([k])=>k!=="house").map(([,f])=>f.n).join("<br>");
  const w=document.createElement("div");w.className="beat";w.setAttribute("role","dialog");w.setAttribute("aria-label","Credits");
  w.innerHTML=`<div class="roll"><div class="rollin"><h2>BUST</h2><p>v0.1</p><p><b>THE GAMBLER</b><br>you</p><p><b>THE PUPPETS</b><br>${foes}</p>
    <p><b>MUSIC</b><br>Makoto Hiramatsu<br>Clement Panchout</p><p><b>SOUND</b><br>JDSherbert<br>NSFRL</p><p><b>CARDS AND SPRITES</b><br>Art_Bickles<br>Sagak Art (Pururu)</p>
    <p><b>THE HOUSE</b><br>The House</p><p><b>THANK YOU FOR PLAYING</b></p><p>you are free to leave the table</p><p>&nbsp;</p><p>&nbsp;</p></div></div>
    <div class="beatmask" aria-hidden="true"></div><p class="beatline" aria-live="polite"></p>`;
  stage.appendChild(w);
  const roll=w.querySelector(".rollin"),vh=w.offsetHeight,rh=roll.offsetHeight,DUR=reduce?6000:15000;
  const an=roll.animate([{transform:`translateY(${vh}px)`},{transform:`translateY(${-rh}px)`}],{duration:DUR,easing:"linear",fill:"forwards"});
  await zz(DUR*.6);
  /* the stutter */
  an.pause();const t0=an.currentTime;const me=musicEl;musicKey=null;musicEl=null;
  if(me){try{me.playbackRate=.5}catch(e){}setTimeout(()=>{try{me.pause()}catch(e){}},240)}
  for(let i=0;i<6;i++){an.currentTime=t0-(i%2?60:320);w.classList.add("glitch");tone(48+i*9,.06,"square",0,.05);await zz(70+Math.random()*120);w.classList.remove("glitch");await zz(50+Math.random()*190)}
  an.currentTime=t0-1100;w.classList.add("glitch");tone(38,.5,"sawtooth",-14,.07);await zz(160);w.classList.remove("glitch");await zz(900);
  w.classList.add("dark");await zz(1200);
  /* the mask turns to look at you */
  const bm=w.querySelector(".beatmask"),mc=maskArt({look:-3});bm.appendChild(mc);bm.style.transform="perspective(420px) rotateY(-80deg)";
  requestAnimationFrame(()=>bm.classList.add("on"));await zz(2000);
  for(const [deg,lk,ms] of [[-56,-3,520],[-60,-3,150],[-31,-2,700],[-35,-2,130],[-9,-1,800]]){bm.style.transform=`perspective(420px) rotateY(${deg}deg)`;maskArt({look:lk},mc);tone(64,.05,"square",0,.035);await zz(ms)}
  bm.style.transform="perspective(420px) rotateY(0deg)";maskArt({look:0,eye:"R"},mc);flash("#e0507a",.22);tone(55,1.8,"sawtooth",-10,.07);buzz(80);
  await zz(260);maskArt({look:0},mc);await zz(1500);maskArt({blink:1},mc);await zz(140);maskArt({look:0},mc);await zz(800);
  const ln=w.querySelector(".beatline");ln.textContent="Sit back down.";ln.classList.add("on");await zz(2600);
  setBeat1(true);w.classList.add("out");await zz(950);w.remove();beatOn=false;showTitle();renderDev()}
/* ---------- dev mode (v0.1 testing) ---------- */
function devSection(t,btns,tip){return `<section><h3>${t}</h3>${tip?`<p class="dvtip">${tip}</p>`:""}<div class="dvb">${btns.map(([id,l,on])=>`<button type="button" data-dev="${id}"${on!=null?` aria-pressed="${!!on}"`:""}>${l}</button>`).join("")}</div></section>`}
const devStatus=()=>`${S.enemy?S.enemy.n+" "+Math.max(0,S.enemy.hp)+"/"+S.enemy.max:"-"} · You ${S.hp??"-"}/${S.maxHp??"-"} · Phase ${S.phase||"-"} · Dread ${Math.round(S.dread||0)} · Rot ${rotStage()}${S.devRot!=null?" (forced)":""} · Music ${musicKey||"none"}${LOCAL?"":" (silent here)"}`;
let devNoteT=0;function devNote(t){const n=document.querySelector("#dev .dvnote");if(n){n.textContent=t;clearTimeout(devNoteT);devNoteT=setTimeout(()=>{n.textContent=""},2500)}}
function renderDev(){const d=$("dev");if(d.hidden)return;
  const fights=FLOORS.map((f,i)=>[`floor:${i}`,`Floor ${i+1}${f.boss?" boss":f.mini?" mini":""}`]);
  d.innerHTML=`<header><b>Dev mode</b><span class="grip">drag to resize</span><button type="button" data-dev="close" aria-label="Turn dev mode off">Off</button></header>
  <p class="dvs">${devStatus()}</p><p class="dvnote" aria-live="polite"></p>
  ${devSection("Map",[["next","Next stop"],["shop","Cashier's Cage"],["read","Fortune Machine"],["slots","The Slot"],["title","Title screen"]],"Click any stop on the map in the top bar to jump straight there.")}
  ${devSection("This hand",[["rig:win","Win hand"],["rig:lose","Lose hand"],["rig:push","Push"],["deal","Deal new hand"]],"Rigs the puppet's cards, then plays it out, so your own hand still scores for real.")}
  ${devSection("Auto-play",[["auto:off","Off",!S.devAuto],["auto:win","Win every hand",S.devAuto==="win"],["auto:lose","Lose every hand",S.devAuto==="lose"]],"Keeps playing hands until the fight ends. Stops at shops and reward screens.")}
  ${devSection("Fight",[["win","Win fight now"],["lose","Lose fight now"],["god",S.god?"God mode: on":"God mode: off",!!S.god],["gold","+50 gold"]])}
  ${devSection("Damage enemy",[["ehit:5","-5"],["ehit:10","-10"],["ehit:25","-25"],["eto:half","To half"],["eto:1","To 1 HP"],["eheal","Full HP"]])}
  ${devSection("Damage me",[["hurt:5","-5"],["hurt:10","-10"],["hurt:20","-20"],["hpto:1","To 1 HP"],["heal","Full heal"]])}
  ${devSection("Juice",[["fx:fight","Fight won"],["fx:died","Death screen"],["fx:fw","Fireworks"],["fort:common","Fortune: common"],["fort:rare","Fortune: rare"],["fort:legend","Fortune: legendary"]])}
  ${devSection("Story",[["beat","Play first beat"],["beatflag",BEAT.one?"Cracked seat: on":"Cracked seat: off",BEAT.one],["duel","Duel last run"],["lrclear","Clear last run"]])}
  ${devSection("Go to fight",fights)}
  ${devSection("Swap enemy",Object.entries(FOES).map(([k,f])=>[`foe:${k}`,f.n]))}
  ${devSection("Dread",[["dread:0","0"],["dread:50","50"],["dread:75","75"],["dread:100","100 (puppet next hand)"],["puppet","Puppet now"]])}
  ${devSection("Big moments",[["fx:bust","BUST"],["fx:win","WIN"],["fx:defeat","LOST"],["fx:21","21!"],["fx:mask","Mask slips"],["fx:death","Puppet strings snap"]])}
  ${devSection("Look",[["rot:auto","Rot: auto"],["rot:0","Rot 0"],["rot:1","Rot 1"],["rot:2","Rot 2"]])}
  ${devSection("Music",Object.keys(MUS).map(k=>[`mus:${k}`,k]).concat([["mus:off","Stop"]]))}
  ${devSection("Cards",[["joker","Random joker"],["curse","Add curse"],["upgrade","Upgrade random card"],["face","Add K of Spades"],["reveal","Reveal enemy hand"]])}`;
  d.querySelectorAll("[data-dev]").forEach(b=>b.onclick=()=>devDo(b.dataset.dev))}
function devGoFight(n){S.fight=n;let c=-1;S.node=PATH.findIndex(t=>t==="f"&&++c===n);trailKey="";hideScreen();startFight()}
function devJump(i){if(beatOn)return;if(!S.cards||!S.cards.length)newRun("gambler",false);const t=PATH[i],before=PATH.slice(0,i).filter(x=>x==="f").length;trailKey="";
  if(t==="f")devGoFight(before);else{S.fight=Math.max(0,before-1);S.node=i;S.phase="idle";hideScreen();if(t==="shop")openShop();else if(t==="slot")showSlots();else showReading()}
  renderTrail();renderDev()}
function devNext(){hideScreen();S.phase="idle";trailKey="";if(S.node>=PATH.length-1){showWin();return}advance()}
const devFake=(r,s="sword")=>({id:++uid,r,s,dev:true});
function devCards(n){const out=[];while(n>10){out.push(devFake("K"));n-=10}if(n===1){out[out.length-1]=devFake("9");n=2}if(n>=2)out.push(devFake(String(n),"cup"));return out}
async function devRig(kind){const e=S.enemy;if(!e||e.hp<=0||S.hp<=0)return devNote("No fight running");
  if(S.phase==="done"){newHand();await zz(300)}
  if(S.phase!=="player"||S.puppetHand)return devNote("Wait until it's your move");
  if(S.splitQ){S.disc.push(S.splitQ);S.splitQ=null}S.handA=null;
  const sleeve=e.sleeve;e.sleeve=false;let p=pTotal();
  if(kind==="win")S.dHand=devCards(e.limit+5);
  if(kind==="push")S.dHand=devCards(p);
  if(kind==="lose"){if(p>=e.limit){S.hand.push(devFake("K"));render(true);await zz(300);await bustFx();await resolve();e.sleeve=sleeve;return}S.dHand=devCards(Math.min(e.limit,Math.max(p+1,18)))}
  S.phase="dealer";S.reveal=true;render(true);log(`Dev: rigged a <b>${kind}</b>.`);await wait(450);await resolve();e.sleeve=sleeve}
function devHitEnemy(n){const e=S.enemy;if(!e||e.hp<=0)return devNote("No enemy to hit");dmgEnemy(Math.max(0,n));render();
  if(e.hp<=0&&!e.dying){S.won++;S.phase="done";deathFx();setTimeout(victory,1600)}}
function devHurt(n){if(S.hp==null||S.hp<=0)return;dmgHero(n);render();if(S.hp<=0)setTimeout(gameOver,700)}
function devDo(cmd){const [a,v]=cmd.split(":"),e=S.enemy;
  if(a==="close"){setDev(false);return}
  if(beatOn)return devNote("The beat is playing");
  if(a==="beat"){if(!S.cards||!S.cards.length)newRun("gambler",false);firstBeat();return}
  if(a==="duel"){if(!LASTRUN||LASTRUN.beaten){if(!S.cards||!S.cards.length)newRun("gambler",false);saveLastRun("lost")}LASTRUN.beaten=false;saveLR();startDuel();renderDev();return}
  if(a==="lrclear"){LASTRUN=null;try{localStorage.removeItem("bust-lastrun")}catch(e){}if($("tmaskCv"))showTitle();renderDev();return}
  if(a==="beatflag"){setBeat1(!BEAT.one);if(!scr.hidden&&$("tmaskCv"))showTitle();renderDev();return}
  if(!S.cards||!S.cards.length){if(a!=="mus"){newRun("gambler",false)}}
  if(a==="win"&&e&&e.hp>0){e.hp=0;S.won++;deathFx();S.phase="done";render();setTimeout(victory,1600)}
  if(a==="lose"){S.hp=0;render();gameOver()}
  if(a==="rig")devRig(v).then(renderDev);
  if(a==="deal"&&e&&e.hp>0&&scr.hidden&&["player","done"].includes(S.phase))newHand();
  if(a==="auto"){S.devAuto=v==="off"?null:v}
  if(a==="ehit")devHitEnemy(+v);
  if(a==="eto"&&e&&e.hp>0){const tgt=v==="half"?Math.floor(e.max/2):+v;if(e.hp>tgt)devHitEnemy(e.hp-tgt);else{e.hp=tgt;render()}}
  if(a==="eheal"&&e){e.hp=e.max;render()}
  if(a==="hurt")devHurt(+v);
  if(a==="hpto"&&S.hp>0){S.hp=+v;render()}
  if(a==="heal"){S.hp=S.maxHp;render()}
  if(a==="god"){S.god=!S.god}
  if(a==="gold"){S.gold+=50;render()}
  if(a==="next")devNext();
  if(a==="floor")devGoFight(+v);
  if(a==="foe"){S.route[S.fight]=v;trailKey="";hideScreen();startFight()}
  if(a==="shop"){openShop()}
  if(a==="read"){showReading()}
  if(a==="slots"){S.phase="idle";showSlots()}
  if(a==="title"){S.devAuto=null;showTitle()}
  if(a==="dread"){S.dread=0;S.puppet=false;addDread(+v);render()}
  if(a==="puppet"){S.puppet=false;if(S.phase==="player"||S.phase==="done"){S.hand=[];newHandNow()}}
  if(a==="fort"){showReading();const ps=[...scr.querySelectorAll("#picks .pick")];if(ps[0]){const f=pickOne(FORTUNES.filter(q=>q.t===v));ps[0].onclick=()=>fortuneReveal(f,ps[0]);ps[0].click()}}
  if(a==="fx"&&v==="fight")fightWonFx();if(a==="fx"&&v==="fw")fwShow(RAINBOW,4,1200,70);if(a==="fx"&&v==="died")deathScreen(()=>{});
  if(a==="fx"){if(v==="bust")bigResult("bust");if(v==="win")bigResult("win");if(v==="defeat")bigResult("defeat");if(v==="21")moment21();
    if(v==="mask"&&e){if(e.key!=="house"){S.route[S.fight]="house";startFight()}S.enemy.hp=Math.floor(S.enemy.max/2);maskSlip();render()}
    if(v==="death"&&e){const keep=e.hp;e.hp=0;deathFx();setTimeout(()=>{e.hp=keep;e.dying=0;render()},1400)}}
  if(a==="rot"){S.devRot=v==="auto"?null:+v;applyDecay()}
  if(a==="mus"){if(v==="off")music(null);else{musicKey=null;music(v)}}
  if(a==="joker"){const free=Object.keys(JOKERS).filter(j=>!S.jokers.includes(j));if(free.length)S.jokers.push(pickOne(free));render()}
  if(a==="curse"){const k=pickOne(Object.keys(BLIGHT)),c=newCard(k,"blight");S.cards.push(c);S.pile.push(c);render()}
  if(a==="upgrade"){const c=pickOne(S.cards.filter(c=>!c.up&&c.s!=="blight"));if(c)c.up=pickOne(Object.keys(UPG));render()}
  if(a==="face"){const c=newCard("K","sword");S.cards.push(c);S.pile.push(c);render()}
  if(a==="reveal"){S.reveal=true;render()}
  renderDev()}
function newHandNow(){S.puppet=true;S.dread=100;newHand()}
let DEV=false;try{DEV=localStorage.getItem("bust-dev")==="1"}catch(e){}
function setDev(on){DEV=on;try{localStorage.setItem("bust-dev",on?"1":"0")}catch(e){}document.body.classList.toggle("devmode",on);const t=$("devToggle");t.setAttribute("aria-pressed",String(on));t.textContent="Dev mode: "+(on?"on":"off");$("dev").hidden=!on;if(!on&&S)S.devAuto=null;renderDev()}
$("devToggle").onclick=()=>setDev(!DEV);
{let gh=62;try{gh=+localStorage.getItem("bust-devgh")||62}catch(e){}const setGh=v=>{gh=Math.max(30,Math.min(85,v));document.documentElement.style.setProperty("--gh",gh+"vh")};setGh(gh);
  $("dev").addEventListener("pointerdown",ev=>{const h=ev.target.closest(".dev>header");if(!h||ev.target.closest("button"))return;ev.preventDefault();const y0=ev.clientY,g0=gh;
    const mv=e=>setGh(g0+(e.clientY-y0)/innerHeight*100),up=()=>{removeEventListener("pointermove",mv);removeEventListener("pointerup",up);try{localStorage.setItem("bust-devgh",gh)}catch(e){}};
    addEventListener("pointermove",mv);addEventListener("pointerup",up)})}
addEventListener("keydown",ev=>{if(ev.key==="`"){ev.preventDefault();setDev(!DEV)}});
setInterval(()=>{if(!DEV)return;const s=$("dev").querySelector(".dvs");if(s)s.textContent=devStatus();
  if(!S.devAuto||S.devBusy||beatOn||!scr.hidden||!S.enemy||S.enemy.hp<=0||S.hp<=0||S.over)return;
  if(S.phase==="player"&&!S.puppetHand){S.devBusy=true;devRig(S.devAuto).finally(()=>{S.devBusy=false})}
  else if(S.phase==="done"){newHand()}},600);
setDev(DEV);
$("deckBtn").onclick=()=>{if(scr.hidden&&S.cards)viewDeck(hideScreen)};
$("rulesBtn").onclick=()=>{if(scr.hidden)showRules(hideScreen)};
const trySkip=()=>{if(SKIPPABLE.includes(S.phase)||!$("tally").hidden){skipping=true;return true}return false};
stage.addEventListener("pointerdown",ev=>{if(!ev.target.closest("button,#foeplate,.coach"))trySkip()});
{const fp=$("foeplate");fp.onmouseenter=()=>showRule();fp.onmouseleave=()=>{clearTimeout(ruleT);hideRule()};fp.onfocus=()=>showRule();fp.onblur=()=>{if(!rulePinned)hideRule()};fp.onclick=toggleRule;fp.onkeydown=ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();ev.stopPropagation();toggleRule()}}}
addEventListener("keydown",ev=>{if(ev.key==="Escape"){if(escAction())ev.preventDefault();return}
  if(!scr.hidden&&/^[1-9]$/.test(ev.key)&&!ev.metaKey&&!ev.ctrlKey){const b=choices()[+ev.key-1];if(b&&!b.disabled){ev.preventDefault();b.focus();b.click()}}});
let gpPrev=[],gpOn=false;
function gpMove(d){const f=[...scr.querySelectorAll("button:not(:disabled),summary,input")].filter(b=>b.offsetParent);if(!f.length)return;const i=f.indexOf(document.activeElement);f[(i+d+f.length)%f.length].focus()}
function gpPoll(){const gp=[...(navigator.getGamepads?navigator.getGamepads():[])].find(g=>g&&g.connected);
  if(gp){const ax=gp.axes||[],b=gp.buttons.map(x=>x.pressed);b[12]=b[12]||ax[1]<-.6;b[13]=b[13]||ax[1]>.6;b[14]=b[14]||ax[0]<-.6;b[15]=b[15]||ax[0]>.6;
    const pr=i=>b[i]&&!gpPrev[i],coachOk=document.querySelector(".coach .btn");
    if(coachOk){if(pr(0))coachOk.click()}
    else if(!scr.hidden){if(pr(12)||pr(14))gpMove(-1);if(pr(13)||pr(15))gpMove(1);if(pr(0)&&document.activeElement&&scr.contains(document.activeElement))document.activeElement.click();else if(pr(0))gpMove(1);if(pr(1))escAction()}
    else{if(pr(0)&&trySkip()){}else if(pr(0))hit();if(pr(1))stand();if(pr(2))$("betBtn").click();if((pr(3)||pr(9))&&S.phase==="done"&&!$("nextBtn").hidden)newHand();else if(pr(9))$("setBtn").click();if(pr(8))$("deckBtn").click();if(pr(4))$("rulesBtn").click();if(pr(5))discard();
      if(pr(14))doubleDown();if(pr(12))$("splBtn").click();if(pr(15))$("yldBtn").click();if(pr(10)||pr(11))toggleRule()}
    if(b.some((x,i)=>x&&!gpPrev[i])&&!document.body.classList.contains("pad"))document.body.classList.add("pad");
    gpPrev=b}
  requestAnimationFrame(gpPoll)}
addEventListener("gamepadconnected",()=>{document.body.classList.add("pad");if(!gpOn){gpOn=true;gpPoll()}});
addEventListener("keydown",()=>document.body.classList.remove("pad"),true);
{const PADK={hitBtn:"A",standBtn:"B",betBtn:"X",nextBtn:"Y",dblBtn:"◀",splBtn:"▲",yldBtn:"▶",wheelBtn:"RB"};for(const id in PADK){const k=$(id)&&$(id).querySelector(".key");if(k)k.dataset.pad=PADK[id]}}
addEventListener("keydown",ev=>{if(!scr.hidden||ev.metaKey||ev.ctrlKey)return;const k=ev.key.toLowerCase();{const cb=document.querySelector(".coach .btn");if(cb&&k!=="escape"&&k!=="enter"&&k!==" "){if("hsdpyb".includes(k)&&k.length===1)cb.click();else return}}
  if(k==="h"||k==="arrowup"){ev.preventDefault();hit()}else if(k==="b"){$("betBtn").click()}else if(k==="s"||k==="arrowdown"){ev.preventDefault();stand()}
  else if((k===" "||k==="enter")&&trySkip()){ev.preventDefault()}else if(k==="x")discard();else if(k==="d")doubleDown();else if(k==="p")splitHand();else if(k==="y")yieldHand();else if(k==="r")$("rulesBtn").click();else if(k==="i")toggleRule();else if((k===" "||k==="enter")&&S.phase==="done"&&!$("nextBtn").hidden){ev.preventDefault();newHand()}});

S={hero:"gambler",jokers:[],cards:[],pile:[],disc:[],hand:[],dHand:[],enemy:{...FOES.dealer,key:"dealer",limit:21,atk:6,max:110,hp:110},route:[],node:0,hp:30,maxHp:30,gold:0,fight:0,asc:0,phase:"idle"};
/* hover tooltips: cards on the felt and the puppet itself */
const ctip=document.createElement("div");ctip.id="ctip";ctip.setAttribute("role","tooltip");stage.appendChild(ctip);let tipFor=null,tipT=0;
function placeTip(html,r,below){ctip.innerHTML=html;ctip.classList.add("on");const sr=stage.getBoundingClientRect(),tw=ctip.offsetWidth,th=ctip.offsetHeight;
  let x=r.left+r.width/2-sr.left-tw/2,y=below?r.bottom-sr.top+8:r.top-sr.top-th-8;if(!below&&y<4)y=r.bottom-sr.top+8;if(below&&y+th>sr.height-4)y=r.top-sr.top-th-8;
  ctip.style.left=Math.max(4,Math.min(sr.width-tw-4,x))+"px";ctip.style.top=Math.max(4,y)+"px"}
function hideTip(){ctip.classList.remove("on");tipFor=null}
function cardTip(cv){const cd=cv.__cd;if(!cd)return"";const dealer=!!cv.closest("#dCards");
  if(cd.down)return dealer?"<b>Face-down card</b><br>The dealer flips it when the puppet plays.":"<b>Fogged card</b><br>The fog hides it. You see it when the hand ends.";
  if(dealer){const v=cd.r==="A"?"1 or 11":["J","Q","K"].includes(cd.r)?"10":cd.r;let t=`<b>${cardName(cd)}</b><br>Worth ${v} to the puppet.`;
    const e=S.enemy;if(e&&e.key==="widow")t+=` <span class="st">Roulette Widow: matching colours hit harder.</span>`;return t}
  let st="";if(cd.cracked)st="This card broke the hand.";else if(cd.sticky)st="Stuck: glued here from last hand.";
  return cardInfo(cd,st).replace(" · worth","<br>Worth").replace(/\. <span/g,".<br><span")}
function foeTip(){const e=S.enemy;if(!e)return"";const parts=intent(e).split(" · ").filter((p,i)=>!(i>0&&stage.classList.contains("showrule")&&/:/.test(p)));
  return `<b>${e.n}</b> <span class="dim">${e.hp} / ${e.max} HP</span><br>`+parts.map(p=>p.charAt(0).toUpperCase()+p.slice(1)).map(p=>p.replace(/^(Boss|Mini-boss)$/,'<span class="st">$1</span>')).join("<br>")}
stage.addEventListener("pointerover",ev=>{const cv=ev.target.closest&&ev.target.closest("#dCards canvas,#pCards canvas");if(!cv)return;tipFor=cv;const go=()=>{if(tipFor===cv)placeTip(cardTip(cv),cv.getBoundingClientRect(),!!cv.closest("#dCards"))};go();setTimeout(go,170)});
stage.addEventListener("pointerout",ev=>{if(tipFor&&ev.target===tipFor)hideTip()});
function overFoe(ev){if(!ebox||!S.enemy||S.enemy.hp<=0)return false;const r=scene.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width*320,y=(ev.clientY-r.top)/r.height*200;
  return x>=ebox.x&&x<=ebox.x+ebox.w&&y>=ebox.y&&y<=ebox.y+ebox.h}
function foeRect(){const r=scene.getBoundingClientRect(),k=r.width/320,j=r.height/200;return{left:r.left+ebox.x*k,top:r.top+ebox.y*j,width:ebox.w*k,height:ebox.h*j,bottom:r.top+(ebox.y+ebox.h)*j}}
stage.addEventListener("pointermove",ev=>{if(tipFor&&tipFor!=="foe")return;const on=ev.pointerType==="mouse"&&overFoe(ev)&&!stage.classList.contains("ovl");
  stage.classList.toggle("foehov",on);if(on){tipFor="foe";placeTip(foeTip(),foeRect(),false)}else if(tipFor==="foe")hideTip()});
stage.addEventListener("pointerdown",ev=>{if(ev.pointerType!=="mouse"&&overFoe(ev)){tipFor="foe";placeTip(foeTip(),foeRect(),false);clearTimeout(tipT);tipT=setTimeout(hideTip,2600)}},true);
stage.addEventListener("pointerleave",()=>{hideTip();stage.classList.remove("foehov")});
render();showTitle();
}

</script>
</body>
</html>
