// Run with Playwright's code-file tool against the already-open Cell Atlas page.
async (page) => {
  const check = (value, message) => { if (!value) throw new Error(message); };
  const errors = [];
  const onError = error => errors.push(error.message);
  const onConsole = message => { if (message.type() === 'error' || message.type() === 'assert') errors.push(message.text()); };
  page.on('pageerror', onError);
  page.on('console', onConsole);
  try {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.reload();
    await page.waitForFunction(() => document.getElementById('loading').hidden);
    check(await page.locator('footer,.stage-heading').count() === 0, 'Removed chrome returned');
    const header = await page.locator('.masthead').boundingBox();
    const left = await page.locator('#toggle-left').boundingBox();
    const right = await page.locator('#toggle-right').boundingBox();
    check(left.x < header.x + 20 && right.x + right.width > header.width - 20, 'Panel icons are not at the header edges');

    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const selector of [...Array.from({ length: 7 }, (_, i) => `[data-step="${i}"]`), ...['lacI', 'iptg', 'polymerase', 'mrna', 'translating', 'protein', 'wall', 'membrane', 'dna', 'plasmid', 'ribosomes', 'flagellum'].map(part => `[data-part="${part}"]`)]) {
      await page.locator(selector).click();
      check(/\p{Script=Han}/u.test(await page.locator('#description').textContent()), `Missing Chinese: ${selector}`);
      check((await page.locator('#description-en').textContent()).length > 30, `Missing English: ${selector}`);
    }
    await page.locator('#explanation > summary').click();
    check(!await page.locator('#description').isVisible(), 'Explanation did not collapse');
    check(await page.locator('[data-part=plasmid]').isVisible(), 'Collapsing explanation hid structures');
    await page.locator('#explanation > summary').click();
    await page.emulateMedia({ reducedMotion: 'no-preference' });

    const animation = await page.evaluate(async () => {
      const panel = document.getElementById('info-panel');
      const text = document.getElementById('description');
      const before = { width: panel.offsetWidth, textHeight: text.offsetHeight };
      document.getElementById('toggle-right').click();
      await new Promise(resolve => setTimeout(resolve, 110));
      const during = { width: panel.offsetWidth, textHeight: text.offsetHeight, inert: panel.inert, transform: getComputedStyle(panel).transform };
      await new Promise(resolve => setTimeout(resolve, 250));
      document.getElementById('toggle-right').click();
      await new Promise(resolve => setTimeout(resolve, 360));
      return { before, during, reopened: !panel.inert };
    });
    check(animation.before.width === animation.during.width && animation.before.textHeight === animation.during.textHeight, 'Panel text reflows during transition');
    check(animation.during.inert && animation.during.transform !== 'none' && animation.reopened, 'Panel transition or inert state failed');

    // Exercise real geometry clicks, including when ordinary labels are disabled.
    await page.locator('[data-step="0"]').click();
    await page.waitForTimeout(750);
    await page.locator('#labels-toggle').click();
    await page.keyboard.press('f');
    await page.waitForFunction(() => !!document.fullscreenElement);
    await page.waitForTimeout(100);
    check(await page.locator('.label:visible').count() === 0, 'Fullscreen showed labels before a click');
    const size = await page.evaluate(() => ({ width: innerWidth, height: innerHeight }));
    await page.mouse.click(size.width / 2 + 60, size.height / 2);
    await page.waitForTimeout(750);
    check(await page.locator('.label:visible').count() === 1, 'Geometry click did not show exactly one tag');
    check(await page.locator('.label:visible').innerText() === 'Cell wall', 'Incorrect clicked structure tag');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(750);
    check(await page.locator('#nav-title').textContent() === 'LacI represses', 'Inside the cell did not advance directly to induction');
    check(await page.locator('.label:visible').count() === 0, 'Step change retained a stale fullscreen tag');
    await page.keyboard.press('f');
    await page.waitForFunction(() => !document.fullscreenElement);
    await page.locator('[data-part="ribosomes"]').click();
    await page.waitForTimeout(750);
    await page.keyboard.press('f');
    await page.waitForFunction(() => !!document.fullscreenElement);
    await page.waitForTimeout(150);
    await page.mouse.click(size.width / 2, size.height / 2);
    await page.waitForTimeout(750);
    check(await page.locator('.label:visible').count() === 1, 'Ribosome fullscreen click did not show a tag');
    check(await page.locator('.label:visible').innerText() === 'Ribosome', 'Interior geometry click failed');
    await page.keyboard.press('f');
    await page.waitForFunction(() => !document.fullscreenElement);
    await page.waitForTimeout(100);
    check(await page.locator('.label:visible').count() === 0, 'Fullscreen changed ordinary label preference');
    await page.locator('#labels-toggle').click();

    // Induction is learner-paced, titles stay synchronized, and labels never need selection.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const stages = ['LacI represses', 'IPTG binds', 'Transcription', 'Translation', 'Protein produced'];
    for (let i = 0; i < stages.length; i++) {
      await page.locator(`[data-step="${i + 2}"]`).click();
      check(await page.locator('#nav-title').textContent() === stages[i], 'Stage title out of sync');
      check(await page.title() === `${stages[i]} · Cell Atlas`, 'Browser title out of sync');
      check(await page.locator('#step-count').textContent() === `0${i + 3} / 07`, 'Incorrect step counter');
      check(await page.locator('#induction-progress').evaluate(el => el.value) === 1, 'Reduced motion missed the completed state');
    }
    await page.locator('[data-step="4"]').click();
    await page.waitForTimeout(100);
    const expectedLabels = ['plasmid', 'lacI', 'iptg', 'polymerase', 'mrna', 'promoter', 'operator', 'bubble'];
    for (const label of expectedLabels) check(await page.locator(`[data-label="${label}"]`).isVisible(), `Missing automatic label: ${label}`);
    await page.keyboard.press('f');
    await page.waitForFunction(() => !!document.fullscreenElement);
    await page.waitForTimeout(100);
    check(await page.locator('.label:visible').count() === expectedLabels.length, 'Fullscreen lost induction labels');
    await page.keyboard.press('s');
    await page.waitForTimeout(100);
    check(await page.locator('.label:visible').count() === 0, 'S did not hide induction labels');
    await page.keyboard.press('s');
    await page.waitForTimeout(100);
    check(await page.locator('.label:visible').count() === expectedLabels.length, 'S did not restore induction labels');
    await page.keyboard.press('f');
    await page.waitForFunction(() => !document.fullscreenElement);

    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.locator('[data-step="3"]').click();
    await page.locator('#motion').click();
    await page.waitForFunction(() => document.getElementById('induction-progress').value > 0.12);
    await page.locator('#motion').click();
    await page.waitForTimeout(750);
    const paused = await page.locator('#induction-progress').evaluate(el => el.value);
    const pausedLabels = await page.locator('[data-label="iptg"]').getAttribute('style');
    await page.waitForTimeout(300);
    check(await page.locator('#induction-progress').evaluate(el => el.value) === paused, 'Pause did not freeze induction');
    check(await page.locator('[data-label="iptg"]').getAttribute('style') === pausedLabels, 'Paused molecule label moved');
    await page.locator('#reset').click();
    check(await page.locator('#induction-progress').evaluate(el => el.value) === 0, 'Replay did not reset the current stage');
    check(await page.locator('#motion').getAttribute('aria-pressed') === 'false', 'Replay lost pause preference');
    await page.locator('#motion').click();
    await page.waitForFunction(() => document.getElementById('induction-progress').value === 1);
    check(await page.locator('#nav-title').textContent() === 'IPTG binds', 'Stage advanced without the learner');
    await page.locator('#induction-next').click();
    check(await page.locator('#nav-title').textContent() === 'Transcription', 'Next stage button failed');
    await page.locator('#induction-back').click();
    check(await page.locator('#nav-title').textContent() === 'IPTG binds', 'Back stage button failed');

    const geometry = await page.evaluate(() => {
      const model = createBacteria(), T = Cell3D.THREE;
      const ensure = (condition, message) => { if (!condition) throw new Error(message); };
      const strands = model.parts.plasmid.children;
      const rest = strands.map(m => m.geometry.attributes.position.array.slice());
      model.setExpression(0, 1);
      const bound = model.parts.lacI.position.clone();
      model.setExpression(1, 0.4);
      ensure(model.parts.lacI.position.distanceTo(bound) < 1e-8, 'LacI moved before IPTG binding');
      model.setExpression(1, 1);
      ensure(model.parts.lacI.position.distanceTo(bound) > 0.2, 'LacI did not leave operator');
      ensure(model.parts.iptg.position.distanceTo(model.parts.lacI.position) < 0.1, 'Bound IPTG lost LacI');
      const point = new T.Vector3();
      for (let stage = 0; stage < 5; stage++) {
        for (const progress of [0, 0.4, 0.8, 1]) {
          model.setExpression(stage, progress); model.root.updateMatrixWorld(true);
          for (const name of ['lacI', 'iptg', 'polymerase', 'mrna', 'translating', 'protein', 'plasmid']) {
            model.parts[name].traverseVisible(object => {
              const positions = object.geometry?.attributes.position;
              if (!positions) return;
              for (let i = 0; i < positions.count; i++) {
                point.fromBufferAttribute(positions, i).applyMatrix4(object.matrixWorld);
                ensure(Number.isFinite(point.x + point.y + point.z), 'Non-finite animated geometry');
                ensure(Math.max(0, Math.abs(point.x) - 1.3) ** 2 + point.y ** 2 + point.z ** 2 < 0.99 ** 2, `Expression geometry outside cytoplasm: ${name}`);
              }
            });
          }
          if (stage === 2) {
            ensure(strands[0].geometry.attributes.position.array.some((v, i) => Math.abs(v - rest[0][i]) > 0.04), 'DNA did not unwind locally');
            for (const strand of strands) {
              const p = strand.geometry.attributes.position;
              for (let j = 0; j <= 8; j++) {
                ensure(new T.Vector3().fromBufferAttribute(p, j).distanceTo(new T.Vector3().fromBufferAttribute(p, 320 * 9 + j)) < 1e-5, 'Circular DNA backbone was cut open');
              }
            }
          }
        }
      }
      model.setExpression(-1, 0);
      ensure(model.parts.dna.visible && model.parts.ribosomes.visible, 'Anatomy did not return');
      ensure(strands.every((s, n) => s.geometry.attributes.position.array.every((v, i) => v === rest[n][i])), 'DNA failed to rewind after transcription');
      const geometries = new Set(), materials = new Set();
      model.root.traverse(o => { if (o.geometry) geometries.add(o.geometry); if (o.material) materials.add(o.material); });
      geometries.forEach(g => g.dispose()); materials.forEach(m => m.dispose());
      return true;
    });
    check(geometry, 'Expression geometry invariants failed');

    for (const size of [{ width: 320, height: 740 }, { width: 390, height: 844 }, { width: 800, height: 450 }]) {
      await page.setViewportSize(size);
      await page.waitForTimeout(350);
      if (await page.locator('#toggle-right').getAttribute('aria-expanded') === 'false') await page.locator('#toggle-right').click();
      await page.waitForTimeout(350);
      check(await page.locator('#description').isVisible(), 'Chinese explanation inaccessible on a narrow screen');
      check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Horizontal overflow');
      const labels = await page.locator('#labels-toggle').boundingBox();
      const motion = await page.locator('#motion').boundingBox();
      check(motion.x - labels.x - labels.width >= 6, 'Labels and pause controls touch');
      await page.locator('#toggle-left').click();
      await page.waitForTimeout(350);
      check(await page.locator('#toggle-right').getAttribute('aria-expanded') === 'false', 'Narrow panels overlap');
      await page.locator('[data-step="1"]').click();
      await page.keyboard.press('ArrowRight');
      check(await page.locator('#nav-title').textContent() === 'LacI represses', 'Compact navigation retained ribosome step');
      await page.locator('[data-step="4"]').click();
      await page.locator('#toggle-left').click();
      await page.waitForTimeout(750);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.waitForTimeout(100);
      for (const label of expectedLabels) check(await page.locator(`[data-label="${label}"]`).isVisible(), `Missing compact induction label: ${label}`);
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    check(await page.locator('#info-panel').evaluate(el => getComputedStyle(el).transitionDuration) === '0s', 'Reduced-motion setting ignored');
    await page.locator('#sources-open').click();
    check(await page.locator('#sources').isVisible(), 'Source dialog unavailable');
    await page.locator('#sources-close').click();
    check(errors.length === 0, errors.join('\n'));
    return { passed: true, checks: 'Seven-step navigation, dynamic titles, bilingual text, local DNA opening and circular closure, cytoplasm bounds, pause/replay, automatic molecule labels and S, fullscreen, fixed-width panels, three compact sizes, reduced motion' };
  } finally {
    if (await page.evaluate(() => !!document.fullscreenElement)) await page.evaluate(() => document.exitFullscreen());
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.reload();
    page.off('pageerror', onError);
    page.off('console', onConsole);
  }
}
