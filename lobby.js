(function () {
  function build() {
    const scene = document.querySelector('a-scene');
    const lobby = document.createElement('a-entity');
    lobby.id = 'modernLobby';
    scene.appendChild(lobby);

    scene.removeAttribute('fog');

    // Remove old room decorations and lighting
    Array.from(scene.children).forEach(el => {
      if (el === lobby || el.id === 'rig') return;
      if (el.matches('a-box,a-cylinder,a-text,a-light') ||
          el.hasAttribute('light')) {
        el.remove();
      }
    });

    function box(x,y,z,w,h,d,color) {
      const e = document.createElement('a-box');
      e.setAttribute('position',`${x} ${y} ${z}`);
      e.setAttribute('width',w);
      e.setAttribute('height',h);
      e.setAttribute('depth',d);
      e.setAttribute('material',{
        color,roughness:0.8
      });
      lobby.appendChild(e);
      return e;
    }

    function text(value,x,y,z,width,color='#ffffff'){
      const e = document.createElement('a-text');
      e.setAttribute('value',value);
      e.setAttribute('position',`${x} ${y} ${z}`);
      e.setAttribute('align','center');
      e.setAttribute('width',width);
      e.setAttribute('color',color);
      lobby.appendChild(e);
    }

    // Wooden flooring
    for(let i=0;i<36;i++){
      box(-8.75+i*0.5,-0.05,0,
        0.495,0.1,18,
        i%2?'#987654':'#a58361');
    }

    // Modern walls
    box(0,2,-9,18,4,0.3,'#a8adb2');
    box(0,2,9,18,4,0.3,'#a8adb2');
    box(-9,2,0,0.3,4,18,'#a8adb2');
    box(9,2,0,0.3,4,18,'#a8adb2');
    box(0,4,0,18,0.2,18,'#e6e6e6');

    // Comfortable lighting
    const ambient = document.createElement('a-light');
    ambient.setAttribute('type','ambient');
    ambient.setAttribute('intensity',0.9);
    lobby.appendChild(ambient);

    for(const z of [-5,0,5]){
      const light = document.createElement('a-light');
      light.setAttribute('type','point');
      light.setAttribute('position',`0 3.7 ${z}`);
      light.setAttribute('color','#fff0dd');
      light.setAttribute('intensity',0.8);
      light.setAttribute('distance',12);
      lobby.appendChild(light);

      box(0,3.85,z,6,0.08,0.2,'#ffffff');
    }

    // Game mode entrances
    const modes = [
      'SURVIVAL',
      'BE THE MONSTER',
      'SANDBOX'
    ];

    modes.forEach((mode,i)=>{
      const x = -5+i*5;
      box(x,1.4,-8.7,3,2.8,0.25,'#30363d');
      box(x,3,-8.5,3.5,0.45,0.2,'#171b20');
      text(mode,x,3,-8.35,4);
    });

    text('AFTERDARK',0,3.65,-8.7,12);

    // Cosmetic shop
    box(6,1,-4,4,2,0.4,'#33383d');
    text('COSMETICS',6,2.7,-3.7,5);

    for(let i=0;i<3;i++){
      box(4.7+i*1.3,0.5,-2.5,
        1,1,1,'#d4d4d4');
    }

    // Lounge sofas
    for(const z of [2,5]){
      box(-6,0.4,z,3.5,0.6,1.3,'#343b45');
      box(-6,0.9,z+0.5,3.5,0.9,0.3,'#343b45');
      box(-7.6,0.7,z,0.3,0.6,1.3,'#343b45');
      box(-4.4,0.7,z,0.3,0.6,1.3,'#343b45');
    }

    // Private room computer
    box(5,0.85,5,3,1.7,1,'#555555');
    box(5,2,5,1.8,1,0.15,'#111820');
    text('PRIVATE ROOMS',5,2,5.1,2.5,'#77ffbb');

    // Mirror frame placeholder
    box(-5,1.8,-8.6,3,3,0.15,'#71818c');

    // Leaderboard
    box(5,2,8.6,4,2.5,0.2,'#222831');
    text('LEADERBOARD',5,2.9,8.45,4);
  }

  const scene = document.querySelector('a-scene');
  if(scene.hasLoaded) build();
  else scene.addEventListener('loaded',build);
})();
