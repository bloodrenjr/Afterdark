AFRAME.registerComponent('afterdark-movement', {
  init() {
    this.previous = {};
  },

  tick(time, delta) {
    const scene = this.el;
    const session = scene.renderer?.xr.getSession();
    const frame = scene.frame;
    const space = scene.renderer?.xr.getReferenceSpace();
    const rig = document.querySelector('#rig')?.object3D;

    if (!session || !frame || !space || !rig) {
      this.previous = {};
      return;
    }

    const dt = Math.min(delta / 1000, 0.04);
    const push = new THREE.Vector3();
    let contacts = 0;

    for (const source of session.inputSources) {
      if (!source.gripSpace) continue;

      const pose = frame.getPose(source.gripSpace, space);
      if (!pose) continue;

      const p = pose.transform.position;
      const hand = new THREE.Vector3(p.x, p.y, p.z);
      const old = this.previous[source.handedness];

      const world = hand.clone().add(rig.position);

      if (old && (
        world.y < 0.75 ||
        Math.abs(world.x) > 8.3 ||
        Math.abs(world.z) > 8.3
      )) {
        push.add(old.clone().sub(hand));
        contacts++;
      }

      this.previous[source.handedness] = hand;
    }

    if (contacts > 0) {
      push.divideScalar(contacts);
      push.multiplyScalar(1.5);
      push.y = 0;
      push.clampLength(0, 4 * dt);
      rig.position.add(push);
    }

    rig.position.x = THREE.MathUtils.clamp(
      rig.position.x, -8.2, 8.2
    );

    rig.position.z = THREE.MathUtils.clamp(
      rig.position.z, -8.2, 8.2
    );
  }
});
