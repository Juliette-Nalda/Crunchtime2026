/* Petit moteur de rendu : remplace les {{valeurs}}, <sc-for> et <sc-if> du modèle par les données de la page. */
class DCLogic {
  constructor(props) { this.props = props || {}; this.state = {}; }
  setState(patch) { this.state = Object.assign({}, this.state, patch); if (this._render) this._render(); }
}
(function () {
  function lookup(scope, expr) {
    expr = expr.trim();
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
    return expr.split('.').reduce((o, k) => (o == null ? undefined : o[k]), scope);
  }
  const WHOLE = /^\s*\{\{([^}]+)\}\}\s*$/;
  const PART = /\{\{([^}]+)\}\}/g;
  function interp(scope, text) {
    return text.replace(PART, (_, e) => { const v = lookup(scope, e); return v == null ? '' : String(v); });
  }
  function renderNodes(nodes, scope, parent) {
    nodes.forEach((n) => renderNode(n, scope, parent));
  }
  function renderNode(node, scope, parent) {
    if (node.nodeType === 3) { parent.appendChild(document.createTextNode(interp(scope, node.textContent))); return; }
    if (node.nodeType !== 1) return;
    const tag = node.localName.toLowerCase();
    if (tag === 'sc-for') {
      const list = lookup(scope, node.getAttribute('list').replace(/[{}]/g, '')) || [];
      const as = node.getAttribute('as') || 'item';
      list.forEach((item, i) => { const s = Object.assign({}, scope, { [as]: item, $index: i }); renderNodes(Array.from(node.childNodes), s, parent); });
      return;
    }
    if (tag === 'sc-if') {
      if (lookup(scope, node.getAttribute('value').replace(/[{}]/g, ''))) renderNodes(Array.from(node.childNodes), scope, parent);
      return;
    }
    const el = node.namespaceURI === 'http://www.w3.org/1999/xhtml' ? document.createElement(node.localName) : document.createElementNS(node.namespaceURI, node.localName);
    Array.from(node.attributes).forEach((a) => {
      if (a.name.startsWith('hint-')) return;
      const m = a.value.match(WHOLE);
      if (a.name.startsWith('on') && m) {
        const fn = lookup(scope, m[1]);
        if (typeof fn === 'function') el.addEventListener(a.name.slice(2), fn);
        return;
      }
      el.setAttribute(a.name, interp(scope, a.value));
    });
    if (tag === 'input' && node.hasAttribute('value')) el.value = node.getAttribute('value');
    renderNodes(Array.from((node.content || node).childNodes), scope, el);
    parent.appendChild(el);
  }
  window.mountPage = function (Component) {
    const tpl = document.getElementById('tpl');
    const app = document.getElementById('app');
    const comp = new Component({});
    comp._render = function () {
      const frag = document.createDocumentFragment();
      renderNodes(Array.from(tpl.content.childNodes), comp.renderVals(), frag);
      app.replaceChildren(frag);
    };
    comp._render();
  };
})();
