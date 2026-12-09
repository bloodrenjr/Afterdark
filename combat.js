AFRAME.registerComponent('detachable-limb', {
  schema: {
    strength: {default: 1.2}
  },

  init() {
    this.detached = false;
    this.el.addEventListener('monster-pull', e => {
      if (this.detached) return;
      if (e.detail.force >= this.data.strength) {
        this.detach();
      }
    });
  },

  detach() {
    this.detached = true;

    const scene = this.el.sceneEl;
    const position = this.el.object3D.getWorldPosition(
      new THREE.Vector3()
    );
    const limb = this.el.cloneNode(true);

    limb.removeAttribute('detachable-limb');
    scene.appendChild(limb);
    limb.setAttribute('position', position);

    this.el.setAttribute('visible', false);

    for (let i = 0; i < 6; i++) {
      scene.emit('gore-hit', {
        position: position.clone()
      });
    }

    limb.setAttribute('animation', {
      property: 'position',
      to: {x:position.x + 0.5, y:0.15, z:position.z},
      dur:650,
      easing:'easeInQuad'
    });

    setTimeout(() => limb.remove(), 30000);
  }
});
