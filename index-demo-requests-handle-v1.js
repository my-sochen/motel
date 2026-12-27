(function() {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const i of document.querySelectorAll('link[rel="modulepreload"]')) r(i);
  new MutationObserver((i) => {
    for (const l of i) if (l.type === "childList") for (const s of l.addedNodes) s.tagName === "LINK" && s.rel === "modulepreload" && r(s);
  }).observe(document, { childList: true, subtree: true });
  function n(i) {
    const l = {};
    return i.integrity && (l.integrity = i.integrity), i.referrerPolicy && (l.referrerPolicy = i.referrerPolicy), i.crossOrigin === "use-credentials" ? l.credentials = "include" : i.crossOrigin === "anonymous" ? l.credentials = "omit" : l.credentials = "same-origin", l;
  }
  function r(i) {
    if (i.ep) return;
    i.ep = true;
    const l = n(i);
    fetch(i.href, l);
  }
})();
const Vn = false, Un = (e, t) => e === t, Wn = Symbol("solid-track"), rt = { equals: Un };
let hn = bn;
const ke = 1, it = 2, gn = { owned: null, cleanups: null, context: null, owner: null }, vt = {};
var le = null;
let Ye = null, Hn = null, re = null, he = null, Ce = null, ot = 0;
function et(e, t) {
  const n = re, r = le, i = e.length === 0, l = t === void 0 ? r : t, s = i ? gn : { owned: null, cleanups: null, context: l ? l.context : null, owner: l }, u = i ? e : () => e(Kn(s));
  le = s, re = null;
  try {
    return _e(u, true);
  } finally {
    re = n, le = r;
  }
}
function Kn(e) {
  return () => me(() => He(e));
}
function G(e, t) {
  t = t ? Object.assign({}, rt, t) : rt;
  const n = { value: e, observers: null, observerSlots: null, comparator: t.equals || void 0 }, r = (i) => (typeof i == "function" && (i = i(n.value)), vn(n, i));
  return [mn.bind(n), r];
}
function Zn(e, t, n) {
  const r = ct(e, t, true, ke);
  Re(r);
}
function H(e, t, n) {
  const r = ct(e, t, false, ke);
  Re(r);
}
function Se(e, t, n) {
  hn = nr;
  const r = ct(e, t, false, ke);
  r.user = true, Ce ? Ce.push(r) : Re(r);
}
function be(e, t, n) {
  n = n ? Object.assign({}, rt, n) : rt;
  const r = ct(e, t, true, 0);
  return r.observers = null, r.observerSlots = null, r.comparator = n.equals || void 0, Re(r), mn.bind(r);
}
function zn(e) {
  return e && typeof e == "object" && "then" in e;
}
function qt(e, t, n) {
  let r, i, l;
  typeof t == "function" ? (r = e, i = t, l = {}) : (r = true, i = e, l = t || {});
  let s = null, u = vt, h = false, D = "initialValue" in l, m = typeof r == "function" && be(r);
  const f = /* @__PURE__ */ new Set(), [y, A] = (l.storage || G)(l.initialValue), [F, L] = G(void 0), [E, w] = G(void 0, { equals: false }), [a, C] = G(D ? "ready" : "unresolved");
  le && ce(() => {
    for (const P of f.keys()) P.decrement();
    f.clear(), s = null;
  });
  function _(P, M, q, W) {
    return s === P && (s = null, W !== void 0 && (D = true), (P === u || M === u) && l.onHydrated && queueMicrotask(() => l.onHydrated(W, { value: M })), u = vt, p(M, q)), M;
  }
  function p(P, M) {
    _e(() => {
      M === void 0 && A(() => P), C(M !== void 0 ? "errored" : D ? "ready" : "unresolved"), L(M);
      for (const q of f.keys()) q.decrement();
      f.clear();
    }, false);
  }
  function N() {
    const P = Yn, M = y(), q = F();
    if (q !== void 0 && !s) throw q;
    return re && re.user, M;
  }
  function j(P = true) {
    if (P !== false && h) return;
    h = false;
    const M = m ? m() : r;
    if (M == null || M === false) {
      _(s, me(y));
      return;
    }
    let q;
    const W = u !== vt ? u : me(() => {
      try {
        return i(M, { value: y(), refetching: P });
      } catch (V) {
        q = V;
      }
    });
    if (q !== void 0) {
      _(s, void 0, tt(q), M);
      return;
    } else if (!zn(W)) return _(s, W, void 0, M), W;
    return s = W, "v" in W ? (W.s === 1 ? _(s, W.v, void 0, M) : _(s, void 0, tt(W.v), M), W) : (h = true, queueMicrotask(() => h = false), _e(() => {
      C(D ? "refreshing" : "pending"), w();
    }, false), W.then((V) => _(W, V, void 0, M), (V) => _(W, void 0, tt(V), M)));
  }
  Object.defineProperties(N, { state: { get: () => a() }, error: { get: () => F() }, loading: { get() {
    const P = a();
    return P === "pending" || P === "refreshing";
  } }, latest: { get() {
    if (!D) return N();
    const P = F();
    if (P && !s) throw P;
    return y();
  } } });
  let B = le;
  return m ? Zn(() => (B = le, j(false))) : j(false), [N, { refetch: (P) => Qn(B, () => j(P)), mutate: A }];
}
function Jn(e) {
  return _e(e, false);
}
function me(e) {
  if (re === null) return e();
  const t = re;
  re = null;
  try {
    return e();
  } finally {
    re = t;
  }
}
function de(e) {
  Se(() => me(e));
}
function ce(e) {
  return le === null || (le.cleanups === null ? le.cleanups = [e] : le.cleanups.push(e)), e;
}
function Qn(e, t) {
  const n = le, r = re;
  le = e, re = null;
  try {
    return _e(t, true);
  } catch (i) {
    Pt(i);
  } finally {
    le = n, re = r;
  }
}
const [gs, ps] = G(false);
function Xn(e) {
  const t = be(e), n = be(() => xt(t()));
  return n.toArray = () => {
    const r = n();
    return Array.isArray(r) ? r : r != null ? [r] : [];
  }, n;
}
let Yn;
function pn(e) {
  e.observerSlots = e.observers.map((t, n) => {
    const r = t.sources;
    if (!r) return -1;
    for (let i = r.length - 1; i >= 0; i--) if (r[i] === e && t.sourceSlots && t.sourceSlots[i] === n) return i;
    return r.lastIndexOf(e);
  });
}
function mn() {
  if (this.sources && this.state) if (this.state === ke) Re(this);
  else {
    const e = he;
    he = null, _e(() => at(this), false), he = e;
  }
  if (re) {
    const e = this.observers;
    if (!e || e[e.length - 1] !== re) {
      const t = e ? e.length : 0;
      if (re.sources) re.sources.push(this), re.sourceSlots.push(t);
      else {
        const n = [this], r = [t];
        re.sources = n, re.sourceSlots = r;
      }
      if (e) (!this.observerSlots || this.observerSlots.length !== e.length) && pn(this), e.push(re), this.observerSlots.push(re.sources.length - 1);
      else {
        const n = [re], r = [re.sources.length - 1];
        this.observers = n, this.observerSlots = r;
      }
    }
  }
  return this.value;
}
function vn(e, t, n) {
  let r = e.value;
  return (!e.comparator || !e.comparator(r, t)) && (e.value = t, e.observers && e.observers.length && _e(() => {
    for (let i = 0; i < e.observers.length; i += 1) {
      const l = e.observers[i], s = Ye && Ye.running;
      s && Ye.disposed.has(l), (s ? !l.tState : !l.state) && (l.pure ? he.push(l) : Ce.push(l), l.observers && Dn(l)), s || (l.state = ke);
    }
    if (he.length > 1e6) throw he = [], new Error();
  }, false)), t;
}
function Re(e) {
  if (!e.fn) return;
  He(e, true);
  const t = ot;
  er(e, e.value, t);
}
function er(e, t, n) {
  let r;
  const i = le, l = re;
  re = le = e;
  try {
    r = e.fn(t);
  } catch (s) {
    return e.pure && (e.state = ke, e.owned && e.owned.forEach((u) => He(u)), e.owned = null), e.updatedAt = n + 1, Pt(s);
  } finally {
    re = l, le = i;
  }
  (!e.updatedAt || e.updatedAt <= n) && (e.updatedAt != null && "observers" in e ? vn(e, r) : e.value = r, e.updatedAt = n);
}
function ct(e, t, n, r = ke, i) {
  const l = { fn: e, state: r, updatedAt: null, owned: null, sources: null, sourceSlots: null, cleanups: null, value: t, owner: le, context: le ? le.context : null, pure: n };
  return le === null || le !== gn && (le.owned ? le.owned.push(l) : le.owned = [l]), l;
}
function lt(e) {
  if (e.state === 0) return;
  if (e.state === it) return at(e);
  if (e.suspense && me(e.suspense.inFallback)) return e.suspense.effects.push(e);
  const t = [e];
  for (; (e = e.owner) && (!e.updatedAt || e.updatedAt < ot); ) e.state && t.push(e);
  for (let n = t.length - 1; n >= 0; n--) if (e = t[n], e.state === ke) Re(e);
  else if (e.state === it) {
    const r = he;
    he = null, _e(() => at(e, t[0]), false), he = r;
  }
}
function _e(e, t) {
  if (he) return e();
  let n = false;
  t || (he = []), Ce ? n = true : Ce = [], ot++;
  try {
    const r = e();
    return tr(n), r;
  } catch (r) {
    n || (Ce = null), he = null, Pt(r);
  }
}
function tr(e) {
  if (he && (bn(he), he = null), e) return;
  const t = Ce;
  Ce = null, t.length && _e(() => hn(t), false);
}
function bn(e) {
  for (let t = 0; t < e.length; t++) lt(e[t]);
}
function nr(e) {
  let t, n = 0;
  for (t = 0; t < e.length; t++) {
    const r = e[t];
    r.user ? e[n++] = r : lt(r);
  }
  for (t = 0; t < n; t++) lt(e[t]);
}
function at(e, t) {
  e.state = 0;
  for (let n = 0; n < e.sources.length; n += 1) {
    const r = e.sources[n];
    if (r.sources) {
      const i = r.state;
      i === ke ? r !== t && (!r.updatedAt || r.updatedAt < ot) && lt(r) : i === it && at(r, t);
    }
  }
}
function Dn(e) {
  for (let t = 0; t < e.observers.length; t += 1) {
    const n = e.observers[t];
    n.state || (n.state = it, n.pure ? he.push(n) : Ce.push(n), n.observers && Dn(n));
  }
}
function He(e, t) {
  let n;
  if (e.sources) for (; e.sources.length; ) {
    const r = e.sources.pop(), i = e.sourceSlots.pop(), l = r.observers;
    if (l && l.length) {
      (!r.observerSlots || r.observerSlots.length !== l.length) && pn(r);
      const s = l.pop(), u = r.observerSlots.pop();
      i < l.length && (s.sourceSlots[u] = i, l[i] = s, r.observerSlots[i] = u);
    }
    !t && (!l || l.length);
  }
  if (e.tOwned) {
    for (n = e.tOwned.length - 1; n >= 0; n--) He(e.tOwned[n]);
    delete e.tOwned;
  }
  if (e.owned) {
    for (n = e.owned.length - 1; n >= 0; n--) He(e.owned[n]);
    e.owned = null;
  }
  if (e.cleanups) {
    for (n = e.cleanups.length - 1; n >= 0; n--) e.cleanups[n]();
    e.cleanups = null;
  }
  e.state = 0;
}
function tt(e) {
  return e instanceof Error ? e : new Error(typeof e == "string" ? e : "Unknown error", { cause: e });
}
function Pt(e, t = le) {
  throw tt(e);
}
function xt(e) {
  if (typeof e == "function" && !e.length) return xt(e());
  if (Array.isArray(e)) {
    const t = [];
    for (let n = 0; n < e.length; n++) {
      const r = xt(e[n]);
      if (Array.isArray(r)) if (r.length < 32768) t.push.apply(t, r);
      else for (let i = 0; i < r.length; i++) t.push(r[i]);
      else t.push(r);
    }
    return t;
  }
  return e;
}
const rr = Symbol("fallback");
function Ut(e) {
  for (let t = 0; t < e.length; t++) e[t]();
}
function ir(e, t, n = {}) {
  let r = [], i = [], l = [], s = 0, u = t.length > 1 ? [] : null;
  return ce(() => Ut(l)), () => {
    let h = e() || [], D = h.length, m, f;
    return h[Wn], me(() => {
      let A, F, L, E, w, a, C, _, p;
      if (D === 0) s !== 0 && (Ut(l), l = [], r = [], i = [], s = 0, u && (u = [])), n.fallback && (r = [rr], i[0] = et((N) => (l[0] = N, n.fallback())), s = 1);
      else if (s === 0) {
        for (i = new Array(D), f = 0; f < D; f++) r[f] = h[f], i[f] = et(y);
        s = D;
      } else {
        for (L = new Array(D), E = new Array(D), u && (w = new Array(D)), a = 0, C = Math.min(s, D); a < C && r[a] === h[a]; a++) ;
        for (C = s - 1, _ = D - 1; C >= a && _ >= a && r[C] === h[_]; C--, _--) L[_] = i[C], E[_] = l[C], u && (w[_] = u[C]);
        for (A = /* @__PURE__ */ new Map(), F = new Array(_ + 1), f = _; f >= a; f--) p = h[f], m = A.get(p), F[f] = m === void 0 ? -1 : m, A.set(p, f);
        for (m = a; m <= C; m++) p = r[m], f = A.get(p), f !== void 0 && f !== -1 ? (L[f] = i[m], E[f] = l[m], u && (w[f] = u[m]), f = F[f], A.set(p, f)) : l[m]();
        for (f = a; f < D; f++) f in L ? (i[f] = L[f], l[f] = E[f], u && (u[f] = w[f], u[f](f))) : i[f] = et(y);
        i = i.slice(0, s = D), r = h.slice(0);
      }
      return i;
    });
    function y(A) {
      if (l[f] = A, u) {
        const [F, L] = G(f);
        return u[f] = L, t(h[f], F);
      }
      return t(h[f]);
    }
  };
}
function d(e, t) {
  return me(() => e(t || {}));
}
let lr = 0;
function pe() {
  return `cl-${lr++}`;
}
const wn = (e) => `Stale read from <${e}>.`;
function we(e) {
  const t = "fallback" in e && { fallback: () => e.fallback };
  return be(ir(() => e.each, e.children, t || void 0));
}
function O(e) {
  const t = e.keyed, n = be(() => e.when, void 0, void 0), r = t ? n : be(n, void 0, { equals: (i, l) => !i == !l });
  return be(() => {
    const i = r();
    if (i) {
      const l = e.children;
      return typeof l == "function" && l.length > 0 ? me(() => l(t ? i : () => {
        if (!me(r)) throw wn("Show");
        return n();
      })) : l;
    }
    return e.fallback;
  }, void 0, void 0);
}
function Mt(e) {
  const t = Xn(() => e.children), n = be(() => {
    const r = t(), i = Array.isArray(r) ? r : [r];
    let l = () => {
    };
    for (let s = 0; s < i.length; s++) {
      const u = s, h = i[s], D = l, m = be(() => D() ? void 0 : h.when, void 0, void 0), f = h.keyed ? m : be(m, void 0, { equals: (y, A) => !y == !A });
      l = () => D() || (f() ? [u, m, h] : void 0);
    }
    return l;
  });
  return be(() => {
    const r = n()();
    if (!r) return e.fallback;
    const [i, l, s] = r, u = s.children;
    return typeof u == "function" && u.length > 0 ? me(() => u(s.keyed ? l() : () => {
      if (me(n)()?.[0] !== i) throw wn("Match");
      return l();
    })) : u;
  }, void 0, void 0);
}
function fe(e) {
  return e;
}
const ae = (e) => be(() => e());
function ar(e, t, n) {
  let r = n.length, i = t.length, l = r, s = 0, u = 0, h = t[i - 1].nextSibling, D = null;
  for (; s < i || u < l; ) {
    if (t[s] === n[u]) {
      s++, u++;
      continue;
    }
    for (; t[i - 1] === n[l - 1]; ) i--, l--;
    if (i === s) {
      const m = l < r ? u ? n[u - 1].nextSibling : n[l - u] : h;
      for (; u < l; ) e.insertBefore(n[u++], m);
    } else if (l === u) for (; s < i; ) (!D || !D.has(t[s])) && t[s].remove(), s++;
    else if (t[s] === n[l - 1] && n[u] === t[i - 1]) {
      const m = t[--i].nextSibling;
      e.insertBefore(n[u++], t[s++].nextSibling), e.insertBefore(n[--l], m), t[i] = n[l];
    } else {
      if (!D) {
        D = /* @__PURE__ */ new Map();
        let f = u;
        for (; f < l; ) D.set(n[f], f++);
      }
      const m = D.get(t[s]);
      if (m != null) if (u < m && m < l) {
        let f = s, y = 1, A;
        for (; ++f < i && f < l && !((A = D.get(t[f])) == null || A !== m + y); ) y++;
        if (y > m - u) {
          const F = t[s];
          for (; u < m; ) e.insertBefore(n[u++], F);
        } else e.replaceChild(n[u++], t[s++]);
      } else s++;
      else t[s++].remove();
    }
  }
}
const Wt = "_$DX_DELEGATE";
function sr(e, t, n, r = {}) {
  let i;
  return et((l) => {
    i = l, t === document ? e() : o(t, e(), t.firstChild ? null : void 0, n);
  }, r.owner), () => {
    i(), t.textContent = "";
  };
}
function $(e, t, n, r) {
  let i;
  const l = () => {
    const u = r ? document.createElementNS("http://www.w3.org/1998/Math/MathML", "template") : document.createElement("template");
    return u.innerHTML = e, n ? u.content.firstChild.firstChild : r ? u.firstChild : u.content.firstChild;
  }, s = t ? () => me(() => document.importNode(i || (i = l()), true)) : () => (i || (i = l())).cloneNode(true);
  return s.cloneNode = s, s;
}
function ie(e, t = window.document) {
  const n = t[Wt] || (t[Wt] = /* @__PURE__ */ new Set());
  for (let r = 0, i = e.length; r < i; r++) {
    const l = e[r];
    n.has(l) || (n.add(l), t.addEventListener(l, ur));
  }
}
function R(e, t, n) {
  n == null ? e.removeAttribute(t) : e.setAttribute(t, n);
}
function Ot(e, t) {
  t == null ? e.removeAttribute("class") : e.className = t;
}
function oe(e, t, n, r) {
  if (r) Array.isArray(n) ? (e[`$$${t}`] = n[0], e[`$$${t}Data`] = n[1]) : e[`$$${t}`] = n;
  else if (Array.isArray(n)) {
    const i = n[0];
    e.addEventListener(t, n[0] = (l) => i.call(e, n[1], l));
  } else e.addEventListener(t, n, typeof n != "function" && n);
}
function Ne(e, t, n) {
  n != null ? e.style.setProperty(t, n) : e.style.removeProperty(t);
}
function ue(e, t, n) {
  return me(() => e(t, n));
}
function o(e, t, n, r) {
  if (n !== void 0 && !r && (r = []), typeof t != "function") return st(e, t, r, n);
  H((i) => st(e, t(), i, n), r);
}
function ur(e) {
  let t = e.target;
  const n = `$$${e.type}`, r = e.target, i = e.currentTarget, l = (h) => Object.defineProperty(e, "target", { configurable: true, value: h }), s = () => {
    const h = t[n];
    if (h && !t.disabled) {
      const D = t[`${n}Data`];
      if (D !== void 0 ? h.call(t, D, e) : h.call(t, e), e.cancelBubble) return;
    }
    return t.host && typeof t.host != "string" && !t.host._$host && t.contains(e.target) && l(t.host), true;
  }, u = () => {
    for (; s() && (t = t._$host || t.parentNode || t.host); ) ;
  };
  Object.defineProperty(e, "currentTarget", { configurable: true, get() {
    return t || document;
  } });
  try {
    if (e.composedPath) {
      const h = e.composedPath();
      l(h[0]);
      for (let D = 0; D < h.length - 2 && (t = h[D], !!s()); D++) {
        if (t._$host) {
          t = t._$host, u();
          break;
        }
        if (t.parentNode === i) break;
      }
    } else u();
    l(r);
  } finally {
    e = t = null;
  }
}
function st(e, t, n, r, i) {
  for (; typeof n == "function"; ) n = n();
  if (t === n) return n;
  const l = typeof t, s = r !== void 0;
  if (e = s && n[0] && n[0].parentNode || e, l === "string" || l === "number") {
    if (l === "number" && (t = t.toString(), t === n)) return n;
    if (s) {
      let u = n[0];
      u && u.nodeType === 3 ? u.data !== t && (u.data = t) : u = document.createTextNode(t), n = Oe(e, n, r, u);
    } else n !== "" && typeof n == "string" ? n = e.firstChild.data = t : n = e.textContent = t;
  } else if (t == null || l === "boolean") n = Oe(e, n, r);
  else {
    if (l === "function") return H(() => {
      let u = t();
      for (; typeof u == "function"; ) u = u();
      n = st(e, u, n, r);
    }), () => n;
    if (Array.isArray(t)) {
      const u = [], h = n && Array.isArray(n);
      if (At(u, t, n, i)) return H(() => n = st(e, u, n, r, true)), () => n;
      if (u.length === 0) {
        if (n = Oe(e, n, r), s) return n;
      } else h ? n.length === 0 ? Ht(e, u, r) : ar(e, n, u) : (n && Oe(e), Ht(e, u));
      n = u;
    } else if (t.nodeType) {
      if (Array.isArray(n)) {
        if (s) return n = Oe(e, n, r, t);
        Oe(e, n, null, t);
      } else n == null || n === "" || !e.firstChild ? e.appendChild(t) : e.replaceChild(t, e.firstChild);
      n = t;
    }
  }
  return n;
}
function At(e, t, n, r) {
  let i = false;
  for (let l = 0, s = t.length; l < s; l++) {
    let u = t[l], h = n && n[e.length], D;
    if (!(u == null || u === true || u === false)) if ((D = typeof u) == "object" && u.nodeType) e.push(u);
    else if (Array.isArray(u)) i = At(e, u, h) || i;
    else if (D === "function") if (r) {
      for (; typeof u == "function"; ) u = u();
      i = At(e, Array.isArray(u) ? u : [u], Array.isArray(h) ? h : [h]) || i;
    } else e.push(u), i = true;
    else {
      const m = String(u);
      h && h.nodeType === 3 && h.data === m ? e.push(h) : e.push(document.createTextNode(m));
    }
  }
  return i;
}
function Ht(e, t, n = null) {
  for (let r = 0, i = t.length; r < i; r++) e.insertBefore(t[r], n);
}
function Oe(e, t, n, r) {
  if (n === void 0) return e.textContent = "";
  const i = r || document.createTextNode("");
  if (t.length) {
    let l = false;
    for (let s = t.length - 1; s >= 0; s--) {
      const u = t[s];
      if (i !== u) {
        const h = u.parentNode === e;
        !l && !s ? h ? e.replaceChild(i, u) : e.insertBefore(i, n) : h && u.remove();
      } else l = true;
    }
  } else e.insertBefore(i, n);
  return [i];
}
const Ke = { tab: "story", adminSection: "players", adminFolder: "pending", contact: false }, Ft = (e) => `motel-demo:page:v1:${encodeURIComponent(e)}`;
function Bt(e, t) {
  if (!e?.profileComplete || e.banned || !t || typeof t != "object") return Ke;
  const { tab: n, adminSection: r, adminFolder: i, contact: l, adminPlayerId } = t;
  return { tab: n === "story" || n === "leaders" || n === "personal" || n === "reception" && e.role !== "head" || n === "manage" && e.role !== "player" ? n : "story", adminSection: e.role === "head" && (r === "players" || r === "chapters" || r === "requests") ? r : "players", adminPlayerId: e.role==="head" && n==="manage" && r==="players" && typeof adminPlayerId==="string" && /^[\w-]{1,128}$/.test(adminPlayerId) ? adminPlayerId : null, adminFolder: e.role === "head" && (i === "later" || i === "answered") ? i : "pending", contact: e.role === "player" && l === true };
}
function Kt(e) {
  let t = null;
  try {
    e?.profileComplete && !e.banned && (t = JSON.parse(window.sessionStorage.getItem(Ft(e.id)) ?? "null"));
  } catch {
  }
  const n = Bt(e, t);
  return e?.profileComplete && !e.banned && e.role === "player" && window.location.hash === "#request" ? { ...n, contact: true } : n;
}
function or(e, t) {
  if (!(!e?.profileComplete || e.banned)) try {
    window.sessionStorage.setItem(Ft(e.id), JSON.stringify(t));
  } catch {
  }
}
function cr(e) {
  if (e) try {
    window.sessionStorage.removeItem(Ft(e.id));
  } catch {
  }
}
function bt() {
  window.location.hash === "#request" && window.history.replaceState(null, "", window.location.pathname + window.location.search);
}
const It = { staging_temporarily_unavailable: "השרת לא זמין כרגע. אפשר לנסות שוב בעוד רגע.", body_too_large: "הקובץ גדול מדי. בחרו קובץ קטן יותר.", invalid_json: "לא הצלחנו לקרוא את הבקשה. אפשר לנסות שוב.", player_blocked: "הגישה לחשבון חסומה כרגע.", chapter_not_found: "הפרק לא נמצא או שאינו זמין כרגע.", previous_chapter_required: "כדי לפתוח את הפרק צריך לסיים את הפרק הקודם.", chapter_code_required: "הסיסמה לא נכונה.", package_not_ready: "הפרק אינו זמין כרגע." };
function ye(e, t = "לא ניתן להשלים את הפעולה כרגע. אפשר לנסות שוב.") {
  const n = typeof e == "string" ? e : e instanceof Error ? e.message : "";
  return Object.hasOwn(It, n) ? It[n] : n.length <= 200 && /[\u05d0-\u05ea]/.test(n) && !/[<>\r\n]/.test(n) ? n : t;
}
function Zt(e, t, n) {
  const r = typeof t == "string" && ye(t, "");
  return r ? Error(r) : e === 401 ? Error("החיבור פג. יש להיכנס שוב.") : e === 403 ? Error("אין לך הרשאה לפעולה הזאת.") : e >= 500 ? Error(It.staging_temporarily_unavailable) : Error(ye(t, n));
}
// The Motel's browser-only demo currency model. No network or real accounts.
const demoRankNames = ['אורח חדש','דייר לילה','איש סוד','אורח קבע','איש קבלה','אוסף המפתחות','אורח ותיק','מנהל ראשי','בלשן','אדון המוטל'];
const demoRankStep = 235;
const demoLimit = 1000000000;
const demoCount = value => Number.isSafeInteger(value) && value >= 0 && value <= demoLimit ? value : 0;
const demoFormat = value => value.toLocaleString('he-IL');
const demoRank = points => {
  const order = Math.min(demoRankNames.length-1, Math.floor(demoCount(points)/demoRankStep));
  const next = demoRankNames[order+1];
  return {order, title:demoRankNames[order], next, filled:next ? points % demoRankStep : demoRankStep};
};
const demoPile = amount => amount > 250 ? 10 : amount > 100 ? 6 : amount > 0 ? 3 : 0;
const demoFinishReward = chapter => ({coins:0, points:demoCount(chapter?.rewardPoints)});
const demoDiamondReward = (chapter, color) => {
  const known = color === 'red' ? 65 : 85;
  const config = chapter?.diamondRewards?.[color];
  return {coins:0,points:demoCount(config?.points ?? known)};
};
function demoMigrateCurrency(state, legacyReward) {
  if (state.version === 5) return state;
  const {players, chapters, walletMoves, ...rest} = state;
  const migratedPlayers = players.map(({wallet,previousWallet,walletCelebration,walletCelebrations,walletDeductions,...player}) => ({
    ...player, points:demoCount(wallet), wallet:0, previousWallet:null,
    ...(walletCelebration || walletCelebrations?.length || walletDeductions?.length || previousWallet !== null && previousWallet !== undefined
      ? {legacyCurrency:{previousWallet,walletCelebration,walletCelebrations,walletDeductions}} : {}),
  }));
  return {...rest, version:5, players:migratedPlayers,
    chapters:chapters.map(chapter => ({...chapter, rewardPoints:legacyReward(chapter), rewardCoins:0})),
    walletMoves:[], legacyWalletMoves:walletMoves ?? [], demoEarnedRewards:[],
  };
}
function demoRankNode() {
  const box=document.createElement('section');
  box.className='demo-rank';
  box.setAttribute('aria-label','דרגה ונקודות');
  box.innerHTML='<div class="demo-rank-head"><span class="demo-rank-emblem" aria-hidden="true"></span><span class="demo-rank-label"><small>הדרגה שלי</small><strong></strong></span><span class="demo-rank-balance"><img src="./reward-key.webp" alt=""><span></span></span></div><div class="demo-rank-track" role="progressbar" aria-label="התקדמות לדרגה הבאה" aria-valuemin="0" aria-valuemax="235"><span></span></div><div class="demo-rank-foot"><span></span><bdi></bdi></div>';
  return box;
}
function demoPaintRank(box, points) {
  const value=demoCount(points),{order,title,next,filled}=demoRank(value);
  const [head,rail,foot]=box.children;
  const track=rail.querySelector('.demo-rank-track');
  head.querySelector('strong').textContent=title;
  head.querySelector('.demo-rank-balance span').textContent=`${demoFormat(value)} נקודות`;
  track.setAttribute('aria-valuenow',String(filled));
  track.setAttribute('aria-valuetext',next?`${filled} מתוך ${demoRankStep} נקודות עד ${next}`:'הדרגה הגבוהה ביותר');
  track.firstElementChild.style.width=`${filled/demoRankStep*100}%`;
  foot.firstElementChild.textContent=next?`הדרגה הבאה: ${next}`:'הדרגה הגבוהה ביותר';
  foot.lastElementChild.textContent=next?`${filled} / ${demoRankStep}`:'';
}
// Browser-only presentation state, separate from the demo currency ledger.
const demoPointsPrefix='motel-fictional-preview:points-viewed:v1:';
const demoPointsMemory=new Map();
const [demoPointsRevision,demoSetPointsRevision]=G(0);
function demoSignalPoints(){demoSetPointsRevision(n=>n+1);}
const demoPointsKey=player=>demoPointsPrefix+encodeURIComponent(player.id);
function demoPointsGet(player){
  const key=demoPointsKey(player);
  try {const raw=localStorage.getItem(key);return raw===null?undefined:demoCount(Number(raw));}
  catch {return demoPointsMemory.get(key);}
}
function demoPointsSave(player,value){
  const key=demoPointsKey(player);
  if(demoPointsGet(player)===value)return;
  demoPointsMemory.set(key,value);
  try {localStorage.setItem(key,String(value));} catch {}
  demoSignalPoints();
}
function demoPointsBaseline(player){
  const seen=demoPointsGet(player);
  if(seen===undefined||seen>demoCount(player.points))demoPointsSave(player,demoCount(player.points));
}
function demoPointsUnread(player){
  demoPointsRevision();
  if(!player?.id)return false;
  const seen=demoPointsGet(player);
  return seen!==undefined&&demoCount(player.points)>seen;
}
function demoAnimateRank(box,readPlayer){
  const [head,track,foot]=box.children;
  const fill=track.firstElementChild;
  head.querySelector('.demo-rank-emblem').remove();
  const name=head.querySelector('.demo-rank-label');
  const rail=document.createElement('div');rail.className='demo-rank-rail';
  const emblem=which=>{
    const node=document.createElement('span');node.className=`demo-rank-art ${which}`;node.setAttribute('aria-hidden','true');return node;
  };
  const identity=emblem('demo-rank-earned'), goal=emblem('demo-rank-goal'), swapArt=emblem('demo-rank-travel');
  const art=(node,order)=>{
    const title=demoRankNames[order];
    node.dataset.empty=title?'false':'true';
    node.dataset.rank=title?String(order+1):'';
    node.style.setProperty('--rank-art-offset',`${order/9*100}%`);
  };
  track.before(rail);rail.append(identity,track,goal,swapArt);
  head.append(Object.assign(document.createElement("span"),{className:"demo-level-halo"}));
  const halo=head.lastElementChild;
  name.querySelector('strong').setAttribute('aria-live','polite');
  const fx=document.createElement('span');fx.className='demo-rank-keys';fx.setAttribute('aria-hidden','true');box.append(fx);
  const source=head.querySelector('.demo-rank-balance img');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let lastId,lastValue,stop=()=>{};
  ce(()=>stop());
  H(()=>{
    const player=readPlayer();
    if(!player?.id)return;
    const value=demoCount(player.points);
    if(lastId===player.id&&lastValue===value)return;
    const first=lastId!==player.id;
    lastId=player.id;lastValue=value;
    stop();
    const seen=demoPointsGet(player)??value;
    const prev=demoRank(Math.min(seen,value)),current=demoRank(value);
    const upgraded=current.order>prev.order;
    const playing=[];let cancelled=false;
    stop=()=>{cancelled=true;playing.forEach(a=>a.cancel());fx.replaceChildren();art(swapArt,-1);};
    function paint(points,ratio,leftOrder=demoRank(points).order+1){
      demoPaintRank(box,points);
      art(identity,demoRank(points).order);art(goal,leftOrder);art(swapArt,-1);
      fill.style.width='100%';fill.style.transform=`scaleX(${ratio})`;
    }
    const settled=()=>{
      paint(value,current.filled/demoRankStep);
      box.dataset.motion='rest';
      if(value>(demoPointsGet(player)??-1))demoPointsSave(player,value);
    };
    if(motion.matches||typeof fill.animate!=='function'){settled();return;}
    const move=async(node,frames,ms,easing='cubic-bezier(.2,.76,.24,1)')=>{
      if(!node.isConnected)await new Promise(requestAnimationFrame);
      if(cancelled||!node.isConnected)return false;
      const a=node.animate(frames,{duration:ms,easing,fill:'both'});
      playing.push(a);
      try {await a.finished;return !cancelled;} catch {return false;}
    };
    // Reserve a few visibly moving pixels for the gentle finish instead of crawling in place.
    const fraction=t=>{const remaining=1-t;return 1-remaining*remaining*(.75+.25*remaining);};
    const clamp=t=>Math.min(1,Math.max(0,t));
    // Stretch the latter part of the motion without slowing the opening burst.
    const pace=t=>t+.65*t*t*t;
    const unpace=time=>{
      if(time<=0)return 0;
      if(time>=pace(1))return 1;
      let t=clamp(time);
      for(let n=0;n<5;n++)t=clamp(t-(pace(t)-time)/(1+1.95*t*t));
      return t;
    };
    const bar=async(start,end,ms,showCounter=true)=>{
      const write=(ratio,done=true)=>{
        fill.style.transform=`scaleX(${ratio})`;
        if(showCounter)foot.lastElementChild.textContent=`${done?Math.round(ratio*demoRankStep):Math.floor(ratio*demoRankStep+1e-7)} / ${demoRankStep}`;
      };
      write(start);
      if(start===end)return !cancelled;
      if(!box.isConnected)await new Promise(requestAnimationFrame);
      if(cancelled||!box.isConnected)return false;
      const lead=245;
      const beats=[.018,.048,.083,.124,.173,.231,.299,.38,.48,.62,.795,.958];
      const keys=beats.map((beat,i)=>{
        const img=document.createElement('img');img.alt='';img.src=source.src;img.className='demo-rank-key';fx.append(img);
        return {img,beat,landing:lead+ms*pace(beat),travel:225+(i%3)*18+Math.round(200*beat*beat),arc:23+i%4*6,tilt:(i%2===0?1:-1)*(27+i%3*11)};
      });
      const tip=document.createElement('span');tip.className='demo-rank-key-tip';fx.append(tip);
      return await new Promise(resolve=>{
        let hour, next=0, lastHit=-Infinity;
        const tick=now=>{
          if(cancelled||!box.isConnected){resolve(false);return;}
          if(motion.matches){fx.replaceChildren();write(end);resolve(true);return;}
          hour??=now;
          const elapsed=now-hour;
          const u=unpace((elapsed-lead)/ms);
          const ratio=start+(end-start)*fraction(u);
          write(ratio,u>=1);
          const r=fx.getBoundingClientRect(), b=track.getBoundingClientRect(), k=source.getBoundingClientRect();
          const anchorX=k.x+k.width*.5-r.x, anchorY=k.y+k.height*.59-r.y;
          const to=progress=>b.right-r.x-b.width*progress;
          const y=b.top-r.y+b.height*.5;
          while(next<keys.length&&elapsed>=keys[next].landing)lastHit=keys[next++].landing;
          for(const {img,beat,landing,travel,arc,tilt} of keys){
            const clock=(elapsed-landing+travel)/travel;
            if(clock<0||clock>=1){img.style.opacity='0';continue;}
            const q=1-Math.pow(1-clock,1.25+.60*beat);
            const aim=to(start+(end-start)*fraction(beat));
            const x=anchorX+(aim-anchorX)*q+Math.sin(Math.PI*q)*tilt*.32;
            const jump=anchorY+(y-anchorY)*q-Math.sin(Math.PI*q)*arc;
            img.style.opacity=String(Math.min(1,clock*7,(1-clock)*8));
            img.style.transform=`translate3d(${x}px,${jump}px,0) translate(-50%,-50%) rotate(${tilt*(1-q)+77*q}deg) scale(${1-.57*q})`;
          }
          const spark=1-clamp((elapsed-lastHit)/125);
          tip.style.opacity=String(spark*.85);
          tip.style.transform=`translate3d(${to(ratio)}px,${y}px,0) translate(-50%,-50%) scale(${.65+(.35*(1-spark))})`;
          if(u<1||elapsed<lastHit+80)requestAnimationFrame(tick);
          else {fx.replaceChildren();resolve(true);}
        };
        requestAnimationFrame(tick);
      });
    };
    void (async()=>{
      if(upgraded){
        paint((prev.order+1)*demoRankStep-1,prev.filled/demoRankStep,current.order);
        head.querySelector('.demo-rank-balance span').textContent=`${demoFormat(value)} נקודות`;
        box.dataset.motion='threshold';
        if(!await bar(prev.filled/demoRankStep,1,1160))return;
        box.dataset.motion='rank-out';
        const departure=[{opacity:1,transform:'translateY(0) scale(1)'},{opacity:0,transform:'translateY(5px) scale(.88)'}];
        const glow=[{transform:'scale(1)',opacity:.9},{transform:'scale(1.17)',opacity:1,offset:.66},{transform:'scale(1.06)',opacity:1}];
        if(!(await Promise.all([move(identity,departure,220,'ease-in'),move(name,departure,220,'ease-in'),move(goal,glow,300)])).every(Boolean))return;
        const x=identity.getBoundingClientRect().left-goal.getBoundingClientRect().left;
        art(swapArt,current.order);art(goal,-1);
        if(!await move(swapArt,[{transform:'translateX(0) scale(1.06)',opacity:1},{transform:`translateX(${x*.55}px) translateY(-9px) scale(1.11)`,opacity:1,offset:.52},{transform:`translateX(${x}px)`,opacity:1}],390,'ease-in-out'))return;
        playing.splice(0).forEach(a=>a.cancel());
        paint(value,0);
        box.dataset.motion='rank-in';
        const arrival=[{opacity:0,transform:'translateY(-8px) scale(.8)'},{opacity:1,transform:'translateY(0) scale(1.12)',offset:.62},{opacity:1,transform:'translateY(0) scale(1)'}];
        if(!(await Promise.all([
          move(identity,[{opacity:1,transform:'scale(1)'},{opacity:1,transform:'scale(1.12)',offset:.38},{opacity:1,transform:'scale(1)'}],400),move(name,arrival,560),
          move(halo,[{opacity:0,transform:'scale(.7)'},{opacity:.85,transform:'scale(1)',offset:.35},{opacity:0,transform:'scale(1.2)'}],650),
          bar(0,current.filled/demoRankStep,1060,!!current.next)
        ])).every(Boolean))return;
      }else{
        const from=!first&&seen<value?prev.filled/demoRankStep:0;
        paint(value,from);
        box.dataset.motion='fill';
        if(!await bar(from,current.filled/demoRankStep,1250,!!current.next))return;
      }
      playing.splice(0).forEach(a=>a.cancel());
      settled();
    })();
  });
}

