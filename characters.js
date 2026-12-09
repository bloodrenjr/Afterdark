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
AFRAME.registerComponent('player-gorilla', {
  init() {
    this.rig = document.querySelector('#rig');
    this.head = document.querySelector('#camera');
    this.hands = ['left', 'right'].map(
      id => document.getElementById(id)
    );

    this.body = this.part(0.36, 0.46, 0.25);
    this.arms = this.hands.map(() =>
      this.part(0.11, 0.5, 0.11)
    );
    this.fists = this.hands.map(() =>
      this.part(0.15, 0.12, 0.14)
    );

    this.el.sceneEl.addEventListener('enter-vr', () => {
      this.hands.forEach(hand => {
        hand.setAttribute('hand-controls', 'model', false);
      });
    });
  },

  part(x, y, z) {
    const part = document.createElement('a-sphere');
    part.setAttribute('scale', `${x} ${y} ${z}`);
    part.setAttribute('material', {
      color: '#49382c',
      roughness: 1
    });
    part.setAttribute('visible', false);
    this.rig.appendChild(part);
    return part;
  },

  tick() {
    const vr = this.el.sceneEl.is('vr-mode');

    [this.body, ...this.arms, ...this.fists]
      .forEach(p => p.object3D.visible = vr);

    if (!vr) return;

    const head = this.head.object3D.position;
    const direction = new THREE.Vector3(0, 0, -1);

    direction.applyQuaternion(
      this.head.object3D.quaternion
    );
    direction.y = 0;
    direction.normalize();

    const body = head.clone()
      .addScaledVector(direction, -0.16);

    body.y -= 0.65;
    this.body.object3D.position.copy(body);

    const side = new THREE.Vector3(
      -direction.z, 0, direction.x
    );

    this.hands.forEach((hand, i) => {
      const end = hand.object3D.position.clone();

      const shoulder = body.clone()
        .addScaledVector(side, i === 0 ? -0.32 : 0.32);

      shoulder.y += 0.27;

      const arm = this.arms[i].object3D;
      const diff = end.clone().sub(shoulder);

      arm.position.copy(shoulder)
        .addScaledVector(diff, 0.5);

      arm.scale.set(0.12, diff.length() / 2, 0.12);

      if (diff.lengthSq() > 0.0001) {
        arm.quaternion.setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          diff.normalize()
        );
      }

      this.fists[i].object3D.position.copy(end);
      this.fists[i].object3D.quaternion.copy(
        hand.object3D.quaternion
      );
    });
  }
});

document.querySelector('a-scene')
  .setAttribute('player-gorilla', '');
AFRAME.registerComponent('gorilla-detail', {
  tick() {
    const player = this.el.components['player-gorilla'];
    if (!player || !player.body) return;

    player.body.object3D.scale.set(0.43, 0.48, 0.29);

    player.arms.forEach(arm => {
      arm.object3D.scale.x = 0.16;
      arm.object3D.scale.z = 0.15;
    });

    player.fists.forEach(fist => {
      fist.object3D.scale.set(0.19, 0.14, 0.16);
    });
  }
});

document.querySelector('a-scene')
  .setAttribute('gorilla-detail', '');
