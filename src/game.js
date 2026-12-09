<script>
{
const PAL={O:"#0d0a1c",S:"#2a2150",M:"#3f3480",L:"#6a5bb8",R:"#e0507a",G:"#f2c45a",g:"#b9832f",y:"#fff0b8",a2:"#2f2660",K:"#edb898",k:"#b97a6e",B:"#e4ddf2",C:"#f3ead6",c:"#c9b9d8",F:"#1b3f63",H:"#2f6a94",W:"#3a2550",w:"#5c3d7a",A:"#161230",a:"#221b47",P:"#1c1638",p:"#120e26"};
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
 empress:{n:"III · The Empress",d:"Cups heal double."},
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
 gambler:{n:"The Gambler",sp:"HERO",hp:36,suits:["cup","sword"],d:"Sees the enemy's face-down card. Starting deck: A to 10 of Cups (heal when you win) and Swords (+4 chips). 36 HP."},
 magician:{n:"The Magician",sp:"MAGICIAN",hp:32,suits:["sword","wand"],d:"Starts with a random joker. Starting deck: A to 10 of Swords (+4 chips) and Wands (burn 4, even on a loss). 32 HP."},
 witch:{n:"The Moon Witch",sp:"WITCH",hp:34,suits:["cup","coin"],d:"Half damage when busting; Cups heal 1 extra. Starting deck: A to 10 of Cups (heal when you win) and Coins (+3 gold). 34 HP."}};
const FOES={
 slime:{n:"Chip Slime",sp:"SLIME",stand:15,skill:"Sticky",d:"glues one of your cards into your next hand"},
 mirror:{n:"Mirror Imp",sp:"MIRROR",stand:16,skill:"Copycat",d:"copies your last card into its own hand when you stand"},
 rogue:{n:"Pickpocket",sp:"ROGUE",stand:17,skill:"Ace up the sleeve",d:"once per fight, swaps a card for an Ace to steal a win"},
 dealer:{n:"Bone Dealer",sp:"DEALER",stand:17,skill:"Card counter",d:"keeps hitting until it beats your total"},
 knight:{n:"Card Knight",sp:"KNIGHT",stand:19,skill:"Shield",d:"blocks your highest card's chips",block:true},
 fog:{n:"Fog Witch",sp:"FOG",stand:19,skill:"Fog",d:"your third card onward stays face-down until you stand"},
 house:{n:"The House",sp:"HOUSE",stand:21,skill:"House rules",d:"a new rule every hand, and it wins ties",ties:true}};