function demoRewardFields(chapter, busy) {
  const group=document.createElement('fieldset'); group.className='demo-reward-fields';
  const legend=document.createElement('legend');legend.textContent='נקודות על יהלומים';group.append(legend);
  const addLine=(label,items)=>{
    if(label){const h=document.createElement('div');h.className='demo-reward-title';h.textContent=label;group.append(h);}
    const line=document.createElement('div');line.className='demo-reward-line';
    for(const [text,name,value] of items){
      const l=document.createElement('label');l.textContent=text;
      const field=document.createElement('input');field.name=name;field.value=String(value);field.type='number';field.min='0';field.max=String(demoLimit);field.step='1';field.required=true;field.dir='ltr';l.append(field);line.append(l);
    }
    group.append(line);
  };
  for(const [color,label] of [['red','יהלום אדום'],['green','יהלום ירוק']]){
    const reward=chapter.diamondRewards[color];
    addLine(label,[['נקודות',`${color}Points`,reward.points]]);
  }
  const note=document.createElement('small');note.textContent='נקודות על מציאת יהלום בפעם הראשונה. 0 פירושו שאין תגמול.';group.append(note);
  group.disabled=busy(); return group;
}
function demoDescribeReward({coins=0,points=0}) {
  const parts=[];
  if(coins) parts.push(coins===1?'מטבע אחד':`${demoFormat(coins)} מטבעות`);
  if(points) parts.push(points===1?'נקודה אחת':`${demoFormat(points)} נקודות`);
  return parts.join(' + ');
}

