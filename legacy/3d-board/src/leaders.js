// Draws ruled leader lines from specimen anchor points (in % of the board)
// to the callout buttons. Shared by the static fallback and the live 3D board.
const NS = 'http://www.w3.org/2000/svg';

export function createLeaders(board) {
  const svg = board.querySelector('svg.leaders');
  const callouts = [...board.querySelectorAll('.callout')];
  const groups = new Map();
  for (const c of callouts) {
    const g = document.createElementNS(NS, 'g');
    const line = document.createElementNS(NS, 'line');
    const dot = document.createElementNS(NS, 'circle');
    dot.setAttribute('r', '4');
    g.append(line, dot);
    svg.append(g);
    groups.set(c.dataset.trade, { g, line, dot, el: c });
  }

  function draw(anchors) {
    const box = board.getBoundingClientRect();
    if (!box.width) return;
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    for (const [trade, o] of groups) {
      const a = anchors[trade];
      if (!a) continue;
      const ax = (a.x / 100) * box.width;
      const ay = (a.y / 100) * box.height;
      const r = o.el.getBoundingClientRect();
      const left = o.el.dataset.side === 'left';
      // the callout's near edge, at its vertical middle
      const cx = (left ? r.right : r.left) - box.left;
      const cy = r.top + r.height / 2 - box.top;
      o.line.setAttribute('x1', ax); o.line.setAttribute('y1', ay);
      o.line.setAttribute('x2', cx); o.line.setAttribute('y2', cy);
      o.dot.setAttribute('cx', ax); o.dot.setAttribute('cy', ay);
    }
  }

  function setActive(trade) {
    for (const [t, o] of groups) o.g.dataset.active = String(t === trade);
  }

  return { draw, setActive };
}

export function readAnchors(board) {
  const out = {};
  for (const c of board.querySelectorAll('.callout')) {
    out[c.dataset.trade] = { x: parseFloat(c.dataset.ax), y: parseFloat(c.dataset.ay) };
  }
  return out;
}
