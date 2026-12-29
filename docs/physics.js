// The gift pile uses Matter.js rigid bodies. The illustrations stay as ordinary
// HTML buttons so they remain accessible to a keyboard and screen reader.
const M = window.Matter;
const { Engine, World, Bodies, Body, Constraint, Vector, Sleeping } = M;

// Width and height are the visible proportions of each transparent illustration.
const shapes = [
  [109, 174], [105, 171], [172, 126], [120, 149],
  [144, 150], [168, 105], [168, 118], [184, 128],
  [104, 168], [116, 158], [116, 158], [116, 158],
];
const lanes = [.24, .70, .42, .59, .52, .74, .32, .18, .64, .47, .68, .28];

export function createGiftPile(container, gifts, illustration, openGift) {
  let scene = null;
  let resizeTimer;
  const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const point = event => {
    const rect = container.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  function endScene() {
    if (!scene) return;
    scene.timers.forEach(clearTimeout);
    cancelAnimationFrame(scene.frame);
    if (scene.engine) {
      World.clear(scene.engine.world, false);
      Engine.clear(scene.engine);
    }
    scene = null;
    container.replaceChildren();
    container.dataset.settled = 'false';
  }

  function createButton(gift, index, width, height) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gift-piece';
    button.setAttribute('aria-label', `Open ${gift.name}. Drag to move it.`);
    button.dataset.giftId = gift.id;
    button.style.width = `${width}px`;
    button.style.height = `${height}px`;
    button.innerHTML = illustration(gift, true);
    button.style.zIndex = String(index + 1);
    button.addEventListener('click', () => {
      if (performance.now() < (button.suppressClickUntil || 0)) return;
      openGift(gift.id);
    });
    container.append(button);
    return button;
  }

  function attachDrag(button, body, currentScene) {
    let candidate = null;
    let tether = null;
    button.addEventListener('pointerdown', event => {
      if (event.button !== 0 || !scene || scene !== currentScene) return;
      candidate = { id: event.pointerId, start: point(event), moved: false };
      button.setPointerCapture(event.pointerId);
    });
    button.addEventListener('pointermove', event => {
      if (!candidate || candidate.id !== event.pointerId || scene !== currentScene) return;
      const here = point(event);
      const distance = Math.hypot(here.x - candidate.start.x, here.y - candidate.start.y);
      if (!tether && distance > 7) {
        candidate.moved = true;
        Sleeping.set(body, false);
        const offset = Vector.rotate(Vector.sub(candidate.start, body.position), -body.angle);
        tether = Constraint.create({pointA: here, bodyB: body, pointB: offset,
          length: 0, stiffness: .22, damping: .12});
        World.add(currentScene.engine.world, tether);
        button.classList.add('dragging');
      }
      if (tether) {
        tether.pointA = here;
        event.preventDefault();
      }
    });
    const release = event => {
      if (!candidate || candidate.id !== event.pointerId) return;
      if (tether) {
        World.remove(currentScene.engine.world, tether);
        tether = null;
        button.classList.remove('dragging');
        button.suppressClickUntil = performance.now() + 450;
      }
      candidate = null;
    };
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
  }

  function rain() {
    endScene();
    const width = container.clientWidth, height = container.clientHeight;
    const mobile = width < 570, scale = mobile ? 1.09 : Math.min(1.8, width / 520);
    if (reduceMotion()) {
      scene = {engine: null, pieces: [], timers: [], frame: 0};
      const rows = [-.05,.24,-.08,.31,.10,.42,.26,.51,.46,.58,.48,.64];
      gifts.forEach((gift, index) => {
        const [baseWidth, baseHeight] = shapes[index];
        const visualWidth = Math.round(baseWidth * scale);
        const visualHeight = Math.round(baseHeight * scale);
        const x = Math.max(0, Math.min(width - visualWidth, lanes[index] * width - visualWidth / 2));
        const y = Math.round(rows[index] * height);
        const button = createButton(gift, index, visualWidth, visualHeight);
        button.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${index % 2 ? -9 : 8}deg)`;
        button.style.zIndex = String(1000 + y);
      });
      container.dataset.settled = 'true';
      return;
    }
    const engine = Engine.create({enableSleeping: true, positionIterations: 8, velocityIterations: 8});
    engine.gravity.y = 1.25;
    const wallStyle = {isStatic: true, friction: .82, restitution: .25};
    World.add(engine.world, [
      Bodies.rectangle(width / 2, height + 37, width + 160, 80, wallStyle),
      Bodies.rectangle(-44, height / 2, 90, height * 3, wallStyle),
      Bodies.rectangle(width + 44, height / 2, 90, height * 3, wallStyle),
    ]);
    const currentScene = {engine, pieces: [], timers: [], frame: 0};
    scene = currentScene;

    function addGift(gift, index) {
      if (scene !== currentScene) return;
      const [baseWidth, baseHeight] = shapes[index];
      const visualWidth = Math.round(baseWidth * scale);
      const visualHeight = Math.round(baseHeight * scale);
      const jitter = (Math.random() - .5) * (mobile ? 35 : 75);
      const x = Math.max(visualWidth / 2, Math.min(width - visualWidth / 2,
        lanes[index] * width + jitter));
      const y = -visualHeight - 15 - Math.random() * 90;
      const angle = (Math.random() - .5) * 1.7;
      // Smaller invisible bodies let the transparent cutouts genuinely overlap.
      // The piece closest to the viewer is then drawn over pieces behind it.
      const body = Bodies.rectangle(x, y, visualWidth * .72, visualHeight * .74, {
        angle, chamfer: {radius: Math.min(13, visualWidth * .12)},
        density: .001, friction: .74, frictionStatic: 1.1,
        frictionAir: .011, restitution: .27, sleepThreshold: 90,
      });
      Body.setAngularVelocity(body, (Math.random() - .5) * .11);
      const button = createButton(gift, index, visualWidth, visualHeight);
      World.add(engine.world, body);
      currentScene.pieces.push({body, button, visualWidth, visualHeight});
      attachDrag(button, body, currentScene);
      container.dataset.settled = 'false';
    }

    // A small pause between objects makes the falling sequence readable.
    gifts.forEach((gift, index) => currentScene.timers.push(setTimeout(() => addGift(gift, index), index * 410 + 120)));

    let last = performance.now(), accumulator = 0;
    const tick = now => {
      if (scene !== currentScene) return;
      accumulator += Math.min(50, now - last);
      last = now;
      for (let steps = 0; accumulator >= 1000 / 60 && steps < 3; steps++) {
        Engine.update(engine, 1000 / 60);
        accumulator -= 1000 / 60;
      }
      currentScene.pieces.forEach(({body, button, visualWidth, visualHeight}) => {
        button.style.transform = `translate3d(${body.position.x - visualWidth / 2}px, ${body.position.y - visualHeight / 2}px, 0) rotate(${body.angle}rad)`;
        button.style.zIndex = String(1000 + Math.round(body.position.y));
      });
      container.dataset.settled = String(currentScene.pieces.length === gifts.length && currentScene.pieces.every(({body}) => body.isSleeping));
      currentScene.frame = requestAnimationFrame(tick);
    };
    currentScene.frame = requestAnimationFrame(tick);
  }

  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(rain, 220);
  });
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', rain);
  return {rain};
}