const We = "motel-fictional-preview:data:v3", Ze = "motel-fictional-preview:session:v3", Rt = { new: "guest@motel.example", returning: "mia.cohen@motel.example", banned: "ron.levi@motel.example", "head-1": "head.a@motel.example", "head-2": "head.b@motel.example", regular: "manager@motel.example", candidate: "dana.tzur@motel.example" }, xe = (e, t, n, r, i = {}) => ({ id: e, name: t, role: n, phone: r ? `050000000${r}` : "", email: Rt[e] ?? "", banned: false, wallet: 0, points: 0, previousWallet: null, solved: [], ...i }), Dt = [{ id: "new", label: "שחקן חדש", hint: "מילוי פרטים בפעם הראשונה", googleName: "אורח לדוגמה" }, { id: "returning", label: "שחקנית חוזרת", hint: "פרופיל קיים, עם יתרת ניסיון" }, { id: "banned", label: "שחקן חסום", hint: "בקשה להסרת חסימה" }, { id: "head-1", label: "מנהל ראשי", hint: "ניהול מלא בתצוגה המקומית" }, { id: "head-2", label: "מנהל ראשי נוסף", hint: "חשבון דוגמה שני לאישור בקשות" }, { id: "regular", label: "מנהל רגיל", hint: "ללא פעולות ניהול עד לקביעת הרשאות" }].map((e) => ({ ...e, email: Rt[e.id] })), $n = "/chapters/chapter-card.webp", yn = { id: "space-stairwell", kind: "space", title: "חדר המדרגות", image: $n, url: "/games/space/index.html" }, zt = { id: "motel-forest", kind: "motel-forest", title: "חידת היער", image: "/games/motel-forest/card.png", url: null, alwaysOpen: false, rewardCoins: 0, addedAt: "2026-12-17T14:30:00.000Z" }, ze = { id: "motel-part-3", kind: "motel-part-3", title: "המפעל הנטוש", image: "/chapters/part3-demo-cover.webp", url: null, alwaysOpen: false, rewardCoins: 0 };
function dr(e) {
  const t = e.chapters.findIndex((i) => i.id === ze.id);
  if (t >= 0) {
    const i = e.chapters[t];
    if (i.title === ze.title) return e;
    const l = [...e.chapters];
    return l[t] = { ...i, title: ze.title }, { ...e, chapters: l };
  }
  const n = e.chapters.findIndex((i) => i.id === "motel-forest");
  if (n < 0) return e;
  const r = [...e.chapters];
  return r.splice(n + 1, 0, ze), { ...e, chapters: r };
}
function fr(e) {
  if (e.chapters.some((r) => r.id === zt.id)) return e;
  const t = e.chapters.findIndex((r) => r.id === "space-stairwell");
  if (t < 0) return e;
  const n = [...e.chapters];
  return n.splice(t + 1, 0, zt), { ...e, chapters: n };
}
function hr({ legacyChapters: e = false } = {}) {
  return { version: e ? 2 : 4, players: [xe("new", "", "player", null), xe("returning", "מיה כהן", "player", 1, { wallet: 40, previousWallet: 25, solved: e ? ["lobby"] : [] }), xe("banned", "רון לוי", "player", 2, { banned: true }), xe("head-1", "מנהל ראשי א׳", "head", 3), xe("head-2", "מנהל ראשי ב׳", "head", 4), xe("regular", "מנהל לדוגמה", "manager", 5), xe("candidate", "דנה צור", "player", 6, { wallet: 15 })], chapters: e ? [{ id: "lobby", title: "הקבלה", image: "/chapters/lobby.svg", url: null }, { id: "room-08", title: "חדר 08", image: "/chapters/room.svg", url: null }, { id: "basement", title: "מתחת למוטל", image: "/chapters/basement.svg", url: null }] : [yn], requests: [{ id: "demo-request", playerId: "candidate", type: "manager", status: "pending", note: "אשמח לעזור בניהול השחקנים.", createdAt: "2026-12-15T12:00:00.000Z" }], walletMoves: [], sessions: {} };
}
function gr(e) {
  if (e.version === 4 || e.version === 5) return e;
  if (e.version !== 1 && e.version !== 2 && e.version !== 3) throw new Error("Unsupported Motel preview data version");
  let t = e;
  if (t.version !== 3) {
    const r = { ...t.legacyRankingBackup }, i = (s) => Number.isSafeInteger(s) && s >= 0 && s <= 1e9, l = t.version === 1 ? t.players.map(({ points: s, ...u }) => {
      const h = i(u.wallet) ? u.wallet : i(s) ? s : 0;
      return i(s) && s !== h && (r[u.id] = s), { ...u, wallet: h };
    }) : t.players;
    t = { ...t, version: 3, players: l, legacyRankingBackup: r, chapters: [yn], archivedPreviewChapters: [...t.archivedPreviewChapters || [], ...t.chapters] };
  }
  const n = t.players.map((r) => typeof r.email == "string" ? r : { ...r, email: Rt[r.id] ?? "" });
  return { ...t, version: 4, players: n };
}
const pr = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), mr = (e) => Uint8Array.from(e.match(/../g), (t) => Number.parseInt(t, 16)), vr = new TextEncoder();
async function br(e, t) {
  const n = await crypto.subtle.importKey("raw", vr.encode(e), "PBKDF2", false, ["deriveBits"]), r = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: mr(t), iterations: 15e4 }, n, 256);
  return pr(new Uint8Array(r));
}
async function Dr(e, t) {
  if (!/^[a-f0-9]{32}$/.test(t?.salt) || !/^[a-f0-9]{64}$/.test(t?.checksum)) return false;
  const n = await br(e, t.salt);
  let r = 0;
  for (let i = 0; i < 64; i++) r |= n.charCodeAt(i) ^ t.checksum.charCodeAt(i);
  return r === 0;
}
const wr = 7 * 24 * 60 * 60 * 1e3, $r = 4 * 60 * 60 * 1e3, wt = (e, t) => (e.forestAttempts ?? (e.forestAttempt ? [e.forestAttempt] : [])).filter((n) => n.expiresAt > t), $t = (e, t) => {
  delete e.forestAttempt, e.forestAttempts = t;
}, yr = 75e4, Er = 1e9, $e = ({ name: e, phone: t }) => !!(e && t), yt = (e) => e.filter((t) => !t.removedAt), Ee = (e) => !!(e?.chapterPassword || e?.passwordProof), Je = (e) => e.chapterPasswordVersion ?? e.passwordProof?.salt, En = (e) => e.alwaysOpen ?? e.id === "space-stairwell", Jt = (e) => e.kind === "motel-forest" ? 0 : e.rewardCoins ?? (e.kind === "space" ? 20 : 0), Qt = ({ id: e, kind: t, image: n }) => e === "space-stairwell" && t === "space" && ["/games/space/open-box-empty.webp", "/games/space/chapter-card.webp"].includes(n) ? $n : n, Cr = (e, t) => ({ solvedCount: t.filter((n) => e.solved.includes(n.id)).length, currentChapter: t.find((n) => !e.solved.includes(n.id))?.title ?? null }), Xt = ({ walletCelebration: e, walletCelebrations: t, walletDeductions: n, legacyCurrency: _oldCurrency, unlockedChapterAlerts: r, seenChapterDots: i, seenChapterNotices: l, ...s }, u) => ({ ...s, ...Cr(s, u) });
function Et(e, t) {
  const n = Array.isArray(e.walletCelebrations) ? e.walletCelebrations : [], r = e.walletCelebration;
  if (typeof r != "string" || n.some((l) => l.id === r)) return n;
  const i = t.findLast((l) => l.playerId === e.id && l.after > l.before);
  return i ? [...n, { id: r, amount: i.after - i.before }] : n;
}
const Nt = (e) => e.reduce((t, n) => t + n.amount, 0), je = (e) => e.length ? { ids: e.map((t) => t.id), amount: Nt(e) } : null, Ct = (e) => Array.isArray(e.walletDeductions) ? e.walletDeductions : [], Yt = (e, t) => Array.isArray(e) && e.length > 0 && e.length <= t.length && e.every((n, r) => t[r].id === n), _t = (e, t) => Math.max(0, e.wallet - Nt(t));
class dt extends Error {
  constructor(t, n) {
    super(n), this.status = t;
  }
}
const Q = (e, t, n = 400) => {
  if (!e) throw new dt(n, t);
}, Be = (e, t) => typeof e == "string" ? e.trim().slice(0, t) : "", Ge = (e, t = 0) => Number.isSafeInteger(e) && e >= t && e <= Er;
function en(e) {
  Q(typeof e == "string", "יש לבחור תמונה.");
  const t = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(e);
  Q(t, "אפשר להעלות תמונת PNG, JPG או WebP בלבד.");
  let n;
  try {
    n = atob(t[2]);
  } catch {
    throw new dt(400, "קובץ התמונה אינו תקין.");
  }
  return Q(n.length <= yr, "התמונה גדולה מ-750 ק״ב."), Q({ png: () => n.startsWith(`PNG\r

`), jpeg: () => n.startsWith("ÿØÿ"), webp: () => n.startsWith("RIFF") && n.slice(8, 12) === "WEBP" }[t[1]](), "הקובץ אינו בפורמט התמונה שנבחר."), e;
}
function tn(e) {
  let t;
  try {
    t = new URL(Be(e, 2e3));
  } catch {
    throw new dt(400, "יש להזין קישור משחק תקין.");
  }
  return Q((t.protocol === "https:" || t.protocol === "http:" && ["localhost", "127.0.0.1"].includes(t.hostname)) && !t.username && !t.password, "יש להזין קישור HTTPS, או קישור HTTP לשרת מקומי."), t.href;
}
function Te(e, t, n) {
  if (e.banned || !$e(e) || n < 0) return false;
  const r = t[n];
  if (Ee(r)) return false;
  if (En(r)) return true;
  if (r.kind === "motel-part-3") return e.solved.includes("motel-forest");
  if (r.kind === "motel-forest") return e.solved.includes("space-stairwell");
  if (e.solved.includes(r.id)) return true;
  const i = t.slice(0, n).findLast((l) => !Ee(l) && l.kind !== "motel-part-3");
  return !i || e.solved.includes(i.id);
}
const nn = (e, t, n) => e.role === "player" && n && !e.solved.includes(t.id) && !e.seenChapterDots?.includes(t.id);
function Ae(e, t, n, r = n) {
  if (t.role !== "player") return;
  const i = n.filter((l, s) => !t.solved.includes(l.id) && !Te(e, r, r.findIndex((u) => u.id === l.id)) && Te(t, n, s));
  i.length && (t.unlockedChapterAlerts = [.../* @__PURE__ */ new Set([...t.unlockedChapterAlerts || [], ...i.map((l) => l.id)])]);
}
function Fe(e) {
  const t = e.status === "approved" || e.status === "rejected", answered = t || !!e.repliedAt || e.status === "answered", n = answered ? "answered" : e.status === "later" ? "later" : e.readAt ? "read" : "pending", r = t ? e.status === "approved" ? "approve" : "reject" : e.decision ?? null, i = e.statusVersion ?? 0, l = e.decidedAt ?? null;
  return { id: e.id, type: e.type, note: e.note, createdAt: e.createdAt, updatedAt: e.updatedAt ?? e.repliedAt ?? e.readAt ?? l, status: n, decision: r, reviewedAt: l, readAt: e.readAt ?? null, reply: e.reply ?? null, repliedAt: e.repliedAt ?? null, statusVersion: i, unseen: i > (e.seenVersion ?? 0) };
}
async function _r({ data: e, persist: t, method: n, path: r, input: i, sessionKey: l, newSessionKey: s, newId: u, clock: h, chapterPackageBase: D = "/api/chapter-packages/" }) {
  const m = () => new Date(h()).toISOString(), f = yt(e.chapters), y = (k) => typeof k == "string" && k.length <= 128 && !!k.trim(), A = (k, v) => {
    const b = e.sessions[l]?.chapterPermit;
    return b && b.chapter === k.id && b.salt === Je(k) && b.phase === v && b.expiresAt > h();
  }, F = (k, v, b) => {
    const S = f[v];
    return Ee(S) ? !k.banned && $e(k) && A(S, b) : Te(k, f, v);
  };
  function L(k, v) {
    for (const b of Object.values(k.sessions)) {
      if (b.chapterPermit?.chapter === v) delete b.chapterPermit;
      if (b.spaceAttempt?.chapter === v) delete b.spaceAttempt;
      if (b.forestAttempt?.chapter === v) delete b.forestAttempt;
      if (Array.isArray(b.forestAttempts)) b.forestAttempts = b.forestAttempts.filter(attempt => attempt.chapter !== v);
      if (v === "motel-part-3") delete b.part3Attempt;
    }
  }
  async function E(k, v) {
    Q(typeof k.alwaysOpen == "boolean" && typeof k.passwordRequired == "boolean", "יש לבחור איך הפרק נפתח."), v.alwaysOpen = k.alwaysOpen, k.passwordRequired ? y(k.password) ? (v.chapterPassword = k.password, v.chapterPasswordVersion = u(), delete v.passwordProof) : Q(Ee(v) && (k.password === void 0 || k.password === ""), "יש להזין סיסמת כניסה לפרק.") : (delete v.chapterPassword, delete v.chapterPasswordVersion, delete v.passwordProof);
  }
  function w(k, v, b, S, c, g) {
    Q(Ge(b), "הפעולה תחרוג מטווח היתרה המותר.");
    const x = v.wallet, T = b - x;
    Q(T <= 0 || S !== null && S !== void 0, "רק מנהל יכול להוסיף מטבעות בדמו.", 403);
    T && (v.previousWallet = x, v.wallet = b, T > 0 ? (v.walletCelebrations = [...Et(v, e.walletMoves), { id: u(), amount: T }], delete v.walletCelebration) : v.walletDeductions = [...Ct(v), { id: u(), amount: -T }], k.walletMoves.push({ playerId: v.id, managerId: S, before: x, after: b, at: m(), ...c ? { reason: c } : {}, ...g ? { chapterId: g } : {} }));
  }
  function grantDemoReward(next, player, spec, reason, chapterId) {
    if(spec.points){
      const points=demoCount(player.points)+spec.points;
      Q(Ge(points), "התגמול חורג ממגבלת הנקודות בדמו.");
      player.points=points;
    }
    next.demoEarnedRewards.push({playerId:player.id,reason,chapterId,...spec,at:m()});
    return spec;
  }
  const a = (k, v) => ({ status: k, payload: v });
  if (n === "GET" && r === "/api/preview/accounts") return a(200, { accounts: Dt.map(({ id: k, label: v, hint: b, email: S }) => ({ id: k, label: v, hint: b, email: S })) });
  const C = () => {
    const k = e.sessions[l];
    return k && k.expiresAt > h() ? e.players.find((v) => v.id === k.playerId) : void 0;
  }, _ = (k) => ({ me: k ? { ...Xt(k, f), profileComplete: $e(k), needsGenderPrompt: $e(k) && !k.gender && !k.genderDismissed, prefill: Dt.find((v) => v.id === k.id)?.googleName ?? "" } : null });
  if (n === "GET" && r === "/api/session") return a(200, _(C()));
  if (n === "POST" && r === "/api/preview/sign-in") {
    const k = Dt.find((S) => S.id === i.accountId);
    Q(k, "חשבון ההדגמה לא נמצא.", 404);
    const v = structuredClone(e), b = h();
    for (const [S, c] of Object.entries(v.sessions)) (S === l || c.expiresAt <= b) && delete v.sessions[S];
    return v.sessions[s] = { playerId: k.id, expiresAt: b + wr }, t(v), a(200, _(v.players.find((S) => S.id === k.id)));
  }
  if (n === "POST" && r === "/api/sign-out") {
    const k = structuredClone(e);
    return delete k.sessions[l], t(k), a(200, { me: null });
  }
  const p = C();
  if (Q(p, "יש להיכנס כדי להמשיך.", 401), n === "POST" && r === "/api/profile") {
    const k = Be(i.name, 80), v = Be(i.phone, 32);
    Q(k.length >= 2, "יש להזין שם עם שתי אותיות לפחות."), Q(/^\+?[\d()\s-]+$/.test(v) && /^\+?\d{8,15}$/.test(v.replace(/[()\s-]/g, "")), "יש להזין מספר טלפון תקין.");
    const b = structuredClone(e), S = b.players.find((c) => c.id === p.id);
    return Object.assign(S, { name: k, phone: v, ...["male", "female"].includes(i.gender) ? { gender: i.gender } : {} }), t(b), a(200, _(S));
  }
  if (n === "POST" && r === "/api/profile/gender") {
    Q($e(p) && !p.banned && (i.dismiss === true || ["male", "female"].includes(i.gender)), "לא ניתן לעדכן את כרטיס האורח.", 403);
    const k = structuredClone(e), v = k.players.find((b) => b.id === p.id);
    return i.dismiss ? v.genderDismissed = true : v.gender = i.gender, t(k), a(200, _(v));
  }
  if (Q($e(p), "יש להשלים את הפרטים כדי להמשיך.", 403), n === "GET" && r === "/api/player") {
    const k = e.players.filter((c) => c.role === "player" && !c.banned && $e(c)), v = Et(p, e.walletMoves), b = f.map((c, g) => {
      const { id: x, title: T, kind: I } = c, z = Te(p, f, g);
      return { id: x, title: T, image: Qt(c), kind: I, open: z, passwordRequired: Ee(c), solved: p.solved.includes(x), unseen: nn(p, c, z) };
    }), S = b.filter((c) => c.unseen && !p.seenChapterNotices?.includes(c.id)).map(({ id: c, title: g }) => ({ id: c, title: g }));
    return a(200, { ..._(p), walletCelebration: je(v), walletDeduction: je(Ct(p)), walletDisplayed: _t(p, v), chapters: b, newChapterNotices: S, leaders: k.map(({ id: c, name: g, points: x }) => ({ id: c, name: g, points: demoCount(x), sitePresent: demoSitePresence(c, p.id) })).sort((c, g) => g.points - c.points || c.name.localeCompare(g.name, "he")), myRequest: e.requests.find((c) => c.playerId === p.id && c.type === (p.banned ? "unban" : "manager") && c.status === "pending")?.type ?? null });
  }
  if (n === "POST" && r === "/api/player/wallet-celebration") {
    const k = Et(p, e.walletMoves), v = i.ids;
    if (!Yt(v, k)) return a(200, { acknowledged: false, walletDisplayed: _t(p, k) });
    const b = structuredClone(e), S = b.players.find((c) => c.id === p.id);
    return S.walletCelebrations = k.slice(v.length), delete S.walletCelebration, t(b), a(200, { acknowledged: true, amount: Nt(k.slice(0, v.length)), walletDisplayed: _t(S, S.walletCelebrations), walletCelebration: je(S.walletCelebrations) });
  }
  if (n === "POST" && r === "/api/player/wallet-deduction-notice") {
    const k = Ct(p), v = i.ids;
    if (!Yt(v, k)) return a(200, { acknowledged: false, walletDeduction: je(k) });
    const b = structuredClone(e), S = b.players.find((c) => c.id === p.id);
    return S.walletDeductions = k.slice(v.length), t(b), a(200, { acknowledged: true, walletDeduction: je(S.walletDeductions) });
  }
  const N = /^\/api\/chapters\/([\w-]+)\/(dot-seen|notice-seen)$/.exec(r);
  if (n === "POST" && N) {
    Q(p.role === "player", "התראת פרק זמינה רק לשחקנים.", 403);
    const [, k, v] = N, b = f.findIndex((g) => g.id === k);
    Q(b >= 0, "הפרק לא נמצא.", 404);
    const S = f[b], c = v === "notice-seen";
    if (nn(p, S, Te(p, f, b)) && (!c || !p.seenChapterNotices?.includes(k))) {
      const g = structuredClone(e), x = g.players.find((I) => I.id === p.id), T = c ? "seenChapterNotices" : "seenChapterDots";
      (x[T] ??= []).push(k), t(g);
    }
    return a(200, { ok: true });
  }
  const j = /^\/api\/chapters\/([\w-]+)\/password-check$/.exec(r);
  if (n === "POST" && j) {
    const k = f.find((b) => b.id === j[1]);
    Q(k, "הפרק לא נמצא.", 404), Q(!p.banned && Ee(k), "אין גישה לפרק הזה.", 403), Q(y(i.password) && (typeof k.chapterPassword == "string" ? i.password === k.chapterPassword : await Dr(i.password, k.passwordProof)), "הסיסמה אינה נכונה.", 403);
    const v = structuredClone(e);
    return v.sessions[l].chapterPermit = { chapter: k.id, salt: Je(k), phase: "verified", expiresAt: h() + 6e4 }, t(v), a(200, { ok: true });
  }
  const B = /^\/api\/chapters\/([\w-]+)\/assets$/.exec(r);
  if (n === "GET" && B) {
    const k = f.findIndex((v) => v.id === B[1]);
    return Q(k >= 0, "הפרק לא נמצא.", 404), Q(F(p, k, "launched"), "הגישה למשחק חסומה.", 403), a(200, { ok: true });
  }
  const P = /^\/api\/chapters\/([\w-]+)\/abandon$/.exec(r);
  if (n === "POST" && P) {
    const k = f.find((c) => c.id === P[1]), v = e.sessions[l];
    if (k?.kind === "motel-part-3") {
      if (v.part3Attempt?.id === i.attemptId) {
        const c = structuredClone(e);
        delete c.sessions[l].part3Attempt, t(c);
      }
      return a(200, { ok: true });
    }
    if (k?.kind === "motel-forest") {
      const c = wt(v, h()), g = c.filter((x) => x.chapter !== k.id || x.id !== i.attemptId || x.recorded);
      if (g.length !== c.length) {
        const x = structuredClone(e);
        $t(x.sessions[l], g), t(x);
      }
      return a(200, { ok: true });
    }
    const b = k?.kind === "space" ? "spaceAttempt" : null, S = b && v?.[b];
    if (S && S.chapter === P[1] && typeof i.attemptId == "string" && S.id === i.attemptId) {
      const c = structuredClone(e);
      delete c.sessions[l][b], t(c);
    }
    return a(200, { ok: true });
  }
  if (n === "POST" && r === "/api/chapters/motel-part-3/demo-event") {
    const k = f.findIndex((I) => I.id === "motel-part-3");
    Q(k>=0 && F(p,k,"launched"), "הפרק עדיין נעול.", 403);
    const v = e.sessions[l]?.part3Attempt;
    Q(v && i.attemptId === v.id && v.expiresAt > h(), "יש לפתוח את הפרק מחדש.", 409);
    const b = i.action;
    if (Q(b === "red" || b === "green" || b === "cross", "הפעולה אינה זמינה.", 400), v.crossed) return a(200, { credited: 0, complete: true });
    const S=structuredClone(e), c=S.players.find(I=>I.id===p.id), chapter=f[k];
    if(b==='cross'){
      S.sessions[l].part3Attempt.crossed=true;
      let reward={coins:0,points:0};
      if(!c.solved.includes(chapter.id)){
        reward=grantDemoReward(S,c,demoFinishReward(chapter),'chapter-completion',chapter.id);
        c.solved.push(chapter.id); Ae(p,c,f);
      }
      t(S); return a(200,{...reward,complete:true});
    }
    const reason='part3-diamond:'+b;
    if([...e.legacyWalletMoves,...e.demoEarnedRewards].some(move=>move.playerId===p.id&&move.chapterId===chapter.id&&move.reason===reason)) return a(200,{coins:0,points:0,duplicate:true,complete:false});
    const reward=grantDemoReward(S,c,demoDiamondReward(chapter,b),reason,chapter.id);
    t(S); return a(200,{...reward,complete:false});
  }
  const M = /^\/api\/chapters\/([\w-]+)\/forest-finish$/.exec(r);
  if (n === "POST" && M) {
    const k = f.findIndex((x) => x.id === M[1] && x.kind === "motel-forest");
    Q(k >= 0, "הפרק לא נמצא.", 404), Q(F(p,k,"launched"), "הפרק עדיין נעול.", 403);
    const v = h(), b = wt(e.sessions[l], v), S = b.find((x) => x.chapter === f[k].id && x.id === i.attemptId);
    if (Q(S, "יש לפתוח את הפרק מחדש כדי להמשיך.", 409), S.recorded && p.solved.includes(S.chapter)) return a(200, { ok: true });
    const c = structuredClone(e);
    $t(c.sessions[l], b.map((x) => x === S ? { ...x, recorded: true } : x));
    const g = c.players.find((x) => x.id === p.id);
    let reward={coins:0,points:0};
    if(!g.solved.includes(f[k].id)){
      reward=grantDemoReward(c,g,demoFinishReward(f[k]),'chapter-completion',f[k].id);
      g.solved.push(f[k].id); Ae(p,g,f);
    }
    return t(c), a(200,{ok:true,...reward});
  }
  const q = /^\/api\/chapters\/([\w-]+)\/launch$/.exec(r), W = /^\/api\/chapters\/([\w-]+)\/space-start$/.exec(r), V = /^\/api\/chapters\/([\w-]+)\/space-finish$/.exec(r);
  if (n === "POST" && (W || V)) {
    const k = (W ?? V)[1], v = f.findIndex((T) => T.id === k && T.kind === "space");
    Q(v >= 0, "המשחק לא נמצא.", 404), Q(F(p, v, "launched"), "הגישה למשחק חסומה.", 403);
    const b = structuredClone(e), S = b.sessions[l];
    if (W) {
      const T = u();
      return S.spaceAttempt = { id: T, chapter: k, expiresAt: h() + 4 * 60 * 60 * 1e3 }, t(b), a(200, { attemptId: T });
    }
    const c = S.spaceAttempt;
    if (Q(c && c.id === i.attemptId && c.chapter === k && c.expiresAt > h(), "יש לפתוח את הפרק מחדש כדי להמשיך.", 409), p.solved.includes(k)) {
      const T=e.demoEarnedRewards.some(I=>I.playerId===p.id&&I.chapterId===k&&I.reason==='space-completion'&&(I.coins||I.points)) || e.legacyWalletMoves.some(I=>I.playerId===p.id&&I.reason==='space-completion'&&(I.chapterId===k||!I.chapterId&&k==='space-stairwell')&&I.after>I.before);
      return a(200, { awarded: 0, replay: true, previouslyAwarded: T });
    }
    const g=b.players.find(T=>T.id===p.id), reward=grantDemoReward(b,g,demoFinishReward(f[v]),'space-completion',k);
    return g.solved.push(k), Ae(p,g,f), t(b), a(200,{...reward,replay:false,previouslyAwarded:false});
  }
  const X = /^\/api\/chapters\/([\w-]+)\/preview-completion$/.exec(r);
  if (n === "GET" && q || n === "POST" && X) {
    const k = (q ?? X)[1], v = f.findIndex((S) => S.id === k);
    Q(v >= 0, "הפרק לא נמצא.", 404);
    const b = f[v];
    if (Q(F(p, v, q ? "verified" : "launched"), Ee(b) ? "יש להזין סיסמה לפני פתיחת הפרק." : p.banned ? "הגישה למשחקים חסומה." : "הפרק עדיין נעול.", 403), q) {
      const c = structuredClone(e), session=c.sessions[l], expiresAt=h()+$r;
      if(Ee(b)) Object.assign(session.chapterPermit,{phase:"launched",expiresAt});
      if (b.kind === "motel-part-3") {
        const g=u();
        return session.part3Attempt = { id:g, expiresAt }, t(c), a(200, { title: b.title, url: null, kind: b.kind, attemptId: g, packageUrl: "./part3-demo-host-currency-v1.js" });
      }
      if (b.kind === "motel-forest") {
        const g=u(), I=wt(session,h()).slice(-23);
        return $t(session, [...I,{id:g,chapter:k,expiresAt}]), t(c), a(200, { title: b.title, url: null, kind: b.kind, attemptId: g, packageUrl: `${D}motel-forest/${D === "/api/chapter-packages/" ? "game.mjs" : "unified-chapter-menu-preview.js"}` });
      }
      if(Ee(b)) t(c);
      const S = b.kind === "space" ? D === "/api/chapter-packages/" ? `${D}space/game.js?v=v79-keypad-overflow` : "./space-demo-currency-v1.js" : void 0;
      return a(200, { title: b.title, url: b.url, kind: b.kind ?? null, packageUrl: S });
    }
    if (Q(b.kind !== "space" && b.kind !== "motel-forest" && b.kind !== "motel-part-3", "יש לסיים את המשחק כדי להשלים את הפרק.", 403), !p.solved.includes(k)) {
      const S = structuredClone(e), c = S.players.find((g) => g.id === p.id);
      const reward=grantDemoReward(S,c,demoFinishReward(b),"chapter-completion",k);
      c.solved.push(k), Ae(p,c,f), t(S);
      return a(200,{ok:true,...reward});
    }
    return a(200, { ok: true });
  }
  if (r.startsWith("/api/requests")) {
    const k = e.requests.filter((v) => v.playerId === p.id).map(Fe);
    if (n === "GET" && r === "/api/requests/status") return a(200, { pendingTypes: k.filter((v) => v.status !== "answered").map((v) => v.type) });
    if (n === "GET" && r === "/api/requests/mine") return a(200, { items: k.sort((v, b) => b.createdAt.localeCompare(v.createdAt)) });
    if (n === "GET" && r === "/api/requests/mine/updates") return a(200, { unseen: k.some((v) => v.unseen) });
    if (n === "POST" && r === "/api/requests/mine/seen") {
      Q(Array.isArray(i.items) && i.items.length <= 40, "לא ניתן לסמן את העדכונים.", 400);
      const v = structuredClone(e), b = [];
      for (const S of i.items) {
        const c = v.requests.find((g) => g.id === S?.id && g.playerId === p.id);
        c && Fe(c).statusVersion === S.version && (c.seenVersion = S.version, b.push(c.id));
      }
      return b.length && t(v), a(200, { seen: b, unseen: v.requests.some((S) => S.playerId === p.id && Fe(S).unseen) });
    }
    if (n === "POST" && r === "/api/requests") {
      const v = i.type, b = Be(i.note, 400);
      Q(p.role === "player" && ["manager", "unban", "suggestion", "bug"].includes(v), "נושא הפנייה אינו זמין לחשבון הזה.", 403), Q((v !== "unban" || p.banned) && (v !== "manager" || !p.banned), "נושא הפנייה אינו זמין לחשבון הזה.", 409), Q(!["suggestion", "bug"].includes(v) || b.length > 0, "יש להוסיף פרטים לפנייה."), Q(["suggestion", "bug"].includes(v) || !k.some((c) => c.type === v && c.status !== "answered"), "כבר קיימת פנייה פתוחה בנושא הזה.", 409);
      const S = structuredClone(e);
      return S.requests.push({ id: u(), playerId: p.id, type: v, status: "pending", note: b, createdAt: m(), statusVersion: 0 }), t(S), a(201, { ok: true });
    }
  }
  if (r.startsWith("/api/manage/") || r === "/api/manage") {
    if (Q(p.role === "head" && !p.banned, "פעולות ניהול שמורות למנהלים ראשיים בתצוגה זו.", 403), n === "GET" && r === "/api/manage") return a(200, { players: e.players.filter($e).map((c) => ({ ...Xt(c, f), profileComplete: $e(c), sitePresent: demoSitePresence(c.id, p.id) })), coverAvailable: true, uploadAvailable: false, chapters: e.chapters.map((c) => ({ id: c.id, title: c.title, image: Qt(c), rewardCoins: demoFinishReward(c).coins, rewardPoints: demoFinishReward(c).points, diamondRewards: c.kind === "motel-part-3" ? {red:demoDiamondReward(c,"red"),green:demoDiamondReward(c,"green")} : undefined, removed: !!c.removedAt, alwaysOpen: En(c), passwordRequired: Ee(c), builtIn: c.kind === "space" || c.kind === "motel-forest" || c.kind === "motel-part-3", prerequisiteTitle: c.kind === "motel-part-3" ? "חידת היער" : c.kind === "motel-forest" ? "חדר המדרגות" : null, url: c.kind ? null : c.url ?? null, packageName: c.packageName ?? null })), requests: e.requests.map((c) => ({ ...Fe(c), playerName: e.players.find((g) => g.id === c.playerId)?.name ?? "" })) });
    if (n === "POST" && r === "/api/manage/chapters") {
      const c = Be(i.title, 80);
      Q(c, "יש להזין כותרת לפרק.");
      const g = { id: u(), title: c, image: en(i.image), url: tn(i.url), addedAt: m(), alwaysOpen: true }, x = structuredClone(e);
      return x.chapters.push(g), t(x), a(201, { ok: true });
    }
    const k = /^\/api\/manage\/chapters\/([\w-]+)\/(details|settings)$/.exec(r);
    if (n === "POST" && k) {
      const c = structuredClone(e), g = c.chapters.find((I) => I.id === k[1]);
      Q(g, "הפרק לא נמצא.", 404);
      const [, x, T] = k;
      if (T === "details" || i.title !== void 0) {
        const I = Be(i.title, 80);
        Q(I, "יש להזין כותרת לפרק."), g.title = I, i.image !== void 0 && (g.image = en(i.image)), T === "details" && i.url !== void 0 && (Q(!g.kind && !!g.url && !g.packageName, "לא ניתן לשנות את מקור המשחק של הפרק הזה."), g.url = tn(i.url));
      }
      if (T === "settings") {
        Q(Ge(i.rewardPoints),"יש להזין מספר נקודות שלם ולא שלילי.");
        g.rewardPoints=i.rewardPoints;
        if(g.kind==='motel-part-3'){
          const diamonds=i.diamondRewards;
          Q(diamonds&&['red','green'].every(color=>Ge(diamonds[color]?.points)),"יש להזין כמויות נקודות תקינות ליהלומים.");
          g.diamondRewards=Object.fromEntries(['red','green'].map(color=>[color,{...g.diamondRewards?.[color],points:diamonds[color].points}]));
        }
        if(i.alwaysOpen!==void 0){
          const previousOpen=En(g), previousPassword=Je(g);
          await E(i,g);
          if(previousOpen!==En(g) || previousPassword!==Je(g)) L(c,x);
        }
        const z = yt(c.chapters);
        for (const [K, J] of c.players.entries()) Ae(e.players[K], J, z, f);
      }
      return t(c), a(200, { ok: true });
    }
    const v = /^\/api\/manage\/chapters\/([\w-]+)\/visibility$/.exec(r);
    if (n === "POST" && v) {
      Q(typeof i.removed == "boolean", "יש לבחור הסרה או החזרה.");
      const c = structuredClone(e), g = c.chapters.find((T) => T.id === v[1]);
      if (Q(g, "הפרק לא נמצא.", 404), !!g.removedAt === i.removed) return a(200, { ok: true });
      i.removed ? (g.removedAt = m(), L(c, g.id)) : delete g.removedAt;
      const x = yt(c.chapters);
      for (const [T, I] of c.players.entries()) Ae(e.players[T], I, x, f);
      return t(c), a(200, { ok: true });
    }
    const b = /^\/api\/manage\/players\/([\w-]+)\/(wallet|points|ban)$/.exec(r);
    if (n === "POST" && b) {
      const c = structuredClone(e), g = c.players.find((x) => x.id === b[1] && $e(x));
      switch (Q(g, "השחקן לא נמצא.", 404), b[2]) {
        case "wallet":
          if (Q(g.role === "player" && !g.banned, "אפשר לעדכן רק ארנק של שחקן פעיל.", 403), typeof i.adjustmentId == "string" && c.walletMoves.some((T) => T.managerId === p.id && T.adjustmentId === i.adjustmentId)) return a(200, { ok: true });
          const x = c.walletMoves.length;
          Q(Ge(i.amount, 1) && ["add", "subtract"].includes(i.operation), "יש להזין סכום שלם וחיובי ולבחור הוספה או הפחתה."), w(c, g, g.wallet + i.amount * (i.operation === "add" ? 1 : -1), p.id), c.walletMoves.length > x && typeof i.adjustmentId == "string" && (c.walletMoves.at(-1).adjustmentId = i.adjustmentId);
          break;
        case "points": {
          Q(g.role === "player" && !g.banned, "אפשר להוסיף נקודות רק לשחקן פעיל.", 403);
          Q(i.operation === "add" && Ge(i.amount, 1), "יש להזין מספר שלם וחיובי של נקודות.");
          Q(typeof i.adjustmentId === "string" && i.adjustmentId.length > 0 && i.adjustmentId.length <= 128, "יש לפתוח מחדש את ניהול היתרות.");
          const moves=c.demoPointMoves ?? (c.demoPointMoves=[]);
          const previous=moves.find(move=>move.managerId===p.id&&move.adjustmentId===i.adjustmentId);
          if(previous){
            Q(previous.playerId===g.id && previous.amount===i.amount, "מזהה העדכון כבר שימש לפעולה אחרת.", 409);
            return a(200,{ok:true});
          }
          const before=demoCount(g.points), after=before+i.amount;
          Q(Ge(after), "ההוספה תחרוג ממגבלת הנקודות בדמו.");
          g.points=after;
          moves.push({playerId:g.id,managerId:p.id,before,after,amount:i.amount,adjustmentId:i.adjustmentId,at:m()});
          break;
        }
        case "ban":
          Q(g.role !== "head", "לא ניתן לחסום מנהל ראשי.", 403), Q(!g.banned, "השחקן כבר חסום.", 409), g.banned = true;
          break;
      }
      return t(c), a(200, { ok: true });
    }
    const S = /^\/api\/manage\/requests\/([\w-]+)(?:\/(decision|defer|read|reply|cancel-answer))?$/.exec(r);
    if (n === "POST" && S) {
      const [, c, g] = S, x = structuredClone(e), T = x.requests.find((I) => I.id === c);
      if (Q(T, "לא נמצאה פנייה פתוחה.", 404), g === "defer") Q(typeof i.later == "boolean", "יש לבחור תיקייה לפנייה."), T.status = i.later ? "later" : "pending";
      else if (g === "read") T.readAt = T.readAt ?? m();
      else if (g === "reply") {
        const text = Be(i.text, 1000);
        Q(text.length > 0, "יש לכתוב תשובה לפנייה.", 400), T.reply = text, T.repliedAt = m(), T.readAt = T.readAt ?? m(), T.status = "answered";
      } else if (g === "cancel-answer") {
        Q(!!T.reply || T.decision != null, "אין תשובה לביטול.", 409);
        const owner = x.players.find((z) => z.id === T.playerId);
        T.decision === "approve" && T.type === "manager" && owner && owner.role === "manager" && (owner.role = "player", Ae(e.players.find((z) => z.id === owner.id), owner, f));
        T.decision === "approve" && T.type === "unban" && owner && !owner.banned && (owner.banned = true, Ae(e.players.find((z) => z.id === owner.id), owner, f));
        T.decision = null, T.decidedBy = null, T.decidedAt = null, T.reply = null, T.repliedAt = null, T.status = T.readAt ? "read" : "pending";
      } else {
        Q(["approve", "reject"].includes(i.decision), "יש לבחור תשובה לפנייה.");
        const I = x.players.find((z) => z.id === T.playerId);
        Q(I, "חשבון הדמו לא נמצא.", 404), i.decision === "approve" && T.type === "manager" ? (Q(!I.banned && I.role === "player", "רק שחקן פעיל יכול להפוך למנהל.", 409), I.role = "manager") : i.decision === "approve" && T.type === "unban" && (I.banned = false, Ae(e.players.find((z) => z.id === I.id), I, f)), T.status = "answered", T.decision = i.decision, T.decidedBy = p.id, T.decidedAt = m();
        const answer = typeof i.reply == "string" ? i.reply.trim() : "";
        answer.length > 0 && (T.reply = answer, T.repliedAt = T.repliedAt ?? m(), T.readAt = T.readAt ?? m());
      }
      return T.statusVersion = Fe(T).statusVersion + 1, T.updatedAt = m(), t(x), a(200, { ok: true });
    }
  }
  return a(404, { error: "העמוד לא נמצא." });
}
const kr = [2, 1];
let rn = Promise.resolve();
async function Sr(e, t) {
  const n = () => xr(e, t);
  if (navigator.locks) return await navigator.locks.request("motel-fictional-preview-state", n);
  const r = rn.then(n);
  return rn = r.then(() => {
  }, () => {
  }), r;
}
async function xr(e, t) {
  try {
    const n = localStorage.getItem(We), r = n === null ? kr.find((A) => localStorage.getItem(`motel-fictional-preview:data:v${A}`) !== null) : void 0, i = r ? localStorage.getItem(`motel-fictional-preview:data:v${r}`) : null, l = n !== null ? JSON.parse(n) : i !== null ? JSON.parse(i) : null, s = l === null ? hr() : gr(l), u = demoMigrateCurrency(dr(fr(s)), Jt);
    if (l === null || l.version !== u.version || u !== s) {
      if (n === null && r) {
        const A = localStorage.getItem(`motel-fictional-preview:session:v${r}`);
        A && u.sessions[A] && localStorage.setItem(Ze, A);
      }
      localStorage.setItem(We, JSON.stringify(u));
    }
    const h = e === "/preview/sign-in" && t !== void 0, D = e === "/sign-out" && t !== void 0, m = () => crypto.randomUUID(), f = h ? m() : "", y = await _r({ data: u, method: t === void 0 ? "GET" : "POST", path: `/api${e}`, input: t, chapterPackageBase: "./games/", sessionKey: localStorage.getItem(Ze) ?? "", newSessionKey: f, newId: m, clock: Date.now, persist: (A) => localStorage.setItem(We, JSON.stringify(A)) });
    return y.status === 200 && h && localStorage.setItem(Ze, f), y.status === 200 && D && localStorage.removeItem(Ze), y;
  } catch (n) {
    return n instanceof dt ? { status: n.status, payload: { error: n.message } } : { status: 500, payload: { error: "לא ניתן לקרוא או לשמור נתוני הדגמה בדפדפן הזה. ודאו שאחסון מקומי זמין." } };
  }
}
function De(e) {
  return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var Ar = typeof Symbol == "function" && Symbol.observable || "@@observable", ln = Ar, an = () => Math.random().toString(36).substring(7).split("").join("."), Ir = { INIT: `@@redux/INIT${an()}`, REPLACE: `@@redux/REPLACE${an()}` }, sn = Ir;
function Tr(e) {
  if (typeof e != "object" || e === null) return false;
  let t = e;
  for (; Object.getPrototypeOf(t) !== null; ) t = Object.getPrototypeOf(t);
  return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
}
function Lr(e, t, n) {
  if (typeof e != "function") throw new Error(De(2));
  let r = e, i = t, l = /* @__PURE__ */ new Map(), s = l, u = 0, h = false;
  function D() {
    s === l && (s = /* @__PURE__ */ new Map(), l.forEach((E, w) => {
      s.set(w, E);
    }));
  }
  function m() {
    if (h) throw new Error(De(3));
    return i;
  }
  function f(E) {
    if (typeof E != "function") throw new Error(De(4));
    if (h) throw new Error(De(5));
    let w = true;
    D();
    const a = u++;
    return s.set(a, E), function() {
      if (w) {
        if (h) throw new Error(De(6));
        w = false, D(), s.delete(a), l = null;
      }
    };
  }
  function y(E) {
    if (!Tr(E)) throw new Error(De(7));
    if (typeof E.type > "u") throw new Error(De(8));
    if (typeof E.type != "string") throw new Error(De(17));
    if (h) throw new Error(De(9));
    try {
      h = true, i = r(i, E);
    } finally {
      h = false;
    }
    return (l = s).forEach((a) => {
      a();
    }), E;
  }
  function A(E) {
    if (typeof E != "function") throw new Error(De(10));
    r = E, y({ type: sn.REPLACE });
  }
  function F() {
    const E = f;
    return { subscribe(w) {
      if (typeof w != "object" || w === null) throw new Error(De(11));
      function a() {
        const _ = w;
        _.next && _.next(m());
      }
      return a(), { unsubscribe: E(a) };
    }, [ln]() {
      return this;
    } };
  }
  return y({ type: sn.INIT }), { dispatch: y, subscribe: f, getState: m, replaceReducer: A, [ln]: F };
}
const qr = "data:audio/wav;base64,UklGRkQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";
let Tt;
function Pr() {
  nt();
  const e = new Audio(qr);
  Tt = e, e.play().catch(() => {
  });
}
function Cn() {
  const e = Tt;
  return Tt = void 0, e;
}
function nt() {
  const e = Cn();
  e && _n(e);
}
function _n(e) {
  e.pause(), e.removeAttribute("src"), e.load();
}
async function Mr(e, t) {
  if (!e) throw new Error("Missing launch package");
  const n = new URL(e, document.baseURI);
  if (n.origin !== location.origin || !["https:", "http:"].includes(n.protocol)) throw new Error("Invalid launch package origin");
  t > 1 && n.searchParams.set("retry", String(t));
  const r = await import(n.href);
  if (typeof r.mountChapter != "function") throw new Error("Invalid chapter package");
  return r;
}
const Or = { loading: true, me: null, navigation: Ke, snapshot: null, game: null, openingChapter: null, bootError: null, notice: null }, ut = Lr((e = Or, t) => t.type === "PATCH" ? { ...e, ...t.values } : e), se = (e) => ut.dispatch({ type: "PATCH", values: e }), [U, Fr] = G(ut.getState());
ut.subscribe(() => Fr(ut.getState()));
const kn = () => U().snapshot?.walletDisplayed ?? 0;
async function ne(e, t) {
  const { status: n, payload: r } = await Sr(e, t);
  if (n < 200 || n >= 300) throw n === 403 && r?.error === "player_blocked" && U().me && se({ me: { ...U().me, banned: true, profileComplete: false }, snapshot: null, game: null, openingChapter: null, navigation: Ke }), n === 401 && se({ me: null, snapshot: null, game: null, openingChapter: null, navigation: Ke, notice: "החיבור פג. יש להיכנס שוב." }), Zt(n, r?.error);
  if (n !== 204) {
    if (r === null) throw Zt(503, null);
    return r;
  }
}
const Sn = () => ne("/player"), kt = ({ me: e }) => e?.profileComplete && !e.banned ? Sn() : Promise.resolve(null), un = (e) => ye(e, "לא ניתן לפתוח את הדמו כרגע. אפשר לנסות שוב.");
let Ie = 0;
function Qe(e, t = {}) {
  const { me: n, navigation: r } = U(), i = Bt(n, { ...r, ...e });
  or(n, i), se({ ...t, navigation: i });
}
const Z = { async boot() {
  se({ loading: true, bootError: null });
  try {
    const e = await ne("/session"), t = await kt(e), n = t?.me ?? e.me;
    se({ me: n, snapshot: t, navigation: Kt(n) });
  } catch (e) {
    se({ bootError: un(e) });
  } finally {
    se({ loading: false });
  }
}, async signIn(e) {
  const t = await ne("/preview/sign-in", { accountId: e }), n = await kt(t), r = n?.me ?? t.me;
  se({ me: r, snapshot: n, navigation: Kt(r), notice: null });
}, async saveProfile(e, t, n) {
  const r = await ne("/profile", { name: e, phone: t, gender: n }), i = await kt(r);
  se({ me: i?.me ?? r.me, snapshot: i });
}, async saveGender(e) {
  const { me: t } = await ne("/profile/gender", e ? { gender: e } : { dismiss: true }), n = U();
  if (n.me?.id === t.id && !n.me.banned) {
    const r = { ...n.me, gender: t.gender, needsGenderPrompt: t.needsGenderPrompt };
    se({ me: r, snapshot: n.snapshot ? { ...n.snapshot, me: r } : null });
  }
}, async signOut() {
  const e = U().me;
  await ne("/sign-out", {}), cr(e), bt(), se({ me: null, snapshot: null, game: null, openingChapter: null, navigation: Ke, notice: null });
}, async refresh() {
  const e = await Sn();
  se({ snapshot: e, me: e.me, navigation: Bt(e.me, U().navigation) });
}, revealWalletBalance(e, t) {
  const { snapshot: n } = U();
  n && se({ snapshot: { ...n, walletDisplayed: e, walletCelebration: t } });
}, readWalletDeduction(e) {
  const { snapshot: t } = U();
  t && se({ snapshot: { ...t, walletDeduction: e } });
}, setTab(e) {
  ++Ie, nt(), bt(), Qe({ tab: e, contact: false, adminPlayerId:null }, { game: null, openingChapter: null });
}, openAdminPlayer(id) {
  const me=U().me;
  if(me?.role!=="head" || me.banned || !U().snapshot?.leaders.some(player=>player.id===id))return;
  ++Ie;nt();bt();Qe({tab:"manage",adminSection:"players",adminPlayerId:id,contact:false},{game:null,openingChapter:null});
}, setAdminPlayer(id) {
  const me=U().me; if(me?.role!=="head" || me.banned || U().navigation.tab!=="manage")return;
  Qe({adminSection:"players",adminPlayerId:id});
}, setAdminSection(e) {
  Qe({ adminSection: e, adminPlayerId:null });
}, setAdminFolder(e) {
  Qe({ adminFolder: e });
}, setContact(e) {
  e || bt(), Qe({ contact: e });
}, async openGame(e, t) {
  const n = ++Ie;
  e.kind === "space" && Pr();
  try {
    if (e.passwordRequired && (await ne(`/chapters/${e.id}/password-check`, { password: t }), Ie !== n)) return;
    se({ openingChapter: e });
    const r = await ne(`/chapters/${e.id}/launch`);
    if (Ie !== n || !U().openingChapter) return;
    const i = r.kind === "space" ? await ne(`/chapters/${e.id}/space-start`, {}) : {};
    if (Ie === n && U().openingChapter) {
      const l = U().me?.id, s = r.kind === "motel-forest" && l ? `motel-intro-visited:v1:${encodeURIComponent(l)}:${encodeURIComponent(e.id)}` : void 0;
      se({ game: { ...r, ...i, id: e.id, solved: e.solved, introVisitKey: s, launchCode: t }, openingChapter: null });
    }
  } catch (r) {
    if (Ie === n) throw nt(), se({ openingChapter: null }), r;
  }
}, async readChapterAlert(e, t) {
  const n = U().me?.id;
  await ne(`/chapters/${e}/${t}-seen`, {});
  const { snapshot: r, me: i } = U();
  !r || i?.id !== n || se(t === "notice" ? { snapshot: { ...r, newChapterNotices: r.newChapterNotices.filter((l) => l.id !== e) } } : { snapshot: { ...r, chapters: r.chapters.map((l) => l.id === e ? { ...l, unseen: false } : l) } });
}, async recordSpaceCompletion(e) {
  const t = await ne(`/chapters/${e.id}/space-finish`, { attemptId: e.attemptId });
  return Z.refresh().catch(Z.showError), t;
}, async recordForestCompletion(e) {
  await ne(`/chapters/${e.id}/forest-finish`, { attemptId: e.attemptId }), Z.refresh().catch(Z.showError);
}, abandonGame() {
  const e = U().game;
  Z.closeGame(), e?.attemptId && ne(`/chapters/${e.id}/abandon`, { attemptId: e.attemptId }).catch(Z.showError);
}, closeGame() {
  ++Ie, nt(), se({ game: null, openingChapter: null });
}, async finishGame(e) {
  await ne(`/chapters/${e}/preview-completion`, {}), await Z.refresh(), se({ game: null, notice: "הפרק סומן כפתור בתצוגת הניסיון." });
}, notice(e) {
  se({ notice: e });
}, showError(e) {
  se({ notice: un(e) });
} };
var Br = $('<div aria-label="The Motel"><span class=logo-the>THE</span><span class=logo-motel>MOTEL</span><span class=logo-he>חדר בריחה');
function qe(e) {
  return (() => {
    var t = Br();
    return H(() => Ot(t, e.compact ? "logo logo-compact" : "logo")), t;
  })();
}
var Rr = $('<button class=google-btn type=button><svg viewBox="0 0 24 24"width=20 height=20 aria-hidden=true><path fill=#4285F4 d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.1h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.3-2.1 3.7-5.2 3.7-8.6z"></path><path fill=#34A853 d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-6-2.2-7-5.1L1 17.3C3 21.2 7.2 24 12 24z"></path><path fill=#FBBC05 d="M5 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3L1 6.7C.4 8.2 0 10 0 12s.4 3.8 1 5.3l4-3z"></path><path fill=#EA4335 d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.2 0 3 2.8 1 6.7l4 3c1-2.9 3.8-5 7-5z"></path></svg><span>כניסה עם גוגל');
function Nr(e) {
  return (() => {
    var t = Rr();
    return oe(t, "click", e.onClick, true), t;
  })();
}
ie(["click"]);
var jr = $('<svg class="line-art eyes"viewBox="0 0 400 600"aria-hidden=true><g fill=none stroke=currentColor stroke-width=2 stroke-linecap=round><path d="M60 80 q20 -18 40 0 q-20 18 -40 0 Z"></path><circle cx=80 cy=80 r=5></circle><path d="M300 60 q20 -18 40 0 q-20 18 -40 0 Z"></path><circle cx=320 cy=60 r=5></circle><path d="M180 180 q20 -18 40 0 q-20 18 -40 0 Z"></path><circle cx=200 cy=180 r=5></circle><path d="M40 480 q20 -18 40 0 q-20 18 -40 0 Z"></path><circle cx=60 cy=480 r=5></circle><path d="M320 520 q20 -18 40 0 q-20 18 -40 0 Z"></path><circle cx=340 cy=520 r=5></circle><path d="M280 320 q20 -18 40 0 q-20 18 -40 0 Z"></path><circle cx=300 cy=320 r=5>'), Gr = $('<svg class="line-art motel-sign"viewBox="0 0 160 120"aria-hidden=true><g fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="M30 110 V60 h100 v50"></path><path d="M25 60 L80 30 L135 60"></path><path d="M45 110 V80 h18 v30"></path><path d="M75 90 h18 v20"></path><path d="M105 80 h18 v30"></path><path d="M80 30 V12 h26 v10"></path><path d="M93 12 v10"></path><path d="M20 110 h120">');
function Vr() {
  return jr();
}
function Ur() {
  return Gr();
}
var Wr = $('<section class="panel account-picker"aria-labelledby=account-title><div class=row-spread><h2 id=account-title>בחירת חשבון הדגמה</h2><button class=text-button>חזרה'), Hr = $("<main class=welcome><div class=rain aria-hidden=true></div><div class=welcome-center><div class=sleeve-mark>חדר בריחה מקוון</div><h1 class=welcome-title>ברוכים הבאים לחדר בריחה</h1><p class=welcome-note><span class=status-dot></span> תצוגת ניסיון מקומית. אין חיבור אמיתי לגוגל.</p></div><div class=welcome-footer>"), Kr = $("<p role=status>טוען חשבונות…"), Zr = $("<button class=button>שגיאה בטעינה. נסו שוב"), zr = $("<button class=account-choice><strong></strong><small dir=ltr></small><small>");
function Jr() {
  const [e, t] = G(false), [n, r] = G(false), [i, { refetch: l }] = qt(e, async () => {
    try {
      return await ne("/preview/accounts");
    } catch {
      return null;
    }
  });
  return (() => {
    var s = Hr(), u = s.firstChild, h = u.nextSibling, D = h.firstChild, m = D.nextSibling, f = m.nextSibling, y = h.nextSibling;
    return o(s, d(Vr, {}), u), o(h, d(qe, {}), m), o(h, d(O, { get when() {
      return e();
    }, get fallback() {
      return d(Nr, { onClick: () => t(true) });
    }, get children() {
      var A = Wr(), F = A.firstChild, L = F.firstChild, E = L.nextSibling;
      return E.$$click = () => t(false), o(A, d(O, { get when() {
        return !i.loading;
      }, get fallback() {
        return Kr();
      }, get children() {
        return d(O, { get when() {
          return i();
        }, get fallback() {
          return (() => {
            var w = Zr();
            return w.$$click = () => void l(), w;
          })();
        }, get children() {
          return d(we, { get each() {
            return i()?.accounts;
          }, children: (w) => (() => {
            var a = zr(), C = a.firstChild, _ = C.nextSibling, p = _.nextSibling;
            return a.$$click = async () => {
              r(true);
              try {
                await Z.signIn(w.id);
              } catch (N) {
                Z.showError(N);
              } finally {
                r(false);
              }
            }, o(C, () => w.label), o(_, () => w.email), o(p, () => w.hint), H(() => a.disabled = n()), a;
          })() });
        } });
      } }), null), H(() => E.disabled = n()), A;
    } }), f), o(y, d(Ur, {})), s;
  })();
}
ie(["click"]);
var Qr = $("<input type=hidden>"), Xr = $("<ul class=motel-select-list role=listbox>"), Yr = $('<div class=motel-select><label></label><button type=button class=motel-select-trigger role=combobox aria-haspopup=listbox><bdi></bdi><svg viewBox="0 0 20 20"fill=none stroke=currentColor stroke-width=1.6 aria-hidden=true><path d="m5 8 5 5 5-5"stroke-linecap=round stroke-linejoin=round>'), ei = $('<svg viewBox="0 0 20 20"fill=none stroke=currentColor stroke-width=1.7 aria-hidden=true><path d="m4 10 4 4 8-8"stroke-linecap=round stroke-linejoin=round>'), ti = $("<li role=option><bdi>");
function ft(e) {
  const t = pe(), [n, r] = G(false), [i, l] = G(0), s = () => e.disabled || !e.options.length, u = () => e.options.find((a) => a.value === e.value)?.label, [h, D] = G();
  let m, f, y;
  function A() {
    if (!n() || !y?.isConnected) return;
    const a = f.getBoundingClientRect(), C = window.visualViewport, _ = C?.offsetTop ?? 0, p = _ + (C?.height ?? innerHeight);
    if (a.bottom <= _ || a.top >= p) {
      r(false);
      return;
    }
    const N = 4, j = 8, B = p - a.bottom - N - j, P = a.top - _ - N - j, M = Math.min(230, y.scrollHeight + 2), q = B < M && P > B, W = Math.max(20, Math.min(M, q ? P : B)), V = { left: a.left, top: q ? a.top - N - W : a.bottom + N, width: a.width, height: W };
    D((X) => X && X.left === V.left && X.top === V.top && X.width === V.width && X.height === V.height ? X : V);
  }
  function F(a) {
    const C = document.getElementById(a);
    if (!y || !C || !y.contains(C)) return;
    const _ = y.getBoundingClientRect(), p = C.getBoundingClientRect();
    p.top < _.top + 3 ? y.scrollTop -= _.top + 3 - p.top : p.bottom > _.bottom - 3 && (y.scrollTop += p.bottom - _.bottom + 3);
  }
  const L = (a) => {
    const C = e.options[a];
    C && !s() && e.onChange(C.value), r(false), f.focus({ preventScroll: true });
  };
  function E(a = false) {
    if (s()) return;
    const C = e.options.findIndex((_) => _.value === e.value);
    l(C >= 0 ? C : a ? e.options.length - 1 : 0), r(true);
  }
  function w(a) {
    switch (a.key) {
      case "Escape":
        n() && (a.preventDefault(), a.stopPropagation(), r(false));
        return;
      case "Tab":
        r(false);
        return;
      case "Enter":
      case " ":
        a.preventDefault(), n() ? L(i()) : E();
        return;
      case "ArrowDown":
      case "ArrowUp": {
        a.preventDefault();
        const p = a.key === "ArrowDown";
        n() ? l((N) => Math.max(0, Math.min(e.options.length - 1, N + (p ? 1 : -1)))) : E(!p);
        return;
      }
      case "Home":
      case "End":
        n() && (a.preventDefault(), l(a.key === "Home" ? 0 : e.options.length - 1));
        return;
      default:
        if (a.key.length !== 1 || a.ctrlKey || a.altKey || a.metaKey || s()) return;
        const C = a.key.toLocaleLowerCase(), _ = n() ? i() : e.options.findIndex((p) => p.value === e.value);
        for (let p = 1; p <= e.options.length; p++) {
          const N = (_ + p + e.options.length) % e.options.length;
          if (e.options[N].label.toLocaleLowerCase().startsWith(C)) {
            a.preventDefault(), l(N), r(true);
            return;
          }
        }
    }
  }
  return Se(() => {
    s() && r(false);
  }), Se(() => {
    if (!n()) return;
    const a = window.visualViewport;
    D(void 0), queueMicrotask(A), window.addEventListener("resize", A), window.addEventListener("scroll", A, true), a?.addEventListener("resize", A), a?.addEventListener("scroll", A), ce(() => {
      window.removeEventListener("resize", A), window.removeEventListener("scroll", A, true), a?.removeEventListener("resize", A), a?.removeEventListener("scroll", A);
    });
  }), Se(() => {
    if (n()) {
      const a = `${t}-option-${i()}`;
      queueMicrotask(() => {
        n() && F(a);
      });
    }
  }), de(() => {
    const a = (C) => {
      n() && C.target instanceof Node && !m.contains(C.target) && r(false);
    };
    document.addEventListener("pointerdown", a, true), ce(() => document.removeEventListener("pointerdown", a, true));
  }), (() => {
    var a = Yr(), C = a.firstChild, _ = C.nextSibling, p = _.firstChild;
    a.$$focusout = (B) => {
      B.relatedTarget instanceof Node && !m.contains(B.relatedTarget) && r(false);
    };
    var N = m;
    typeof N == "function" ? ue(N, a) : m = a, R(C, "id", `${t}-label`), R(C, "for", `${t}-button`), o(C, () => e.label), o(a, d(O, { get when() {
      return e.name;
    }, get children() {
      var B = Qr();
      return H((P) => {
        var M = e.name, q = e.disabled;
        return M !== P.e && R(B, "name", P.e = M), q !== P.t && (B.disabled = P.t = q), P;
      }, { e: void 0, t: void 0 }), H(() => B.value = e.value), B;
    } }), _), _.$$keydown = w, _.$$click = () => n() ? r(false) : E();
    var j = f;
    return typeof j == "function" ? ue(j, _) : f = _, R(_, "id", `${t}-button`), R(_, "aria-labelledby", `${t}-label`), o(p, () => u() || e.placeholder || "בחירה"), o(a, d(O, { get when() {
      return n();
    }, get children() {
      var B = Xr();
      return B.$$mousedown = (P) => P.preventDefault(), ue((P) => {
        y = P;
      }, B), R(B, "id", `${t}-list`), R(B, "aria-labelledby", `${t}-label`), o(B, d(we, { get each() {
        return e.options;
      }, children: (P, M) => (() => {
        var q = ti(), W = q.firstChild;
        return q.$$click = () => L(M()), q.$$pointermove = (V) => {
          V.pointerType === "mouse" && l(M());
        }, o(W, () => P.label), o(q, d(O, { get when() {
          return P.value === e.value;
        }, get children() {
          return ei();
        } }), null), H((V) => {
          var X = `${t}-option-${M()}`, k = P.value === e.value, v = M() === i();
          return X !== V.e && R(q, "id", V.e = X), k !== V.t && R(q, "aria-selected", V.t = k), v !== V.a && q.classList.toggle("motel-select-active", V.a = v), V;
        }, { e: void 0, t: void 0, a: void 0 }), q;
      })() })), H((P) => {
        var M = `${h()?.left ?? 0}px`, q = `${h()?.top ?? 0}px`, W = `${h()?.width ?? f.getBoundingClientRect().width}px`, V = `${h()?.height ?? 230}px`, X = h() ? "visible" : "hidden";
        return M !== P.e && Ne(B, "left", P.e = M), q !== P.t && Ne(B, "top", P.t = q), W !== P.a && Ne(B, "width", P.a = W), V !== P.o && Ne(B, "max-block-size", P.o = V), X !== P.i && Ne(B, "visibility", P.i = X), P;
      }, { e: void 0, t: void 0, a: void 0, o: void 0, i: void 0 }), B;
    } }), null), H((B) => {
      var P = !!n(), M = n(), q = n() ? `${t}-list` : void 0, W = n() ? `${t}-option-${i()}` : void 0, V = e.required || void 0, X = e.invalid || void 0, k = s(), v = !u();
      return P !== B.e && a.classList.toggle("motel-select-open", B.e = P), M !== B.t && R(_, "aria-expanded", B.t = M), q !== B.a && R(_, "aria-controls", B.a = q), W !== B.o && R(_, "aria-activedescendant", B.o = W), V !== B.i && R(_, "aria-required", B.i = V), X !== B.n && R(_, "aria-invalid", B.n = X), k !== B.s && (_.disabled = B.s = k), v !== B.h && p.classList.toggle("motel-select-placeholder", B.h = v), B;
    }, { e: void 0, t: void 0, a: void 0, o: void 0, i: void 0, n: void 0, s: void 0, h: void 0 }), a;
  })();
}
ie(["focusout", "click", "keydown", "mousedown", "pointermove"]);
const ni = [{ value: "male", label: "זכר" }, { value: "female", label: "נקבה" }];
function xn(e) {
  return d(ft, { label: "מגדר", get value() {
    return e.gender ?? "";
  }, options: ni, placeholder: "בחירת מגדר", get required() {
    return e.required;
  }, get disabled() {
    return e.disabled;
  }, get invalid() {
    return e.invalid;
  }, get onChange() {
    return e.onChange;
  } });
}
var ri = $("<p class=fine-print>יש להזין פרטים בדויים בלבד."), ii = $("<p class=form-error role=alert>"), li = $('<svg viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=1.7 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path d="M14.7 6.7a4.6 4.6 0 1 1 2.6 7.7l-2 2h-2v2h-2v2H7v-3.5l6.3-6.3a4.6 4.6 0 0 1 1.4-3.9Z"></path><path d="M17.8 9.3h.01"stroke-width=3>'), ai = $('<button class="button button-ghost"type=button>ביטול'), si = $('<form class=form><label>שם<input name=name autocomplete=name minlength=2 maxlength=80 required></label><label>מספר טלפון לבדיקה<input name=phone class=ltr-input type=tel autocomplete=off maxlength=20 placeholder=0500000000 required></label><div class=button-row><button class="button button-primary">');
function An(e) {
  const [t, n] = G(""), [r, i] = G(false), [l, s] = G(e.gender ?? void 0), [u, h] = G(false);
  return (() => {
    var D = si(), m = D.firstChild, f = m.firstChild, y = f.nextSibling, A = m.nextSibling, F = A.firstChild, L = F.nextSibling, E = A.nextSibling, w = E.firstChild;
    return D.addEventListener("submit", async (a) => {
      if (a.preventDefault(), e.registration && !l()) {
        h(true), n("יש לבחור מגדר."), a.currentTarget.querySelector('[role="combobox"]')?.focus();
        return;
      }
      const C = new FormData(a.currentTarget);
      i(true), n("");
      try {
        await Z.saveProfile(String(C.get("name")), String(C.get("phone")), l()), e.onSaved?.();
      } catch (_) {
        n(ye(_, "הפרטים לא נשמרו."));
      } finally {
        i(false);
      }
    }), o(D, d(O, { get when() {
      return e.registration;
    }, get children() {
      return ri();
    } }), m), o(D, d(xn, { get gender() {
      return l();
    }, get required() {
      return e.registration;
    }, get disabled() {
      return r();
    }, get invalid() {
      return u();
    }, onChange: (a) => {
      s(a), u() && (h(false), n(""));
    } }), E), o(D, d(O, { get when() {
      return t();
    }, get children() {
      var a = ii();
      return o(a, t), a;
    } }), E), o(w, d(O, { get when() {
      return e.registration;
    }, get children() {
      return li();
    } }), null), o(w, (() => {
      var a = ae(() => !!r());
      return () => a() ? "שומר…" : e.registration ? "קבל מפתח וכנס לחדר" : "שמירת פרטים";
    })(), null), o(E, d(O, { get when() {
      return e.onCancel;
    }, get children() {
      var a = ai();
      return oe(a, "click", e.onCancel, true), a;
    } }), null), H((a) => {
      var C = !!e.registration, _ = r();
      return C !== a.e && w.classList.toggle("registration-submit", a.e = C), _ !== a.t && (w.disabled = a.t = _), a;
    }, { e: void 0, t: void 0 }), H(() => y.value = e.name), H(() => L.value = e.phone), D;
  })();
}
ie(["click"]);
var ui = $(`<main class="center-screen profile-screen"><section class="panel profile-panel"aria-labelledby=profile-title><h1 class="eyebrow registration-title"id=profile-title>הרשמה (צ'ק-אין)</h1><button class="text-button profile-exit">יציאה והחלפת חשבון`);
function oi() {
  return (() => {
    var e = ui(), t = e.firstChild, n = t.firstChild, r = n.nextSibling;
    return o(e, d(qe, { compact: true }), t), o(t, d(An, { registration: true, get name() {
      return U().me?.name || U().me?.prefill || "";
    }, get phone() {
      return U().me?.phone || "";
    } }), r), r.$$click = () => void Z.signOut().catch(Z.showError), e;
  })();
}
ie(["click"]);
const In = 45e3;
function ci(e = () => true) {
  const [t, n] = G(false);
  let r = true, i = 0;
  const l = (u) => {
    ++i, r && n(u);
  }, s = async () => {
    if (!e() || document.hidden) return;
    const u = ++i;
    try {
      const h = await ne("/requests/mine/updates");
      r && u === i && n(h.unseen);
    } catch {
    }
  };
  return Se(() => {
    e() ? me(() => void s()) : l(false);
  }), de(() => {
    const u = () => void s(), h = window.setInterval(u, In);
    document.addEventListener("visibilitychange", u), ce(() => {
      r = false, window.clearInterval(h), document.removeEventListener("visibilitychange", u);
    });
  }), { unseen: t, refresh: s, update: l };
}
var di = $("<p class=form-error role=alert>"), fi = $('<dialog class=gender-prompt dir=rtl><p class=eyebrow>כרטיס אורח</p><h2 tabindex=-1 autofocus>עדכון קטן בפרופיל</h2><p>ניתן להגדיר את המגדר לצורך שיפור החוויה.</p><form class=form><div class=button-row><button class="button button-primary">שמירה</button><button type=button class="button button-ghost">לא עכשיו');
function hi() {
  const [e, t] = G(false), [n, r] = G(""), [i, l] = G(), s = pe(), u = pe();
  let h;
  de(() => {
    const m = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    h.showModal(), ce(() => {
      h.open && h.close(), m?.isConnected && m.focus({ preventScroll: true });
    });
  });
  async function D(m) {
    if (!e()) {
      t(true), r("");
      try {
        await Z.saveGender(m);
      } catch (f) {
        r(ye(f, "העדכון לא נשמר. אפשר לנסות שוב."));
      } finally {
        t(false);
      }
    }
  }
  return (() => {
    var m = fi(), f = m.firstChild, y = f.nextSibling, A = y.nextSibling, F = A.nextSibling, L = F.firstChild, E = L.firstChild, w = E.nextSibling;
    m.addEventListener("cancel", (C) => {
      C.preventDefault(), D();
    });
    var a = h;
    return typeof a == "function" ? ue(a, m) : h = m, R(m, "aria-labelledby", s), R(m, "aria-describedby", u), R(y, "id", s), R(A, "id", u), F.addEventListener("submit", (C) => {
      C.preventDefault();
      const _ = i();
      _ && D(_);
    }), o(F, d(xn, { get gender() {
      return i();
    }, required: true, get disabled() {
      return e();
    }, onChange: l }), L), o(F, d(O, { get when() {
      return n();
    }, get children() {
      var C = di();
      return o(C, n), C;
    } }), L), w.$$click = () => void D(), H((C) => {
      var _ = e() || !i(), p = e();
      return _ !== C.e && (E.disabled = C.e = _), p !== C.t && (w.disabled = C.t = p), C;
    }, { e: void 0, t: void 0 }), m;
  })();
}
ie(["click"]);
function Tn(e) {
  return e.startsWith("/chapters/") ? `./${e.slice(10)}` : e.startsWith("/games/") ? `./${e.slice(1)}` : e;
}
var gi = $("<p class=form-error role=alert>"), pi = $('<dialog class=chapter-password-dialog aria-label="כניסה עם סיסמה"><h2></h2><p class=muted>הזינו את סיסמת הכניסה לפרק.</p><form class=form><label>סיסמת הפרק<input name=password type=password autocomplete=off maxlength=128 required autofocus></label><div class=button-row><button class="button button-primary"type=submit>כניסה לפרק</button><button class="button button-ghost"type=button>ביטול');
function mi(e) {
  const [t, n] = G(false), [r, i] = G("");
  let l;
  return de(() => l?.showModal()), (() => {
    var s = pi(), u = s.firstChild, h = u.nextSibling, D = h.nextSibling, m = D.firstChild, f = m.firstChild, y = f.nextSibling, A = m.nextSibling, F = A.firstChild, L = F.nextSibling;
    return s.addEventListener("cancel", (E) => {
      E.preventDefault(), t() || e.dismiss();
    }), ue((E) => {
      l = E;
    }, s), o(u, () => e.title), D.addEventListener("submit", async (E) => {
      E.preventDefault();
      const w = E.currentTarget, a = String(new FormData(w).get("password") ?? "");
      n(true), i("");
      try {
        await e.enter(a);
      } catch (C) {
        i(ye(C, "לא ניתן לפתוח את הפרק.")), w.reset();
      } finally {
        n(false);
      }
    }), o(D, d(O, { get when() {
      return r();
    }, get children() {
      var E = gi();
      return o(E, r), E;
    } }), A), oe(L, "click", e.dismiss, true), H((E) => {
      var w = t(), a = t(), C = t();
      return w !== E.e && (y.disabled = E.e = w), a !== E.t && (F.disabled = E.t = a), C !== E.a && (L.disabled = E.a = C), E;
    }, { e: void 0, t: void 0, a: void 0 }), s;
  })();
}
ie(["click"]);
var vi = $('<dialog class=chapter-password-dialog dir=rtl><h2>לא ניתן לפתוח את הפרק</h2><p class=muted></p><button class="button button-primary"type=button autofocus>הבנתי');
function bi(e) {
  const t = pe(), n = pe();
  let r;
  return de(() => {
    r.showModal(), ce(() => {
      r.open && r.close(), document.getElementById("story-title")?.focus({ preventScroll: true });
    });
  }), (() => {
    var i = vi(), l = i.firstChild, s = l.nextSibling, u = s.nextSibling;
    i.addEventListener("cancel", (D) => {
      D.preventDefault(), e.dismiss();
    });
    var h = r;
    return typeof h == "function" ? ue(h, i) : r = i, R(i, "aria-labelledby", t), R(i, "aria-describedby", n), R(l, "id", t), R(s, "id", n), o(s, () => e.message), oe(u, "click", e.dismiss, true), i;
  })();
}
ie(["click"]);
var Di = $('<span class="chapter-chain-engraving" aria-hidden="true">'), $i = $('<section class=story aria-labelledby=story-title><h1 class="eyebrow tab-heading"id=story-title tabindex=-1>הסיפור של המוטל</h1><div class=chapters>'), yi = $('<p class="panel muted">אין כרגע פרקים בסיפור.'), Ei = $("<img alt>"), Ci = $("<span class=chapter-index>פרק "), _i = $("<span class=chapter-caption><strong></strong><span>"), ki = $("<span class=wallet-unseen-dot aria-hidden=true>"), Si = $("<button class=chapter-card type=button>"), xi = $("<div class=chapter-tile>"), Ai = $('<article tabindex=-1 class="chapter-card chapter-locked">');
function Ii() { return Di(); }
function Ti() {
  const [e, t] = G(null), [n, r] = G(), [i, l] = G(), s = (D) => !!D.passwordRequired && !U().me?.banned, u = (D) => s(D) ? D.resumable ? "המשך משחק עם סיסמה" : "כניסה עם סיסמה" : D.open ? D.resumable ? "המשך משחק" : D.solved ? "פתור · אפשר לשחק שוב" : "פתוח למשחק" : D.kind === "motel-part-3" ? "נעול עד סיום חידת היער" : D.kind === "motel-forest" ? "נעול עד סיום חדר המדרגות" : "נעול";
  async function h(D, m) {
    t(D.id);
    try {
      await Z.openGame(D, m), D.unseen && U().game?.id === D.id && Z.readChapterAlert(D.id, "dot").catch(Z.showError);
    } finally {
      t(null);
    }
  }
  return Se(() => {
    const D = U().snapshot;
    if (!D) return;
    const m = new URL(location.href), f = m.searchParams.get("chapter");
    f !== null && (m.searchParams.delete("chapter"), history.replaceState(history.state, "", m), me(() => {
      const y = /^[a-zA-Z0-9_-]{1,128}$/.test(f) ? D.chapters.find((A) => A.id === f) : void 0;
      if (!y) {
        l("הפרק שבקישור לא נמצא או לא זמין כרגע.");
        return;
      }
      if (D.me.banned) {
        l("הגישה שלך לפרקים חסומה כרגע.");
        return;
      }
      if (s(y)) {
        r(y);
        return;
      }
      if (!y.open) {
        l(`כדי לפתוח את ״${y.title}״, צריך לסיים קודם את הפרקים שלפניו.`);
        return;
      }
      h(y).catch(async (A) => {
        try {
          await Z.refresh();
          const F = U().snapshot?.chapters.find((L) => L.id === f);
          F ? U().me?.banned ? l("הגישה שלך לפרקים חסומה כרגע.") : s(F) ? r(F) : F.open ? Z.showError(A) : l(`כדי לפתוח את ״${F.title}״, צריך לסיים קודם את הפרקים שלפניו.`) : l("הפרק שבקישור לא נמצא או לא זמין כרגע.");
        } catch {
          Z.showError(A);
        }
      });
    }));
  }), (() => {
    var D = $i(), m = D.firstChild, f = m.nextSibling;
    return o(f, d(we, { get each() {
      return U().snapshot?.chapters;
    }, get fallback() {
      return yi();
    }, children: (y, A) => {
      const F = () => [(() => {
        var L = Ei();
        return H(() => R(L, "src", Tn(y.image))), L;
      })(), (() => {
        var L = Ci();
        return L.firstChild, o(L, () => A() + 1, null), L;
      })(), d(O, { get when() {
        return !y.open;
      }, get children() {
        return d(Ii, {});
      } }), (() => {
        var L = _i(), E = L.firstChild, w = E.nextSibling;
        return o(E, () => y.title), o(w, () => u(y)), L;
      })()];
      return (() => {
        var L = xi();
        return o(L, d(O, { get when() {
          return ae(() => !!y.open)() && y.unseen;
        }, get children() {
          return ki();
        } }), null), o(L, d(O, { get when() {
          return y.open || s(y);
        }, get fallback() {
          return (() => {
            var E = Ai();
            return o(E, F), H(() => R(E, "aria-label", `${y.title}, נעול`)), E;
          })();
        }, get children() {
          var E = Si();
          return E.$$click = async () => {
            if (s(y)) {
              r(y);
              return;
            }
            try {
              await h(y);
            } catch (w) {
              Z.showError(w), await Z.refresh().catch(Z.showError);
            }
          }, o(E, F), H((w) => {
            var a = !!s(y), C = !!y.resumable, _ = `${y.title}, ${u(y)}${y.unseen ? ", פרק חדש זמין" : ""}`, p = e() !== null;
            return a !== w.e && E.classList.toggle("chapter-locked", w.e = a), C !== w.t && E.classList.toggle("chapter-resumable", w.t = C), _ !== w.a && R(E, "aria-label", w.a = _), p !== w.o && (E.disabled = w.o = p), w;
          }, { e: void 0, t: void 0, a: void 0, o: void 0 }), E;
        } }), null), H(() => R(L, "data-chapter-id", y.id)), L;
      })();
    } })), o(D, d(O, { get when() {
      return i();
    }, keyed: true, children: (y) => d(bi, { message: y, dismiss: () => l(void 0) }) }), null), o(D, d(O, { get when() {
      return n();
    }, keyed: true, children: (y) => d(mi, { get title() {
      return y.title;
    }, enter: (A) => h(y, A), dismiss: () => r(void 0) }) }), null), D;
  })();
}
ie(["click"]);
var Li = $('<section class=leaders aria-labelledby=leaders-title><h1 class="eyebrow tab-heading"id=leaders-title>טבלת אורחים</h1><div class="panel leader-panel"><div class=leader-head><span>מקום</span><span>אורח</span><span>נקודות</span><span aria-hidden=true></span></div><ol class=leader-list>'), qi = $("<li><span class=rank dir=ltr></span><span class=leader-name><strong></strong></span><span class=metric dir=ltr>"), Pi = $("<span class=leader-self-tag>");
function demoSitePresence(playerId,viewerId){return playerId===viewerId?true:null;}
const demoRowArrow='<svg class="demo-player-row-arrow" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="m11 4-5 5 5 5"/></svg>';
function demoStatusBadge(node,code,label){
  node.className=`demo-player-status demo-status-${code}`;
  const dot=document.createElement('span');dot.className='demo-status-dot';dot.setAttribute('aria-hidden','true');
  const text=document.createElement('span');text.textContent=label;
  node.replaceChildren(text,dot);
}
function demoPresenceCode(sitePresent){return sitePresent===true?'online':sitePresent===false?'offline':'unknown';}
const demoGuestPresenceLabel={online:'פעיל',offline:'לא מחובר',unknown:'לא ידוע'};
const demoAdminPresenceLabel={online:'פעיל',offline:'לא מחובר',blocked:'חסום',unknown:'לא ידוע'};
function demoPaintAdminPresence(node,player){
  const code=player.banned?'blocked':demoPresenceCode(player.sitePresent);
  demoStatusBadge(node,code,demoAdminPresenceLabel[code]);
}
function demoAdminPlayerSummary(player,pick){
  const row=document.createElement('li');row.className='demo-admin-player-summary';
  const button=document.createElement('button');button.type='button';button.innerHTML=`<strong></strong><span></span>${demoRowArrow}`;button.dataset.playerSummary=player.id;
  const [name,status]=button.children;
  demoPaintAdminPresence(status,player);
  name.textContent=player.name;button.addEventListener('click',()=>pick(player.id));
  row.append(button);return row;
}
function makeGuestTipController(root,cleanup){
  let open=null, timer=null;
  function hide(){if(timer!==null){window.clearTimeout(timer);timer=null;}if(!open)return;open.tip.hidden=true;open.control.removeAttribute('aria-describedby');open.control.setAttribute('aria-expanded','false');open.row.classList.remove('guest-tip-open');open=null;}
  function outside(event){if(open&&(!open.row.isConnected||!open.row.contains(event.target)))hide();}
  function escape(event){if(open&&event.key==='Escape'){event.preventDefault();hide();}}
  function place(row,control,tip,event){
    const rowBox=row.getBoundingClientRect(), controlBox=control.getBoundingClientRect();
    const viewport=window.visualViewport;
    const vw=viewport?.width??document.documentElement.clientWidth, vh=viewport?.height??window.innerHeight;
    const vx=viewport?.offsetLeft??0, vy=viewport?.offsetTop??0;
    const x=event.detail?event.clientX:controlBox.left+controlBox.width/2;
    const y=event.detail?event.clientY:controlBox.top;
    const gap=9, margin=8;
    const width=tip.offsetWidth,height=tip.offsetHeight;
    const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
    const left=clamp(x-width/2,vx+margin,vx+vw-width-margin);
    const above=y-height-gap;
    const top=clamp(above>=vy+margin?above:y+gap,vy+margin,vy+vh-height-margin);
    tip.style.left=`${left-rowBox.left-row.clientLeft}px`;
    tip.style.top=`${top-rowBox.top-row.clientTop}px`;
  }
  document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);
  cleanup(()=>{hide();document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);});
  return {
    wire(row,control,id){
      const tip=document.createElement('span');tip.className='guest-status-tip';tip.id='guest-tip-'+id;tip.setAttribute('role','tooltip');tip.hidden=true;
      const label=document.createElement('strong');label.className='guest-tip-label';
      tip.append(label);row.append(tip);
      control.setAttribute('aria-expanded','false');
      control.addEventListener('click',event=>{if(open?.row===row){hide();return;}hide();open={row,control,tip};tip.hidden=false;place(row,control,tip,event);control.setAttribute('aria-describedby',tip.id);control.setAttribute('aria-expanded','true');row.classList.add('guest-tip-open');timer=window.setTimeout(hide,4000);});
      return tip;
    },
    paint(row,code,label,tip=null){
      for(const state of ['online','offline','unknown'])row.classList.toggle('demo-status-'+state,code===state);
      if(tip)tip.querySelector('.guest-tip-label').textContent=label;
    }
  };
}

