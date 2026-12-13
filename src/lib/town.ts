// Each point is the centre of an interactive object on the 1440 × 408 town map.
export const places = {
  mill: [90, 127, 130, 156, "Spin the windmill", "The mill is picking up speed!"],
  field: [209, 213, 114, 66, "Plant or harvest wheat", "Wheat planted. Watch it turn gold."],
  duck: [340, 207, 126, 74, "Greet the duck", "Quack!"],
  cottage: [481, 169, 100, 118, "Knock on the blue cottage", "Someone’s home!"],
  lamp: [601, 166, 105, 118, "Switch the house lights", "Lights switched."],
  kitchen: [719, 166, 111, 120, "Check the brick house kitchen", "Poha and hot jalebi!"],
  fountain: [862, 195, 90, 96, "Make a wish at the fountain", "One wish for the lake."],
  cafe: [1044, 161, 145, 124, "Order coffee at the café", "One filter coffee, coming up!"],
  cat: [1154, 216, 62, 56, "Play with the cat", "Off to explore!"],
  fire: [1287, 219, 76, 66, "Stoke the campfire", "The embers glow."],
  chest: [1377, 193, 62, 62, "Open or close the chest", "You found a gold star!"],
  turf: [540, 318, 66, 36, "Lift the loose grass block", "A little mushroom lives here."],
  car: [190, 287, 82, 52, "Turn the car around and honk", "Beep beep!"],
} as const;

export type Place = keyof typeof places;
export type Activity = {
  hits: Partial<Record<Place, number>>;
  lamps: boolean;
  chest: boolean;
  turf: boolean;
  planted: number | null;
};

export const width = 1440;
export const height = 408;

type TownControls = { view: HTMLDivElement; cat: HTMLButtonElement; car: HTMLButtonElement };

