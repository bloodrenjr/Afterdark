window.addEventListener('load', () => {
  const scene = document.querySelector('a-scene');
  const shop = window.AfterdarkShop;

  function buildShop() {
    const display = document.createElement('a-entity');
    display.setAttribute('position', '6 1 -3');
    scene.appendChild(display);

    function label(value, x, y, width) {
      const text = document.createElement('a-text');
      text.setAttribute('value', value);
      text.setAttribute('position', `${x} ${y} 0`);
      text.setAttribute('align', 'center');
      text.setAttribute('width', width);
      display.appendChild(text);
      return text;
    }

    const balance = label(`Coins: ${shop.coins}`, 0, 1.5, 4);
    const status = label('Select a cosmetic', 0, -0.8, 4);

    shop.items.forEach((item, i) => {
      const x = (i - 2) * 0.75;

      label(item.name, x, 0.9, 1.8);

      const button = document.createElement('a-box');
      button.setAttribute('position', `${x} 0.2 0`);
      button.setAttribute('width', 0.65);
      button.setAttribute('height', 0.4);
      button.setAttribute('depth', 0.1);
      button.setAttribute('color', '#26784b');
      button.classList.add('shop-button');
      display.appendChild(button);

      const price = document.createElement('a-text');
      price.setAttribute('position', '0 0 0.06');
      price.setAttribute('align', 'center');
      price.setAttribute('width', 1.5);
      button.appendChild(price);

      function refresh() {
        price.setAttribute('value',
          shop.equipped === item.id ? 'Equipped' :
          shop.owned.includes(item.id) ? 'Equip' :
          `${item.price} coins`
        );
      }

      button.addEventListener('click', () => {
        const result = shop.owned.includes(item.id)
          ? shop.equip(item.id)
          : shop.buy(item.id);

        status.setAttribute('value', result);
        balance.setAttribute('value', `Coins: ${shop.coins}`);
        display.dispatchEvent(new Event('refresh-shop'));
      });

      display.addEventListener('refresh-shop', refresh);
      refresh();
    });

    scene.querySelectorAll('[hand-controls]').forEach(hand => {
      hand.setAttribute('raycaster', {
        objects: '.shop-button',
        far: 10
      });
      hand.setAttribute('cursor', {
        rayOrigin: 'entity',
        fuse: false,
        downEvents: ['triggerdown'],
        upEvents: ['triggerup']
      });
    });
  }

  if (scene.hasLoaded) buildShop();
  else scene.addEventListener('loaded', buildShop);
});