function Mi(){
  const head=()=>U().me?.role==='head'&&!U().me?.banned;
  const root=Li(),rows=root.querySelector('.leader-list'),tips=makeGuestTipController(root,ce);
  const template=$(`<li class="guest-status-row"><button class="leader-player-open" type="button"><span class="rank" dir="ltr"></span><span class="leader-name"><strong></strong></span><span class="metric" dir="ltr"></span><span aria-hidden="true"></span></button></li>`);
  function item(data,index){
    const row=template(),control=row.firstChild,[position,name,points,end]=control.children;
    const presence=demoPresenceCode(data.sitePresent),label=demoGuestPresenceLabel[presence];
    const isHead=head();
    o(position,()=>String(index()+1).padStart(2,'0'));o(name.firstChild,()=>data.name);o(points,()=>data.points.toLocaleString('he-IL'));
    control.setAttribute('aria-label',`${isHead?'פרטי שחקן':'סטטוס שחקן'}: ${data.name}, ${data.points.toLocaleString('he-IL')} נקודות, ${label}`);
    if(isHead){
      control.setAttribute('data-guest-target',data.id);end.innerHTML=demoRowArrow;
      control.addEventListener('click',()=>{if(head())Z.openAdminPlayer(data.id);});
      tips.paint(row,presence,label);
    }else{
      control.setAttribute('data-guest-status',data.id);
      const self=()=>data.id===U().me?.id;
      H(()=>R(row,'aria-current',self()?'true':undefined));
      o(name,d(O,{get when(){return self()&&(U().me?.gender==='male'?'אתה':U().me?.gender==='female'?'את':null);},children:tag=>{const badge=Pi();o(badge,tag);return badge;}}));
      tips.paint(row,presence,label,tips.wire(row,control,data.id));
    }
    return row;
  }
  o(rows,d(we,{get each(){return U().snapshot?.leaders;},children:item}));return root;
}
var Oi = $('<button class="wallet-key demo-coin-pile" type=button aria-label="איסוף המטבעות החדשים"><img alt>'), Fi = $("<p class=wallet-deduction> <bdi></bdi> "), Bi = $("<p class=wallet-congrats>כל הכבוד! זכית ב־<bdi></bdi> "), Ri = $("<span class=wallet-sr-only role=status>לא ניתן לעדכן את הארנק כרגע."), Ni = $('<dialog class=wallet-dialog aria-label="הארנק האישי"><div class=wallet-dialog-body><button class=wallet-close type=button aria-label="סגירת הארנק"><svg viewBox="0 0 24 24"fill=none aria-hidden=true><path d="m6 6 12 12M18 6 6 18"></path></svg></button><div class=wallet-art><img class="wallet-bag wallet-bag-closed"alt="איור תיק הארנק של המוטל"><img class="wallet-bag wallet-bag-open"alt></div><div class=wallet-coin-row dir=ltr><img alt><span></span></div><div class=wallet-reward-live role=status></div><audio preload=auto aria-hidden=true>');
const Ve = (e) => `./${e}`;
function jt(e) {
  let t, n, r, i = false, l = true, s, u = 0;
  const [h, D] = G(false), [m, f] = G(null), [y, A] = G("rest"), [F, L] = G(null), [E, w] = G(false), [animatingAmount,setAnimatingAmount]=G(0), a = () => kn().toLocaleString("he-IL"), C = () => U().snapshot?.walletCelebration, _ = () => (F() ?? 0).toLocaleString("he-IL");
  async function p() {
    if (!(!l || i || y() !== "rest" || document.hidden)) {
      i = true;
      try {
        await Z.refresh(), w(false);
      } catch {
        l && w(true);
      } finally {
        i = false;
      }
    }
  }
  de(() => {
    t.showModal(), D(true), r.focus(), p();
    const P = window.setInterval(p, 5e3);
    window.addEventListener("storage", p);
    const M = () => n.pause(), q = () => {
      document.hidden ? M() : p();
    };
    document.addEventListener("visibilitychange", q), window.addEventListener("pagehide", M), ce(() => {
      l = false, window.clearInterval(P), window.clearTimeout(s), window.cancelAnimationFrame(u), window.removeEventListener("storage", p), document.removeEventListener("visibilitychange", q), window.removeEventListener("pagehide", M), n.pause();
    });
  }), Se(() => {
    const P = U().snapshot?.walletDeduction;
    !h() || !P || m() !== null || (f(P.amount), u = window.requestAnimationFrame(() => {
      u = window.requestAnimationFrame(async () => {
        if (!(!l || !t.open)) try {
          const { walletDeduction: M } = await ne("/player/wallet-deduction-notice", { ids: P.ids });
          l && Z.readWalletDeduction(M);
        } catch {
          l && w(true);
        }
      });
    }));
  });
  const N = (P, M) => {
    s = window.setTimeout(M, P);
  };
  async function j(P) {
    if (!(!l || !t.open)) {
      A("credited"), r.focus();
      try {
        const M = await ne("/player/wallet-celebration", { ids: P.ids });
        l && M.acknowledged && Jn(() => {
          Z.revealWalletBalance(M.walletDisplayed, M.walletCelebration ?? null), L(M.amount ?? P.amount);
        }), await Z.refresh(), l && !M.acknowledged && A("rest");
      } catch {
        l && (w(true), F() || A("rest"));
      }
    }
  }
  function B() {
    const P = C();
    if (!(!P || y() !== "rest")) {
      setAnimatingAmount(P.amount);
      if (n.currentTime = 0, !document.hidden && !e.muted && n.play().catch(() => {
      }), A("unzip"), matchMedia("(prefers-reduced-motion: reduce)").matches) {
        j(P);
        return;
      }
      N(270, () => {
        A("drop"), N(590, () => void j(P));
      });
    }
  }
  return (() => {
    var P = Ni(), M = P.firstChild, q = M.firstChild, W = q.nextSibling, V = W.firstChild, X = V.nextSibling, k = W.nextSibling, v = k.firstChild, b = v.nextSibling, S = k.nextSibling, c = S.nextSibling;
    P.$$click = (I) => {
      I.target === t && t.close();
    }, oe(P, "close", e.onClose);
    var g = t;
    typeof g == "function" ? ue(g, P) : t = P, q.$$click = () => t.close();
    var x = r;
    typeof x == "function" ? ue(x, q) : r = q, o(W, d(O, { get when() {
      return ae(() => !!(C() || y() !== "rest"))() && y() !== "credited";
    }, get children() {
      var I = Oi(), z = I.firstChild;
      return I.$$click = B, H((K) => {
        var J = y() !== "rest", Y = Ve(`demo-coins-${demoPile((J ? animatingAmount() : C()?.amount) ?? 0) || 3}.svg`);
        return J !== K.e && (I.disabled = K.e = J), Y !== K.t && R(z, "src", K.t = Y), K;
      }, { e: void 0, t: void 0 }), I;
    } }), null), o(b, a), o(S, d(O, { get when() {
      return m() !== null;
    }, get children() {
      var I = Fi(), z = I.firstChild, K = z.nextSibling;
      return K.nextSibling, o(I, () => m() === 1 ? "ירד לך" : "ירדו לך", z), o(K, () => m()?.toLocaleString("he-IL")), o(I, () => m() === 1 ? "מטבע" : "מטבעות", null), I;
    } }), null), o(S, d(O, { get when() {
      return F();
    }, get children() {
      var I = Bi(), z = I.firstChild, K = z.nextSibling;
      return K.nextSibling, o(K, _), o(I, () => F() === 1 ? "מטבע" : "מטבעות", null), I;
    } }), null);
    var T = n;
    return typeof T == "function" ? ue(T, c) : n = c, o(M, d(O, { get when() {
      return E();
    }, get children() {
      return Ri();
    } }), null), H((I) => {
      var z = y(), K = !!C(), J = Ve("bag-closed.webp"), Y = Ve("bag-open.webp"), te = Ve("motel-coin.png"), ee = a().length > 9, ve = `יתרת מטבעות ${a()}`, ge = Ve("key-collect.mp3");
      return z !== I.e && R(W, "data-phase", I.e = z), K !== I.t && W.classList.toggle("wallet-has-key", I.t = K), J !== I.a && R(V, "src", I.a = J), Y !== I.o && R(X, "src", I.o = Y), te !== I.i && R(v, "src", I.i = te), ee !== I.n && b.classList.toggle("wallet-balance-long", I.n = ee), ve !== I.s && R(b, "aria-label", I.s = ve), ge !== I.h && R(c, "src", I.h = ge), I;
    }, { e: void 0, t: void 0, a: void 0, o: void 0, i: void 0, n: void 0, s: void 0, h: void 0 }), P;
  })();
}
ie(["click"]);
var ji = $("<span class=wallet-unseen-dot aria-hidden=true>"), Gi = $('<section class=personal aria-labelledby=personal-title><h1 class="eyebrow tab-heading"id=personal-title>הפרופיל שלי</h1><div class="panel personal-panel"><h2></h2><dl class=stats><div class=wallet-stat><dt>ארנק אישי</dt><dd><button type=button class=wallet-launch aria-haspopup=dialog><span dir=ltr></span><svg viewBox="0 0 24 24"fill=none aria-hidden=true><path d="m14 6-6 6 6 6"></path></svg></button></dd></div><div><dt>פרקים פתורים</dt><dd> מתוך </dd></div><div class=email-stat><dt>מייל</dt><dd dir=ltr></dd></div></dl><div class=current-chapter><span>פרק נוכחי</span><strong></strong></div></div><button class="button button-ghost sign-out">יציאה מהחשבון'), Vi = $("<button class=button>עדכון פרטים");
function Ui() {
  const [e, t] = G(false), [n, r] = G(false), [i, l] = G(false), s = () => U().me, u = () => kn().toLocaleString("he-IL"), h = () => !!U().snapshot?.walletCelebration, D = () => !!U().snapshot?.walletDeduction, m = () => h() || D();
  return de(() => {
    const f = () => {
      !n() && !document.hidden && Z.refresh().catch(() => {
      });
    }, y = (A) => {
      A.key === We && f();
    };
    document.addEventListener("visibilitychange", f), window.addEventListener("storage", y), ce(() => {
      document.removeEventListener("visibilitychange", f), window.removeEventListener("storage", y);
    });
  }), (() => {
    var f = Gi(), y = f.firstChild, A = y.nextSibling, F = A.firstChild, L = F.nextSibling, E = L.firstChild, w = E.firstChild;
    const rankBox=demoRankNode(); A.insertBefore(rankBox,L); demoAnimateRank(rankBox,s);
    w.firstChild;
    var a = w.nextSibling, C = a.firstChild, _ = C.firstChild, p = E.nextSibling, N = p.firstChild, j = N.nextSibling, B = j.firstChild, P = p.nextSibling, M = P.firstChild, q = M.nextSibling, W = L.nextSibling, V = W.firstChild, X = V.nextSibling, k = A.nextSibling;
    return o(F, () => s().name), o(w, d(O, { get when() {
      return m();
    }, get children() {
      return ji();
    } }), null), C.$$click = () => r(true), o(_, u), o(j, () => s().solvedCount, B), o(j, () => U().snapshot?.chapters.length ?? 0, null), o(q, () => s().email), o(X, () => s().currentChapter ?? "כל הפרקים פתורים"), o(A, d(O, { get when() {
      return e();
    }, get fallback() {
      return (() => {
        var v = Vi();
        return v.$$click = () => t(true), v;
      })();
    }, get children() {
      return d(An, { get name() {
        return s().name;
      }, get phone() {
        return s().phone;
      }, get gender() {
        return s().gender;
      }, onSaved: () => {
        t(false), Z.notice("הפרטים נשמרו.");
      }, onCancel: () => t(false) });
    } }), null), o(f, d(O, { get when() {
      return n();
    }, get children() {
      return d(jt, { onClose: () => r(false) });
    } }), k), k.$$click = async () => {
      l(true);
      try {
        await Z.signOut();
      } catch (v) {
        Z.showError(v);
      } finally {
        l(false);
      }
    }, H((v) => {
      var b = `פתיחת הארנק האישי, יתרה ${u()}${D() ? ", עדכון חדש בארנק" : h() ? ", מטבעות חדשים" : ""}`, S = i();
      return b !== v.e && R(C, "aria-label", v.e = b), S !== v.t && (k.disabled = v.t = S), v;
    }, { e: void 0, t: void 0 }), f;
  })();
}
ie(["click"]);
const Ln = [{ value: "manager", label: "בקשת הרשאה" }, { value: "unban", label: "הורדת חסימה" }, { value: "suggestion", label: "הצעות" }, { value: "bug", label: "דיווח על תקלה" }], qn = (e) => Ln.find((t) => t.value === e)?.label ?? "פנייה להנהלה", Le = (e) => e === "suggestion" || e === "bug";
var Wi = $("<label class=chapter-policy-toggle><span class=chapter-policy-caption><strong></strong><small></small></span><input type=checkbox role=switch>"), Hi = $("<label>נקודות בסיום ראשון<input class=ltr-input type=number name=rewardPoints min=1 max=1000000000 step=1 required><small>התגמול חל על פתרון ראשון בדמו."), Ki = $("<small>הפרק נפתח אחרי פתרון הפרק הקודם במסלול."), Zi = $("<label><input class=ltr-input type=password name=password autocomplete=new-password maxlength=128><small>"), zi = $("<div class=chapter-policy-options><p class=fine-print>הגדרות הניקוד כאן משפיעות על משחקי הדמו בלבד.");
function Ji(e) {
  return (() => {
    var t = Wi(), n = t.firstChild, r = n.firstChild, i = r.nextSibling, l = n.nextSibling;
    return o(r, () => e.label), o(i, () => e.children), l.addEventListener("change", (s) => e.onChange(s.currentTarget.checked)), H((s) => {
      var u = e.name, h = e.disabled;
      return u !== s.e && R(l, "name", s.e = u), h !== s.t && (l.disabled = s.t = h), s;
    }, { e: void 0, t: void 0 }), H(() => l.checked = e.checked), t;
  })();
}
function Qi(e) {
  const [t, n] = G(e.initial.rewardPoints > 0), [r, i] = G(e.initial.rewardPoints > 0 ? String(e.initial.rewardPoints) : ""), [l, s] = G(e.initial.passwordRequired ? "password" : e.initial.alwaysOpen ? "open" : "locked"), u = [{ value: "open", label: "פתוח" }, { value: "locked", label: "נעול" }, { value: "password", label: "סיסמה" }];
  return (() => {
    var h = zi(), D = h.firstChild;
    o(h,d(Ji,{name:'rewardEnabled',label:'ניקוד',get checked(){return t()},get disabled(){return e.busy},onChange:n,get children(){return t()?'עם ניקוד':'ללא ניקוד'}}),D);
    o(h,d(O,{get when(){return t()},get children(){
      const label=Hi(),field=label.querySelector('input');
      field.addEventListener('input',event=>i(event.currentTarget.value));
      H(()=>field.disabled=e.busy);H(()=>field.value=r());return label;
    }}),D);
    if(e.initial.id==='motel-part-3'){
      const diamondFields=demoRewardFields(e.initial,()=>e.busy);h.insertBefore(diamondFields,D);
      H(()=>diamondFields.disabled=e.busy);
    }
    return o(h, d(ft, { label: "פתיחת פרק", name: "chapterAccess", get value() {
      return l();
    }, options: u, get disabled() {
      return e.busy;
    }, onChange: s }), null), o(h, d(O, { get when() {
      return l() === "locked";
    }, get children() {
      const note=Ki();
      if(e.initial.prerequisiteTitle) note.textContent=`הפרק נפתח אחרי פתרון ${e.initial.prerequisiteTitle}.`;
      if(e.initial.id==="space-stairwell") note.textContent="לפרק הראשון אין פרק קודם שצריך לסיים.";
      return note;
    } }), null), o(h, d(O, { get when() {
      return l() === "password";
    }, get children() {
      var m = Zi(), f = m.firstChild, y = f.nextSibling;
      return o(m, () => e.initial.passwordRequired ? "סיסמה חדשה (רשות)" : "סיסמת כניסה", f), o(y, () => e.initial.passwordRequired ? "השארת השדה ריק תשמור את הסיסמה הקיימת." : "הסיסמה פותחת את הפרק הזה בלי לסיים פרק קודם. השתמשו בסיסמת דוגמה בלבד."), H((A) => {
        var F = !e.initial.passwordRequired, L = e.busy;
        return F !== A.e && (f.required = A.e = F), L !== A.t && (f.disabled = A.t = L), A;
      }, { e: void 0, t: void 0 }), m;
    } }), null), h;
  })();
}
ie(["input"]);
var Xi = $('<svg><path stroke=var(--eye-backdrop,#1a1616) stroke-width=4.5 d="m4 4 16 16"></svg>', false, true, false), Yi = $('<svg><path d="m4 4 16 16"></svg>', false, true, false), el = $('<svg viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z"></path><circle cx=12 cy=12 r=2.4>'), tl = $("<p class=form-error role=alert>"), nl = $('<dialog class="chapter-exit-dialog catalog-confirm"dir=rtl><div class=chapter-exit-inner><span class=catalog-dialog-icon></span><h2> ״<!>״?</h2><p></p><div class=chapter-exit-buttons><button type=button class=button autofocus>ביטול</button><button type=button class="button button-primary">'), rl = $("<ul class=catalog-list>"), il = $("<section class=catalog-panel><div class=catalog-heading><div><h2>רשימת פרקים</h2><p>הפרקים לפי הסדר שלהם בסיפור</p></div><span class=catalog-count> <!> בסיפור"), ll = $('<p class="catalog-empty muted">אין כרגע פרקים ברשימה.'), al = $("<img alt>"), sl = $("<div class=catalog-menu role=group><button type=button>עריכה</button><button type=button>שינוי הגדרות</button><button type=button>"), ul = $("<label>החלפת תמונה<span class=file-picker><input type=file name=cover accept=image/png,image/jpeg,image/webp><span class=file-picker-button aria-hidden=true>בחירת תמונה</span><bdi class=file-name aria-hidden=true></bdi></span><small>PNG, JPG או WebP, עד 750 ק״ב."), ol = $('<form class="form catalog-editor"aria-label="פרטי פרק"><label>שם הפרק<input name=title maxlength=160 required></label><div class=button-row><button type=submit class="button button-primary">שמירת פרטים</button><button type=button class="button button-ghost">ביטול'), cl = $('<form class="form catalog-editor"aria-label="הגדרות פרק"><div class=button-row><button type=submit class="button button-primary">שמירת הגדרות</button><button type=button class="button button-ghost">ביטול'), dl = $('<li class=catalog-row><div class=catalog-cover></div><div class=catalog-meta><span class=catalog-label></span><h3></h3><p class=catalog-policy></p></div><div class=catalog-menu-box><button type=button class=catalog-action><svg viewBox="0 0 20 20"aria-hidden=true fill=currentColor><circle cx=10 cy=4 r=1.55></circle><circle cx=10 cy=10 r=1.55></circle><circle cx=10 cy=16 r=1.55>');
function Lt(e) {
  return (() => {
    var t = el(), n = t.firstChild;
    return n.nextSibling, o(t, d(O, { get when() {
      return e.hidden;
    }, get children() {
      return [Xi(), Yi()];
    } }), null), t;
  })();
}
function fl(e) {
  const t = pe(), n = pe();
  let r;
  return de(() => {
    const i = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    r.showModal(), ce(() => {
      r.open && r.close(), i?.isConnected && i.focus({ preventScroll: true });
    });
  }), (() => {
    var i = nl(), l = i.firstChild, s = l.firstChild, u = s.nextSibling, h = u.firstChild, D = h.nextSibling;
    D.nextSibling;
    var m = u.nextSibling, f = m.nextSibling, y = f.firstChild, A = y.nextSibling;
    i.addEventListener("cancel", (L) => {
      L.preventDefault(), e.busy || e.cancel();
    });
    var F = r;
    return typeof F == "function" ? ue(F, i) : r = i, R(i, "aria-labelledby", t), R(i, "aria-describedby", n), o(s, d(Lt, { get hidden() {
      return !e.chapter.removed;
    } })), R(u, "id", t), o(u, () => e.chapter.removed ? "להחזיר את" : "להסיר את", h), o(u, () => e.chapter.title, D), R(m, "id", n), o(m, () => e.chapter.removed ? "הפרק יחזור למקום המקורי שלו בסיפור." : "הפרק יוסתר מהסיפור ויישאר ברשימת הניהול. השלמות ומטבעות יישמרו, ואפשר להחזיר את הפרק בהמשך."), o(l, d(O, { get when() {
      return e.error;
    }, get children() {
      var L = tl();
      return o(L, () => e.error), L;
    } }), f), oe(y, "click", e.cancel, true), A.$$click = () => e.confirm?.(), o(A, (() => {
      var L = ae(() => !!e.error);
      return () => L() ? "לנסות שוב" : e.chapter.removed ? "החזרה לסיפור" : "הסרה מהסיפור";
    })()), H((L) => {
      var E = e.busy, w = e.busy || !e.confirm;
      return E !== L.e && (y.disabled = L.e = E), w !== L.t && (A.disabled = L.t = w), L;
    }, { e: void 0, t: void 0 }), i;
  })();
}
function hl(e) {
  const t = pe(), [n, r] = G(), [i, l] = G(), [s, u] = G(), [h, D] = G("");
  let m;
  function f(a) {
    return [...m.querySelectorAll("[data-catalog-toggle]")].find((C) => C.dataset.catalogToggle === a);
  }
  function y(a = false) {
    const C = i();
    l(void 0), a && C && f(C)?.focus({ preventScroll: true });
  }
  function A() {
    const a = s()?.id;
    u(void 0), D(""), a && queueMicrotask(() => f(a)?.focus({ preventScroll: true }));
  }
  function F(a, C) {
    y(), D(""), u({ id: a, type: C }), queueMicrotask(() => m.querySelector(".catalog-editor input:not([type=hidden]), .catalog-editor [role=combobox]")?.focus());
  }
  de(() => {
    const a = (_) => {
      _.target instanceof Element && !_.target.closest(".catalog-menu-box") && y();
    }, C = (_) => {
      _.key === "Escape" && i() && (_.preventDefault(), y(true));
    };
    document.addEventListener("pointerdown", a), document.addEventListener("keydown", C), ce(() => {
      document.removeEventListener("pointerdown", a), document.removeEventListener("keydown", C);
    });
  });
  function L(a) {
    const C = a.passwordRequired ? "פתיחה עם סיסמה" : a.alwaysOpen ? "פתוח למשחק" : a.prerequisiteTitle ? `נפתח אחרי ${a.prerequisiteTitle}` : a.id === "space-stairwell" ? "פרק ראשון · ללא תנאי פתיחה" : "נפתח אחרי הפרק הקודם", _ = (demoDescribeReward(demoFinishReward(a)) || "ללא תגמול בסיום") + (a.id === "motel-part-3" ? " · תגמולים על יהלומים" : "");
    return `${C} · ${_}`;
  }
  const E = () => e.chapters.filter((a) => !a.removed).length, w = (a) => 1 + e.chapters.slice(0, a).filter((C) => !C.removed).length;
  return (() => {
    var a = il(), C = a.firstChild, _ = C.firstChild, p = _.firstChild, N = _.nextSibling, j = N.firstChild, B = j.nextSibling;
    B.nextSibling;
    var P = m;
    return typeof P == "function" ? ue(P, a) : m = a, R(a, "aria-labelledby", t), R(p, "id", t), o(N, E, j), o(N, () => E() === 1 ? "מוצג" : "מוצגים", B), o(a, d(O, { get when() {
      return e.chapters.length;
    }, get fallback() {
      return ll();
    }, get children() {
      var M = rl();
      return o(M, d(we, { get each() {
        return e.chapters;
      }, children: (q, W) => (() => {
        var V = dl(), X = V.firstChild, k = X.nextSibling, v = k.firstChild, b = v.nextSibling, S = b.nextSibling, c = k.nextSibling, g = c.firstChild;
        return o(X, d(O, { get when() {
          return q.image;
        }, get children() {
          var x = al();
          return H(() => R(x, "src", Tn(q.image))), x;
        } })), o(v, d(O, { get when() {
          return q.removed;
        }, get fallback() {
          return `פרק ${w(W())}`;
        }, get children() {
          return [d(Lt, { hidden: true }), " הוסר"];
        } })), o(b, () => q.title), o(S, () => L(q)), g.$$click = () => {
          i() === q.id ? y() : l(q.id);
        }, o(c, d(O, { get when() {
          return i() === q.id;
        }, get children() {
          var x = sl(), T = x.firstChild, I = T.nextSibling, z = I.nextSibling;
          return T.$$click = () => F(q.id, "details"), I.$$click = () => F(q.id, "settings"), z.$$click = () => {
            y(true), u(void 0), e.clearVisibilityError(), r(q);
          }, o(z, d(Lt, { get hidden() {
            return !q.removed;
          } }), null), o(z, () => q.removed ? "החזרה" : "הסרה", null), H((K) => {
            var J = `פעולות: ${q.title}`, Y = !q.removed;
            return J !== K.e && R(x, "aria-label", K.e = J), Y !== K.t && z.classList.toggle("catalog-danger", K.t = Y), K;
          }, { e: void 0, t: void 0 }), x;
        } }), null), o(V, d(O, { get when() {
          return ae(() => s()?.id === q.id)() && s()?.type === "details";
        }, get children() {
          var x = ol(), T = x.firstChild, I = T.firstChild, z = I.nextSibling, K = T.nextSibling, J = K.firstChild, Y = J.nextSibling;
          return x.addEventListener("submit", async (te) => {
            te.preventDefault(), await e.saveDetails(q, new FormData(te.currentTarget)) && A();
          }), o(x, d(O, { get when() {
            return e.coverAvailable;
          }, get children() {
            var te = ul(), ee = te.firstChild, ve = ee.nextSibling, ge = ve.firstChild, Pe = ge.nextSibling, Me = Pe.nextSibling;
            return ge.addEventListener("change", (ht) => D(ht.currentTarget.files?.[0]?.name ?? "")), o(Me, () => h() || "התמונה הקיימת תישמר"), H(() => ge.disabled = e.busy), te;
          } }), K), Y.$$click = A, H((te) => {
            var ee = e.busy, ve = e.busy, ge = e.busy;
            return ee !== te.e && (z.disabled = te.e = ee), ve !== te.t && (J.disabled = te.t = ve), ge !== te.a && (Y.disabled = te.a = ge), te;
          }, { e: void 0, t: void 0, a: void 0 }), H(() => z.value = q.title), x;
        } }), null), o(V, d(O, { get when() {
          return ae(() => s()?.id === q.id)() && s()?.type === "settings";
        }, get children() {
          var x = cl(), T = x.firstChild, I = T.firstChild, z = I.nextSibling;
          return x.addEventListener("submit", async (K) => {
            K.preventDefault(), await e.saveSettings(q, new FormData(K.currentTarget)) && A();
          }), o(x, d(Qi, { get initial() {
            return { id:q.id, rewardCoins:q.rewardCoins, rewardPoints:q.rewardPoints, diamondRewards:q.diamondRewards, prerequisiteTitle:q.prerequisiteTitle, alwaysOpen:!!q.alwaysOpen, passwordRequired:!!q.passwordRequired };
          }, get busy() {
            return e.busy;
          } }), T), z.$$click = A, H((K) => {
            var J = e.busy, Y = e.busy;
            return J !== K.e && (I.disabled = K.e = J), Y !== K.t && (z.disabled = K.t = Y), K;
          }, { e: void 0, t: void 0 }), x;
        } }), null), H((x) => {
          var T = !!q.removed, I = `פעולות לפרק ${q.title}`, z = i() === q.id, K = q.id, J = e.busy;
          return T !== x.e && V.classList.toggle("catalog-removed", x.e = T), I !== x.t && R(g, "aria-label", x.t = I), z !== x.a && R(g, "aria-expanded", x.a = z), K !== x.o && R(g, "data-catalog-toggle", x.o = K), J !== x.i && (g.disabled = x.i = J), x;
        }, { e: void 0, t: void 0, a: void 0, o: void 0, i: void 0 }), V;
      })() })), M;
    } }), null), o(a, d(O, { get when() {
      return n();
    }, keyed: true, children: (M) => d(fl, { chapter: M, get busy() {
      return e.busy;
    }, get error() {
      return e.visibilityError;
    }, cancel: () => r(void 0), confirm: async () => {
      await e.setRemoved(M, !M.removed) && r(void 0);
    } }) }), null), a;
  })();
}
ie(["click"]);
var gl = $('<dialog class=chapter-exit-dialog dir=rtl><div class=chapter-exit-inner><h2>לחסום את <!>?</h2><p>השחקן לא יוכל לשחק או להשתמש במטבעות, ויוכל לבקש הסרת חסימה מהקישור בתחתית.</p><div class=chapter-exit-buttons><button type=button class=button autofocus>ביטול</button><button type=button class="button button-primary">אישור חסימה'), ml = $("<span class=flag>טרם הושלמה הרשמה"), vl = $("<button type=button class=button>ניהול יתרות"), bl = $("<div class=button-row><button type=button class=button>חסימת שחקן"), Dl = $('<article class="panel player-record"><div class=row-spread><h3></h3></div><dl class=record-data><div><dt>טלפון</dt><dd dir=ltr></dd></div><div><dt>מייל</dt><dd dir=ltr></dd></div><div><dt>מטבעות</dt><dd></dd></div><div><dt>פרק נוכחי</dt><dd></dd></div><div><dt>פרקים פתורים</dt><dd> מתוך '), wl = $('<nav class=subtabs aria-label="ניווט הנהלה">'), $l = $("<p class=form-error role=alert>"), yl = $('<div class="panel inset"><p role=alert></p><button class=button>טעינה מחדש'), El = $('<div class="panel inset"><h2>ניהול ארנקים</h2><form class=form></form><p class=fine-print>אפשר להוסיף או להפחית מטבעות ידנית. משחקים ויהלומים נותנים נקודות בלבד.'), Cl = $('<div class=catalog-stack><div class="panel inset"><h2>הוספת פרק</h2><p class=muted>העלאת חבילות פרטיות ואימות בשרת זמינים רק בבטא. בדמו אפשר להוסיף קישור לפרק מדומה.</p><form class=form><label>כותרת הפרק<input name=title maxlength=80 required></label><label>קישור לפרק<input name=url class=ltr-input type=url required></label><button type=submit class="button button-primary">שמירת קישור לדמו'), _l = $("<h2>שחקנים"), kl = $("<div class=records>"), Sl = $('<nav aria-label="חלוקת הבקשות"class=request-folders>'), xl = $("<section class=request-folder aria-labelledby=request-folder-title><h2 id=request-folder-title class=wallet-sr-only></h2><div class=records>"), Al = $('<section class=manage aria-labelledby=manage-title><h1 class="eyebrow tab-heading"id=manage-title>מאחורי הקלעים'), Il = $('<div class="panel inset"><h2>הרשאות מנהל רגיל</h2><p class=muted>ההרשאות עדיין לא נקבעו. פעולות הניהול זמינות כרגע רק למנהלים ראשיים.'), Tl = $("<b class=request-count>"), Ll = $('<button class="button button-small">'), ql = $("<p role=status>טוען נתוני ניהול…"), Pl = $("<dl class=stats><div><dt>יתרה נוכחית</dt><dd></dd></div><div><dt>יתרה קודמת</dt><dd>"), Ml = $("<label>סכום לשינוי<input class=ltr-input type=number name=amount min=1 max=10000 step=1 placeholder=0 required>"), Ol = $('<div class=button-row><button class="button button-primary" value=add>הוספה לארנק</button><button class=button value=subtract>הפחתה מהארנק'), Fl = $("<button type=button class=request-folder-tab>"), Bl = $('<p class="panel inset muted">'), Rl = $("<p class=request-note dir=auto>"), Nl = $("<p class=request-outcome><strong>"), jl = $('<article class="panel player-record"><div class=row-spread><span class=eyebrow></span><time class=fine-print></time></div><h3>'), Gl = $('<button type=button class="button decision-btn" data-decision=approve><span class=decision-mark aria-hidden=true>✓</span>אישור הבקשה'), Vl = $('<button type=button class="button decision-btn" data-decision=reject><span class=decision-mark aria-hidden=true>✓</span>דחיית הבקשה'), Ul = $('<div class="request-actions decision-row"><button type=button class="button">תשובה לשחקן</button><button type=button class=button style="display:none">'), Wl = $("<time>");
const Hl = [{ id: "players", label: "שחקנים" }, { id: "chapters", label: "פרקים" }, { id: "requests", label: "בקשות" }], on = [{ id: "pending", label: "בקשות ממתינות", empty: "אין בקשות שממתינות לטיפול." }, { id: "answered", label: "בקשות שנענו", empty: "אין בקשות שנענו." }, { id: "later", label: "לטיפול בהמשך", empty: "אין בקשות שסומנו לטיפול בהמשך." }], Ue = (e) => e.status ?? "pending", URead = (e) => (e.status ?? "pending") === "read" ? "pending" : e.status ?? "pending", Kl = (e) => e.decision === "reject" ? "נדחתה" : e.decision === "approve" && !Le(e.type) ? "אושרה" : e.repliedAt ? "נענתה" : "סומנה כנענתה", cn = (e) => e.role === "player" && !e.banned && e.profileComplete === true, St = (e) => e.toLocaleString("he-IL"), dn = (e) => new Intl.DateTimeFormat("he-IL", { dateStyle: "short" }).format(new Date(e));
function Zl(e) {
  const t = pe();
  let n;
  return de(() => {
    const r = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    n.showModal(), ce(() => {
      n.open && n.close(), r?.isConnected && r.focus({ preventScroll: true });
    });
  }), (() => {
    var r = gl(), i = r.firstChild, l = i.firstChild, s = l.firstChild, u = s.nextSibling;
    u.nextSibling;
    var h = l.nextSibling, D = h.nextSibling, m = D.firstChild, f = m.nextSibling;
    r.addEventListener("cancel", (A) => {
      A.preventDefault(), e.busy || e.cancel();
    });
    var y = n;
    return typeof y == "function" ? ue(y, r) : n = r, R(r, "aria-labelledby", t), R(l, "id", t), o(l, () => e.name, u), oe(m, "click", e.cancel, true), oe(f, "click", e.confirm, true), H((A) => {
      var F = e.busy, L = e.busy;
      return F !== A.e && (m.disabled = A.e = F), L !== A.t && (f.disabled = A.t = L), A;
    }, { e: void 0, t: void 0 }), r;
  })();
}
function demoPlayerBalanceDialog(props) {
  const id=pe();
  const dialog=document.createElement('dialog');
  dialog.className='chapter-exit-dialog demo-player-balances';
  dialog.dir='rtl';
  dialog.setAttribute('aria-labelledby',id);
  dialog.innerHTML=`<div class="balance-sheet">
    <header class="balance-heading"><div><p class="eyebrow">ניהול יתרות</p><h2></h2></div><button type="button" class="balance-close" aria-label="סגירת ניהול יתרות" autofocus><span aria-hidden="true">×</span></button></header>
    <dl class="balance-stats"><div><dt>מטבעות</dt><dd data-balance="coins"></dd><small data-previous></small></div><div><dt>נקודות</dt><dd data-balance="points"></dd></div></dl>
    <p class="form-error balance-error" role="alert" hidden></p>
    <form class="balance-form" aria-label="עדכון מטבעות" data-currency="coins"><label>כמות מטבעות<input name="amount" type="number" inputmode="numeric" step="1" min="1" max="1000000000" required dir="ltr" placeholder="0"></label><div class="balance-actions"><button type="submit" class="button button-primary" value="add">הוספת מטבעות</button><button type="submit" class="button button-ghost" value="subtract">הפחתת מטבעות</button></div></form>
    <form class="balance-form" aria-label="הוספת נקודות" data-currency="points"><label>כמות נקודות<input name="amount" type="number" inputmode="numeric" step="1" min="1" max="1000000000" required dir="ltr" placeholder="0"></label><div class="balance-actions"><button type="submit" class="button button-primary" value="add">הוספת נקודות</button></div></form>
    <p class="balance-note">הוספת נקודות מעדכנת את הדירוג. הוספת מטבעות מעדכנת את הארנק בלבד.</p>
  </div>`;
  const query=sel=>dialog.querySelector(sel);
  const heading=query('h2'),close=query('.balance-close'),coins=query('[data-balance="coins"]'),points=query('[data-balance="points"]'),previous=query('[data-previous]'),error=query('.balance-error');
  heading.id=id;
  close.addEventListener('click',()=>props.busy()||props.close());
  dialog.addEventListener('cancel',event=>{event.preventDefault();if(!props.busy())props.close();});
  const pending=new Map();
  for(const form of dialog.querySelectorAll('form')){
    form.addEventListener('submit',event=>{
      event.preventDefault();
      const player=props.player(),op=event.submitter?.value,amount=form.elements.amount.valueAsNumber,points=form.dataset.currency==='points';
      if(props.busy()||!player||!op||!Number.isSafeInteger(amount)||amount<1||amount>demoLimit)return;
      const key=`${points?'points':'wallet'}:${op}:${amount}`;
      if(!pending.has(key))pending.set(key,crypto.randomUUID());
      void props.save(player.id,points?'points':'wallet', {amount,operation:op,adjustmentId:pending.get(key)},points?'הנקודות נוספו.':'יתרת הארנק עודכנה.',()=>{
        pending.delete(key);form.reset();
      });
    });
  }
  H(()=>{
    const player=props.player(), message=props.error(),busy=props.busy();
    if(player){heading.textContent=player.name;coins.textContent=St(player.wallet);points.textContent=St(demoCount(player.points));previous.textContent=player.previousWallet==null?'':`יתרה קודמת: ${St(player.previousWallet)}`;}
    error.hidden=!message;error.textContent=message;
    dialog.querySelectorAll('button,input').forEach(control=>control.disabled=busy);
  });
  de(()=>{
    const trigger=document.activeElement;
    dialog.showModal();
    ce(()=>{if(dialog.open)dialog.close();if(trigger?.isConnected)trigger.focus({preventScroll:true});else props.restoreFocus();});
  });
  return dialog;
}

