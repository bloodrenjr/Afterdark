window.AfterdarkMonsters = {
  types: [
    {
      id: 'stalker',
      name: 'The Stalker',
      health: 120,
      speed: 1.3,
      damage: 25,
      ability: 'Invisibility',
      duration: 5,
      cooldown: 20,
      color: '#181818'
    },
    {
      id: 'brute',
      name: 'The Brute',
      health: 250,
      speed: 0.8,
      damage: 50,
      ability: 'Ground Slam',
      duration: 1,
      cooldown: 15,
      color: '#524039'
    },
    {
      id: 'crawler',
      name: 'The Crawler',
      health: 90,
      speed: 1.8,
      damage: 20,
      ability: 'Speed Burst',
      duration: 6,
      cooldown: 12,
      color: '#807b70'
    },
    {
      id: 'mimic',
      name: 'The Mimic',
      health: 130,
      speed: 1.2,
      damage: 30,
      ability: 'Disguise',
      duration: 15,
      cooldown: 30,
      color: '#686868'
    },
    {
      id: 'butcher',
      name: 'The Butcher',
      health: 200,
      speed: 1.1,
      damage: 45,
      ability: 'Chainsaw Rush',
      duration: 5,
      cooldown: 18,
      weapon: 'chainsaw_hand',
      color: '#492525'
    },
    {
      id: 'unknown',
      name: '???',
      health: 300,
      speed: 1.5,
      damage: 60,
      ability: 'Blackout',
      duration: 8,
      cooldown: 40,
      rare: true,
      color: '#050505'
    }
  ],

  current: null,
  health: 0,
  nextAbility: 0,

  select() {
    const normal = this.types.filter(m => !m.rare);

    this.current = Math.random() < 0.01
      ? this.types.find(m => m.rare)
      : normal[Math.floor(Math.random() * normal.length)];

    this.health = this.current.health;
    this.nextAbility = 0;

    return this.current;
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
    if (!this.current) return;

    this.health = Math.max(0, this.health - amount);

    if (this.health === 0) {
      document.dispatchEvent(
        new Event('monster-death')
      );
    }
  },

  reset() {
    this.current = null;
    this.health = 0;
    this.nextAbility = 0;
  }
};