export function paintTown(canvas: HTMLCanvasElement, controls: TownControls, events: Activity) {
  const screen = canvas.getContext("2d")!;
  const scenery = document.createElement("canvas");
  scenery.width = canvas.width = width;
  scenery.height = canvas.height = height;
  const background = scenery.getContext("2d")!;
  let pen = background;
  let day = false;
  let seed = 38;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const pick = (dark: string, light: string) => day ? light : dark;

  function rect(x: number, y: number, w: number, h: number, color: string) {
    pen.fillStyle = color;
    pen.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function glow(x: number, y: number, r: number, color: string) {
    const g = pen.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, color.slice(0, 7) + "00");
    pen.fillStyle = g;
    pen.fillRect(x - r, y - r, 2*r, 2*r);
  }

  function quad(x: number, y: number, w: number, h: number, dx: number, dy: number, color: string) {
    pen.fillStyle = color;
    pen.beginPath();
    pen.moveTo(x, y);
    pen.lineTo(x + w, y + h);
    pen.lineTo(x + w + dx, y + h + dy);
    pen.lineTo(x + dx, y + dy);
    pen.closePath();
    pen.fill();
  }

  // Project top and side faces toward a distant vanishing point.
  function box(x: number, y: number, w: number, h: number, d: number, color: string) {
    const dx = Math.round((720 - x - w/2) * d / 1300);
    const side = dx > 0 ? x+w : x;
    for (const layer of [color, "#ffffff2f"]) quad(x,y,w,0,dx,-d,layer);
    for (const layer of [color, "#09071961"]) quad(side,y,0,h,dx,-d,layer);
    rect(x,y,w,h,color);
  }

  function specks(x: number, y: number, w: number, h: number, n: number, size: number) {
    for (let i=0; i<n; i++) rect(x+rand()*w,y+rand()*h,1+rand()*size,1+rand()*size*.6,
      rand()<.52 ? "#ffffda1c" : "#07113229");
  }

  function tree(x: number, y: number, size: number) {
    rect(x-size*.43,y-4,size*1.2,7,"#10173150");
    box(x-7,y-48,14,48,7,"#563642");
    rect(x-5,y-35,3,33,"#3521356a");
    for (let i=0;i<3;i++) {
      const w = Math.round(size*(1-i*.21));
      const top = y-35-(i+1)*size*.28;
      box(x-w/2,top,w,size*.3,15,[pick("#195245","#338955"),pick("#21705a","#4ba85b"),pick("#338369","#65b962")][i]);
      specks(x-w/2,top,w-5,size*.25,45,5);
    }
  }

  function windowPane(x: number,y: number,on=true) {
    rect(x-3,y-3,21,22,"#29233f");
    rect(x,y,15,16,on ? "#ffd587" : "#476089");
    rect(x+7,y,2,16,"#744144");
    rect(x,y+7,15,2,"#744144");
    rect(x-4,y+18,23,3,"#f2d5a8");
    if(on && !day) glow(x+7,y+7,37,"#ffa13f66");
  }

  function house(x: number, wall: string, roof: string, shop=false) {
    const w = shop ? 121 : 86;
    const left=x-w/2;
    rect(left-6,210,w+27,11,"#08153167");
    box(left,159,w,57,29,wall);
    if(x===719) {
      for(let i=0;i<7;i++)for(let j=0;j<4;j++)
        rect(left+3+10*(i%2)+j*19,160+i*8,16,6,"#5527437a");
      box(x+18,91,14,53,6,"#ad604e");
      box(x+15,87,20,7,7,"#783d4a");
    }
    rect(left,159,w,9,"#20172b66");
    box(left-5,147,w+10,13,29,roof);
    for(let i=1;i<=5;i++){
      const inset = i*(shop?3:6);
      box(left-5+inset,147-i*7,w+10-2*inset,7,29,roof);
      rect(left-5+inset,147-i*7,w+10-2*inset,1,"#ffffff26");
      for(let j=0;j<5;j++) rect(left+inset+rand()*(w-inset*2-4),149-i*7,6,4,"#1a0e2b28");
    }
    rect(left,211,w,5,"#4d3140");
    rect(x-12,180,24,36,"#35233b");
    rect(x-8,183,16,33,"#714236");
    rect(x+3,197,3,3,"#ffc968");
    rect(x-15,216,30,27,"#b5a998");
    for(let i=0;i<3;i++)rect(x-15,216+i*9,30,1,"#827586");
    if(x!==601) for(const side of [-1,1])windowPane(x+side*(w/2-15)-7,184);
    if(shop){
      rect(x-31,139,62,19,"#32243b");
      pen.font="bold 16px monospace";
      pen.fillStyle="#ffe3a6";
      pen.fillText("CAFÉ",x-20,154);
      for(let i=0;i<9;i++)box(left-2+i*14,170,14,10,10,i%2 ? "#fff0c8":"#e2494e");
      glow(x,149,45,"#ff993327");
    } else box(x-15,174,30,5,6,roof);
  }

  function landscape(){
    day=document.documentElement.classList.contains("light");
    pen=background;
    seed=38;
    pen.clearRect(0,0,width,height);
    const haze=pen.createLinearGradient(0,0,0,200);
    haze.addColorStop(0,pick("#31479b00","#b1ebff00"));
    haze.addColorStop(1,pick("#735994ac","#92dafa"));
    pen.fillStyle=haze;
    pen.fillRect(0,0,width,180);
    for(let i=0;i<120;i++){
      rect(rand()*width,rand()*160,2,2,pick("#fff6d6ac","#ffffff70"));
    }
    glow(1183,68,85,pick("#ffce9246","#ffdf6d95"));
    for(let i=-4;i<=4;i++){
      const half=Math.round(Math.sqrt(22-i*i))*5;
      rect(1183-half,65+i*5,half*2,5,pick("#fff1c8","#fff7d9"));
    }
    for (let layer=0;layer<2;layer++){
      for(let i=0;i<width;i+=12) {
        const y=111+Math.sin(i/93+layer)*13+Math.cos(i/36)*6+rand()*8+layer*30;
        rect(i,y,12,190-y,layer?pick("#242548","#85b4be"):pick("#42406a","#b1d3e1"));
      }
    }
    for(let i=0;i<67;i++){
      const x=rand()*width,y=104+rand()*60;
      rect(x,y,16+rand()*17,180-y,pick("#272844","#85a8bc"));
      for(let j=0;j<4;j++)rect(x+3+5*(j%2),y+5+Math.floor(j/2)*7,2,4,pick("#f7bf7799","#e2f6ff99"));
    }
    // Deep stone beneath the sod, with irregular edges and little trailing vines.
    for(let x=0;x<width;x+=18){
      const depth=30+Math.floor(rand()*4)*9+13*Math.cos(x/130);
      rect(x,320,18,depth+4,pick("#302736","#785850"));
      rect(x,321,18,15+rand()*19,pick("#584039","#a7714c"));
      specks(x,331,14,depth-11,13,5);
    }
    const grass=pick("#296151","#6fab52");
    rect(0,167,width,159,grass);
    specks(0,167,width,156,5300,4);
    rect(0,326,width,7,pick("#1c4639","#437c36"));
    for(let i=0;i<44;i++) {
      const x=rand()*width;
      for(let j=0;j<rand()*7;j++)rect(x+rand()*7,329+4*j,5,5,grass);
    }
    for(let x=0;x<width;x+=19){
      rect(x,243,19,26,pick("#697395","#b1b0ae"));
      rect(x,244,18,11,"#fffffd22");
      rect(x,257,18,11,"#14133214");
    }
    rect(0,269,width,44,pick("#242941","#515975"));
    rect(0,269,width,4,"#151b3266");
    specks(0,269,width,42,800,3);
    for(const [x,y,w] of [[14,196,52],[164,177,52],[252,182,50],[400,194,62],[550,180,49],[659,182,40],[796,174,42],[955,182,53],[1126,180,60],[1228,170,47],[1320,176,68],[1410,190,57]]){
      tree(x,y,w);
    }
    for(let i=0;i<134;i++){
      const x=rand()*width,y=183+rand()*55;
      rect(x,y,2,6,"#24482e");
      rect(x-1,y,4,3,["#ff808e","#fac15d","#aa9afa"][i%3]);
    }
    // Mill, planted plot and stepped pond.
    box(50,119,78,95,26,"#c39575");
    box(43,110,91,14,26,"#9b393c");
    for(let i=0;i<5;i++)box(51+i*7,103-i*6,75-i*14,8,25,"#bb5140");
    rect(78,178,22,36,"#483040");
    windowPane(105,166);
    box(155,192,108,42,6,"#6b4538");
    for(let i=0;i<5;i++)rect(155,193+8*i,108,3,"#422932");
    for(let i=0;i<2;i++){
      rect(144,221+i*9,129,4,"#b78659");
      for(let j=0;j<6;j++)box(144+j*25,216,5,21,2,"#98624a");
    }
    for(let i=0;i<3;i++){
      rect(288-i*6,183+i*7,102+i*11,45-i*12,pick("#3265a3","#419fd3"));
    }
    specks(288,184,97,41,98,3);
    for(const x of [293,364,375])box(x,216,10,3,5,"#619345");
    house(481,pick("#b3b1b9","#f6edd1"),"#3562ad");
    house(601,pick("#c69556","#edc262"),"#993f52");
    house(719,"#bd7052","#424063");
    house(1044,pick("#bfa495","#eed5bd"),"#56405b",true);
    for(let x=788;x<=935;x+=15)for(let y=179;y<243;y+=13)rect(x,y,14,12,pick("#646986","#b7b5ac"));
    box(825,217,76,13,33,"#787892");
    rect(831,188,64,26,"#4b95c9");
    box(858,181,10,27,5,"#a9acbb");
    box(845,175,36,8,14,"#999cb6");
    rect(850,164,26,9,"#4a97e2");
    for(const x of [143,415,790,942,1127,1406]){
      rect(x-3,169,6,70,"#242538");
      box(x-6,233,12,6,4,"#343447");
      rect(x-9,156,18,19,"#242538");
      rect(x-6,158,12,14,"#ffe5a2");
      box(x-10,152,20,5,7,"#242538");
      if(!day){
        glow(x,164,54,"#ffc96d91");
        glow(x,229,50,"#ffc27740");
      }
    }
    // Two benches beside the square and the campfire.
    for(const x of [978,1241]){
      box(x-25,209,50,16,5,"#a26042");
      rect(x-25,216,50,3,"#703d36");
      rect(x-21,224,5,13,"#422631");
      rect(x+16,224,5,13,"#422631");
      box(x-25,228,50,5,5,"#804334");
    }
    for(let i=-1;i<=1;i++)box(1282+i*9,232,10,6,6,"#67423c");
    pen=screen;
  }

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0, last=0, time=0, angle=.42, visible=false;
  let catX: number = places.cat[0], catY: number = places.cat[1];
  let catTap: number | undefined, carTap: number | undefined;
  let catFacing = -1, stride = 0;
  let route: number[] = [];
  let carX: number = places.car[0], carDirection = 1;
  let road = { left: 42, right: width-42 };
  let boost = 0;

  // Turn around inside the visible stretch of town, even on a panned phone screen.
  function visibleRange(padding: number) {
    const { scrollLeft, clientWidth, scrollWidth } = controls.view;
    const scale = width / scrollWidth;
    return {
      left: Math.max(0,scrollLeft * scale) + padding,
      right: Math.min(width,(scrollLeft + clientWidth) * scale) - padding,
    };
  }

  function drawCat(seconds: number) {
    if (events.hits.cat !== catTap) {
      catTap = events.hits.cat;
      const {left, right} = visibleRange(34);
      const goLeft = route.length ? catFacing > 0 : catX > (left+right)/2;
      route = goLeft ? [left, right, places.cat[0]] : [right, left, places.cat[0]];
    }
    const running = route.length > 0;
    if (running) {
      const distance = route[0] - catX;
      const step = Math.min(Math.abs(distance), seconds * 365);
      catFacing = Math.sign(distance) || catFacing;
      catX += step * catFacing;
      stride += step / 12;
      if (step === Math.abs(distance)) route.shift();
    }
    const targetY = route.length ? 243 : places.cat[1];
    catY += Math.sign(targetY-catY) * Math.min(seconds*135, Math.abs(targetY-catY));
    controls.cat.style.left = catX/width*100+"%";
    controls.cat.style.top = catY/height*100+"%";
    const feet = running ? Math.sin(stride) : 0;
    pen.save();
    pen.translate(Math.round(catX),Math.round(catY));
    pen.scale(-catFacing,1);
    rect(-14,10,29,4,"#15152b55");
    pen.translate(0,-Math.round(Math.abs(feet)*3));
    rect(-11,-3,22,11,"#ed8847");
    rect(-14,-12,13,13,"#ffab56");
    rect(-14,-16,4,5,"#ffab56");rect(-5,-16,4,5,"#ffab56");
    rect(-12,-9,2,3,"#331b29");rect(-6,-9,2,3,"#331b29");
    if (running) {
      rect(10,-3,9,4,"#ffab56");
      rect(17,-6+feet*2,6,5,"#ffcc83");
    } else rect(10,-12+Math.sin(time*5)*3,4,12,"#ffab56");
    for(const x of [-9,6]) {
      rect(x+feet*5,6,4,6,"#a25539");
      rect(x-feet*5,7,4,5,"#ffbd71");
    }
    pen.restore();
  }

  function drive(seconds: number) {
    if (events.hits.car !== carTap) {
      carTap = events.hits.car;
      carDirection *= -1;
      road = visibleRange(42);
      boost = 3.6;
    }
    boost = Math.max(0, boost-seconds);
    const cruise = reduced.matches ? 0 : 86;
    const speed = cruise + (410-cruise)*Math.min(1,boost);
    carX += carDirection * seconds * speed;
    const left = boost ? road.left : 42;
    const right = boost ? road.right : width-42;
    if (carX <= left) { carX = left; carDirection = 1; }
    if (carX >= right) { carX = right; carDirection = -1; }
    controls.car.style.left=carX/width*100+"%";
  }

  function draw(now: number) {
    const dt=Math.min(50,now-last);
    last=now;
    const elapsed=(id: Place) => now-(events.hits[id] ?? -100000);
    const active=(id: Place,ms=1800) => elapsed(id)<ms;
    if(!reduced.matches)time+=dt*.001;
    screen.drawImage(scenery,0,0);
    for(let i=0;i<3;i++){
      const x=(time*9+315+i*460)%1540-100;
      const color=pick("#969ac239","#fffef4af");
      rect(x,45+i*12,84,11,color);
      rect(x+16,35+i*12,32,10,color);
    }
    if(!reduced.matches || active("mill"))angle+=dt*(active("mill")?.004:.00035);
    pen.save();
    pen.translate(89,120);
    pen.rotate(angle);
    for(let i=0;i<4;i++){
      pen.rotate(Math.PI/2);
      rect(-3,0,6,68,"#542e31");
      rect(3,16,14,50,"#f4dfb9");
      for(let j=0;j<4;j++)rect(3,16+j*14,14,2,"#b58468");
    }
    pen.restore();
    box(82,114,14,14,4,"#814032");
    if(events.planted!==null){
      const size=Math.max(0,Math.min(1,(now-events.planted)/4000));
      for(let i=0;i<39;i++){
        const x=159+i%13*8,y=202+Math.floor(i/13)*10;
        const h=6+size*(19+(i%4)*2);
        rect(x,y-h,2,h,"#95a153");
        rect(x-2,y-h,5,10,size===1?"#ffd363":"#77cc69");
      }
    }
    const dx=337+Math.sin(time*.83)*24, dy=203+Math.sin(time*3)*2;
    for(let i=0;i<6;i++)rect(294+i*15,191+(i*5%27)+Math.sin(time+i)*2,8,2,"#bef5ff95");
    rect(dx-10,dy+6,25,2,"#9cdcf2");
    rect(dx-11,dy-4,21,10,"#fff9d5");
    rect(dx+3,dy-12,10,12,"#fdf4d6");
    rect(dx+8,dy-10,2,2,"#281b32");
    rect(dx+13,dy-6,6,3,"#ff9121");
    if(active("cottage")){ rect(469,180,24,36,"#ffd581"); glow(481,201,54,"#ffdb81ba"); }
    for(const x of [566,622])windowPane(x,184,events.lamps);
    for(let i=0;i<5;i++){
      const p=(time*.45+i/5)%1;
      rect(743+16*p,79-56*p,6+12*p,7+9*p,active("kitchen")?"#fffaf4b5":"#fffaf448");
    }
    for(let i=0;i<16;i++){
      const p=(time*.86+i/16)%1;
      for(const s of [-1,1])rect(862+s*p*24,168-30*p+65*p*p,3,4,"#c2eeffac");
    }
    glow(862,197,50,"#5fc7ff80");
    if(active("fountain")) {
      const t=elapsed("fountain")/1800;
      rect(843+30*t,166-65*Math.sin(t*Math.PI)+28*t,6,8,"#ffe651");
    }
    const heat=active("fire")?1.6:1;
    glow(1287,222,95*heat,"#ff7822bd");
    for(let i=0;i<7;i++){
      const h=(23-Math.abs(3-i)*4+Math.sin(time*10+i*7)*6)*heat;
      rect(1273+i*4,230-h,4,h,"#ff792c");
      rect(1273+i*4,230-h*.6,4,h*.6,"#ffe875");
      const p=(time*.74+i/7)%1;
      rect(1284+Math.cos(i+time*2)*13,218-p*43*heat,2,3,"#ffcd60");
    }
    box(1360,191,34,16,10,"#974925");
    box(1359,events.chest?179:186,36,7,11,"#dc892d");
    rect(1373,191,8,7,"#ffd74a");
    if(events.chest){
      const y=153+Math.sin(time*3)*3;
      glow(1377,y,38,"#ffcf41bd");
      rect(1374,y-9,6,22,"#ffe051");rect(1367,y-3,20,8,"#fffbb5");
    }
    if(events.turf){
      rect(525,313,30,17,"#2a2638");
      rect(536,310,8,12,"#ffe7ac");rect(529,303,22,10,"#ff585c");
      rect(533,306,4,4,"white");rect(544,305,4,4,"white");
    }
    box(events.turf?560:524,319,32,9,6,pick("#568957","#99cf4d"));

    drawCat(dt/1000);
    drive(dt/1000);
    pen.save();
    if(carDirection<0) {
      pen.translate(Math.round(carX)*2,0);
      pen.scale(-1,1);
    }
    rect(carX-31,299,64,5,"#0c102b8e");
    for(const x of [carX-19,carX+17]) {
      rect(x-6,290,12,13,"#111125");rect(x-3,294,6,6,"#929ab4");
    }
    box(carX-30,283,60,12,13,"#2869e7");
    box(carX-18,271,34,13,12,"#418eec");
    rect(carX-15,273,12,9,"#153252");rect(carX,273,13,9,"#aaccf2");
    rect(carX+25,284,5,6,"#fff7ab");
    glow(carX+33,287,active("car")?52:24,"#fff89b99");
    if(active("car"))rect(carX-30,285,6,6,"#ff5941");
    pen.restore();
    for(const item of Object.keys(events.hits) as Place[]){
      if(!active(item)) continue;
      const progress=elapsed(item)/1800;
      const [x,y,,h]=places[item];
      const labels: Partial<Record<Place, string>> = {duck:"Quack!",kitchen:"Poha!",cafe:"Coffee!",car:"Beep!",cat:"Mew!",fire:"✦",cottage:"Hello!",chest:"★"};
      const label = labels[item];
      if(!label)continue;
      pen.save();
      pen.globalAlpha=Math.min(1,(1-progress)*4);
      pen.textAlign="center";
      pen.font="bold 16px monospace";
      const px=Math.max(50,Math.min(1390,item==="car"?carX:item==="cat"?catX:x));
      const py=(item==="cat"?catY:y)-h*.5-16-progress*20;
      rect(px-40,py-17,80,24,"#14162c");
      pen.fillStyle="#ffe5ad";
      pen.fillText(label,px,py);
      pen.restore();
    }
  }

  function tick(now: number){
    if(now-last>=33)draw(now);
    frame=requestAnimationFrame(tick);
  }
  const view = new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    cancelAnimationFrame(frame);
    if(visible) frame=requestAnimationFrame(tick);
  });
  const theme=new MutationObserver(()=>{
    if(day===document.documentElement.classList.contains("light"))return;
    landscape();
    if(visible)draw(performance.now());
  });
  landscape();
  draw(performance.now());
  theme.observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
  view.observe(canvas);
  return ()=>{
    view.disconnect();
    theme.disconnect();
    cancelAnimationFrame(frame);
  };
}