const FLOORS=[{pool:["slime","mirror"],hp:55,atk:4},{pool:["rogue","dealer"],hp:85,atk:5},{pool:["knight","fog"],hp:125,atk:7,mini:true},{pool:"rest",hp:120,atk:6},{pool:["house"],hp:230,atk:9,boss:true}];
const RULES=[{k:"low",n:"Aces are low",d:"your Aces only count as 1"},{k:"royal",n:"Royal court",d:"your J, Q and K count as 5"},{k:"nosword",n:"Blunt blades",d:"Swords give no chips"},{k:"toll",n:"Toll",d:"every hit costs 1 HP"},{k:"lucky",n:"Lucky night",d:"+2 mult on every win"}];
function makeRoute(){const used=[];return FLOORS.map(f=>{const pool=f.pool==="rest"?["slime","mirror","rogue","dealer"].filter(k=>!used.includes(k)):f.pool;const k=pickOne(pool);used.push(k);return k})}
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
  rows.forEach((r,y)=>{const o=dy?dy(y):0;for(let i=0;i<r.length;i++){const ch=flip?r[r.length-1-i]:r[i];if(ch!=="."){x.fillStyle=PAL[over&&ch!=="O"?over:ch];x.fillRect(ox+i*sc,oy+y*sc+o,sc,sc)}}});
}
function glyph(x,rows,ox,oy,k,sc=1){rows.forEach((r,y)=>{for(let i=0;i<r.length;i++)if(r[i]!==".")rect(x,ox+i*sc,oy+y*sc,sc,sc,k)})}
function frame(x,k,dotted){for(let i=1;i<23;i++)for(const j of [1,30])if(!dotted||i%2)rect(x,i,j,1,1,k);for(let j=1;j<31;j++)for(const i of [1,22])if(!dotted||j%2)rect(x,i,j,1,1,k)}
function cardCanvas(cd){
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
const cardName=cd=>cd.s==="blight"?"Curse: "+BLIGHT[cd.r].n:cd.down?"Face-down card":(cd.sticky?"Stuck ":"")+(cd.up?UPG[cd.up].n+" ":"")+cd.r+" of "+cd.s+"s";
function spriteCanvas(name){const r=SP[name],c=mk(r[0].length,r.length);spr(c.getContext("2d"),r,0,0);return c}

/* ---------- scene ---------- */
const scene=$("scene"),sx=scene.getContext("2d");
/* Gambler: "8-Bit Heroes2) Gunner" demo idle frames by Sagak Art (Pururu), used in-game under its licence */
const GUN=new Image(),GUNW=32,GUNH=59;let GUNHIT=null;GUN.onload=()=>{const c=mk(GUN.width,GUN.height),x=c.getContext("2d");x.drawImage(GUN,0,0);x.globalCompositeOperation="source-atop";x.fillStyle="#fff0b8";x.fillRect(0,0,c.width,c.height);GUNHIT=c;if(typeof showTitle==="function"&&!scr.hidden&&scr.querySelector(".titlemask"))showTitle()};GUN.src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAAA7CAYAAAAtiYXdAAAKX0lEQVR42u2dX2hUVx7Hv3dyEULRcX3Q1FayZo2j6TZZwQFLC20fk4fQRdnFYlAMpPu6DGWrPi5FoYR9lAqRFKVCQQpZmHkshS4JjJCatNFJbECsOubBOg0iCHH2YXJuzj1z/t1z750z0XNAnMzcuZ/v/f2+55x77j33DOBK25Xe7oF6b/dA/VXlt7JkXAL4bNsGuP6/72BTg21+q3KQcQngswnfZmWgY2BDRzvx0yq+SsDRdz+sL9296REhS3dveq0MQBvwuTpUJSmdhE20vKr8tDzguwQ0f4/weDoGczX05bqC9xcqVZQqWQDAYK5GfWOgHicGy0uL6Ond3/Q+yxdr2Nz8uB7QZfsuAerg01pYdl+uC325xuvxqQ2NheFOjE+ZaVi6e9P79NQnQSX8YvLLUI9EeKwGOg6bma/yQGG4M7H8ZyQBCP6mA0BAbAAKw50YzNVQqmRRqmRRGO40Pn9rB/7Rdz/E8tJiU2UYn3om/N5grhbqBQZztVjnsCxfp7Aa4hTbfGL+5aVFsD1yUvnPuATIK+Hy0iLI/yo9jZawK+gl2N4iDl8nHiw/TgW0zW9V/jMuAfo9UasLzTcxQ5wKaJvfqvz7OueCcQJQqjyLGwRrfLrQFYGcBtEtTVyzgXMdXMWnNbxs/Fbl33cJkLNlJieD3v2vdeCXX58DAP705mP05bqwUKmub5U1YvO6cd4xEg0vG1+nAUoi/178ADwLTMALQKmSjXRJsh34uueQRA+dEKKDLotP17Q0RGGLNLzM/DTy77kExOPTGsjlOPYyHdGnq0E2wDPVQOKj0tAufNNGSJR/EdtzCdDn62ohLY+pBl0tpho2A5/HjpN/tqcmGjyXALWGU11bAQCT1VUAwKmurcFrXU1sgqLEgMen/9bRsBn5aeSf5XsuAXr8yeoqypeOAwDyY9eklSDJqRpp8E0aANv8pPLPNoCeS4B+TzRxeh8AoP9IHvmxa5g4vQ+jl++gfOk48mPXQLYZvXwn0XlRcflxNdjkJ51/VkdG5wsENDdTxtxMGeVLxzFZXQ0CQoTRQeLth/yLKtgmnxe0uZlyiNfx/j/xwa56wCb/k5YqievhpvwkNNjkJ51/RJkK4RIQ1sC2bP1H8ug/ksfa9//BF//+OPi7/0g+2OZU19ZE5rSb8pHgTSlb/DTz70cLAOp0DSMHSgIQKpxuMH4C7PFpDXQieMmmE2STP1ldDUwwmcDsWJv8OPmX8b04d0knTu8TBoC0FvSAJYnpyTb4bAv+3t9GAAA/fHOFqyE/dg1JPsBhyqe/m8QYwBY/Tv5VYxDPJUDNHFrL4tDruwAAn68sYnf/YfQcOBhoYMvu/sN4MHcj1gDQNp/WEIefdKMXNf+IOhWinQJgi9/bPVCnmWz5fGUx4PQcOBjSQNhDaxtzYIodtchXvmzyVRpkOdjdfxgAAg0m7Fbm32vXANjiq8xHyuzDRyh28G/E0OaLakLbfFoDAK4Oms32NputAnomARCJYOFxW0AVn+0Ok+CLAj/78JHUEHQ59Pqupvd0ddjmizTw+KJKmHYFTNJ/ni6cFwBiwjRaQB2+SIMpn2bTZtIxIVuOXZwBAJz7aK+2Btt8lQYRn1cBWX4a+U/Cf76qmyVQXhDO7dzfFADewZsWlj/78FFTIM7t3J84X2QwWoOOCX8qP21KTLFbfTnQNl+kQ5QDkRaaH5XdKv/5SSSBt23SwWdborT4xY4aiiu1pqsvKhOwiZv9aO/6Z49C+1YV23yd/NM5EG0bt/Frlf+U06FF52JsrWM/452H6nbBNvi93QN1+pxy+fat0OBOdl4uS96xizM4dHRHaIDI02CbL5uBKRuUyzQcuzgTOgUymY6edv65iSADS1USVAkgAaBbHlXwRSYQJYGnwYRPHzevkCsNOldoWG3FjlowQCODNFaHbT4v/ixbp0LI+KrKZ8N/nk4AdM0YNwAyE9BJMOXrmm/59q3QfnoOHAzeU7XKPDZ9eY5nQtt8VfxZPTo+EPFlHrDhv6YxAA/OXmMtzt1AcaWmHQDyvfX/66LWR2YCOoGmfFlZvn0rOHbacHTl291/GHTrRHRwSwf/rmy78lXxfzB3I7jsSPQlybflPz/tAEQpMhMkxecFYf11nU4AfX2Ztygu0SE6DkSf7WiNr4o/z8C6fJI3Wfxt+s/XNaBuAETdpSoAKhMkxZeVB3M3mraPegdTxNfZr02+LP7f/3dCe1Vs08pny39+lFaI/ZwF9hw4GAB1TjsMTGjE1zXV9uer2PmH7WBXExDFR5e//Xn4yaUnW/hz1G3zRfGPy9eJvy3/eToPIbMzK6UDj+uPGyPx9Utvuo8k9nYP1FkDsEuamPJpAzzZspU7+GNXneY9PG/KZ59RZZ9Jts23HX+b/vN1WyF6zRx2gaITJ+/j6ldv4MTJ+wF49vpjnD3bgVIlGwRAdvAA8M7bL9CX28I1QRz+O2+/oJLPXwtoej4TrG6mWjMoKp+OAQBsxyp612/K2Obbjr9t//k6JmTLQqUaEnH1qzeou287qNfbgn3KDl7XBKb86fmMNPnT8xmMHtsJ0Roycfl0DHhGsM23HX+b/vOjBIFem59sQ5+nYmoPrnx2DwAwcmFPKMEAgC3ioOqYwJQvSz79+YmT94OANlqbcKJM+RAu3dHo0m3yyf5txt+m//woJrzy2T38Of/axh23oztwvjAU2n7kQhEAgvfPjBeVPYCuCUz5pUq26YcrWHMtVKrB/JGFSrURNCZgpnxeEidO70Opcgftwk8z/qrKZ9N/3IEYHQT652fIAOOn8lOMXNiD84UhvHXoL0JT/zz7YyCCGFA0ACOff/zX3wEAX3+7DdPzmeC8rbd7oB6XTyd/9PKd0Pkte+75r7/vbdomDp8u5MFusv924NuMv03/+bzzK1FLtDGy3qGE87ovttUJj8obJvjl1z9u1P5/7A093ByXL1o3hiT4ydO10OJLbEWNw2eN1258m/G36T8/ShB0a5ws+LJLUyoTJMEfFSyXQjj5MQgfoo/DZ5cUYRntwLcf/9b7z9c1oegaLA0lXS17Xna+MIRRzrmgiQmT4ov2HfXOqy7/zDi0noWwybcdfxv+U84LJ3B6p2wt/Hn2RyGcFhdndQDHf7X4rfKfH6Ul4nU/sm4n6eL4rw6/Vf7zTb/YysA7vuOnxfd1uqKpq2eFrQHd/aRRHN/x0+Rn4tQ2Aqe7qzPjxcQD4viOnxbfjypCVvPomw1pBcHxHT9Jvq/qfgrDnczONl4Xhju5k5XY6bfk7uLIhWjrwji+46fN1+oByC1oMLPvdMvX324LRJgUx3f8tPhaYwAaSL/e+DXwxmWrUiUbmvrKijAtju/4afE9nR+O5v1Ct+jXFsnELraoHoZxfMe3wffVNyMG6kAV7LRVoHm6Lu+X1qfnM+vTUTfmv+sGwvEdP22+rzuTjvwE/cpvT7Tm94fh7OAk2mDI8R0/Lb4ftQtaqLxo2jFSvAni+I6fJt+Pev7V+Jv/xFLaB+/4jp80X9oD8AYfskFF48eIw9uVH5qLc3zHT5v/fxtBAUOio8vZAAAAAElFTkSuQmCC";
function gunCanvas(){const c=mk(GUNW,GUNH);if(GUN.complete&&GUN.naturalWidth)c.getContext("2d").drawImage(GUN,0,0,GUNW,GUNH,0,0,GUNW,GUNH);return c}
const SLOTS=[50,71,232,253];
function makeBg(stage){const c=mk(320,200),x=c.getContext("2d");
  rect(x,0,0,320,100,"A");
  for(let yy=36;yy<100;yy++)for(let xx=0;xx<320;xx++)if(((xx*3+yy*7)%11)<((yy-36)/64*7))rect(x,xx,yy,1,1,"a");
  rect(x,0,34,320,1,"S");
  const PIL=[2,310];
  SLOTS.forEach((sxp,si)=>{const dead=stage>=1&&si%3===0;
    rect(x,sxp+2,58,13,3,"S");rect(x,sxp,61,17,35,"S");rect(x,sxp,61,17,1,"w");rect(x,sxp+3,66,11,8,"O");rect(x,sxp+4,67,3,6,dead?"O":"P");rect(x,sxp+7,67,3,6,dead?"O":"P");rect(x,sxp+10,67,3,6,dead?"O":"P");
    rect(x,sxp+3,78,11,2,"P");rect(x,sxp+17,64,1,9,"w");rect(x,sxp+16,62,3,2,dead?"S":"R");rect(x,sxp+6,56,5,2,dead?"S":"g");if(stage>=2&&dead){rect(x,sxp+1,90,15,6,"P")}});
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
let bob=0,bobT=0,hitFx={hero:0,en:0},knock=0,frozenUntil=0,parts=[],last=0,atk=null;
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
  let ho=0,eo=0,slash=null;
  if(atk){const a=t-atk.t0,off=a<110?-10*(a/110):a<230?-10+190*((a-110)/120):a<470?180*(1-(a-230)/240):null;
    if(off===null)atk=null;else{if(atk.who==="hero")ho=off;else eo=off;if(a>=225&&a<420)slash={who:atk.who,k:(a-225)/195}}}
  sh(32+Math.round(ho/2),12);if((S.hero||"gambler")==="gambler"&&GUN.complete&&GUN.naturalWidth){const fr=reduce?0:((t/140)|0)%6;sx.drawImage(hitFx.hero>0&&GUNHIT?GUNHIT:GUN,fr*GUNW,0,GUNW,GUNH,16+Math.round(ho),133-GUNH,GUNW,GUNH)}else spr(sx,SP[HEROES[S.hero||"gambler"].sp],16+Math.round(ho),92,2,false,hitFx.hero>0?"y":null,y=>y<10&&bob?1:0);
  let ecx=252;
  if(S.enemy&&(S.enemy.hp>0||t<(S.enemy.dying||0))){const e=S.enemy,r=SP[e.revealed?"HOUSE2":e.sp],w=r[0].length*2,h=r.length*2,ex=304-w+Math.round(knock)-Math.round(eo);ecx=ex+w/2;
    const dying=e.hp<=0,fall=dying?Math.min(1,1-((e.dying-t)/520)):0,top=132-h+(e.sp==="SLIME"&&!bob?2:0);
    {const sway=Math.round(Math.sin(t/800)*2)-Math.round(eo*.5),cbx=ex+w/2+sway,cby=dying?-20:6,col="c";
      const pts=e.sp==="SLIME"?[[ex+5,top+16],[ex+w-5,top+16]]:[[ex+4,top+Math.round(h*.62)],[ex+w/2,top+1],[ex+w-4,top+Math.round(h*.62)]];
      if(!dying)rect(sx,cbx-14,cby,28,2,"g");
      pts.forEach(([px,py],k)=>{const sxs=cbx-12+k*(24/(pts.length-1)),n=Math.max(Math.abs(px-sxs),Math.abs(py-cby));const lim=dying?Math.floor(n*(0.35-fall*.3)):n;
        for(let s=0;s<=lim;s++)rect(sx,Math.round(sxs+(px-sxs)*s/n),Math.round(cby+2+(py-cby-2)*s/n),1,1,col)})}
    if(dying){sx.save();sx.translate(0,Math.round(fall*fall*18))}
    sh(ex+w/2,e.boss?18:12);
    if(e.sp==="SLIME")spr(sx,r,ex,132-h+(bob?0:2),2,true,hitFx.en>0?"y":null);
    else spr(sx,r,ex,132-h,2,true,hitFx.en>0?"y":null,y=>y<(e.boss?15:10)&&!bob?1:0);
    if(dying)sx.restore()}
  {const dr=S.dread||0;
    if(dr>=55&&!reduce){const ph=(t%16000)/16000;if(ph<.55){const hxp=Math.round(-30+ph/.55*380),r=SP.HOUSE;for(let y=0;y<12;y++)for(let i=0;i<24;i++)if(r[y][i]!==".")rect(sx,hxp+i,45+y,1,1,"O");if(((t/700)|0)%6){rect(sx,hxp+8,51,2,1,"R");rect(sx,hxp+14,51,2,1,"R")}}}
    if(dr>=75){const c=dr>=100?"R":"c";[[20,104],[44,104]].forEach(([px,py])=>{const X=px+Math.round(ho);for(let y=0;y<py;y+=1)rect(sx,X+Math.round(Math.sin((t/700)+y*.05)),y,1,1,c)});if(S.puppet)rect(sx,14+Math.round(ho),5,36,2,"g")}}
  if(S.dread>0){const hy=Math.round(4+(72-4)*Math.min(1,S.dread/100)),hx=32+Math.round(ho)+Math.round(Math.sin(t/650)*2);for(let y=0;y<hy;y++)rect(sx,hx,y,1,1,S.dread>=75?"R":"c");rect(sx,hx-1,hy,3,1,S.dread>=75?"R":"c")}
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
function drawP(){if(!S.pile.length){if(!S.disc.length)return null;S.pile=shuffle(S.disc);S.disc=[];sfxPlay("shuffle",.7);floater("Reshuffle","hero","#b4a8d8")}return S.pile.pop()}
function drawE(){if(S.edeck.length<8)S.edeck=houseDeck();return S.edeck.pop()}
function bustRisk(){const src=S.pile.length?S.pile:S.disc;if(!src.length)return 0;return src.filter(c=>pTotal([...S.hand,c])>21).length/src.length}

const RIDX=r=>RANKS.indexOf(r);
function isRun(h){if(h.length<3||h.some(c=>c.up==="wild"||c.s==="blight"))return false;const ix=h.map(c=>RIDX(c.r));
  const t=a=>{const s=[...new Set(a)].sort((x,y)=>x-y);return s.length===h.length&&s[s.length-1]-s[0]===s.length-1};return t(ix)||t(ix.map(i=>i===0?13:i))}
function score(h){
  const p=pTotal(h),e=S.enemy,steps=[{label:`Total ${p}`,chips:p}];
  const n=s=>h.filter(c=>c.s===s).length,up=u=>h.filter(c=>c.up===u).length;
  if(n("sword")&&!(S.rule&&S.rule.k==="nosword"))steps.push({label:`Swords +${n("sword")*4}`,chips:n("sword")*4});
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
  if(burn){tick(`Wands burn +${burn}`);await wait(step)}
  sfxPlay("dice",.6);await reel($("rpay"),sc.total+burn,true);T.classList.add("jackpot");tone(pitch,.18,"triangle");
  await wait(step*3);
}
function endTally(){const T=$("tally");T.classList.add("out");setTimeout(()=>{T.hidden=true;T.classList.remove("out")},250);setTimeout(()=>stage.classList.remove("tallying"),reduce?300:1500)}
function newRun(hero,keep){
  const asc=keep?S.asc+1:0;
  const cards=keep?S.cards:HEROES[hero].suits.flatMap(s=>RANKS.slice(0,10).map(r=>newCard(r,s)));
  S={hero,asc,cards,jokers:keep?[...S.jokers]:[],gold:keep?S.gold:5,maxHp:HEROES[hero].hp,hp:HEROES[hero].hp,fight:0,won:keep?S.won:0,removeCost:keep?S.removeCost:5,route:makeRoute(),node:0,
     pile:[],disc:[],edeck:houseDeck(),hand:[],dHand:[],phase:"idle",over:false};
  if(hero==="magician"&&!keep)S.jokers.push(pickOne(Object.keys(JOKERS)));
  startFight();
}
let ruleT=0,rulePinned=false;
function showRule(ms){stage.classList.add("showrule");$("foeplate").setAttribute("aria-expanded","true");clearTimeout(ruleT);if(ms)ruleT=setTimeout(hideRule,ms)}
function hideRule(){if(rulePinned)return;stage.classList.remove("showrule");$("foeplate").setAttribute("aria-expanded","false")}
function toggleRule(){rulePinned=!rulePinned;if(rulePinned)showRule();else{clearTimeout(ruleT);hideRule()}}
function startFight(){
  const f=FLOORS[S.fight],key=S.route[S.fight],b=FOES[key],m=1+.25*S.asc;
  S.enemy={...b,key,mini:!!f.mini,boss:!!f.boss,hp:Math.round(f.hp*m),max:Math.round(f.hp*m),atk:Math.round(f.atk*m),limit:f.boss?25:f.mini?23:21,stand:b.stand,sleeve:key==="rogue"};
  if(f.boss)setTimeout(maskDrop,250);setTimeout(()=>showRule(4000),f.boss?3400:400);S.sunUsed=false;S.stick=null;S.glued=null;S.rule=null;S.dread=Math.min(30,S.fight*6);S.puppet=false;music(f.boss?"boss":S.fight>=2?"battle2":"battle1");sfxPlay("shuffle",.7);S.pile=shuffle([...S.cards]);S.disc=[];S.hand=[];S.dHand=[];S.edeck=houseDeck();hideScreen();newHand();
}
function newHand(){
  const keep=S.stick&&S.cards.includes(S.stick)?S.stick:null;S.stick=null;
  S.disc.push(...S.hand.filter(c=>c!==keep));S.hand=keep?[keep]:[];
  while(S.hand.length<2){const c=drawP();if(!c)break;S.hand.push(c)}
  skipping=false;S.dHand=[drawE(),drawE()];S.puppetHand=false;S.wheelUsed=false;S.phase="player";S.reveal=false;S.scattered=false;S.fogOpen=false;S.glued=keep;S.bet=0;S.hitThisHand=false;
  if(S.enemy.key==="house"){S.rule=pickOne(RULES.filter(r=>r!==S.rule));setTimeout(()=>floater(S.rule.n,"mid","#f2c45a"),150);setTimeout(()=>showRule(3500),200)}
  render();log(`Your move.`+(keep?` Your <b>${keep.r} of ${keep.s}s</b> is stuck from last hand.`:""));
  coach("goal",".handzone>.who","Get closer to 21 than the puppet without going over. Your total is here, and the line under it says if you're ahead or behind.");
  coach("hit","#hitBtn","Hit draws a card from your own deck. The bust risk under your total is your chance of going over.");
  coach("stand","#standBtn","Stand to lock in. The enemy then plays its hand. Win and you hit it; lose and it hits you.");
  coach("intent","#foeplate","Every puppet bends one rule. Hover or tap its plate to read it, or press I to pin it open.");
  coach("bet","#betBtn","Blood bet: before you hit, stake 3 or 6 HP. Win and the hand gets bonus mult; lose or bust and you lose the stake as well.");
  if(S.hand.some(c=>c.s==="blight"&&c.r==="!")&&pTotal()<21){log("A <b>Screamer</b> shrieks in your hand. You're forced to hit.");setTimeout(()=>hit(true),700)}
  coach("trail","#trail","Your route: fights, the Cashier's Cage, the Fortune Machine, then the boss. Tap a stop to see what's there.");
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
  if(t>21){await bustFx();resolve()}
  else if(t===21){render();moment21();setTimeout(stand,600)}
  else{if(risky)render();if(c.s==="blight"&&c.r==="!"){sfx.bust();shake(1);floater("It screams!","hero","#e0507a");log("A <b>Screamer</b>! You're forced to hit again.");setTimeout(()=>hit(true),650)}}
}
async function bustFx(){S.phase="busting";S.crack=true;render();log(`<b>Bust on ${pTotal()}!</b>`);S.crack=false;bigResult("bust");
  await wait(240);
  [...$("pCards").children].forEach(c=>{c.style.setProperty("--dx",(Math.random()*160-80)+"px");c.style.setProperty("--dr",(Math.random()*100-50)+"deg");c.classList.add("scatter")});
  shake(3);flash("#e0507a",.4);buzz([60,40,140]);await wait(460);S.scattered=true}
function moment21(){flash("#f2c45a",.3);stamp("21!","#f2c45a");sfx.chord();buzz(30);
  for(let i=0;i<6;i++)setTimeout(()=>floater("✦","hero","#fff0b8"),i*70);if(has("star"))jig("star")}
function discard(){if(S.phase!=="player"||!has("wheel")||S.wheelUsed||S.hand.length<3)return;S.disc.push(S.hand.pop());S.wheelUsed=true;sfx.coin();jig("wheel");render();log("The Wheel turns. Last card discarded.")}
async function stand(){
  if(S.phase!=="player")return;
  if(fogged()&&S.hand.length>2){S.fogOpen=true;S.phase="dealer";render(true);sfx.card();log("The fog lifts…");await wait(600);
    if(pTotal()>21){await bustFx();return resolve()}if(pTotal()===21)moment21()}
  S.phase="dealer";S.reveal=true;render();
  const t=pTotal();log(S.puppetHand?`The House stands you on <b>${t}</b>.`:`You stand on <b>${t}</b>. ${S.enemy.n} plays…`);
  if(has("hanged")&&t<=14){dmgEnemy(8,"gold");jig("hanged");log("The Hanged Man strikes for <b>8</b>.");await wait(450);if(S.enemy.hp<=0)return resolve()}
  if(S.enemy.key==="mirror"&&S.hand.length){const c=S.hand[S.hand.length-1];S.dHand.push({r:c.r,s:c.s});sfx.glass();floater("Copied!","en","#e4ddf2");log(`The Mirror Imp copies your <b>${c.r}</b>.`);render(true);await wait(550)}
  const counter=S.enemy.key==="dealer";
  while(true){const d=total(S.dHand,S.enemy.limit);if(d>S.enemy.limit)break;if(counter?d>t:d>=S.enemy.stand)break;await wait(480);S.dHand.push(drawE());sfx.card();render(true)}
  await wait(350);resolve();
}
function floater(txt,who,color){if(who==="mid")return centre(()=>floatNow(txt,who,color),750);floatNow(txt,who,color)}
function floatNow(txt,who,color){const f=document.createElement("div");f.className="float";f.textContent=txt;f.style.color=color;
  f.style.left=(scene.offsetLeft+scene.offsetWidth*(who==="en"?.9:who==="mid"?.5:.1))+"px";f.style.top=(scene.offsetTop+scene.offsetHeight*(.3+Math.random()*.12))+"px";$("stage").appendChild(f);setTimeout(()=>f.remove(),1150)}
const stage=$("stage");
function attack(who){if(reduce)return Promise.resolve();atk={who,t0:performance.now()};sfx.swing();return new Promise(r=>setTimeout(r,230))}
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
function bigResult(kind){if(kind==="bust"){stamp("BUST","#e0507a","bust");tone(220,.5,"sawtooth",-180,.06)}
  else if(kind==="win"){stamp("WIN","#f2c45a","win");flash("#f2c45a",.2);sfx.chord()}
  else if(kind==="defeat"){stamp("DEFEAT","#b4a8d8","defeat");const st=stage;st.classList.remove("dim");void st.offsetWidth;st.classList.add("dim");tone(196,.9,"triangle",-90,.05)}}
function addDread(n){const before=S.dread||0;S.dread=Math.max(0,Math.min(100,before+n));
  if(n>0)setTimeout(()=>coach("dread","#gauge","Dread rises when you push your luck, bust or lose. When it fills, The House takes your strings and plays a hand to bust you. Wins and exact 21s calm it."),900);
  if(before<75&&S.dread>=75){tone(70,1,"sine",-10,.07);vig();floater("The strings draw closer","hero","#e0507a")}
  if(before<100&&S.dread>=100&&!S.puppet){S.puppet=true;setTimeout(()=>{tone(55,1.4,"sawtooth",-15,.07);floater("Your strings tighten","mid","#f28aa6");render()},1100)}}
async function puppetPlay(){S.phase="puppet";S.puppets=(S.puppets||0)+1;render();S.puppetHand=true;stamp("PUPPETED","#ffd7e3","puppet");shake(2);log("The strings pull taut… <span class=\"skiphint\">Tap or Space to skip</span>");
  await wait(1300);while(pTotal()<21){const c=drawP();if(!c)break;S.hand.push(c);shake(1);tone(150,.08,"square",-60,.05);render("draw");if(!skipping)await drawAnim;await wait(380)}
  S.dread=35;S.slack=true;tone(330,.4,"sine",80,.04);if(pTotal()>21){await bustFx();return resolve()}S.phase="player";stand()}
function maskSlip(){const e=S.enemy;if(e.key!=="house"||e.revealed||e.hp<=0||e.hp>e.max/2)return;e.revealed=true;e.atk+=2;applyDecay();
  setTimeout(()=>{flash("#e0507a",.5);shake(3);stamp("THE MASK SLIPS","#e0507a");tone(70,1.2,"sawtooth",-20,.08);buzz([80,60,200]);log("<b>The House's mask slips.</b> Something underneath is grinning. It now hits for "+e.atk+".")},420)}
function dmgEnemy(n,col){S.enemy.hp=Math.max(0,S.enemy.hp-n);maskSlip();const stop=reduce?0:Math.min(160,40+n/3);frozenUntil=performance.now()+stop;sfx.hit();
  setTimeout(()=>{hitFx.en=220;knock=Math.min(14,4+n/20);floater("-"+n,"en",col==="gold"?"#f2c45a":"#f3ead6");shake(n>=150?3:n>=60?2:1)},stop)}
function deathFx(){const e=S.enemy,r=SP[e.sp],cx=304-r[0].length,cy=132-r.length;e.dying=performance.now()+520;tone(1800,.08,"triangle",-1200,.05);setTimeout(()=>tone(1500,.08,"triangle",-1100,.05),70);
  setTimeout(()=>{burst(cx,cy+16,e.boss?80:44);flash("#fff0b8",.25);shake(2);sfx.chord();coinFly(8)},260)}
function coinFly(n){const st=stage.getBoundingClientRect(),gd=$("gold").getBoundingClientRect(),x0=st.left+st.width*.9,y0=st.top+st.height*.6;
  for(let i=0;i<n;i++){const c=document.createElement("div");c.className="coin";c.innerHTML=CHIP;c.style.left=x0+"px";c.style.top=y0+"px";document.body.appendChild(c);
    setTimeout(()=>{c.style.transform=`translate(${gd.left-x0}px,${gd.top-y0}px) scale(.6)`;c.style.opacity=".5"},30+i*70);
    setTimeout(()=>{c.remove();sfx.coin();popEl($("gold"))},640+i*70)}}
function dmgHero(n){if(S.god){floater("0","hero","#b4a8d8");return}S.hp=Math.max(0,S.hp-n);hitFx.hero=220;floater("-"+n,"hero","#e0507a");sfx.hit();shake(n>=10?3:2);vig();buzz(60)}
function heal(n){if(n<=0)return;S.hp=Math.min(S.maxHp,S.hp+n);floater("+"+n,"hero","#7fd3b5")}

async function resolve(){
  const e=S.enemy,p=pTotal(),cnt=s=>S.hand.filter(c=>c.s===s).length,ups=u=>S.hand.filter(c=>c.up===u);
  let d=total(S.dHand,e.limit);
  if(p<=21&&e.sleeve&&e.hp>0&&(d>e.limit||p>d)){let best=null;
    S.dHand.forEach((c,i)=>{const h2=S.dHand.map((x,j)=>j===i?{r:"A",s:x.s}:x),d2=total(h2,e.limit);if(d2<=e.limit&&d2>=p&&(!best||d2>best.d))best={d:d2,h:h2}});
    if(best){e.sleeve=false;S.dHand=best.h;d=best.d;S.reveal=true;render(true);floater("Ace up the sleeve!","en","#f2c45a");sfx.crack();shake(1);await wait(750)}}
  S.phase="done";S.reveal=true;
  let msg="";const slack=S.slack?"The strings go slack. ":"";S.slack=false;
  if(p>21){
    S.busts=(S.busts||0)+1;let dmg=e.atk+(p-21);if(S.hero==="witch")dmg=Math.ceil(dmg/2);dmg+=S.bet||0;sfx.bust();addDread(25);
    if(has("tower")){jig("tower");dmgEnemy(dmg,"gold");msg=`<b>Bust on ${p}</b>, but The Tower falls on ${e.n} for <b>${dmg}</b>.`}
    else{dmgHero(dmg);msg=`<b>Bust on ${p}!</b> You take <b>${dmg}</b> (${e.atk} hit + ${p-21} over${S.bet?` + ${S.bet} staked`:""}${S.hero==="witch"?", halved by the Moon":""}).`;coach("bust","#risk","Busting hurts: you take the enemy's hit plus every point you went over 21. Keep an eye on the bust risk.")}
  }else{
    const burn=cnt("wand")*4,dBust=d>e.limit,win=dBust||p>d,tie=p===d&&!dBust;
    if(win){
      const sc=score(S.hand);S.phase="scoring";addDread(p===21?-25:-12);render();
      await runTally(sc,burn);endTally();bigResult("win");await wait(300);S.phase="done";if(sc.sun)S.sunUsed=true;
      const dmg=sc.total;
      await attack("hero");dmgEnemy(dmg+burn);sfx.win();coach("score","#proj","Damage is chips × mult, paid out on the reels. Your total gives the chips; patterns like pairs, flushes, runs and exact 21 add mult. This line previews what your hand would hit for.");
      const cups=cnt("cup")*((has("empress")?4:2)+(S.hero==="witch"?1:0));heal(cups);if(cups&&has("empress"))jig("empress");
      const coins=2+cnt("coin")*3+ups("gilded").length*3;S.gold+=coins;setTimeout(sfx.coin,200);
      msg=dBust?`${e.n} busts on ${d}! You hit for <b>${dmg+burn}</b>.`:`<b>${p}</b> beats ${d}. You hit for <b>${dmg+burn}</b>.`;
      if(cups)msg+=` Cups heal ${cups}.`;msg+=` +${coins} gold.`;
      const broke=ups("glass").filter(()=>Math.random()<.25);
      if(broke.length){S.cards=S.cards.filter(c=>!broke.includes(c));S.hand=S.hand.filter(c=>!broke.includes(c));setTimeout(()=>{sfx.glass();floater("Shattered","mid","#e4ddf2")},350);msg+=` ${broke.length} glass card${broke.length>1?"s":""} shattered.`}
    }else if(tie&&!e.ties){if(burn)dmgEnemy(burn,"gold");msg=`Push on ${p}.`+(burn?` Wands burn for ${burn}.`:"")}
    else{if(burn)dmgEnemy(burn,"gold");if(!tie&&d<=e.limit)S.shortLosses=(S.shortLosses||0)+1;addDread(tie?4:12);await attack("en");dmgHero(e.atk+(S.bet||0));bigResult("defeat");if(S.bet)msg+=`Your blood bet of ${S.bet} HP is lost. `;
      msg+=(tie?`Tie on ${p}, and the House wins ties.`:d>21?`${e.n} holds ${d}, under its limit of ${e.limit}. You take <b>${e.atk}</b>.`:`${d} beats your ${p}. You take <b>${e.atk}</b>.`)+(burn?` Wands burn for ${burn}.`:"")}
    if(p===21&&e.limit>21&&e.hp>0){e.limit--;e.stand--;setTimeout(()=>{sfx.crack();floater("Ceiling cracked","mid","#f2c45a")},250);msg+=` <b>Ceiling cracked:</b> it now busts over ${e.limit}.`}
  }
  const lost=p>21||!(d>e.limit||p>d)&&!(p===d&&!e.ties&&d<=e.limit);
  if(lost&&S.fight>=1&&e.hp>0&&S.hp>0&&S.cards.filter(c=>c.s==="blight").length<4&&Math.random()<.4){const k=pickOne(Object.keys(BLIGHT)),cc=newCard(k,"blight");S.cards.push(cc);S.disc.push(cc);setTimeout(()=>{floater("Cursed!","hero","#e0507a");tone(90,.6,"sawtooth",-30,.06)},500);msg+=` ${e.n} slips a curse into your deck: <b>${BLIGHT[k].n}</b>, ${BLIGHT[k].d}.`;setTimeout(()=>coach("curse","#deckBtn","A curse card joined your deck. Curses stay until you cleanse them at the Cashier's Cage."),1200)}
  if(e.key==="slime"&&e.hp>0&&S.hp>0&&S.hand.length&&p<=21){S.stick=pickOne(S.hand);msg+=` The slime glues your <b>${S.stick.r} of ${S.stick.s}s</b> into your next hand.`}
  if(S.phase==='scoring')S.phase='done';skipping=false;log(slack+msg);if(slack)stamp("STRINGS LOOSEN","#f3ead6","loose");render();
  if(S.hp<=0)return setTimeout(gameOver,900);
  if(e.hp<=0){S.won++;deathFx();return setTimeout(victory,1600)}
}
function victory(){
  S.gold+=10;S.hp=Math.min(S.maxHp,S.hp+8);S.disc.push(...S.hand);S.hand=[];
  if(S.enemy.boss){S.phase="idle";showWin();return}
  if(S.enemy.mini)showReward();else advance();
}
const PATH=["f","shop","f","read","f","shop","f","shop","f"];
function advance(){if(S.node>=PATH.length-1){showWin();return}S.node++;const t=PATH[S.node];if(t==="shop")openShop();else if(t==="read")showReading();else{S.fight++;startFight()}}
function nextLabel(){const t=PATH[S.node+1];return t==="read"?"The Fortune Machine":t==="shop"?"The Cashier's Cage":S.route[S.fight+1]?FOES[S.route[S.fight+1]].n:"The way out"}
let trailKey="",peekT=0;
function peekStop(t){$("floor").textContent=t;clearTimeout(peekT);peekT=setTimeout(()=>{trailKey="";renderTrail()},2600)}
function renderTrail(){const key=S.node+"|"+(S.route||[]).join()+"|"+S.asc;if(key===trailKey)return;trailKey=key;
  const tr=$("trail");tr.innerHTML="";let fi=0;
  PATH.forEach((t,i)=>{const n=document.createElement("span");n.className="node"+(i<S.node?" done":i===S.node?" now":"");let cv,label;
    if(t==="f"){const k=(S.route||[])[fi]||"slime";cv=spriteCanvas(FOES[k].sp);label=(FLOORS[fi].boss?"Boss: ":FLOORS[fi].mini?"Mini-boss: ":"")+FOES[k].n;if(FLOORS[fi].boss||FLOORS[fi].mini)n.classList.add("big");fi++}
    else{cv=mk(9,9);glyph(cv.getContext("2d"),t==="shop"?GL.coin:EMB.moon,t==="shop"?2:0,t==="shop"?2:0,"G");label=t==="shop"?"Cashier's Cage":"Fortune Machine";n.classList.add("room")}
    n.appendChild(cv);n.title=label;n.tabIndex=0;n.onclick=n.onkeydown=ev=>{if(ev.type==="keydown"&&ev.key!=="Enter")return;peekStop(label+(i===S.node?" (here)":i<S.node?" (cleared)":""))};n.setAttribute("role","img");n.setAttribute("aria-label",label+(i===S.node?", you are here":i<S.node?", cleared":""));tr.appendChild(n);
    if(i<PATH.length-1){const l=document.createElement("span");l.className="link"+(i<S.node?" done":"");tr.appendChild(l)}});
  const left=PATH.slice(S.node+1).filter(t=>t==="f").length;
  $("floor").textContent=`Floor ${S.fight+1} of ${FLOORS.length}`+(S.asc?` · Ante ${S.asc+1}`:"")+(left?` · Boss in ${left}`:" · Boss fight");
}
const FORTUNES=[
 {n:"The Hermit",d:"+6 max HP, and heal 6.",f:()=>{S.maxHp+=6;S.hp+=6}},
 {n:"Wheel of Fortune",d:"+20 gold.",f:()=>{S.gold+=20}},
 {n:"Death",d:"Your two lowest cards leave your deck.",f:()=>{const lo=[...S.cards].sort((a,b)=>(a.r==="A"?1:val(a))-(b.r==="A"?1:val(b))).slice(0,S.cards.length>9?2:0);S.cards=S.cards.filter(c=>!lo.includes(c))}},
 {n:"Temperance",d:"A random card gets a random upgrade.",f:()=>{const c=pickOne(S.cards.filter(c=>!c.up));if(c)c.up=pickOne(Object.keys(UPG))}},
 {n:"Judgement",d:"Gain a random joker, but lose 6 HP.",f:()=>{const free=Object.keys(JOKERS).filter(j=>!S.jokers.includes(j));if(free.length&&S.jokers.length<5)S.jokers.push(pickOne(free));S.hp=Math.max(1,S.hp-6)}},
 {n:"The Devil",d:"A Glass King of Swords joins your deck, but you lose 10 gold.",f:()=>{S.cards.push(newCard("K","sword","glass"));S.gold=Math.max(0,S.gold-10)}}];
function showReading(){music("read");
  const three=shuffle([...FORTUNES]).slice(0,3);
  show(`<h2>The Fortune Machine</h2><div id="mach"></div><p>The machine wheezes awake. Something behind the glass smiles and pushes three cards out of the slot, face down. Take one. It might help. It might not.</p><div class="picks eject" id="picks"></div>`);
  {const m=machineArt();m.className="machine";m.setAttribute("role","img");m.setAttribute("aria-label","A brass fortune machine with The House behind the glass");$("mach").replaceWith(m)}
  three.forEach(f=>$("picks").appendChild(pickBtn(cardCanvas({down:true}),"jc","?","Turn it over",()=>{f.f();sfx.chord();
    show(`<h2>${f.n}</h2><p>${f.d}</p><div class="picks" id="picks"></div>`);
    $("picks").appendChild(pickBtn(cardCanvas({joker:"moon"}),"jc","Continue",`Next: ${nextLabel()}`,advance))})));
  scr.querySelector(".panel").appendChild(escBtn("Walk past",advance,"btn alt leave"));scr.querySelector(".pick")?.focus();
}

/* ---------- render ---------- */
function log(h){$("log").innerHTML=h?`<span>${h}</span>`:""}
let drawAnim=Promise.resolve();
function cardsInto(el,list,animateLast,gone,fancy){el.innerHTML="";list.forEach((cd,i)=>{const c=cardCanvas(cd);c.setAttribute("role","img");
  c.setAttribute("aria-label",cardName(cd));const last=animateLast&&i===list.length-1;
  if(last&&fancy&&!reduce&&c.animate){el.appendChild(c);drawAnim=flyIn(c,cd);return}
  if(last)c.classList.add(S.slowDeal?"slow":"deal");if(gone)c.classList.add("gone");el.appendChild(c)});
  if(el.id==="pCards"){const n=el.children.length;[...el.children].forEach((c,i)=>{const o=i-(n-1)/2;c.style.rotate=(o*(n>4?4:6))+"deg";c.style.translate=`0 ${(o*o*.45).toFixed(2)}cqw`;c.style.zIndex=i})}}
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
  try{await c.animate([{transform:"translate(0,-14px) rotate(2deg) scaleX(0)"},{transform:"translate(0,-6px) rotate(0) scale(1.12,1.05)",offset:.6},{transform:"translate(0,0) scale(1)"}],{duration:170*slow,easing:"cubic-bezier(.3,1.6,.5,1)"}).finished}catch(e){}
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
  $("heroName").textContent=HEROES[S.hero].n;$("heroHp").textContent=`${S.hp} / ${S.maxHp}`;$("heroBar").style.width=$("heroGhost").style.width=(S.hp/S.maxHp*100)+"%";
  {const fp=$("foePortrait"),key=e.revealed?"HOUSE2":e.sp;if(fp.dataset.k!==key){const r=SP[key];fp.width=r[0].length+2;fp.height=r.length+2;const fx=fp.getContext("2d");fx.clearRect(0,0,fp.width,fp.height);spr(fx,r,1,1,1,true);fp.dataset.k=key;fp.setAttribute("aria-label",e.n)}}
  drawGauge();
  $("enName").textContent=e.n;$("enRule").textContent=`${e.boss?"Boss · ":e.mini?"Mini-boss · ":"Rule · "}${e.skill}`;$("enHp").textContent=`${e.hp} / ${e.max}`;$("enBar").style.width=$("enGhost").style.width=(e.hp/e.max*100)+"%";{const tag=e.boss?"Boss · ":e.mini?"Mini-boss · ":"",desc=e.key==="rogue"?(e.sleeve?"sleeve loaded: it can swap one card for an Ace, once":"sleeve spent"):e.d,ex=[e.key==="house"&&S.rule?`Tonight: ${S.rule.n}, ${S.rule.d}`:null,e.limit>21?`busts over ${e.limit}`:null,`hits for ${e.atk}`].filter(Boolean);$("intent").innerHTML=`<b>${tag}${e.skill}</b><span>${desc[0].toUpperCase()+desc.slice(1)}.</span>`+ex.map(x=>`<em>${x[0].toUpperCase()+x.slice(1)}</em>`).join("")}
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
  const sc=!hid&&S.hand.length&&p<=21?score(S.hand):null;$("proj").textContent=sc&&S.phase!=="scoring"?`Win pays ${sc.total} (${sc.chips} × ${sc.mult})`:"";
  $("hitBtn").disabled=!play||p>=21;$("standBtn").disabled=!play;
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
function badges(){scr.querySelectorAll(".hk").forEach(k=>k.remove());choices().slice(0,9).forEach((b,i)=>b.insertAdjacentHTML("afterbegin",`<span class="hk" aria-hidden="true">${i+1}</span>`))}
function escBtn(label,fn,cls){const b=textBtn(label,fn,cls);b.dataset.esc="1";return b}
function escAction(){if(!$("dev").hidden){$("dev").hidden=true;return true}const c=document.querySelector(".coach .btn");if(c){c.click();return true}const b=scr.hidden?null:scr.querySelector("[data-esc]");if(b){b.click();return true}return false}
function hideScreen(){scr.hidden=true;scr.innerHTML="";stage.classList.remove("ovl")}
function pickBtn(canvas,cls,title,desc,fn){const b=document.createElement("button");b.type="button";b.className="pick";canvas.className=cls;b.appendChild(canvas);
  b.insertAdjacentHTML("beforeend",`<b>${title}</b><span>${desc}</span>`);b.onclick=fn;return b}
function textBtn(label,fn,cls="btn leave"){const b=document.createElement("button");b.type="button";b.className=cls;b.textContent=label;b.onclick=fn;return b}
const sortCards=a=>[...a].sort((x,y)=>SUITS.indexOf(x.s)-SUITS.indexOf(y.s)||RANKS.indexOf(x.r)-RANKS.indexOf(y.r));

function showTitle(){music("menu");
  show(`<div class="titlerow"><span id="tmask"></span><h1 class="neon" aria-label="Bust">B<span class="fl">U</span>ST</h1></div><p>You came to at a card table in a casino that shouldn\'t exist. The House pulls every string here. Beat its puppets at blackjack, floor by floor, and maybe it lets you leave.</p><div class="picks one" id="picks"></div>
  <p class="howto">Get closer to 21 than the puppet. Win the hand and you hit it; bust or lose and it hits you. Every puppet bends one rule, so read the marquee first.<br><b>H</b> hit · <b>S</b> stand · <b>B</b> blood bet · <b>Space</b> next hand · <b>R</b> rules</p><div id="titleRules"></div>
  ${best?`<span class="k">Best: ${best} enemies broken</span>`:""}<span class="sample">v0.1 · casino in limbo · numbers are first-pass and will change</span>`);
  {const m=maskArt();m.className="titlemask";m.setAttribute("role","img");m.setAttribute("aria-label","The House's porcelain mask");$("tmask").replaceWith(m)}
  const p=$("picks"),h=HEROES.gambler;p.appendChild(pickBtn(gunCanvas(),"gun","Take a seat: "+h.n,h.d,()=>newRun("gambler",false)));
  $("titleRules").appendChild(textBtn("House rules",()=>showRules(showTitle),"btn alt leave"));
}
function maskArt(){const W=48,H=62,c=mk(W,H),x=c.getContext("2d"),cx=24;
  for(const p of [15,33]){for(let y=0;y<9;y++)rect(x,p,y,1,1,"c");rect(x,p-1,8,3,1,"g");rect(x,p-1,9,1,2,"g");rect(x,p+1,9,1,2,"g")}
  for(let y=10;y<61;y++)for(let i=0;i<W;i++){const dy=(y-34)/24,tp=y>42?1-(y-42)/34:1,rx=18.5*tp,dx=(i+.5-cx)/rx,d=dx*dx+dy*dy;if(d>1)continue;
    let k=d>.88?"O":dx>.42?"c":"C";if(d>.66&&d<=.88&&dx<-.25&&dy<-.15)k="y";if(dx>.7&&d<=.88)k="M";rect(x,i,y,1,1,k)}
  for(const [ex,tilt] of [[16.5,.38],[31.5,-.38]]){const ey=29;for(let y=ey-6;y<=ey+6;y++)for(let i=ex-8;i<=ex+8;i++){const dx=i+.5-ex,dy=y+.5-ey,u=dx*Math.cos(tilt)+dy*Math.sin(tilt),v=-dx*Math.sin(tilt)+dy*Math.cos(tilt),q=(u/6.2)**2+(v/2.9)**2;
      if(q<=1)rect(x,i,y,1,1,q>.62?"S":"O");else if(q<=1.45&&v>0)rect(x,i,y,1,1,"c")}
    rect(x,Math.round(ex)-1,ey,2,1,"G");rect(x,Math.round(ex)-1,ey+1,1,1,"y")}
  for(const ex of [15,32])for(let y=34;y<40;y++)if(y%2===0)rect(x,ex+((y/2)%2),y,1,1,"c");
  [[29,11],[29,13],[30,14],[30,16],[29,17],[30,19],[31,20],[31,22],[32,23]].forEach(([a,b],n)=>{rect(x,a,b,1,2,"g");if(n%2)rect(x,a+1,b,1,1,"G")});
  for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const m=Math.abs(dx)+Math.abs(dy);if(m<=3)rect(x,cx-1+dx+1,19+dy,1,1,m<=1?"R":m===2?"G":"g")}
  for(let i=11;i<=37;i++){const t=(i-24)/13,y=40+Math.round(4*(1-t*t));rect(x,i,y,1,1,"O");if(Math.abs(t)<.9){rect(x,i,y+1,1,1,(i%3)?"C":"O");rect(x,i,y+2,1,1,"O")}if(Math.abs(t)>.88)rect(x,i,y-1,1,1,"O")}
  for(let y=42;y<54;y++){rect(x,12+Math.round((y-42)*.25),y,1,1,"c");rect(x,36-Math.round((y-42)*.25),y,1,1,"c")}
  return c}
function maskDrop(){if(reduce)return;const w=document.createElement("div");w.className="maskdrop";w.setAttribute("aria-hidden","true");w.appendChild(maskArt());stage.appendChild(w);tone(55,1.8,"sawtooth",-10,.06);setTimeout(()=>tone(82,.9,"triangle",-20,.05),800);setTimeout(()=>w.remove(),3500)}
function showRules(back){show(`<h2>House rules</h2><div class="rulesbook">
  <section><h3>The hand</h3><p>You and the puppet each start with two cards. Hit to draw from your own deck, stand to lock in. Closest to 21 without going over wins. A soft total has an Ace counting as 11, so one more card can't bust it.</p></section>
  <section><h3>Payout: chips × mult</h3><p>Your total is the chips. Patterns raise the mult.</p><dl><dt>Exact 21</dt><dd>+3 mult</dd><dt>Pair</dt><dd>+2 mult</dd><dt>Two pair</dt><dd>+3 mult</dd><dt>Trips</dt><dd>+4 mult</dd><dt>Flush</dt><dd>+3 mult (3+ cards, every card one suit)</dd><dt>Run</dt><dd>+3 mult (3+ in a row)</dd><dt>Blackjack</dt><dd>×2 mult (21 in two cards)</dd><dt>Charlie</dt><dd>×3 mult (five cards, not bust)</dd></dl></section>
  <section><h3>Suits</h3><dl><dt>Swords</dt><dd>+4 chips each</dd><dt>Wands</dt><dd>burn 4 damage each, even when you lose</dd><dt>Cups</dt><dd>heal 2 each on a win</dd><dt>Coins</dt><dd>+3 gold each on a win</dd></dl></section>
  <section><h3>Blood bet</h3><p>Before your first hit, stake 3 HP for +2 mult or 6 HP for ×2 mult. Lose or bust and you lose the stake too.</p></section>
  <section><h3>Dread</h3><p>Hitting on 17+, busting and losing raise it. Wins and exact 21s calm it. When it fills, The House takes your strings and plays your next hand to bust you. It only stops on exactly 21.</p></section>
  <section><h3>Curses and bosses</h3><p>Deeper puppets slip curse cards into your deck; cleanse them at the Cashier's Cage. Bosses can hold over 21. Stand on exactly 21 to crack their ceiling by one.</p></section></div>`);
  scr.querySelector(".panel").appendChild(escBtn("Close",back,"btn alt leave"))}
function boothArt(){const c=mk(160,48),x=c.getContext("2d");rect(x,0,0,160,48,"O");
  for(let y=2;y<40;y++)for(let i=2;i<158;i++)if((i+y)%3===0)rect(x,i,y,1,1,"a2");
  for(let i=0;i<5;i++){const lx=20+i*30;rect(x,lx,4,1,36,"S")}
  const r=SP.DEALER;spr(x,r,80-16,2,2,false,null,y=>Math.round(Math.sin((performance.now()/400)+y*.02)));
  [[71,0,71,20],[89,0,89,20],[64,0,64,30],[96,0,96,30]].forEach(([a])=>{for(let y=0;y<18;y++)rect(x,a,y,1,1,"c")});
  rect(x,40,2,80,2,"g");rect(x,40,2,80,1,"G");
  for(let b=6;b<156;b+=10){rect(x,b,0,3,41,"g");rect(x,b,0,1,41,"G");rect(x,b+2,0,1,41,"O")}
  rect(x,0,0,160,3,"g");rect(x,0,0,160,1,"G");rect(x,0,38,160,10,"g");rect(x,0,38,160,1,"y");rect(x,0,39,160,1,"G");rect(x,0,46,160,2,"O");
  rect(x,64,33,32,6,"O");rect(x,65,34,30,4,"S");
  [[22,34],[27,35],[130,34],[135,35],[133,32]].forEach(([a,b])=>{rect(x,a,b,5,3,"O");rect(x,a+1,b,3,2,"G")});
  return c}
function machineArt(){const c=mk(64,80),x=c.getContext("2d");
  rect(x,10,4,44,72,"O");rect(x,12,6,40,68,"g");rect(x,12,6,40,1,"G");rect(x,13,7,1,66,"G");
  for(let i=0;i<5;i++)rect(x,16+i*8,8,4,4,i%2?"R":"y");
  rect(x,16,14,32,30,"O");rect(x,17,15,30,28,"S");for(let y=15;y<43;y++)for(let i=17;i<47;i++)if((i*3+y)%7===0)rect(x,i,y,1,1,"a2");
  spr(x,SP.HOUSE,20,17,1);rect(x,18,16,2,6,"c");rect(x,18,16,6,1,"c");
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
  const pos=cands.find(([x,y])=>x>=8&&y>=8&&x+bw<=gr.width-8&&y+bh<=H-8)||[Math.max(8,Math.min(gr.width-bw-8,T.l)),Math.max(8,T.t-bh-P)];
  box.style.left=pos[0]+"px";box.style.top=pos[1]+"px";
  const close=()=>{el.classList.remove("spot");box.remove();nextCoach()};ok.onclick=close;skip.onclick=()=>{TUT.on=false;saveTut();coachQ=[];close()};ok.focus({preventScroll:true})}
let offerIdx=0;
function offerBtn(canvas,title,desc,price,fn,disabled){
  const b=document.createElement("button");b.type="button";b.className="offer";if(canvas){canvas.setAttribute("aria-hidden","true");b.appendChild(canvas)}
  const short=price-S.gold;b.insertAdjacentHTML("beforeend",`<b>${title}</b><span>${desc}</span>`+(!disabled&&short>0?`<span class="need">Need ${short} more</span>`:`<span class="price">${CHIP}${price}</span>`));b.disabled=disabled||S.gold<price;b.style.animationDelay=(offerIdx++*55)+"ms";b.onclick=()=>{if(b.disabled)return;sfxPlay("move",.7);b.disabled=true;b.classList.add("fly");setTimeout(fn,200)};return b}
function renderShop(){offerIdx=0;
  const sh=S.shop,curse=S.cards.some(c=>c.s==="blight");
  show(`<div class="booth"><h2>The Cashier's Cage</h2><div id="boothArt"></div><p class="purse">${CHIP}<b>${S.gold}</b> gold · HP ${S.hp} / ${S.maxHp} · Deck ${S.cards.length} cards</p></div>
   <div class="counter" id="shCards" aria-label="On the counter"></div>
   <details class="drawer" id="drawer"${sh.drawer?" open":""}><summary>Services <span>${curse?"cleanse, ":""}remove, upgrade, rest</span></summary><div class="shopgrid" id="shSvc"></div></details>
   <div class="leaverow" id="shLeave"></div>`);
  {const art=boothArt();art.setAttribute("role","img");art.setAttribute("aria-label","A puppet cashier on strings behind brass bars");$("boothArt").replaceWith(art)}
  $("drawer").ontoggle=()=>{sh.drawer=$("drawer").open;badges()};
  const cg=$("shCards");
  sh.cards.forEach((o,i)=>{if(!o)return;const cd=o.card;
    cg.appendChild(offerBtn(cardCanvas(cd),cardName(cd),cd.up?UPG[cd.up].d:"Adds to your deck.",o.price,()=>{S.gold-=o.price;S.cards.push(cd);sh.cards[i]=null;sfx.coin();renderShop()}))});
  if(sh.joker&&S.jokers.length<5)cg.appendChild(offerBtn(cardCanvas({joker:sh.joker}),JOKERS[sh.joker].n,JOKERS[sh.joker].d,12,()=>{S.gold-=12;S.jokers.push(sh.joker);sh.joker=null;sfx.coin();renderShop()}));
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
const SUITFX={cup:"Cups heal 2 when you win",sword:"Swords add +4 chips",coin:"Coins pay +3 gold when you win",wand:"Wands burn 4 damage, even when you lose"};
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
function showWin(){saveBest();music("win");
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
function gameOver(){S.over=true;saveBest();music("over");
  show(`<h1 class="threat">BUSTED</h1><p>${S.enemy.n} takes everything on floor ${S.fight+1}. One more run?</p><p class="lesson"><b>The House notes:</b> ${lesson()}</p>${stats()}<div class="picks" id="picks"></div>`);
  const p=$("picks");
  p.appendChild(pickBtn(gunCanvas(),"gun","Same hero","Straight back in.",()=>newRun(S.hero,false)));
  p.appendChild(pickBtn(maskArt(),"sp","Title screen","Leave the table for now.",showTitle));
}

$("hitBtn").onclick=()=>hit();
$("betBtn").onclick=()=>{if($("betBtn").disabled)return;const opts=[0,3,6].filter(v=>v<S.hp);S.bet=opts[(opts.indexOf(S.bet)+1)%opts.length]||0;if(S.bet){addDread(3);sfxPlay("dice",.8);tone(110,.25,"sine",-30,.08);vig();floater(`${S.bet} HP at stake`,"hero","#e0507a")}render()};$("standBtn").onclick=stand;$("wheelBtn").onclick=discard;$("nextBtn").onclick=()=>{if(S.phase==="done")newHand()};
function showCredits(){show(`<h2>Credits</h2><div class="cred">
  <p><b>Music</b><br>LOST by Makoto Hiramatsu, CC BY 4.0, <a href="https://makotohiramatsu.itch.io/" target="_blank" rel="noopener">makotohiramatsu.itch.io</a><br>Unsettling Victory by Clement Panchout, CC BY 4.0, <a href="https://clement-panchout.itch.io/" target="_blank" rel="noopener">clement-panchout.itch.io</a></p>
  <p><b>Sound effects</b><br>Tabletop Games SFX Pack by JDSherbert, <a href="https://jdsherbert.itch.io/tabletop-games-sfx-pack" target="_blank" rel="noopener">jdsherbert.itch.io</a><br>Retro Menu Sound Effects by NSFRL (Taylor Nickens), CC0</p>
  <p><b>Art</b><br>The Gambler: 8-Bit Heroes2) Gunner (demo) by Sagak Art (Pururu), <a href="https://sagak-art-pururu.itch.io/8bitheroes2-gunner" target="_blank" rel="noopener">sagak-art-pururu.itch.io</a></p></div>`);
  scr.querySelector(".panel").appendChild(escBtn("Back",showSettings,"btn alt leave"))}
function showSettings(){const row=(k,l)=>`<button type="button" class="btn alt leave" data-k="${k}" aria-pressed="${SET[k]}">${l}: ${SET[k]?"On":"Off"}</button>`;
  show(`<h2>Settings</h2><div style="display:flex;flex-direction:column;gap:12px;align-items:center">${row("shake","Screen shake")}${row("flash","Flashes")}${row("fast","Fast mode")}<button type="button" class="btn alt leave" id="sndT" aria-pressed="${!muted}">Sound: ${muted?"Off":"On"}</button><button type="button" class="btn alt leave" id="tutT" aria-pressed="${TUT.on}">Tutorial tips: ${TUT.on?"On":"Off"}</button>
   <label class="vol">Music volume<input type="range" id="musV" min="0" max="1" step="0.05" value="${SET.musVol}"></label><label class="vol">Sound effects volume<input type="range" id="sfxV" min="0" max="1" step="0.05" value="${SET.sfxVol}"></label>
   ${LOCAL?"":`<span class="k">Music and sound files play in the local build (Bust.html in your Bust folder).</span>`}<button type="button" class="btn alt leave" id="credBtn">Credits</button></div>`);
  $("musV").oninput=e=>{SET.musVol=+e.target.value;saveSet();if(musicEl&&!muted)musicEl.volume=SET.musVol};$("sfxV").oninput=e=>{SET.sfxVol=+e.target.value;saveSet()};$("sfxV").onchange=()=>sfxPlay("chips");
  $("credBtn").onclick=showCredits;$("sndT").onclick=()=>{$("mute").click();showSettings()};
  scr.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{SET[b.dataset.k]=!SET[b.dataset.k];saveSet();showSettings()});
  $("tutT").onclick=()=>{TUT.on=!TUT.on;if(TUT.on)TUT.seen={};saveTut();showSettings()};
  scr.querySelector(".panel").appendChild(escBtn("Close",hideScreen,"btn leave"))}
$("setBtn").onclick=()=>{if(scr.hidden)showSettings()};
/* ---------- dev menu (v0.1 testing) ---------- */
function devSection(t,btns){return `<section><h3>${t}</h3><div class="dvb">${btns.map(([id,l])=>`<button type="button" data-dev="${id}">${l}</button>`).join("")}</div></section>`}
function renderDev(){const d=$("dev");if(d.hidden)return;
  const fights=FLOORS.map((f,i)=>[`floor:${i}`,`Floor ${i+1}${f.boss?" boss":f.mini?" mini":""}`]);
  d.innerHTML=`<header><b>Dev menu</b><button type="button" data-dev="close" aria-label="Close dev menu">Close</button></header>
  <p class="dvs">${S.enemy?S.enemy.n:"-"} · HP ${S.hp}/${S.maxHp} · Dread ${Math.round(S.dread||0)} · Rot ${rotStage()}${S.devRot!=null?" (forced)":""} · Music ${musicKey||"none"}${LOCAL?"":" (silent here)"}</p>
  ${devSection("Fight",[["win","Win this fight"],["lose","Lose this fight"],["heal","Full heal"],["hurt","Take 10"],["god",S.god?"God mode: on":"God mode: off"],["gold","+50 gold"]])}
  ${devSection("Go to",[...fights,["shop","Cashier's Cage"],["read","Fortune Machine"],["title","Title screen"]])}
  ${devSection("Enemy",Object.entries(FOES).map(([k,f])=>[`foe:${k}`,f.n]))}
  ${devSection("Dread",[["dread:0","0"],["dread:50","50"],["dread:75","75"],["dread:100","100 (puppet next hand)"],["puppet","Puppet now"]])}
  ${devSection("Big moments",[["fx:bust","BUST"],["fx:win","WIN"],["fx:defeat","DEFEAT"],["fx:21","21!"],["fx:mask","Mask slips"],["fx:death","Puppet strings snap"]])}
  ${devSection("Look",[["rot:auto","Rot: auto"],["rot:0","Rot 0"],["rot:1","Rot 1"],["rot:2","Rot 2"]])}
  ${devSection("Music",Object.keys(MUS).map(k=>[`mus:${k}`,k]).concat([["mus:off","Stop"]]))}
  ${devSection("Cards",[["joker","Random joker"],["curse","Add curse"],["upgrade","Upgrade random card"],["face","Add K of Swords"],["reveal","Reveal enemy hand"]])}`;
  d.querySelectorAll("[data-dev]").forEach(b=>b.onclick=()=>devDo(b.dataset.dev))}
function devGoFight(n){S.fight=n;let c=-1;S.node=PATH.findIndex(t=>t==="f"&&++c===n);trailKey="";hideScreen();startFight()}
function devDo(cmd){const [a,v]=cmd.split(":"),e=S.enemy;
  if(a==="close"){$("dev").hidden=true;return}
  if(!S.cards||!S.cards.length){if(a!=="mus"){newRun("gambler",false)}}
  if(a==="win"&&e){e.hp=0;S.won++;deathFx();S.phase="done";render();setTimeout(victory,1600)}
  if(a==="lose"){S.hp=0;render();gameOver()}
  if(a==="heal"){S.hp=S.maxHp;render()}
  if(a==="hurt"){dmgHero(10);render()}
  if(a==="god"){S.god=!S.god}
  if(a==="gold"){S.gold+=50;render()}
  if(a==="floor")devGoFight(+v);
  if(a==="foe"){S.route[S.fight]=v;hideScreen();startFight()}
  if(a==="shop"){openShop()}
  if(a==="read"){showReading()}
  if(a==="title"){showTitle()}
  if(a==="dread"){S.dread=0;S.puppet=false;addDread(+v);render()}
  if(a==="puppet"){S.puppet=false;if(S.phase==="player"||S.phase==="done"){S.hand=[];newHandNow()}}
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
$("devBtn").onclick=()=>{const d=$("dev");d.hidden=!d.hidden;renderDev()};
addEventListener("keydown",ev=>{if(ev.key==="`"){ev.preventDefault();$("devBtn").click()}});
setInterval(()=>{if(!$("dev").hidden){const s=$("dev").querySelector(".dvs");if(s)s.textContent=`${S.enemy?S.enemy.n:"-"} · HP ${S.hp}/${S.maxHp} · Dread ${Math.round(S.dread||0)} · Rot ${rotStage()}${S.devRot!=null?" (forced)":""} · Music ${musicKey||"none"}${LOCAL?"":" (silent here)"}`}},500);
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
    else{if(pr(0)&&trySkip()){}else if(pr(0))hit();if(pr(1))stand();if(pr(2))$("betBtn").click();if((pr(3)||pr(9))&&S.phase==="done"&&!$("nextBtn").hidden)newHand();if(pr(8))$("deckBtn").click();if(pr(4))$("rulesBtn").click();if(pr(5))discard()}
    gpPrev=b}
  requestAnimationFrame(gpPoll)}
addEventListener("gamepadconnected",()=>{if(!gpOn){gpOn=true;gpPoll()}});
addEventListener("keydown",ev=>{if(!scr.hidden||ev.metaKey||ev.ctrlKey)return;const k=ev.key.toLowerCase();
  if(k==="h"||k==="arrowup"){ev.preventDefault();hit()}else if(k==="b"){$("betBtn").click()}else if(k==="s"||k==="arrowdown"){ev.preventDefault();stand()}
  else if((k===" "||k==="enter")&&trySkip()){ev.preventDefault()}else if(k==="d")discard();else if(k==="r")$("rulesBtn").click();else if(k==="i")toggleRule();else if((k===" "||k==="enter")&&S.phase==="done"&&!$("nextBtn").hidden){ev.preventDefault();newHand()}});

S={hero:"gambler",jokers:[],cards:[],pile:[],disc:[],hand:[],dHand:[],enemy:{...FOES.dealer,key:"dealer",limit:21,atk:6,max:110,hp:110},route:[],node:0,hp:30,maxHp:30,gold:0,fight:0,asc:0,phase:"idle"};
render();showTitle();
}
</script>
</body>
</html>
