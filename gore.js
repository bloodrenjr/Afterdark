AFRAME.registerComponent('gore-effects', {
  init() {
    this.el.addEventListener('gore-hit', e => {
      const p = e.detail.position;

      for (let i = 0; i < 18; i++) {
        const blood = document.createElement('a-sphere');

        blood.setAttribute('radius', 0.035 + Math.random()*0.045);
        blood.setAttribute('color', '#750909');
        blood.setAttribute('position', p);

        blood.setAttribute('animation', {
          property: 'position',
          to: {
            x: p.x + (Math.random()-0.5)*2,
            y: Math.max(0.04, p.y-1),
            z: p.z + (Math.random()-0.5)*2
          },
          dur: 450,
          easing: 'easeInQuad'
        });

        this.el.appendChild(blood);
        setTimeout(() => blood.remove(), 900);
      }

      const stain = document.createElement('a-circle');
      stain.setAttribute('radius', 0.4);
      stain.setAttribute('rotation', '-90 0 0');
      stain.setAttribute('position', {
        x:p.x, y:0.045, z:p.z
      });
      stain.setAttribute('color', '#490505');

      this.el.appendChild(stain);
      setTimeout(() => stain.remove(), 30000);
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('a-scene')
    .setAttribute('gore-effects', '');
});
