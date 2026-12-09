window.AfterdarkShop = {
  coins: 500,
  owned: [],
  equipped: null,

  items: [
    {id: 'cap', name: 'Black Cap', price: 100},
    {id: 'mask', name: 'Skull Mask', price: 250},
    {id: 'crown', name: 'Gold Crown', price: 500},
    {id: 'hood', name: 'Dark Hood', price: 300},
    {id: 'glasses', name: 'Sunglasses', price: 150}
  ],

  save() {
    localStorage.setItem('afterdarkShop', JSON.stringify({
      coins: this.coins,
      owned: this.owned,
      equipped: this.equipped
    }));
  },

  load() {
    const saved = localStorage.getItem('afterdarkShop');
    if (saved) {
      try {
        Object.assign(this, JSON.parse(saved));
      } catch (error) {
        console.warn('Shop save could not load');
      }
    }
  },

  buy(id) {
    const item = this.items.find(i => i.id === id);

    if (!item) return 'Item not found';
    if (this.owned.includes(id)) return 'Already owned';
    if (this.coins < item.price) return 'Not enough coins';

    this.coins -= item.price;
    this.owned.push(id);
    this.save();

    return 'Purchased!';
  },

  equip(id) {
    if (!this.owned.includes(id)) return 'Not owned';

    this.equipped = id;
    this.save();

    return 'Equipped!';
  },

  unequip() {
    this.equipped = null;
    this.save();
  }
};

AfterdarkShop.load();
