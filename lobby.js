(function () {
  function buildLobby() {
    const scene = document.querySelector('a-scene');
    if (!scene || document.querySelector('#horrorLobby')) return;

    const lobby = document.createElement('a-entity');
    lobby.id = 'horrorLobby';
    scene.appendChild(lobby);

    function box(x,y,z,w,h,d,color) {
      const e = document.createElement('a-box');
      e.setAttribute('position', `${x} ${y} ${z}`);
      e.setAttribute('width', w);
      e.setAttribute('height', h);
      e.setAttribute('depth', d);
      e.setAttribute('material', {
        color: color,
        roughness: 0.85,
        metalness: 0.4
      });
      lobby.appendChild(e);
      return e;
    }

    scene.setAttribute('fog', {
      type: 'exponential',
      color: '#111519',
      density: 0.045
    });

    // Industrial floor
    box(0,0.02,0,17.8,0.04,17.8,'#292d30');

    // Metal wall panels
    for(let i=-8;i<=8;i+=2){
      box(i,2,-8.7,1.94,4,0.2,'#343b40');
      box(i,2,8.7,1.94,4,0.2,'#343b40');
      box(-8.7,2,i,0.2,4,1.94,'#343b40');
      box(8.7,2,i,0.2,4,1.94,'#343b40');
    }

    // Ceiling
    box(0,4,0,17.8,0.2,17.8,'#202428');

    // Support beams
    for(let z=-7;z<=7;z+=3.5){
      box(-8.4,2,z,0.5,4,0.5,'#17191b');
      box(8.4,2,z,0.5,4,0.5,'#17191b');
      box(0,3.8,z,17,0.4,0.5,'#17191b');
    }

    // Emergency lighting
    for(let z=-6;z<=6;z+=4){
      const lamp = box(0,3.6,z,1.4,0.12,0.3,'#ff2222');

      lamp.setAttribute('material',{
        color:'#ff2222',
        emissive:'#ff0000',
        emissiveIntensity:0.8
      });

      const light = document.createElement('a-light');
      light.setAttribute('type','point');
      light.setAttribute('color','#ff3333');
      light.setAttribute('intensity',1.4);
      light.setAttribute('distance',8);
      light.setAttribute('position',`0 3.4 ${z}`);
      lobby.appendChild(light);
    }

    // Industrial pipes
    for(let i=0;i<4;i++){
      const pipe = document.createElement('a-cylinder');
      pipe.setAttribute('radius',0.12);
      pipe.setAttribute('height',17);
      pipe.setAttribute('rotation','90 0 0');
      pipe.setAttribute('position',`${-7+i*0.4} 3.4 0`);
      pipe.setAttribute('color','#654638');
      lobby.appendChild(pipe);
    }

    // Containment doors
    for(let x of [-5,0,5]){
      box(x,1.5,-8.3,2.8,3,0.4,'#111619');
      box(x-0.65,1.5,-8,1.25,2.8,0.15,'#50585d');
      box(x+0.65,1.5,-8,1.25,2.8,0.15,'#50585d');

      for(let i=0;i<6;i++){
        box(x-1.2+i*0.48,0.3,-7.9,
        0.22,0.25,0.05,
        i%2?'#111111':'#d6a500');
      }
    }

    // Storage crates
    for(let i=0;i<8;i++){
      box(6+(i%2)*1.2,0.5,
      -5+Math.floor(i/2)*2,
      1,1,1,'#41483b');
    }

    console.log('AFTERDARK horror lobby loaded');
  }

  function start(){
    const scene = document.querySelector('a-scene');
    if(!scene) return;
    if(scene.hasLoaded) buildLobby();
    else scene.addEventListener('loaded',buildLobby);
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded',start);
  }else{
    start();
  }
})();
(function () {
  function details() {
    const scene = document.querySelector('a-scene');
    if (document.querySelector('#facilityDetails')) return;

    const root = document.createElement('a-entity');
    root.id = 'facilityDetails';
    scene.appendChild(root);

    function box(x,y,z,w,h,d,color) {
      const e = document.createElement('a-box');
      e.setAttribute('position',`${x} ${y} ${z}`);
      e.setAttribute('geometry',{
        primitive:'box',
        width:w,height:h,depth:d
      });
      e.setAttribute('material',{
        color:color,roughness:0.85
      });
      root.appendChild(e);
      return e;
    }

    // Reinforced door frames
    for (const x of [-5,0,5]) {
      box(x-1.5,1.5,-7.8,0.25,3.2,0.3,'#25282b');
      box(x+1.5,1.5,-7.8,0.25,3.2,0.3,'#25282b');
      box(x,3,-7.8,3.2,0.3,0.3,'#25282b');

      for(let i=0;i<10;i++){
        box(x-1.35+i*0.3,0.2,-7.7,
          0.28,0.25,0.04,
          i%2?'#171717':'#c9a322');
      }

      const sign = document.createElement('a-text');
      sign.setAttribute('value','CONTAINMENT ZONE');
      sign.setAttribute('position',`${x} 3.35 -8.1`);
      sign.setAttribute('align','center');
      sign.setAttribute('color','#ffb744');
      sign.setAttribute('width',3.5);
      root.appendChild(sign);
    }

    // Floor ventilation grates
    for(let z=-6;z<=6;z+=3){
      box(-6,0.05,z,1.4,0.03,1.4,'#111111');

      for(let i=0;i<10;i++){
        box(-6.6+i*0.13,0.08,z,
          0.06,0.04,1.4,'#55595c');
      }
    }

    // Damaged concrete markings
    for(let i=0;i<35;i++){
      const crack = box(
        Math.random()*16-8,
        Math.random()*3.5+0.2,
        8.55,0.025,
        Math.random()*0.7+0.2,
        0.015,'#191919'
      );

      crack.setAttribute('rotation',
        `0 0 ${Math.random()*100-50}`);
    }
  }

  const scene = document.querySelector('a-scene');
  if(scene.hasLoaded) details();
  else scene.addEventListener('loaded',details);
})();
