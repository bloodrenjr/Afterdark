AFRAME.registerComponent('gorilla-character', {
  schema: {
    fur: {default: '#59483b'}
  },

  init() {
    const root = this.el;
    const fur = this.data.fur;

    function part(x,y,z,sx,sy,sz,color,parent=root) {
      const mesh = document.createElement('a-sphere');
      mesh.setAttribute('position', `${x} ${y} ${z}`);
      mesh.setAttribute('scale', `${sx} ${sy} ${sz}`);
      mesh.setAttribute('material', {
        color: color,
        roughness: 1
      });
      parent.appendChild(mesh);
      return mesh;
    }

    // Rounded body and chest
    part(0,0.85,0,0.48,0.65,0.34,fur);
    part(0,0.95,0.24,0.34,0.43,0.14,'#827063');

    // Head and face
    part(0,1.55,0,0.37,0.39,0.33,fur);
    part(0,1.48,0.27,0.27,0.23,0.18,'#998477');
    part(0,1.49,0.42,0.14,0.08,0.06,'#302925');

    // Eyes
    for(const side of [-1,1]){
      part(side*0.13,1.66,0.29,
        0.055,0.055,0.045,'#080808');

      part(side*0.36,1.55,0,
        0.09,0.13,0.08,fur);

      // Movable arms
      const arm = document.createElement('a-entity');
      arm.setAttribute('position',`${side*0.48} 1.2 0`);
      arm.setAttribute('detachable-limb','');
      root.appendChild(arm);

      part(0,-0.3,0,0.17,0.43,0.17,fur,arm);
      part(0,-0.83,0,0.14,0.35,0.14,fur,arm);
      part(0,-1.13,0,0.18,0.18,0.13,'#827063',arm);

      // Two fingers and thumb
      for(let i=0;i<2;i++){
        part(-0.07+i*0.14,-1.28,0,
          0.06,0.13,0.06,'#827063',arm);
      }

      part(-side*0.17,-1.12,0.05,
        0.08,0.12,0.07,'#827063',arm);
    }
  }
});
