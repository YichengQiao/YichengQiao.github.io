const chinese = document.documentElement.lang === 'zh-CN';

function setupVideo() {
  const dialog = document.querySelector('#projects dialog');
  if (!dialog?.showModal) return;
  const link = document.querySelector('.demo');
  const video = dialog.querySelector('video');
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    if (!video.src) video.src = link.href;
    video.play().catch(() => {
      if (video.error && dialog.open) location.assign(link.href);
    });
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    video.pause();
    video.currentTime = 0;
  });
}

function setupTrials() {
  const trials = document.querySelectorAll('[data-scores]');
  const rows = document.querySelectorAll('.chart div');
  const run = document.querySelector('.results .panel-head strong span');
  for (const button of trials) {
    button.hidden = false;
    button.addEventListener('click', () => {
      const scores = button.dataset.scores.split(',').map(Number);
      const total = scores.pop();
      run.textContent = button.dataset.run;
      for (const other of trials) other.setAttribute('aria-pressed', other === button);
      rows.forEach((row, i) => {
        row.querySelector('i').style.setProperty('--score', 100 * scores[i] / total + '%');
        row.querySelector('b').textContent = scores[i] + '/' + total;
      });
    });
  }
}

function setupCopy() {
  const button = document.querySelector('.copy');
  if (!navigator.clipboard?.writeText) return;
  const code = document.querySelector('.terminal code');
  const label = button.querySelector('span');
  const initial = label.textContent;
  let timer;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      label.textContent = chinese ? '已复制' : 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = chinese ? '已选中，请复制' : 'Selected — copy manually';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { label.textContent = initial; }, 2000);
  });
}

function setupCube() {
  // A four-cycle in Q3 is exactly one of its six square faces.
  const faces = [
    ['01', '13', '23', '02'], ['45', '57', '67', '46'],
    ['01', '15', '45', '04'], ['23', '37', '67', '26'],
    ['02', '26', '46', '04'], ['13', '37', '57', '15']
  ];
  const edges = [...document.querySelectorAll('[data-edge]')];
  const [edgeCount, squareCount] = document.querySelectorAll('.counts b');
  const reset = document.querySelector('.reset');
  const hint = document.querySelector('.hint');
  const initial = chinese ? '点击移除边，试着留下 9 条边和 0 个正方形。' : 'Tap edges to leave 9 edges and no squares.';
  const removed = new Set();

  function update() {
    const squares = faces.filter(face => face.every(key => !removed.has(key))).length;
    const remaining = edges.length - removed.size;
    for (const edge of edges) edge.setAttribute('aria-pressed', !removed.has(edge.dataset.edge));
    edgeCount.textContent = remaining;
    squareCount.textContent = squares;
    if (squares) {
      hint.textContent = initial;
    } else if (remaining === 9) {
      hint.textContent = chinese ? '成功！9 条边就是三维立方体的上限。' : 'Solved! 9 is the maximum for a cube.';
    } else {
      hint.textContent = chinese ? '所有正方形都消除了。试着再加回几条边。' : 'No squares left. Try adding some edges back.';
    }
  }

  for (const edge of edges) {
    const hit = edge.firstElementChild.cloneNode();
    hit.classList.add('hit');
    edge.append(hit);
    edge.setAttribute('role', 'button');
    edge.setAttribute('tabindex', '0');
    function toggle() {
      const key = edge.dataset.edge;
      if (!removed.delete(key)) removed.add(key);
      update();
    }
    edge.addEventListener('click', toggle);
    edge.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (!event.repeat) toggle();
      }
    });
  }
  reset.hidden = false;
  reset.addEventListener('click', () => {
    removed.clear();
    update();
  });
  update();
}

setupVideo();
setupTrials();
setupCopy();
setupCube();

