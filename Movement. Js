AFRAME.registerComponent('afterdark-movement', {
  init() {
    this.previous = [null, null];
    this.velocity = new THREE.Vector3();
  },

  tick(time, delta) {
    const game = this.el.components.game;
    if (!game) return;

    const dt = Math.min(delta / 1000, 0.035);
    const session = this.el.renderer.xr.getSession();
    if (!session || !dt) return;

    const rig = game.rig;
    const push = new THREE.Vector3();
    let contacts = 0;

    for (let i = 0; i < 2; i++) {
      const hand = game.hands[i];
      const position = hand.position.clone();
      const world = hand.getWorldPosition(
        new THREE.Vector3()
      );
      const hit = game.contact(world);
      const previous = this.previous[i];

      if (hit && previous) {
        push.add(previous.clone().sub(position));
        contacts++;
      }

      this.previous[i] = position;
    }

    if (contacts) {
      push.divideScalar(contacts);
      push.clampLength(0, 6 * dt);
      rig.position.add(push);
      this.velocity.copy(push).divideScalar(dt);
    } else {
      this.velocity.y -= 9.8 * dt;
      rig.position.addScaledVector(this.velocity, dt);
    }

    if (rig.position.y < 0) {
      rig.position.y = 0;
      this.velocity.y = 0;
    }
  }
});