function zl() {
  const e = () => U().navigation.adminSection, t = () => U().navigation.adminFolder, selectedPlayerId=()=>U().navigation.adminPlayerId, [balancePlayer, setBalancePlayer] = G(null), [balanceError, setBalanceError] = G(""), [i, l] = G(false), [s, u] = G(""), [h, D] = G(""), [m, f] = G("");
  let y = null;
  const [A, F] = G(null), L = () => U().me?.role === "head" && !U().me?.banned, [E, { refetch: w }] = qt(L, async () => {
    u("");
    try {
      return y = await ne("/manage"), y;
    } catch (v) {
      return u(ye(v, "לא ניתן לטעון את נתוני הניהול.")), y;
    }
  }), a = () => E()?.players ?? [];
  const N = () => U().snapshot?.chapters.length ?? 0, j = () => E()?.requests ?? [], B = () => j().filter((v) => URead(v) === "pending").length, P = () => on.find((v) => v.id === t()), M = () => j().filter((v) => URead(v) === t()), q = (v, b, S, reply) => V(() => ne(`/manage/requests/${v.id}/decision`, reply ? { decision: b, reply } : { decision: b }), S), W = (v, b) => V(() => ne(`/manage/requests/${v.id}/defer`, { later: b }), b ? "הבקשה הועברה לטיפול בהמשך." : "הבקשה חזרה לבקשות הממתינות.");
  async function V(v, b, S, c = D) {
    if (i()) return false;
    l(true), D(""), c("");
    try {
      return await v(), S?.(), Z.notice(b), await Promise.all([w(), Z.refresh().catch(Z.showError)]), true;
    } catch (g) {
      return c(ye(g, "לא הצלחנו להשלים את הפעולה. אפשר לנסות שוב.")), false;
    } finally {
      l(false);
    }
  }
  async function X(v, b) {
    return V(async () => {
      const S = String(b.get("title") ?? "").trim(), c = b.get("cover");
      if (!S) throw Error("יש להזין שם לפרק.");
      if (!(c instanceof File) || !c.size) {
        await ne(`/manage/chapters/${v.id}/details`, { title: S });
        return;
      }
      if (c.size > 750 * 1024) throw Error("אפשר לבחור תמונה עד 750 ק״ב.");
      const g = await new Promise((x, T) => {
        const I = new FileReader();
        I.onload = () => x(String(I.result)), I.onerror = () => T(Error("לא ניתן לקרוא את התמונה.")), I.readAsDataURL(c);
      });
      await ne(`/manage/chapters/${v.id}/details`, { title: S, image: g });
    }, "פרטי הפרק נשמרו.");
  }
  function k(v) {
    const b = () => v.p;
    return (() => {
      var S = Dl(), c = S.firstChild, g = c.firstChild, x = c.nextSibling, T = x.firstChild, I = T.firstChild, z = I.nextSibling, K = T.nextSibling, J = K.firstChild, Y = J.nextSibling, te = K.nextSibling, ee = te.firstChild, ve = ee.nextSibling, ge = te.nextSibling, Pe = ge.firstChild, Me = Pe.nextSibling, ht = ge.nextSibling, jn = ht.firstChild, gt = jn.nextSibling, Gn = gt.firstChild;
      R(S,"data-player-id",b().id);
      const pointsRow=document.createElement('div'), pointsLabel=document.createElement('dt'), pointsValue=document.createElement('dd');
      pointsLabel.textContent='נקודות';pointsRow.append(pointsLabel,pointsValue);x.insertBefore(pointsRow,ge);
      H(()=>pointsValue.textContent=St(demoCount(b().points)));
      const status=document.createElement('span');
      c.append(status); H(()=>demoPaintAdminPresence(status,b()));
      return o(g, () => b().name), o(c, d(O, { get when() {
        return ae(() => !b().banned)() && !b().profileComplete;
      }, get children() {
        return ml();
      } }), null), o(z, () => b().phone), o(Y, () => b().email), o(ve, () => St(b().wallet)), o(Me, () => b().currentChapter ?? "כל הפרקים פתורים"), o(gt, () => b().solvedCount, Gn), o(gt, N, null), o(S, d(O, { get when() {
        return ae(() => b().role !== "head")() && !b().banned;
      }, get children() {
        var pt = bl(), mt = pt.firstChild;
        return o(pt, d(O, { get when() {
          return cn(b());
        }, get children() {
          var Vt = vl();
          return Vt.$$click = () => {
            setBalanceError(""), setBalancePlayer(b().id);
          }, H(()=>Vt.disabled=i()), Vt;
        } }), mt), mt.$$click = () => F(b()), H(() => mt.disabled = i()), pt;
      } }), null), S;
    })();
  }
  return (() => {
    var v = Al();
    return v.firstChild, o(v, d(O, { get when() {
      return L();
    }, get fallback() {
      return Il();
    }, get children() {
      return [(() => {
        var b = wl();
        return o(b, d(we, { each: Hl, children: (S) => (() => {
          var c = Ll();
          return c.$$click = () => {
            Z.setAdminSection(S.id), D(""), w();
          }, o(c, () => S.label, null), o(c, d(O, { get when() {
            return ae(() => S.id === "requests")() && B() > 0;
          }, get children() {
            return [" ", (() => {
              var g = Tl();
              return o(g, B), g;
            })()];
          } }), null), H((g) => {
            var x = e() === S.id, T = e() === S.id ? "page" : void 0, I = i();
            return x !== g.e && c.classList.toggle("subtab-active", g.e = x), T !== g.t && R(c, "aria-current", g.t = T), I !== g.a && (c.disabled = g.a = I), g;
          }, { e: void 0, t: void 0, a: void 0 }), c;
        })() })), b;
      })(), d(O, { get when() {
        return h();
      }, get children() {
        var b = $l();
        return o(b, h), b;
      } }), d(O, { get when() {
        return s();
      }, get children() {
        var b = yl(), S = b.firstChild, c = S.nextSibling;
        return o(S, s), c.$$click = () => void w(), b;
      } }), d(O, { get when() {
        return E();
      }, get fallback() {
        return d(O, { get when() {
          return !s();
        }, get children() {
          return ql();
        } });
      }, get children() {
        return d(Mt, { get children() {
          return [d(fe, { get when() {
            return e() === "chapters";
          }, get children() {
            var b = Cl(), S = b.firstChild, c = S.firstChild, g = c.nextSibling, x = g.nextSibling, T = x.firstChild, I = T.nextSibling, z = I.nextSibling;
            return o(b, d(hl, { get chapters() {
              return E()?.chapters ?? [];
            }, get busy() {
              return i();
            }, get coverAvailable() {
              return E()?.coverAvailable;
            }, get visibilityError() {
              return m();
            }, clearVisibilityError: () => f(""), setRemoved: (K, J) => V(() => ne(`/manage/chapters/${K.id}/visibility`, { removed: J }), J ? "הפרק הוסר מהסיפור." : "הפרק חזר לסיפור.", void 0, f), saveDetails: X, saveSettings: (K, J) => V(() => ne(`/manage/chapters/${K.id}/settings`, { rewardPoints:J.has("rewardEnabled")?Number(J.get("rewardPoints")):0, alwaysOpen:J.get("chapterAccess")==="open",passwordRequired:J.get("chapterAccess")==="password",password:String(J.get("password")??"").trim(), ...(K.id==='motel-part-3' ? {diamondRewards:Object.fromEntries(['red','green'].map(color=>[color,{points:Number(J.get(color+'Points'))}]))} : {}) }), "הגדרות הפרק נשמרו.") }), S), x.addEventListener("submit", (K) => {
              K.preventDefault();
              const J = K.currentTarget, Y = new FormData(J);
              V(() => ne("/manage/chapters", { title: String(Y.get("title")), url: String(Y.get("url")), image: "/chapters/lobby.svg" }), "פרק דמו נוסף.", () => J.reset());
            }), H(() => z.disabled = i()), b;
          } }), d(fe, { get when() {
            return e() === "players";
          }, get children() {
            return d(O,{get when(){return selectedPlayerId();},keyed:true,get fallback(){
              const heading=_l(),records=document.createElement('ul');records.className='demo-admin-player-directory';heading.id='demo-admin-players-title';heading.tabIndex=-1;
              o(records,d(we,{get each(){return a();},children:player=>demoAdminPlayerSummary(player,Z.setAdminPlayer)}));return [heading,records];
            },children:id=>{
              const section=document.createElement('section');section.className='demo-admin-player-page';section.setAttribute('aria-labelledby','demo-admin-player-title');
              section.innerHTML=`<div class="demo-admin-player-links"><button type="button" class="button button-ghost">כל השחקנים</button></div><h2 id="demo-admin-player-title" tabindex="-1">פרטי שחקן</h2><div class="demo-admin-player-content"></div>`;
              const all=section.querySelector('button');const title=section.querySelector('h2'),content=section.lastChild;
              const focusNext=selector=>requestAnimationFrame(()=>{const target=document.querySelector(selector);target?.focus({preventScroll:true});if(target?.getBoundingClientRect().top>window.innerHeight)target.scrollIntoView({block:'center'});});
              all.addEventListener('click',()=>{Z.setAdminSection('players');focusNext('#demo-admin-players-title');});
              o(content,d(O,{get when(){return a().find(player=>player.id===id);},get fallback(){const notice=document.createElement('p');notice.className='panel inset muted';notice.textContent='פרטי השחקן אינם זמינים.';return notice;},children:player=>d(k,{get p(){return player();}})}));
              de(()=>{const frame=requestAnimationFrame(()=>{if(title.isConnected){window.scrollTo(0,0);title.focus({preventScroll:true});}});ce(()=>cancelAnimationFrame(frame));});
              return section;
            }});
          } }), d(fe, { get when() {
            return e() === "requests";
          }, get children() {
            return [(() => {
              var b = Sl();
              return o(b, d(we, { each: on, children: (S) => (() => {
                var c = Fl();
                return c.$$click = () => {
                  Z.setAdminFolder(S.id), D("");
                }, o(c, () => S.label), H((g) => {
                  var x = S.id === t(), T = S.id === t(), I = i();
                  return x !== g.e && c.classList.toggle("request-folder-tab-active", g.e = x), T !== g.t && R(c, "aria-pressed", g.t = T), I !== g.a && (c.disabled = g.a = I), g;
                }, { e: void 0, t: void 0, a: void 0 }), c;
              })() })), b;
            })(), (() => {
              var b = xl(), S = b.firstChild, c = S.nextSibling;
              return o(S, () => P().label), o(c, d(we, { get each() {
                return M();
              }, get fallback() {
                return (() => {
                  var g = Bl();
                  return o(g, () => P().empty), g;
                })();
              }, children: (g) => (() => {
                var x = jl(), T = x.firstChild, I = T.firstChild, z = I.nextSibling, K = T.nextSibling;
                return o(I, () => qn(g.type)), o(z, () => dn(g.createdAt)), o(K, () => g.playerName), (() => { const chip = document.createElement("span"); chip.className = "request-chip request-chip-" + (g.decision || Ue(g)); chip.textContent = g.decision === "approve" ? "אושרה" : g.decision === "reject" ? "נדחתה" : la[Ue(g)]; K.append(chip); H(() => { chip.textContent = g.decision === "approve" ? "אושרה" : g.decision === "reject" ? "נדחתה" : la[Ue(g)]; chip.className = "request-chip request-chip-" + (g.decision || Ue(g)); }); return chip; })(), x.$$click = (event) => { if (event.target.closest && event.target.closest("button,textarea,input,form")) return; if (Fe(g).status === "pending") V(() => ne(`/manage/requests/${g.id}/read`, {}), "הבקשה סומנה כנקראה.", void 0, () => {}); }, o(x, d(O, { get when() {
                  return g.note;
                }, get children() {
                  var J = Rl();
                  return o(J, () => g.note), J;
                } }), null), o(x, d(O, { get when() {
                  return Ue(g) === "answered";
                }, get fallback() {
                  return (() => {
                    var J = Ul(), Y = J.firstChild, te = Y.nextSibling;
                    return o(J, d(O, { get when() {
                      return !Le(g.type);
                    }, get children() {
                      return [(() => {
                        var ee = Gl();
                        return ee.$$click = () => { x.dataset.decision = "approve"; x.querySelectorAll(".decision-btn").forEach((b) => b.classList.toggle("decision-toggle-on", b.dataset.decision === "approve")); }, H(() => ee.disabled = i()), ee;
                      })(), (() => {
                        var ee = Vl();
                        return ee.$$click = () => { x.dataset.decision = "reject"; x.querySelectorAll(".decision-btn").forEach((b) => b.classList.toggle("decision-toggle-on", b.dataset.decision === "reject")); }, H(() => ee.disabled = i()), ee;
                      })()];
                    } }), Y), Y.$$click = () => { const open = x.querySelector(".demo-request-reply"); if (open) { open.remove(); Y.style.display = ""; return; } const form = document.createElement("form"); form.className = "demo-request-reply form"; form.innerHTML = '<label>תשובה לשחקן<textarea name="reply" rows="2" maxlength="1000" dir="auto" required placeholder="מה עונים לשחקן?"></textarea></label><div class="button-row"><button type="submit" class="button button-primary" disabled>אישור</button><button type="button" class="button demo-later">העברה לטיפול בהמשך</button></div>'; x.querySelectorAll(".decision-btn").forEach((b) => b.addEventListener("click", () => { const btn = form.querySelector("button[type=submit]"); if (btn) btn.disabled = false; })); form.querySelector(".demo-later").addEventListener("click", () => { form.remove(); void W(g, Ue(g) !== "later"); }); form.addEventListener("submit", (event) => { event.preventDefault(); const text = String(new FormData(form).get("reply") ?? "").trim(); const decision = x.dataset.decision === "reject" ? "reject" : "approve"; if (!text) return; V(() => ne(`/manage/requests/${g.id}/decision`, { decision, reply: text }), decision === "approve" ? "הבקשה אושרה." : "הבקשה נדחתה.", () => form.remove()); }); x.append(form); Y.style.display = "none"; form.querySelector("textarea")?.focus(); }, te.$$click = () => void W(g, Ue(g) !== "later"), o(te, () => Ue(g) === "later" ? "החזרה לממתינות" : "העברה לטיפול בהמשך"), H((ee) => {
                      var ve = !Le(g.type), ge = !!Le(g.type), Pe = i(), Me = i();
                      return ve !== ee.e && J.classList.toggle("request-actions-decision", ee.e = ve), ge !== ee.t && Y.classList.toggle("button-primary", ee.t = ge), Pe !== ee.a && (Y.disabled = ee.a = Pe), Me !== ee.o && (te.disabled = ee.o = Me), ee;
                    }, { e: void 0, t: void 0, a: void 0, o: void 0 }), J;
                  })();
                }, get children() {
                  var J = Nl(), Y = J.firstChild;
                  return o(Y, () => Kl(g)), o(J, d(O, { get when() {
                    return g.reviewedAt;
                  }, children: (te) => (() => {
                    var ee = Wl();
                    return o(ee, () => dn(te())), H(() => R(ee, "datetime", te())), ee;
                  })() }), null), (() => {
                    if (!g.reply && g.decision == null) return;
                    const btn = document.createElement("button");
                    btn.type = "button", btn.className = "button", btn.textContent = g.reply ? "ביטול התשובה" : "ביטול ההחלטה";
                    btn.$$click = () => void V(() => ne(`/manage/requests/${g.id}/cancel-answer`, {}), "התשובה בוטלה והבקשה חזרה לטיפול.", void 0, () => {});
                    H(() => btn.disabled = i()), J.append(btn);
                  })(), J;
                } }), null), H(() => R(z, "datetime", g.createdAt)), x;
              })() })), b;
            })()];
          } })];
        } });
      } })];
    } }), null), o(v, d(O, { get when(){return e()==='players' && balancePlayer();}, keyed:true, children:id=>d(demoPlayerBalanceDialog,{
      player:()=>a().find(player=>player.id===id), busy:i, error:balanceError, close:()=>setBalancePlayer(null),
      restoreFocus:()=>v.querySelector(`[data-player-id="${CSS.escape(id)}"] .button-row button`)?.focus({preventScroll:true}),
      save:(id,unit,payload,message,success)=>V(()=>ne(`/manage/players/${id}/${unit}`,payload),message,success,setBalanceError),
    })}),null), o(v, d(O, { get when() {
      return A();
    }, keyed: true, children: (b) => d(Zl, { get name() {
      return b.name;
    }, get busy() {
      return i();
    }, cancel: () => F(null), confirm: () => void V(() => ne(`/manage/players/${b.id}/ban`, {}), "השחקן נחסם.", () => F(null)) }) }), null), v;
  })();
}
ie(["click"]);
var Jl = $("<strong class=own-request-decision>"), Ql = $("<span class=own-request-new>עדכון חדש"), Xl = $("<p class=request-note dir=auto>"), Yl = $('<article class="panel inset own-request"><header class=row-spread><h3></h3><time></time></header><div class=own-request-meta><span>'), ea = $("<p class=form-error role=alert> <button type=button class=text-button>טעינה מחדש"), ta = $("<div class=records>"), na = $("<section class=own-requests><h2>הפניות שלי"), ra = $("<p class=muted role=status>טוענים פניות…"), ia = $('<p class="panel inset muted">עדיין לא שלחת פניות.');
const la = { pending: "ממתינה", read: "נקראה", later: "בטיפול להמשך", answered: "נענתה" }, aa = new Intl.DateTimeFormat("he-IL", { dateStyle: "short" }), sa = (e) => aa.format(new Date(e));
function Pn(e) {
  const t = pe(), [n, r] = G(), [i, l] = G("");
  let s = true, u = false, h, D = false;
  const m = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  async function y() {
    if (!(document.hidden || u || D)) {
      u = true;
      try {
        const w = await ne("/requests/mine");
        s && (r(w.items), l(""), e.onSeen(w.items.some((a) => a.unseen)));
      } catch (w) {
        s && l(ye(w, "לא הצלחנו לטעון את הפניות."));
      } finally {
        u = false, A();
      }
    }
  }
  function A() {
    !s || !m.size || h !== void 0 || D || u || document.hidden || (h = window.setTimeout(() => {
      h = void 0, F();
    }, 700));
  }
  async function F() {
    if (!s || D || u || document.hidden) return;
    const w = new Map(n()?.map((_) => [_.id, _])), a = [...m].filter(([_, p]) => f.get(_) === p && w.get(_)?.unseen && w.get(_)?.statusVersion === p).slice(0, 40).map(([_, p]) => ({ id: _, version: p }));
    for (const _ of a) m.delete(_.id);
    for (const [_, p] of m) (f.get(_) !== p || !w.get(_)?.unseen || w.get(_)?.statusVersion !== p) && m.delete(_);
    if (!a.length) return;
    D = true;
    let C = true;
    try {
      const _ = await ne("/requests/mine/seen", { items: a });
      if (s) {
        const p = new Map(a.filter((N) => _.seen.includes(N.id)).map((N) => [N.id, N.version]));
        r((N) => N?.map((j) => p.get(j.id) === j.statusVersion ? { ...j, unseen: false } : j)), e.onSeen(_.unseen), a.some((N) => !p.has(N.id)) && queueMicrotask(() => void y());
      }
    } catch {
      C = false;
      for (const _ of a) m.set(_.id, _.version);
    } finally {
      D = false, C && A();
    }
  }
  function L(w, a) {
    a && w.unseen ? (f.set(w.id, w.statusVersion), m.set(w.id, w.statusVersion), A()) : (f.delete(w.id), m.delete(w.id));
  }
  de(() => {
    const w = () => void y();
    w();
    const a = window.setInterval(w, In);
    document.addEventListener("visibilitychange", w), ce(() => {
      s = false, window.clearInterval(a), window.clearTimeout(h), document.removeEventListener("visibilitychange", w);
    });
  });
  function E(w) {
    let a, C = false;
    return de(() => {
      const _ = new IntersectionObserver((p) => {
        C = p.some((N) => N.isIntersecting && N.intersectionRatio >= 0.6), L(w.item, C);
      }, { threshold: 0.6 });
      _.observe(a), ce(() => {
        _.disconnect(), L(w.item, false);
      });
    }), Se(() => L(w.item, C)), (() => {
      var _ = Yl(), p = _.firstChild, N = p.firstChild, j = N.nextSibling, B = p.nextSibling, P = B.firstChild;
      o(N, () => qn(w.item.type)), o(j, () => sa(w.item.createdAt));
      var M = a;
      return typeof M == "function" ? ue(M, B) : a = B, o(P, () => ""), (() => {
        const dot = document.createElement("span");
        dot.className = "own-request-dot own-request-dot-" + (w.item.status === "answered" ? "answered" : (w.item.status === "read" || (w.item.status === "later" && !!w.item.readAt)) ? "read" : "pending"), dot.setAttribute("role", "button"), dot.tabIndex = 0;
        const opened = () => w.item.status === "read" || (w.item.status === "later" && !!w.item.readAt);
        const words = () => (w.item.decision || w.item.status === "answered") ? "נענתה" : opened() ? "ממתינה • נקראה" : "ממתינה";
        dot.setAttribute("aria-label", words());
        const tip = document.createElement("span");
        tip.className = "own-request-tip", tip.setAttribute("role", "tooltip"), tip.hidden = true, dot.append(tip);
        let timer;
        const hide = () => { clearTimeout(timer), tip.hidden = true; };
        const show = () => { clearTimeout(timer), tip.textContent = words(), tip.hidden = false, timer = setTimeout(hide, 4e3); };
        dot.$$click = (event) => { event.preventDefault(), event.stopPropagation(), tip.hidden ? show() : hide(); };
        dot.$$keydown = (event) => { (event.key === "Enter" || event.key === " ") && (event.preventDefault(), tip.hidden ? show() : hide()); };
        N.before(dot);
      })(), o(B, d(O, { get when() {
        return w.item.unseen;
      }, get children() {
        return Ql();
      } }), null), o(_, d(O, { get when() {
        return w.item.note;
      }, get children() {
        var q = Xl();
        return o(q, () => w.item.note), q;
      } }), null), o(_, d(O, { get when() {
        return w.item.reply || w.item.decision;
      }, get children() {
        var box = document.createElement("div");
        box.className = "request-answer";
        if (w.item.decision) {
          var mark = document.createElement("strong");
          mark.className = "request-decision request-decision-" + w.item.decision;
          mark.textContent = w.item.decision === "approve" ? "אושרה" : "נדחתה", box.append(mark);
        }
        if (w.item.reply) {
          var q = document.createElement("p");
          q.className = "request-reply-text", q.dir = "auto", q.textContent = "תשובת ההנהלה: " + w.item.reply, box.append(q);
        }
        return box;
      } }), null), H((q) => {
        var W = !!w.item.unseen, V = w.item.createdAt, X = `own-request-dot own-request-dot-${w.item.status === "answered" ? "answered" : (w.item.status === "read" || (w.item.status === "later" && !!w.item.readAt)) ? "read" : "pending"}`;
        return W !== q.e && _.classList.toggle("own-request-unseen", q.e = W), V !== q.t && R(j, "datetime", q.t = V), X !== q.a && Ot(_.querySelector(".own-request-dot"), q.a = X), (_.querySelector(".own-request-dot")?.setAttribute("aria-label", (w.item.decision || w.item.status === "answered") ? "נענתה" : (w.item.status === "read" || (w.item.status === "later" && !!w.item.readAt)) ? "ממתינה • נקראה" : "ממתינה")), q;
      }, { e: void 0, t: void 0, a: void 0 }), _;
    })();
  }
  return (() => {
    var w = na(), a = w.firstChild;
    return R(w, "aria-labelledby", t), R(a, "id", t), o(w, d(O, { get when() {
      return i();
    }, get children() {
      var C = ea(), _ = C.firstChild, p = _.nextSibling;
      return o(C, i, _), p.$$click = () => void y(), C;
    } }), null), o(w, d(O, { get when() {
      return n();
    }, get fallback() {
      return d(O, { get when() {
        return !i();
      }, get children() {
        return ra();
      } });
    }, get children() {
      var C = ta();
      return o(C, d(we, { get each() {
        return n();
      }, get fallback() {
        return ia();
      }, children: (_) => d(E, { item: _ }) })), C;
    } }), null), w;
  })();
}
ie(["click"]);
var ua = $('<div class=reception-services><article class="panel inset reception-service"><h2>פנייה להנהלה</h2><p>אפשר לנסות שליחת פנייה עם נתוני דמו. הפנייה נשמרת בדפדפן הזה בלבד.</p><a href=#request class="button button-primary">פנייה להנהלה'), oa = $("<section class=reception aria-labelledby=reception-title><h1 id=reception-title>קבלה");
function ca(e) {
  return (() => {
    var t = oa();
    return t.firstChild, o(t, d(O, { get when() {
      return e.canContact;
    }, get children() {
      var n = ua(), r = n.firstChild, i = r.firstChild, l = i.nextSibling, s = l.nextSibling;
      return oe(s, "click", e.openContact, true), n;
    } }), null), o(t, d(Pn, { get onSeen() {
      return e.onSeen;
    } }), null), t;
  })();
}
ie(["click"]);
var da = $("<p class=form-hint role=status>"), fa = $("<p class=form-hint role=status>הפנייה בנושא הזה ממתינה לטיפול."), ha = $("<label><textarea name=note dir=auto maxlength=400 rows=4>"), ga = $("<p class=form-error role=alert>"), pa = $('<button class="button button-primary">'), ma = $('<section id=request class="panel request-panel"aria-labelledby=request-title><h1 id=request-title tabindex=-1>פנייה להנהלה</h1><p class=fine-print>פניות בדמו נשמרות בדפדפן הזה בלבד. הן לא נשלחות להנהלה.</p><form class=form></form><button type=button class=text-button>חזרה');
function Mn(e) {
  const [t, n] = G(e.blocked ? "unban" : ""), [r, i] = G(""), [l, s] = G(false), [u, h] = G(""), [D, { mutate: m }] = qt(async () => {
    try {
      const L = await ne("/requests/status");
      return L.pendingTypes ?? (L.pending ? [L.pending] : []);
    } catch {
      return [];
    }
  }), f = () => !!t() && !Le(t()) && D()?.includes(t()), y = () => t() === "unban" && !e.blocked ? "האפשרות הזאת מיועדת לחשבונות חסומים." : t() === "manager" && e.blocked ? "אפשר לבקש הרשאה אחרי הסרת החסימה." : "";
  let A;
  de(() => A.focus({ preventScroll: true }));
  async function F(L) {
    if (L.preventDefault(), l() || y() || f()) return;
    const E = t(), w = r().trim();
    if (!E) {
      h("יש לבחור נושא לפנייה.");
      return;
    }
    if (Le(E) && !w) {
      h("יש להוסיף פרטים לפנייה.");
      return;
    }
    s(true), h("");
    try {
      await ne("/requests", { type: E, note: w }), Le(E) || m((a) => [.../* @__PURE__ */ new Set([...a ?? [], E])]), i("");
    } catch (a) {
      h(ye(a, "הפנייה לא נשלחה. אפשר לנסות שוב."));
    } finally {
      s(false);
    }
  }
  return (() => {
    var L = ma(), E = L.firstChild, w = E.nextSibling, a = w.nextSibling, C = a.nextSibling, _ = A;
    return typeof _ == "function" ? ue(_, E) : A = E, a.addEventListener("submit", F), o(a, d(ft, { label: "נושא הפנייה", placeholder: "בחירת נושא", get value() {
      return t();
    }, options: Ln, required: true, get invalid() {
      return ae(() => !!u())() && !t();
    }, get disabled() {
      return l();
    }, onChange: (p) => {
      n(p), h("");
    } }), null), o(a, d(O, { get when() {
      return y();
    }, get children() {
      var p = da();
      return o(p, y), p;
    } }), null), o(a, d(O, { get when() {
      return f();
    }, get children() {
      return fa();
    } }), null), o(a, d(O, { get when() {
      return ae(() => !y())() && !f();
    }, get children() {
      return [(() => {
        var p = ha(), N = p.firstChild;
        return o(p, () => Le(t()) ? "פרטי הפנייה" : "פרטי הפנייה (לא חובה)", N), N.$$input = (j) => i(j.currentTarget.value), H((j) => {
          var B = Le(t()), P = l();
          return B !== j.e && (N.required = j.e = B), P !== j.t && (N.disabled = j.t = P), j;
        }, { e: void 0, t: void 0 }), H(() => N.value = r()), p;
      })(), d(O, { get when() {
        return u();
      }, get children() {
        var p = ga();
        return o(p, u), p;
      } }), (() => {
        var p = pa();
        return o(p, () => l() ? "הפנייה נשלחת…" : "שליחת פנייה"), H(() => p.disabled = l()), p;
      })()];
    } }), null), oe(C, "click", e.returnToPrevious, true), L;
  })();
}
ie(["input", "click"]);
var va = $("<p class=chapter-exit-save role=alert>"), ba = $('<button type=button class="button button-ghost">'), Da = $('<button type=button class="text-button chapter-exit-skip">לצאת בלי לשמור את השינויים האחרונים'), wa = $('<dialog class=chapter-exit-dialog dir=rtl><div class=chapter-exit-inner><h2></h2><p class=chapter-exit-save role=status aria-live=polite>שומרים התקדמות…</p><div class=chapter-exit-buttons><button type=button class="button button-primary"autofocus>להמשיך לשחק');
function On(e) {
  const t = pe();
  let n;
  return de(() => {
    const r = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    n.showModal(), ce(() => {
      n.open && n.close(), r?.isConnected && r.focus({ preventScroll: true });
    });
  }), (() => {
    var r = wa(), i = r.firstChild, l = i.firstChild, s = l.nextSibling, u = s.nextSibling, h = u.firstChild;
    r.addEventListener("cancel", (m) => {
      m.preventDefault(), e.saving || e.stay();
    });
    var D = n;
    return typeof D == "function" ? ue(D, r) : n = r, R(r, "aria-labelledby", t), R(l, "id", t), o(l, () => e.restart ? "להתחיל את הפרק מחדש? ההתקדמות במשחק הנוכחי תימחק." : "בטוח שברצונך לצאת? ההתקדמות תימחק"), o(i, d(O, { get when() {
      return e.error;
    }, get children() {
      var m = va();
      return o(m, () => e.error), m;
    } }), u), oe(h, "click", e.stay, true), o(u, d(O, { get when() {
      return e.allowRetry !== false;
    }, get children() {
      var m = ba();
      return oe(m, "click", e.leave, true), o(m, (() => {
        var f = ae(() => !!e.restart);
        return () => f() ? "להתחיל מחדש" : e.error ? "לנסות שוב ולצאת" : "לצאת לפרקים";
      })()), H(() => m.disabled = e.saving), m;
    } }), null), o(i, d(O, { get when() {
      return e.leaveWithoutSaving;
    }, get children() {
      var m = Da();
      return oe(m, "click", e.leaveWithoutSaving, true), m;
    } }), null), H((m) => {
      var f = !e.saving, y = e.saving;
      return f !== m.e && (s.hidden = m.e = f), y !== m.t && (h.disabled = m.t = y), m;
    }, { e: void 0, t: void 0 }), r;
  })();
}
ie(["click"]);
var $a = $("<svg><path class=chapter-action-icon-edge></svg>", false, true, false), ya = $('<svg aria-hidden=true width=24 height=24 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=1.7 stroke-linecap=round stroke-linejoin=round><path>'), Ea = $("<div class=chapter-menu-backdrop aria-hidden=true><div class=chapter-menu-game-hit>"), Ca = $('<svg><path d="m17 9 5 6m0-6-5 6"></svg>', false, true, false), _a = $('<header class=chapter-shared-controls><div class=chapter-action-group><button type=button class=chapter-shared-menu aria-label="אפשרויות פרק"aria-controls=chapter-action-panel></button><div class=chapter-action-panel id=chapter-action-panel aria-label="פעולות בפרק"role=group><button type=button aria-label="התחל מחדש"aria-haspopup=dialog></button><button type=button aria-label="צפייה בארנק האישי"aria-haspopup=dialog></button><button type=button aria-label="יציאה מהפרק"aria-haspopup=dialog></button></div></div><span></span><button type=button class=chapter-shared-speaker><svg aria-hidden=true width=24 height=24 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=1.6 stroke-linecap=round stroke-linejoin=round><path d="M4 9v6h4l6 4V5l-6 4H4Z">'), ka = $('<svg><path d="M17 9a4 4 0 0 1 0 6m0-8a7 7 0 0 1 0 10"></svg>', false, true, false), Sa = $('<div class="chapter-ending-actions game-end-bar"><button type=button>סיום</button><button type=button>צפה בארנק האישי');
const fn = { menu: "M4 6h16M4 12h16M4 18h16", restart: "M4 5v6h6M4.7 11a7.5 7.5 0 1 1 1.6 6.2", wallet: "M20 8V6a2 2 0 0 0-2-2H6a3 3 0 0 0 0 6h14v8a2 2 0 0 1-2 2H6a3 3 0 0 1-3-3V7m17 4h-5a2 2 0 0 0 0 4h5", exit: "M11 4H5v16h6m4-13 5 5-5 5m5-5H9" };
function Xe(e) {
  return (() => {
    var t = ya(), n = t.firstChild;
    return o(t, d(O, { get when() {
      return e.kind !== "menu";
    }, get children() {
      var r = $a();
      return H(() => R(r, "d", fn[e.kind])), r;
    } }), n), H(() => R(n, "d", fn[e.kind])), t;
  })();
}
const xa = /* @__PURE__ */ new Set(["pitClose", "lock", "syringeClose", "crashRearSeat", "waterworksAdultClose"]);
function Aa(e) {
  const t = e.closest(".game-fullscreen");
  if (t?.querySelector(".space-game")?.shadowRoot?.querySelector(".ms-modal:not([hidden])")) return true;
  const r = t?.querySelector(".forest-game-surface")?.shadowRoot;
  if (r && Array.from(r.children).some((l) => l.shadowRoot?.querySelector("#viewer.on"))) return true;
  const i = r?.querySelector("iframe:not([hidden])");
  try {
    const l = i?.contentDocument?.querySelector("#game")?.shadowRoot?.querySelector("#view")?.dataset.scene;
    return l !== void 0 && xa.has(l);
  } catch {
    return false;
  }
}
function Fn(e) {
  const [t, n] = G(false), [r, i] = G(false), [l, s] = G(false), [u, h] = G(false);
  let D, m, f;
  const y = 1.2, A = 0.65, F = 155;
  let L = 0, E = 0, w = 0, a = 0, C;
  const _ = (M) => M * M * (3 - 2 * M), p = () => {
    f?.style.setProperty("--menu-spread", `${(_(L) * F).toFixed(2)}%`), C?.style.setProperty("--menu-p", _(L).toFixed(4));
  };
  function N(M) {
    const q = Math.min(0.05, (M - a) / 1e3);
    if (a = M, L = E > L ? Math.min(E, L + q / y) : Math.max(E, L - q / A), p(), L === E) {
      w = 0, E === 0 && h(false);
      return;
    }
    w = requestAnimationFrame(N);
  }
  function j(M) {
    if (E = M, l() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cancelAnimationFrame(w), w = 0, L = M, p(), M === 0 && h(false);
      return;
    }
    w || (a = performance.now(), w = requestAnimationFrame(N));
  }
  function B() {
    u() || (L = 0), s(Aa(D)), h(true), n(true), j(1);
  }
  function P(M = false) {
    n(false), j(0), M && m.focus({ preventScroll: true });
  }
  return ce(() => cancelAnimationFrame(w)), [(() => {
    var M = _a(), q = M.firstChild, W = q.firstChild, V = W.nextSibling, X = V.firstChild, k = X.nextSibling, v = k.nextSibling, b = q.nextSibling, S = b.nextSibling, c = S.firstChild;
    c.firstChild, o(M, d(O, { get when() {
      return u();
    }, get children() {
      var T = Ea();
      return T.$$click = () => {
        t() && P(true);
      }, ue((I) => {
        f = I, p();
      }, T), H((I) => {
        var z = !!l(), K = !t();
        return z !== I.e && T.classList.toggle("chapter-menu-clear", I.e = z), K !== I.t && T.classList.toggle("chapter-menu-closing", I.t = K), I;
      }, { e: void 0, t: void 0 }), T;
    } }), q);
    var g = D;
    typeof g == "function" ? ue(g, q) : D = q, W.$$click = () => t() ? P() : B();
    var x = m;
    return typeof x == "function" ? ue(x, W) : m = W, o(W, d(Xe, { kind: "menu" })), ue((T) => {
      C = T, p();
    }, V), X.$$click = () => i(true), o(X, d(Xe, { kind: "restart" })), oe(k, "click", e.onWallet, true), o(k, d(Xe, { kind: "wallet" })), oe(v, "click", e.onBack, true), o(v, d(Xe, { kind: "exit" })), o(b, () => e.title), oe(S, "click", e.onMute, true), o(c, d(O, { get when() {
      return e.muted;
    }, get fallback() {
      return ka();
    }, get children() {
      return Ca();
    } }), null), H((T) => {
      var I = t(), z = u(), K = t(), J = !t(), Y = !e.canRestart, te = e.muted ? "הפעל קול" : "השתק קול", ee = e.muted;
      return I !== T.e && R(W, "aria-expanded", T.e = I), z !== T.t && R(V, "data-shown", T.t = z), K !== T.a && R(V, "data-open", T.a = K), J !== T.o && (V.inert = T.o = J), Y !== T.i && (X.disabled = T.i = Y), te !== T.n && R(S, "aria-label", T.n = te), ee !== T.s && R(S, "aria-pressed", T.s = ee), T;
    }, { e: void 0, t: void 0, a: void 0, o: void 0, i: void 0, n: void 0, s: void 0 }), M;
  })(), d(O, { get when() {
    return r();
  }, get children() {
    return d(On, { restart: true, stay: () => i(false), leave: () => {
      i(false), e.canRestart && e.onRestart();
    } });
  } })];
}
function Bn(e) {
  return (() => {
    var t = Sa(), n = t.firstChild, r = n.nextSibling;
    return oe(n, "click", e.onFinish, true), oe(r, "click", e.onWallet, true), t;
  })();
}
ie(["click"]);
var Ia = $("<button type=button class=button>טעינה מחדש"), Ta = $('<section class=chapter-loading aria-label="טעינת פרק"><div class=chapter-loading-content><svg class=chapter-loading-eye viewBox="0 0 200 200"aria-hidden=true fill=none><defs><linearGradient x1=25 y1=5 x2=169 y2=199 gradientUnits=userSpaceOnUse><stop stop-color=#aca7a1></stop><stop offset=.30 stop-color=#f7efe7></stop><stop offset=.64 stop-color=#77716d></stop><stop offset=.81 stop-color=#d6cfc7></stop><stop offset=1 stop-color=#696461></stop></linearGradient><radialGradient cx=42% cy=36% r=69%><stop stop-color=#95837d></stop><stop offset=.62 stop-color=#423838></stop><stop offset=1 stop-color=#151212></stop></radialGradient><clipPath><path class=chapter-eye-lid d="M36 100Q100 39 164 100Q100 161 36 100Z"></path></clipPath></defs><circle cx=100 cy=100 r=91 fill=#151211 stroke-width=2.6></circle><circle cx=100 cy=100 r=86 stroke=#877f79 stroke-width=.8></circle><circle cx=100 cy=100 r=78 stroke-width=1.3></circle><circle cx=100 cy=100 r=74 stroke=#514945 stroke-width=.75></circle><path class=chapter-eye-rays d="M57 65l-7-10m27 4-7-17m30 12V33m23 26 7-17m13 23 7-10M57 135l-7 10m27-4-7 17m30-12v21m23-26 7 17m13-23 7 10"></path><g><path d="M34 100Q100 39 166 100Q100 161 34 100Z"fill=#3b3432></path><circle cx=100 cy=100 r=27 stroke=#c9bdb5 stroke-width=1.7></circle><circle cx=100 cy=100 r=13 fill=#080707 stroke=#211717 stroke-width=.7></circle><circle cx=92 cy=91 r=4 fill=#e6dcd4 opacity=.94></circle><circle cx=108 cy=105 r=1.7 fill=#ff665a opacity=.85></circle></g><path class=chapter-eye-lid d="M36 100Q100 39 164 100Q100 161 36 100Z"stroke-width=2.7></path></svg><div class=chapter-loading-copy role=status aria-live=polite><h1></h1><p></p></div></div><button type=button class="text-button chapter-loading-back">← חזרה לסיפור');
function Gt(e) {
  const t = pe(), n = pe(), r = pe();
  return (() => {
    var i = Ta(), l = i.firstChild, s = l.firstChild, u = s.firstChild, h = u.firstChild, D = h.nextSibling, m = D.nextSibling, f = u.nextSibling, y = f.nextSibling, A = y.nextSibling, F = A.nextSibling, L = F.nextSibling, E = L.nextSibling, w = E.firstChild, a = w.nextSibling, C = E.nextSibling, _ = s.nextSibling, p = _.firstChild, N = p.nextSibling, j = l.nextSibling;
    return o(l, d(qe, { compact: true }), s), R(h, "id", t), R(D, "id", n), R(m, "id", r), R(f, "stroke", `url(#${t})`), R(A, "stroke", `url(#${t})`), R(E, "clip-path", `url(#${r})`), R(a, "fill", `url(#${n})`), R(C, "stroke", `url(#${t})`), o(p, () => e.title), o(N, (() => {
      var B = ae(() => e.issue === "error");
      return () => B() ? "לא הצלחנו לטעון את הפרק." : e.issue === "slow" ? "הטעינה נמשכת יותר מהרגיל…" : "טוענים את הפרק…";
    })()), o(l, d(O, { get when() {
      return ae(() => !!e.issue)() && e.onRetry;
    }, get children() {
      var B = Ia();
      return oe(B, "click", e.onRetry, true), B;
    } }), null), oe(j, "click", e.onBack, true), i;
  })();
}
ie(["click"]);
var La = $('<div class="chapter-ending-actions game-end-bar game-end-retry"><p role=alert>סיום הפרק לא נשמר.</p><button type=button>נסו לשמור שוב'), qa = $('<section class="panel game-panel game-fullscreen"><div class=forest-game-surface>');
function Pa(e) {
  const t = e.game.kind === "motel-part-3";
  if (t) {
    const C = document.title;
    document.title = e.game.title + " | The Motel", ce(() => {
      document.title = C;
    });
  }
  let n, r, i = true, l = 0, s = 0;
  const [u, h] = G(false), [D, m] = G(false), [f, y] = G("loading"), A = e.game.introVisitKey, F = () => e.game.solved || (() => {
    try {
      return !!A && localStorage.getItem(A) === "1";
    } catch {
      return false;
    }
  })(), L = () => {
    try {
      A && localStorage.setItem(A, "1");
    } catch {
    }
  };
  async function E() {
    if (!(!i || f() === "saving" || f() === "finished")) {
      y("saving");
      try {
        await Z.recordForestCompletion(e.game), i && y("finished");
      } catch {
        i && y("retry");
      }
    }
  }
  async function w() {
    const C = ++l, _ = performance.now();
    r?.destroy(), window.clearTimeout(s), y("loading"), s = window.setTimeout(() => {
      i && C === l && y("load-error");
    }, 6e4);
    try {
      const p = new URL(e.game.packageUrl, location.href);
      if (p.origin !== location.origin) throw new Error("Unexpected chapter origin");
      const N = await import(p.href);
      if (!i || C !== l) return;
      r = (t ? N.mountPart3 : N.mountForest)(n.shadowRoot ?? n.attachShadow({ mode: "open" }), { onComplete: () => {
        t ? i && y("finished") : E();
      }, ...t ? { onError: () => {
        i && C === l && (window.clearTimeout(s), y("load-error"));
      }, onAction: async (B) => {
        const P = await ne(`/chapters/${e.game.id}/demo-event`, { attemptId: e.game.attemptId, action: B });
        return Z.refresh().catch(Z.showError), P;
      } } : {}, initiallyMuted: u(), canSkipIntro: F(), onIntroStarted: L, onReady: () => {
        window.clearTimeout(s), s = window.setTimeout(() => {
          i && C === l && y("playing");
        }, Math.max(0, 700 - (performance.now() - _)));
      } });
    } catch (p) {
      i && C === l && (window.clearTimeout(s), console.error("Could not mount forest chapter", p), y("load-error"));
    }
  }
  de(() => void w()), ce(() => {
    i = false, ++l, window.clearTimeout(s), r?.destroy();
  });
  const a = () => {
    const C = !u();
    h(C), r?.setMuted(C);
  };
  return (() => {
    var C = qa(), _ = C.firstChild;
    o(C, d(O, { get when() {
      return ae(() => f() !== "loading")() && f() !== "load-error";
    }, get children() {
      return d(Fn, { get title() {
        return e.game.title;
      }, get muted() {
        return u();
      }, get onBack() {
        return e.onBack;
      }, onMute: a, onWallet: () => m(true), onRestart: () => void w(), get canRestart() {
        return f() === "playing";
      } });
    } }), _);
    var p = n;
    return typeof p == "function" ? ue(p, _) : n = _, o(C, d(O, { get when() {
      return f() === "loading" || f() === "load-error";
    }, get children() {
      return d(Gt, { get title() {
        return e.game.title;
      }, get issue() {
        return f() === "load-error" ? "error" : null;
      }, onRetry: () => void w(), get onBack() {
        return e.onBack;
      } });
    } }), null), o(C, d(O, { get when() {
      return f() === "retry";
    }, get children() {
      var N = La(), j = N.firstChild, B = j.nextSibling;
      return B.$$click = () => void E(), N;
    } }), null), o(C, d(O, { get when() {
      return f() === "finished";
    }, get children() {
      return d(Bn, { get onFinish() {
        return Z.closeGame;
      }, onWallet: () => m(true) });
    } }), null), o(C, d(O, { get when() {
      return D();
    }, get children() {
      return d(jt, { get muted() {
        return u();
      }, onClose: () => m(false) });
    } }), null), H((N) => {
      var j = !!["saving", "finished", "retry"].includes(f()), B = e.game.title;
      return j !== N.e && C.classList.toggle("chapter-is-ending", N.e = j), B !== N.t && R(C, "aria-label", N.t = B), N;
    }, { e: void 0, t: void 0 }), C;
  })();
}
ie(["click"]);
var Ma = $("<div class=game-bar><button class=text-button>← חזרה לסיפור</button><p class=eyebrow>פרק בתצוגת ניסיון</p><h1>"), Oa = $("<div class=space-game-viewport><div class=space-game>"), Fa = $('<div class="chapter-ending-actions game-end-bar game-end-retry"><p role=alert>לא הצלחנו לשמור את סיום הפרק.</p><button type=button>נסו לשמור שוב'), Ba = $('<a class="button button-primary"target=_blank rel="noopener noreferrer">פתיחת המשחק בחלון חדש'), Ra = $("<button class=button>"), Na = $("<div class=preview-box><p class=muted>זמני: סימון פרק כפתור בודק את ההתקדמות בלבד ולא מעניק מטבעות."), ja = $('<section class="panel game-panel">'), Ga = $("<p class=muted>זהו מסך משחק לדוגמה. המשחק של הפרק עדיין לא חובר."), Va = $("<p class=fine-print>הפרק כבר פתור ונשאר פתוח למשחק חוזר.");
function Ua(e) {
  return d(O, { get when() {
    return e.game.kind === "motel-forest" || e.game.kind === "motel-part-3";
  }, get fallback() {
    return d(Wa, { get game() {
      return e.game;
    }, get onBack() {
      return e.onBack;
    } });
  }, get children() {
    return d(Pa, { get game() {
      return e.game;
    }, get onBack() {
      return e.onBack;
    } });
  } });
}
function Wa(e) {
  const [t, n] = G(false);
  function r() {
    const S = !t();
    n(S), y?.setMuted(S);
  }
  const [i, l] = G(false), [s, u] = G(null);
  let h, D, m, f, y, A = 0, F;
  const L = () => {
    window.clearTimeout(h), h = window.setTimeout(() => u("slow"), 45e3);
  }, [E, w] = G(false), [a, C] = G(false), [_, p] = G(false), [N, j] = G(false), [B, P] = G(false), [M, q] = G(false);
  let W = true, V = null;
  async function X() {
    if (!(!W || E())) {
      w(true), C(false);
      try {
        const { coins=0, points=0, replay:c, previouslyAwarded:g } = await Z.recordSpaceCompletion(e.game);
        W && (V={status:c ? g ? "replayed" : "replayed-no-reward" : coins||points ? "awarded" : "completed",amount:{coins,points}},p(true),y?.result(V.status,V.amount));
      } catch {
        W && (C(true), y?.result("retry"));
      } finally {
        W && w(false);
      }
    }
  }
  let k;
  function v(S) {
    S === "motel-space-complete" ? (P(true), X()) : S === "motel-space-ending-shown" ? (P(true), j(true)) : S === "motel-space-ending-reset" && (V = null, P(false), j(false), p(false));
  }
  async function b() {
    const S = ++A;
    F?.disconnect(), y?.destroy(), y = void 0, f?.replaceChildren(), l(false), u(null), L();
    try {
      const c = await Mr(e.game.packageUrl, S);
      if (!W || S !== A || !f) return;
      const g = c.mountChapter(f, { ambient: k, startOnOpen: true, initiallyMuted: t(), scale: () => 1, event: v });
      if (k = void 0, y = g, await g.ready, !W || S !== A) return;
      const x = () => g.syncGeometry();
      x(), F = new ResizeObserver(x), F.observe(g.page), window.clearTimeout(h), u(null), l(true), V ? g.restoreEnding(V.status, V.amount) : g.startAmbient();
    } catch (c) {
      if (!W || S !== A) return;
      window.clearTimeout(h), u("error"), console.error("Space chapter could not start", c);
    }
  }
  return de(() => {
    if (e.game.kind !== "space" || !m) return;
    k = Cn(), f = m.attachShadow({ mode: "open" });
    const S = new ResizeObserver(() => y?.syncGeometry());
    D && S.observe(D), b(), ce(() => {
      W = false, ++A, S.disconnect(), F?.disconnect(), window.clearTimeout(h), y?.destroy(), k && _n(k);
    });
  }), (() => {
    var S = ja();
    return o(S, d(O, { get when() {
      return e.game.kind !== "space";
    }, get children() {
      var c = Ma(), g = c.firstChild, x = g.nextSibling, T = x.nextSibling;
      return oe(g, "click", e.onBack, true), o(T, () => e.game.title), c;
    } }), null), o(S, d(O, { get when() {
      return e.game.kind === "space";
    }, get children() {
      return [d(O, { get when() {
        return i();
      }, get children() {
        return d(Fn, { get title() {
          return e.game.title;
        }, get muted() {
          return t();
        }, get onBack() {
          return e.onBack;
        }, onMute: r, onWallet: () => q(true), onRestart: () => {
          V = null, P(false), j(false), p(false), C(false), b();
        }, get canRestart() {
          return ae(() => !B())() && !E();
        } });
      } }), (() => {
        var c = Oa(), g = c.firstChild, x = D;
        typeof x == "function" ? ue(x, c) : D = c;
        var T = m;
        return typeof T == "function" ? ue(T, g) : m = g, H((I) => {
          var z = !i(), K = !i(), J = !i();
          return z !== I.e && g.classList.toggle("space-game-loading", I.e = z), K !== I.t && R(g, "aria-hidden", I.t = K), J !== I.a && (g.inert = I.a = J), I;
        }, { e: void 0, t: void 0, a: void 0 }), c;
      })(), d(O, { get when() {
        return ae(() => !!(i() && N()))() && a();
      }, get children() {
        var c = Fa(), g = c.firstChild, x = g.nextSibling;
        return x.$$click = () => void X(), c;
      } }), d(O, { get when() {
        return ae(() => !!(i() && N()))() && _();
      }, get children() {
        return d(Bn, { get onFinish() {
          return Z.closeGame;
        }, onWallet: () => q(true) });
      } }), d(O, { get when() {
        return !i();
      }, get children() {
        return d(Gt, { get title() {
          return e.game.title;
        }, get issue() {
          return s();
        }, onRetry: () => void b(), get onBack() {
          return e.onBack;
        } });
      } })];
    } }), null), o(S, d(O, { get when() {
      return e.game.kind !== "space";
    }, get children() {
      return [d(O, { get when() {
        return e.game.url;
      }, get fallback() {
        return Ga();
      }, get children() {
        var c = Ba();
        return H(() => R(c, "href", e.game.url)), c;
      } }), (() => {
        var c = Na();
        return c.firstChild, o(c, d(O, { get when() {
          return !e.game.solved;
        }, get fallback() {
          return Va();
        }, get children() {
          var g = Ra();
          return g.$$click = async () => {
            w(true);
            try {
              await Z.finishGame(e.game.id);
            } catch (x) {
              Z.showError(x);
            } finally {
              w(false);
            }
          }, o(g, () => E() ? "שומר…" : "סימון הפרק כפתור"), H(() => g.disabled = E()), g;
        } }), null), c;
      })()];
    } }), null), o(S, d(O, { get when() {
      return M();
    }, get children() {
      return d(jt, { get muted() {
        return t();
      }, onClose: () => q(false) });
    } }), null), H((c) => {
      var g = e.game.kind === "space", x = !!B();
      return g !== c.e && S.classList.toggle("game-fullscreen", c.e = g), x !== c.t && S.classList.toggle("chapter-is-ending", c.t = x), c;
    }, { e: void 0, t: void 0 }), S;
  })();
}
ie(["click"]);
var Ha = $("<span id=story-new-chapter class=wallet-sr-only>פרק חדש זמין"), Ka = $("<span id=reception-request-update class=wallet-sr-only>עדכון חדש בפניות שלי"), Za = $("<span id=personal-wallet-update class=wallet-sr-only>עדכון חדש בארנק האישי"), za = $("<p class=ban-banner role=status>הגישה למשחקים חסומה. אפשר לבקש הסרת חסימה דרך הקישור בתחתית העמוד."), Ja = $("<a href=#request>פנייה להנהלה"), Qa = $('<div class=player><header class=player-header><div class=player-heading><span class=preview-chip>תצוגת ניסיון</span></div><nav class=tabs aria-label="ניווט ראשי"></nav></header><main class=tab-content></main><footer class=player-footer><span dir=ltr>THE MOTEL'), Xa = $("<span aria-hidden=true>"), Ya = $("<button type=button class=tab><span class=tab-label>"), es = $('<aside class="preview-update chapter-notice"aria-label="התראת פרק חדש"><span role=status>פרק חדש &quot;<!>&quot;</span><button type=button class="button button-small">לפרק');
const Rn = [{ id: "story", label: "סיפור" }, { id: "leaders", label: "אורחים" }, { id: "personal", label: "כרטיס אורח" }], ts = [...Rn, { id: "manage", label: "הנהלה" }], Nn = [...Rn, { id: "reception", label: "קבלה" }], ns = [...Nn, { id: "manage", label: "הנהלה" }];
function rs() {
  const [e, t] = G(false), n = () => t(true), r = () => {
    t(false), Z.abandonGame(), Z.refresh().catch(Z.showError);
  }, i = () => U().me, l = () => U().navigation.contact, s = (E) => {
    E.metaKey || E.ctrlKey || E.shiftKey || E.altKey || (E.preventDefault(), Z.setContact(true), Z.closeGame(), window.scrollTo(0, 0));
  }, u = () => i().role === "head" ? ts : i().role === "manager" ? ns : Nn, h = ci(() => i().role !== "head" && !U().game && !U().openingChapter), D = () => i().role === "player" && U().snapshot?.chapters.some((E) => E.open && E.unseen), m = () => !!(U().snapshot?.walletCelebration || U().snapshot?.walletDeduction), pointsUnread = () => demoPointsUnread(i()), f = (E) => E === "story" && D() ? "story-new-chapter" : E === "personal" && (pointsUnread() || m()) ? [pointsUnread() && "personal-points-update",m() && "personal-wallet-update"].filter(Boolean).join(" ") : E === "reception" && h.unseen() ? "reception-request-update" : void 0, y = () => !U().game && !U().openingChapter && i().role === "player" ? U().snapshot?.newChapterNotices?.[0] : void 0, [A, F] = G(false);
  H(() => { const player=i(); if(player?.id) demoPointsBaseline(player); });
  de(() => {
    const pointsStorage = e => { if(e.key===null||e.key.startsWith(demoPointsPrefix)) demoSignalPoints(); };
    window.addEventListener('storage',pointsStorage);
    ce(() => window.removeEventListener('storage',pointsStorage));
    const E = () => {
      document.hidden || U().game || U().openingChapter || U().navigation.tab === "personal" || Z.refresh().catch(() => {
      });
    }, w = (a) => {
      a.key === We && E();
    };
    window.addEventListener("storage", w), document.addEventListener("visibilitychange", E), ce(() => {
      window.removeEventListener("storage", w), document.removeEventListener("visibilitychange", E);
    });
  });
  function L(E) {
    A() || (F(true), Z.setTab("story"), requestAnimationFrame(() => {
      const a = [...document.querySelectorAll(".chapter-tile")].find((C) => C.dataset.chapterId === E)?.querySelector(".chapter-card");
      if (!a) {
        F(false);
        return;
      }
      a.focus({ preventScroll: true }), a.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }), Z.readChapterAlert(E, "notice").catch(Z.showError).finally(() => F(false));
    }));
  }
  return (() => {
    var E = Qa(), w = E.firstChild, a = w.firstChild, C = a.firstChild, _ = a.nextSibling, p = w.nextSibling, N = p.nextSibling;
    return N.firstChild, o(a, d(qe, { compact: true }), C), o(_, d(we, { get each() {
      return u();
    }, children: (j) => (() => {
      var B = Ya(), P = B.firstChild;
      return B.$$click = () => {
        Z.setTab(j.id), h.refresh(), Z.refresh().catch(Z.showError);
      }, o(P, () => j.label, null), o(P, d(O, { get when() {
        return f(j.id);
      }, get children() {
        var M = Xa();
        return H(() => Ot(M, `wallet-unseen-dot tab-dot ${j.id === "story" ? "story-tab-dot" : "wallet-tab-dot"}${j.id === "personal" && pointsUnread() ? " demo-points-dot" : ""}`)), M;
      } }), null), H((M) => {
        var q = i().role === "manager" && j.id === "manage", W = !l() && U().navigation.tab === j.id, V = !l() && U().navigation.tab === j.id ? "page" : void 0, X = f(j.id);
        return q !== M.e && B.classList.toggle("tab-manager-extra", M.e = q), W !== M.t && B.classList.toggle("tab-active", M.t = W), V !== M.a && R(B, "aria-current", M.a = V), X !== M.o && R(B, "aria-describedby", M.o = X), M;
      }, { e: void 0, t: void 0, a: void 0, o: void 0 }), B;
    })() }), null), o(_, d(O, { get when() {
      return D();
    }, get children() {
      return Ha();
    } }), null), o(_, d(O, { get when() {
      return h.unseen();
    }, get children() {
      return Ka();
    } }), null), o(_, d(O, { get when() {
      return m();
    }, get children() {
      return Za();
    } }), null), o(_, d(O, { get when() {
      return pointsUnread();
    }, get children() {
      const alert=document.createElement('span');alert.id='personal-points-update';alert.className='wallet-sr-only';alert.textContent='עדכון נקודות חדש בכרטיס האורח';return alert;
    } }), null), o(p, d(O, { get when() {
      return ae(() => !!(i().needsGenderPrompt && U().navigation.tab === "story" && !i().banned && !l() && !U().openingChapter))() && !U().game;
    }, get children() {
      return d(hi, {});
    } }), null), o(p, d(O, { get when() {
      return i().banned;
    }, get children() {
      return za();
    } }), null), o(p, d(Mt, { get children() {
      return [d(fe, { get when() {
        return l();
      }, get children() {
        return d(Mn, { returnToPrevious: () => Z.setContact(false) });
      } }), d(fe, { get when() {
        return U().openingChapter;
      }, keyed: true, children: (j) => d(Gt, { get title() {
        return j.title;
      }, onBack: n }) }), d(fe, { get when() {
        return U().game;
      }, keyed: true, children: (j) => d(Ua, { game: j, onBack: n }) }), d(fe, { get when() {
        return U().navigation.tab === "story";
      }, get children() {
        return d(Ti, {});
      } }), d(fe, { get when() {
        return U().navigation.tab === "leaders";
      }, get children() {
        return d(Mi, {});
      } }), d(fe, { get when() {
        return U().navigation.tab === "personal";
      }, get children() {
        return d(Ui, {});
      } }), d(fe, { get when() {
        return ae(() => U().navigation.tab === "reception")() && i().role !== "head";
      }, get children() {
        return d(ca, { openContact: s, get canContact() {
          return i().role === "player";
        }, get onSeen() {
          return h.update;
        } });
      } }), d(fe, { get when() {
        return ae(() => U().navigation.tab === "manage")() && i().role !== "player";
      }, get children() {
        return d(zl, {});
      } })];
    } }), null), o(E, d(O, { get when() {
      return e();
    }, get children() {
      return d(On, { stay: () => t(false), leave: r });
    } }), N), o(N, d(O, { get when() {
      return i().role === "player";
    }, get children() {
      var j = Ja();
      return j.$$click = s, j;
    } }), null), o(E, d(O, { get when() {
      return y();
    }, keyed: true, children: (j) => (() => {
      var B = es(), P = B.firstChild, M = P.firstChild, q = M.nextSibling;
      q.nextSibling;
      var W = P.nextSibling;
      return o(P, () => j.title, q), W.$$click = () => L(j.id), H(() => W.disabled = A()), B;
    })() }), null), E;
  })();
}
ie(["click"]);
var is = $("<main class=center-screen><footer class=player-footer><span dir=ltr>THE MOTEL</span><a href=#request>פנייה להנהלה"), ls = $('<section class="panel inset"><h1>הגישה למשחקים חסומה</h1><p>כל עוד החסימה פעילה, אי אפשר לשחק בפרקים או להשתמש בנקודות.</p><div class=button-row><button type=button class=button>בדיקה מחדש</button><button type=button class=button>יציאה מהחשבון');
function as() {
  const [e, t] = G(window.location.hash === "#request");
  return (() => {
    var n = is(), r = n.firstChild, i = r.firstChild, l = i.nextSibling;
    return o(n, d(qe, { compact: true }), r), o(n, d(O, { get when() {
      return e();
    }, get fallback() {
      return (() => {
        var s = ls(), u = s.firstChild, h = u.nextSibling, D = h.nextSibling, m = D.firstChild, f = m.nextSibling;
        return m.$$click = () => void Z.boot(), f.$$click = () => void Z.signOut().catch(Z.showError), s;
      })();
    }, get children() {
      return d(Mn, { blocked: true, returnToPrevious: () => t(false) });
    } }), r), o(n, d(O, { get when() {
      return !e();
    }, get children() {
      return d(Pn, { onSeen: () => {
      } });
    } }), r), l.$$click = (s) => {
      s.preventDefault(), t(true), window.scrollTo(0, 0);
    }, n;
  })();
}
ie(["click"]);
var ss = $('<div class=toast><span role=status></span><button aria-label="סגירת הודעה">×');
function us(e) {
  return (() => {
    var t = ss(), n = t.firstChild, r = n.nextSibling;
    return o(n, () => e.message), r.$$click = () => Z.notice(null), t;
  })();
}
ie(["click"]);
var os = $('<aside class=preview-update role=status><span>גרסת ניסיון חדשה זמינה.</span><a class="button button-small">רענון לגרסה החדשה');
function cs() {
  const [e, t] = G("");
  return de(() => {
    const n = 'script[type="module"][src]', r = document.querySelector(n)?.src;
    if (!r) return;
    const i = new URL(r), l = new AbortController();
    let s = 0, u = false;
    const h = async () => {
      const m = Date.now();
      if (!(u || e() || document.hidden || m - s < 3e4)) {
        s = m, u = true;
        try {
          const f = new URL(location.pathname, location.origin);
          f.searchParams.set("preview-check", String(m));
          const y = await fetch(f, { cache: "no-store", signal: l.signal });
          if (!y.ok) return;
          const F = new DOMParser().parseFromString(await y.text(), "text/html").querySelector(n)?.getAttribute("src");
          if (!F) return;
          const L = new URL(F, f);
          if (L.origin !== i.origin || L.pathname === i.pathname) return;
          const E = L.pathname.split("/").at(-1);
          if (!E || !/^index-[\w-]+\.js$/.test(E)) return;
          const w = new URL(location.href);
          w.searchParams.set("v", E.slice(6, -3)), t(w.href);
        } catch {
        } finally {
          u = false;
        }
      }
    };
    h();
    const D = window.setInterval(h, 12e4);
    window.addEventListener("focus", h), window.addEventListener("pageshow", h), document.addEventListener("visibilitychange", h), ce(() => {
      l.abort(), window.clearInterval(D), window.removeEventListener("focus", h), window.removeEventListener("pageshow", h), document.removeEventListener("visibilitychange", h);
    });
  }), d(O, { get when() {
    return e();
  }, get children() {
    var n = os(), r = n.firstChild, i = r.nextSibling;
    return H(() => R(i, "href", e())), n;
  } });
}
var ds = $("<main class=center-screen><p role=status>טוען את המוטל…"), fs = $("<main class=center-screen><p role=alert></p><button class=button>נסו שוב");
function hs() {
  return de(() => void Z.boot()), [d(Mt, { get fallback() {
    return d(Jr, {});
  }, get children() {
    return [d(fe, { get when() {
      return U().loading;
    }, get children() {
      var e = ds(), t = e.firstChild;
      return o(e, d(qe, { compact: true }), t), e;
    } }), d(fe, { get when() {
      return U().bootError;
    }, get children() {
      var e = fs(), t = e.firstChild, n = t.nextSibling;
      return o(e, d(qe, { compact: true }), t), o(t, () => U().bootError), n.$$click = () => void Z.boot(), e;
    } }), d(fe, { get when() {
      return U().me?.banned;
    }, get children() {
      return d(as, {});
    } }), d(fe, { get when() {
      return U().me?.profileComplete;
    }, get children() {
      return d(rs, {});
    } }), d(fe, { get when() {
      return U().me;
    }, get children() {
      return d(oi, {});
    } })];
  } }), ae(() => ae(() => true)() && d(cs, {})), d(O, { get when() {
    return U().notice;
  }, keyed: true, children: (e) => d(us, { message: e }) })];
}
ie(["click"]);
sr(() => d(hs, {}), document.getElementById("root"));