function setupViewer() {
  const viewer = document.getElementById('viewer');
  if (!viewer?.showModal) return;
  const canvas = viewer.querySelector('.canvas');
  const caption = viewer.querySelector('.caption span');
  const source = viewer.querySelector('.caption a');
  const title = viewer.querySelector('strong');
  const label = document.createTextNode('');
  source.prepend(label);
  for (const link of document.querySelectorAll('.preview')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = new Image();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      title.textContent = link.dataset.title;
      caption.textContent = image.alt;
      source.href = link.dataset.source;
      label.textContent = link.dataset.label;
      canvas.replaceChildren(image);
      canvas.classList.remove('zoomed');
      viewer.showModal();
      canvas.scrollTo(0, 0);
    });
  }
  canvas.addEventListener('click', event => {
    if (event.target.tagName !== 'IMG') return;
    const image = event.target;
    const ratioX = event.offsetX / image.width;
    const ratioY = event.offsetY / image.height;
    canvas.classList.toggle('zoomed');
    canvas.scrollTo(image.width * ratioX - canvas.clientWidth / 2,
                    image.height * ratioY - canvas.clientHeight / 2);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}

setupViewer();

function setupActivity() {
  const changes = document.getElementById('changes');
  const comparison = document.getElementById('comparison');
  if (!changes?.showModal || !comparison?.showModal) return;
  const projects = changes.querySelector('select');
  const search = changes.querySelector('input');
  const list = changes.querySelector('.pr-links');
  const modes = changes.querySelectorAll('.scope button');
  let mode = 'commit';
  const entries = [...list.querySelectorAll('a')].map(node => ({
    node,
    text: (node.dataset.slug + ' ' + node.textContent + ' ' + node.pathname).toLowerCase()
  }));

  function selectMode(kind) {
    mode = kind;
    for (const button of modes) button.setAttribute('aria-pressed', button.dataset.kind === mode);
    for (const option of projects.options) {
      if (!option.value) continue;
      const count = entries.filter(({node}) => node.dataset.slug === option.value && node.dataset.kind === mode).length;
      option.label = option.text + ' (' + count + ')';
      option.disabled = !count;
    }
    if (projects.selectedOptions[0]?.disabled) projects.value = '';
    search.placeholder = mode === 'commit'
      ? (chinese ? '关键词或提交哈希' : 'Keyword or commit hash')
      : (chinese ? '关键词或 PR 编号' : 'Keyword or PR number');
    search.value = '';
    filter();
  }

  function filter() {
    const terms = search.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    for (const {node, text} of entries) {
      const inProject = !projects.value || node.dataset.slug === projects.value;
      node.hidden = node.dataset.kind !== mode || !inProject || !terms.every(term => text.includes(term));
      if (!node.hidden) count++;
    }
    const unit = mode === 'commit'
      ? (chinese ? ' 次提交' : count === 1 ? ' commit' : ' commits')
      : (chinese ? ' 个已合并 PR' : count === 1 ? ' merged PR' : ' merged PRs');
    changes.querySelector('output').textContent = count + unit;
    list.querySelector('p').hidden = count !== 0;
    list.scrollTop = 0;
  }
  search.addEventListener('input', filter);
  projects.addEventListener('change', filter);
  for (const button of modes) button.addEventListener('click', () => {
    if (button.dataset.kind !== mode) selectMode(button.dataset.kind);
  });

  // Links still open the original GitHub pages without JavaScript or on a modified click.
  function enhance(selector, dialog, prepare) {
    for (const link of document.querySelectorAll(selector)) {
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        prepare(link);
        dialog.showModal();
        dialog.scrollTop = 0;
      });
    }
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  }
  enhance('[data-filter]', changes, link => {
    projects.value = link.dataset.filter;
    selectMode(link.dataset.mode);
  });
  enhance('[data-example]', comparison, link => {
    comparison.querySelector('strong').textContent = 'Orca · ' + link.querySelector('small').textContent;
    for (const example of comparison.querySelectorAll('.example')) {
      example.hidden = example.id !== 'fix-' + link.dataset.example;
      if (!example.hidden) {
        for (const image of example.querySelectorAll('img')) {
          if (!image.src) image.src = image.dataset.src;
        }
      }
    }
  });
}

setupActivity();
