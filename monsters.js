window.AfterdarkMonsters = {
  types: [
    {
      id: 'stalker',
      name: 'The Stalker',
      hands: 'claws',
      health: 120,
      speed: 1.3,
      damage: 30,
      ability: 'Invisibility',
      cooldown: 20
    },
    {
      id: 'brute',
      name: 'The Brute',
      hands: 'stone',
      health: 250,
      speed: 0.8,
      damage: 50,
      ability: 'Ground Slam',
      cooldown: 15
    },
    {
      id: 'crawler',
      name: 'The Crawler',
      hands: 'spider',
      health: 90,
      speed: 1.8,
      damage: 20,
      ability: 'Speed Burst',
      cooldown: 12
    },
    {
      id: 'mimic',
      name: 'The Mimic',
      hands: 'normal',
      health: 130,
      speed: 1.2,
      damage: 25,
      ability: 'Disguise',
      cooldown: 30
    },
    {
      id: 'butcher',
      name: 'The Butcher',
      hands: 'chainsaw',
      health: 200,
      speed: 1.1,
      damage: 45,
      ability: 'Chainsaw Rush',
      cooldown: 18
    },
    {
      id: 'unknown',
      name: '???',
      hands: 'tentacles',
      health: 300,
      speed: 1.5,
      damage: 60,
      ability: 'Blackout',
      cooldown: 40,
      rare: true
    }
  ],

  current: null,
  health: 0,
  nextAbility: 0,

  select(id) {
    const normal = this.types.filter(m => !m.rare);

    this.current = id
      ? this.types.find(m => m.id === id)
      : Math.random() < 0.01
        ? this.types.find(m => m.rare)
        : normal[Math.floor(Math.random() * normal.length)];

    if (!this.current) return null;

    this.health = this.current.health;
    this.nextAbility = 0;
    this.buildHands();

    return this.current;
  },

  buildHands() {
    if (!this.current) return;

    document.querySelectorAll('[hand-controls]')
      .forEach((hand, index) => {

        hand.querySelectorAll('.monster-hand')
          .forEach(e => e.remove());

        const model = document.createElement('a-entity');
        model.classList.add('monster-hand');
        hand.appendChild(model);

        function shape(type, position, scale, color, rotation) {
          const e = document.createElement('a-' + type);
          e.setAttribute('position', position);
          e.setAttribute('scale', scale);
          e.setAttribute('color', color);
          e.setAttribute('rotation', rotation || '0 0 0');
          model.appendChild(e);
          return e;
        }

        const controls = hand.getAttribute('hand-controls');
        const right = controls?.hand
          ? controls.hand === 'right'
          : index === 1;

        switch (this.current.hands) {

          case 'claws':
            shape('sphere', '0 0 0',
              '0.09 0.05 0.12', '#181818');

            for (let i = 0; i < 4; i++) {
              shape('cone',
                `${(i-1.5)*0.04} 0 -0.19`,
                '0.025 0.25 0.025',
                '#c8c5b8', '-90 0 0');
            }
            break;

          case 'stone':
            shape('dodecahedron', '0 0 -0.04',
              '0.17 0.14 0.19', '#57534e');

            for (let i = 0; i < 4; i++) {
              shape('dodecahedron',
                `${(i-1.5)*0.075} 0 -0.18`,
                '0.055 0.06 0.07', '#77716b');
            }
            break;

          case 'spider':
            shape('sphere', '0 0 0',
              '0.07 0.04 0.09', '#292323');

            for (let i = 0; i < 5; i++) {
              shape('cylinder',
                `${(i-2)*0.045} 0 -0.14`,
                '0.018 0.22 0.018',
                '#40332d',
                `90 0 ${(i-2)*18}`);
            }
            break;

          case 'normal':
            // Keep the original gorilla hands.
            break;

          case 'chainsaw':
            if (right) {
              shape('box', '0 0 -0.04',
                '0.18 0.18 0.25', '#87352b');

              shape('box', '0 0 -0.35',
                '0.045 0.12 0.55', '#777777');

              for (let i = 0; i < 12; i++) {
                for (const side of [-1, 1]) {
                  shape('cone',
                    `0 ${side*0.075} ${-0.1-i*0.043}`,
                    '0.025 0.04 0.025',
                    '#b8b8b8',
                    side === 1 ? '0 0 0' : '180 0 0');
                }
              }
            } else {
              shape('box', '0 0 0',
                '0.16 0.12 0.18', '#555b60');

              for (let i = 0; i < 4; i++) {
                shape('box',
                  `${(i-1.5)*0.04} 0 -0.13`,
                  '0.035 0.06 0.12', '#92999e');
              }
            }
            break;

          case 'tentacles':
            shape('sphere', '0 0 0',
              '0.09 0.06 0.1', '#080808');

            for (let i = 0; i < 5; i++) {
              for (let j = 0; j < 8; j++) {
                const size = 0.035 - j * 0.003;

                shape('sphere',
                  `${(i-2)*0.04} ${Math.sin(j*0.5+i)*0.04} ${-j*0.045}`,
                  `${size} ${size} ${size*1.5}`,
                  '#100b18');
              }
            }
            break;
        }
      });
  },

  activateAbility() {
    if (!this.current) return false;
    if (Date.now() < this.nextAbility) return false;

    this.nextAbility =
      Date.now() + this.current.cooldown * 1000;

    document.dispatchEvent(new CustomEvent(
      'monster-ability', {
        detail: this.current
      }
    ));

    return true;
  },

  takeDamage(amount) {
    if (!this.current || this.health <= 0) return;

    this.health = Math.max(0, this.health - amount);

    if (this.health === 0) {
      document.dispatchEvent(new Event('monster-death'));
    }
  },

  reset() {
    this.current = null;
    this.health = 0;
    this.nextAbility = 0;

    document.querySelectorAll('.monster-hand')
      .forEach(e => e.remove());
  }
};
