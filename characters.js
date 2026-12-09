AFRAME.registerComponent('rigged-player', {
  init() {
    this.T = AFRAME.THREE;
    this.rig = document.querySelector('#rig');
    this.camera = document.querySelector('#camera');

    this.avatar = document.createElement('a-entity');

    this.avatar.setAttribute(
      'gltf-model',
      'url(./free_rigged_model.glb)'
    );

    this.avatar.setAttribute('scale', '0.32 0.32 0.32');
    this.avatar.setAttribute('visible', false);

    this.rig.appendChild(this.avatar);

    this.avatar.addEventListener('model-loaded', () => {
      const model = this.avatar.getObject3D('mesh');

      this.bones = {};

      model.traverse(obj => {
        if (obj.isBone) this.bones[obj.name] = obj;
        if (obj.isMesh) obj.frustumCulled = false;
      });

      this.ready = true;
    });
  },

  aim(bone, child, target) {
    if (!bone || !child) return;

    const T = this.T;

    bone.updateWorldMatrix(true, true);

    const origin = bone.getWorldPosition(new T.Vector3());
    const end = child.getWorldPosition(new T.Vector3());

    const current = end.sub(origin).normalize();
    const desired = target.clone().sub(origin).normalize();

    const rotation = new T.Quaternion()
      .setFromUnitVectors(current, desired);

    const world = bone.getWorldQuaternion(new T.Quaternion());

    world.premultiply(rotation);

    const parent = bone.parent.getWorldQuaternion(
      new T.Quaternion()
    );

    bone.quaternion.copy(parent.invert().multiply(world));
    bone.updateWorldMatrix(true, true);
  },

  tick() {
    const scene = this.el;
    const active = scene.is('vr-mode') && this.ready;

    this.avatar.object3D.visible = !!active;
    if (!active) return;

    const T = this.T;
    const xr = scene.renderer.xr;
    const session = xr.getSession();
    const frame = scene.frame;
    const space = xr.getReferenceSpace();

    if (!session || !frame || !space) return;

    const viewer = frame.getViewerPose(space);
    if (!viewer) return;

    const p = viewer.transform.position;
    const q = viewer.transform.orientation;

    const yaw = new T.Euler().setFromQuaternion(
      new T.Quaternion(q.x,q.y,q.z,q.w),
      'YXZ'
    ).y;

    this.avatar.object3D.position.set(
      p.x + Math.sin(yaw)*0.18,
      p.y - 1.48,
      p.z + Math.cos(yaw)*0.18
    );

    this.avatar.object3D.rotation.set(0,yaw,0);
    this.avatar.object3D.updateWorldMatrix(true,true);

    for (const source of session.inputSources) {
      if (!source.gripSpace) continue;

      const pose = frame.getPose(source.gripSpace,space);
      if (!pose) continue;

      const h = pose.transform.position;

      const target = this.rig.object3D.localToWorld(
        new T.Vector3(h.x,h.y,h.z)
      );

      const left = source.handedness === 'left';

      const upper = this.bones[
        left ? 'Bone.002_15' : 'Bone.005_32'
      ];

      const lower = this.bones[
        left ? 'Bone.003_14' : 'Bone.006_31'
      ];

      const hand = this.bones[
        left ? 'lhand_12' : 'rhand_29'
      ];

      this.aim(upper,lower,target);
      this.aim(lower,hand,target);
    }
  }
});

document.querySelector('a-scene')
  .setAttribute('rigged-player','');
