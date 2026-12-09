
(function () {
  function upgrade() {
    const scene = document.querySelector('a-scene');
    if (!scene) return;

    const T = AFRAME.THREE;

    function texture(type) {
      const c = document.createElement('canvas');
      c.width = c.height = 512;
      const ctx = c.getContext('2d');

      ctx.fillStyle = {
        concrete: '#626564',
        metal: '#44494d',
        rust: '#654333',
        fur: '#49382c'
      }[type];

      ctx.fillRect(0, 0, 512, 512);

      for (let i = 0; i < 24000; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;

        ctx.fillStyle = Math.random() > 0.5
          ? 'rgba(255,255,255,0.07)'
          : 'rgba(0,0,0,0.12)';

        ctx.fillRect(x, y,
          type === 'fur' ? 1 : Math.random()*5,
          type === 'fur' ? 12 : Math.random()*5
        );
      }

      for (let i = 0; i < 180; i++) {
        ctx.strokeStyle = 'rgba(0,0,0,0.12)';
        ctx.beginPath();

        const x = Math.random()*512;
        const y = Math.random()*512;

        ctx.moveTo(x,y);
        ctx.lineTo(x+Math.random()*25,
                   y+Math.random()*40);
        ctx.stroke();
      }

      const tex = new T.CanvasTexture(c);
      tex.wrapS = tex.wrapT = T.RepeatWrapping;
      tex.colorSpace = T.SRGBColorSpace;
      return tex;
    }

    const textures = {
      concrete: texture('concrete'),
      metal: texture('metal'),
      rust: texture('rust'),
      fur: texture('fur')
    };

    function apply(el, type) {
      const mesh = el.getObject3D('mesh');
      if (!mesh || !mesh.material) return;

      mesh.material.map = textures[type];
      mesh.material.color.set('#ffffff');
      mesh.material.roughness = 0.9;
      mesh.material.metalness =
        type === 'metal' ? 0.35 : 0;

      mesh.material.needsUpdate = true;
    }

    function update() {
      scene.querySelectorAll('a-box').forEach(el => {
        const h = Number(el.getAttribute('height'));
        const w = Number(el.getAttribute('width'));

        if (w > 10 || h >= 4) {
          apply(el, 'concrete');
        } else if (
          !el.getAttribute('material')?.emissiveIntensity
        ) {
          apply(el, 'metal');
        }
      });

      scene.querySelectorAll('a-cylinder')
        .forEach(el => apply(el, 'rust'));

      scene.querySelectorAll('a-sphere')
        .forEach(el => apply(el, 'fur'));
    }

    setTimeout(update, 1500);
    setTimeout(update, 4000);
  }

  const scene = document.querySelector('a-scene');

  if (scene.hasLoaded) upgrade();
  else scene.addEventListener('loaded', upgrade);
})();
