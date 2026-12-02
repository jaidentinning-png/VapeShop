var e = 1024,
	t = 2048,
	n = 4096,
	r = 8192,
	i = 32768,
	a = 1 << 25,
	o = 65536,
	s = 1 << 18,
	c = 1 << 19,
	l = 1 << 20,
	u = 1 << 25,
	d = 1 << 21,
	f = 1 << 22,
	p = 1 << 23,
	m = 1 << 26,
	h = Symbol(`$state`),
	g = Symbol(`component`),
	_ = Symbol(`legacy props`),
	v = Symbol(``),
	y = Symbol(`attributes`),
	b = Symbol(`class`),
	x = Symbol(`style`),
	ee = Symbol(`text`),
	S = Symbol(`form reset`);
new (class extends Error {
	name = `StaleReactionError`;
	message = 'The reaction that called `getAbortSignal()` was re-run or destroyed';
})();
var te = !!globalThis.document?.contentType && globalThis.document.contentType.includes(`xml`),
	C = {},
	w = Symbol(`uninitialized`);
function ne() {
	console.warn(`https://svelte.dev/e/derived_inert`);
}
function re(e) {
	console.warn(`https://svelte.dev/e/hydration_mismatch`);
}
function ie() {
	console.warn(`https://svelte.dev/e/select_multiple_invalid_value`);
}
function ae() {
	console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`);
}
var T = !1;
function E(e) {
	T = e;
}
var D;
function O(e) {
	if (e === null) throw (re(), C);
	return (D = e);
}
function oe() {
	return O(X(D));
}
function se(e) {
	if (T) {
		if (X(D) !== null) throw (re(), C);
		D = e;
	}
}
function ce(e = 1) {
	if (T) {
		for (var t = e, n = D; t--;) n = X(n);
		D = n;
	}
}
function le(e = !0) {
	for (var t = 0, n = D; ;) {
		if (Z(n) === 8) {
			var r = di(n) ?? ``;
			if (r === `]`) {
				if (t === 0) return n;
				--t;
			} else
				(r === `[` ||
					r === `[!` ||
					r.startsWith(`[?`) ||
					(r[0] === `[` && !isNaN(Number(r.slice(1))))) &&
					(t += 1);
		}
		var i = X(n);
		(e && ci(n), (n = i));
	}
}
function ue(e) {
	if (!e || Z(e) !== 8) throw (re(), C);
	return di(e) ?? ``;
}
var de = Array.isArray,
	fe = Array.prototype.indexOf,
	pe = Array.prototype.includes,
	me = Array.from,
	he = Object.defineProperty,
	ge = Object.getOwnPropertyDescriptor,
	_e = Object.getOwnPropertyDescriptors,
	ve = Object.prototype,
	ye = Array.prototype,
	be = Object.getPrototypeOf,
	xe = Object.isExtensible,
	Se = () => {};
function Ce(e) {
	return e();
}
function we(e) {
	for (var t = 0; t < e.length; t++) e[t]();
}
function Te() {
	var e, t;
	return {
		promise: new Promise((n, r) => {
			((e = n), (t = r));
		}),
		resolve: e,
		reject: t
	};
}
function Ee(e) {
	var t = B;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	De(e, t);
}
function De(e, t) {
	if (e === C) throw e;
	if (!(t !== null && t.f & 16384)) {
		for (; t !== null;) {
			if (t.f & 128 && !(t.f & 33570816)) {
				if (!(t.f & 32768)) throw e;
				try {
					t.b.error(e);
					return;
				} catch (t) {
					e = t;
				}
			}
			t = t.parent;
		}
		throw e;
	}
}
function Oe(e) {
	throw Error(`https://svelte.dev/e/lifecycle_outside_component`);
}
function ke(e, t, n) {
	throw Error(`https://svelte.dev/e/each_key_duplicate`);
}
function Ae(e) {
	throw Error(`https://svelte.dev/e/effect_in_teardown`);
}
function je() {
	throw Error(`https://svelte.dev/e/effect_in_unowned_derived`);
}
function Me(e) {
	throw Error(`https://svelte.dev/e/effect_orphan`);
}
function Ne() {
	throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`);
}
function Pe() {
	throw Error(`https://svelte.dev/e/hydration_failed`);
}
function Fe() {
	throw Error(`https://svelte.dev/e/invalid_bundler_config`);
}
function Ie(e) {
	throw Error(`https://svelte.dev/e/props_invalid_value`);
}
function Le() {
	throw Error(`https://svelte.dev/e/state_descriptors_fixed`);
}
function Re() {
	throw Error(`https://svelte.dev/e/state_prototype_fixed`);
}
function ze() {
	throw Error(`https://svelte.dev/e/state_unsafe_mutation`);
}
function Be() {
	throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`);
}
var Ve = !1;
function He() {
	Ve = !0;
}
var k = null;
function Ue(e) {
	k = e;
}
function We(e, t = !1, n) {
	k = {
		p: k,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: B,
		l: Ve && !t ? { s: null, u: null, $: [] } : null
	};
}
function Ge(e) {
	var t = k,
		n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) dn(r);
	}
	return (e !== void 0 && (t.x = e), (t.i = !0), (k = t.p), Ke(e));
}
function Ke(e = {}) {
	return (he(e, g, { value: !0 }), e);
}
function qe() {
	return !Ve || (k !== null && k.l === null);
}
var Je = [];
function Ye() {
	var e = Je;
	((Je = []), we(e));
}
function Xe(e) {
	if (Je.length === 0 && !Lt) {
		var t = Je;
		queueMicrotask(() => {
			t === Je && Ye();
		});
	}
	Je.push(e);
}
function Ze() {
	for (; Je.length > 0;) Ye();
}
function Qe(e) {
	return e === this.v;
}
function $e(e, t) {
	return e == e ? e !== t || (typeof e == `object` && !!e) || typeof e == `function` : t == t;
}
function et(e) {
	return !$e(e, this.v);
}
var tt = null;
function nt(e, t, n, r) {
	r(t.map(qe() ? ot : lt));
}
function rt(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
var it = ~(t | n | e);
function A(e, t) {
	e.f = (e.f & it) | t;
}
function at(t) {
	t.f & 512 || t.edges === null ? A(t, e) : A(t, n);
}
function ot(e) {
	var n = 2 | t;
	return (
		B !== null && (B.f |= c),
		{
			ctx: k,
			deps: null,
			dv: null,
			edges: null,
			effects: null,
			equals: Qe,
			f: n,
			fn: e,
			reactions: null,
			rv: 0,
			v: w,
			wv: 0,
			parent: B,
			ac: null
		}
	);
}
var st = Symbol(`obsolete`);
function ct(e) {
	let t = ot(e);
	return (Vn(t), t);
}
function lt(e) {
	let t = ot(e);
	return ((t.equals = et), t);
}
function ut(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) I(t[n]);
	}
}
function dt(e) {
	var t = B,
		n = e.parent;
	if (!Ln && n !== null && e.v !== w && n.f & 24576) return (ne(), at(e), e.v);
	V(n);
	try {
		return (ut(e), ur(e));
	} finally {
		V(t);
	}
}
function ft(e) {
	var t = e;
	if (ir(t)) {
		var n = P?.records,
			r = n?.get(t);
		r !== void 0 && tr(r.deps, r.dv) ? (n.delete(t), _r(t, r)) : dt(t);
	}
}
function pt(e) {
	var t = Pt,
		n = t.get(e);
	if (n !== void 0 || (q !== null && !(e.f & 512) && ((n = Zn(e)), n !== void 0))) return n;
	var r = Jn,
		i = P,
		a = N.get(e),
		o = a ?? e,
		s = a === void 0 ? (e.f & m) !== 0 : a.assigned,
		c = i.get_record(e);
	return (
		s && !nr((c ?? e).deps, o.wv)
			? (n = o)
			: c !== void 0 && tr(c.deps, c.dv)
				? (n = c)
				: a === void 0 && !s && e.dv !== null && tr(e.deps, e.dv)
					? (n = e)
					: (dt(e), (n = i.records?.get(e) ?? e)),
		e.f & 512 ? t.set(e, n) : q !== null && Qn(e, n, r),
		n
	);
}
function mt(e) {
	if (e.effects !== null)
		for (let t of e.effects)
			(t.teardown || t.f & 0x8000000) &&
				(t.teardown?.(), t.fn !== null && (t.teardown = Se), Sr(t), Sn(t));
}
function ht(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && Cr(t);
}
var gt = new Set(),
	_t = !1;
function vt(e, t) {
	return { f: 0, v: e, reactions: null, equals: Qe, rv: 0, wv: 0 };
}
function yt(e, t) {
	let n = vt(e, t);
	return (Vn(n), n);
}
function bt(e, t = !1, n = !0) {
	let r = vt(e);
	return (t || (r.equals = et), Ve && n && k !== null && k.l !== null && (k.l.s ??= []).push(r), r);
}
function xt(e) {
	L !== null && (!R || L.f & 131072) && qe() && L.f & 4325394 && (H === null || !H.has(e)) && ze();
}
function St(e, t, n = !1) {
	return (xt(e), Ct(e, t, n));
}
function Ct(e, t, n = !1) {
	return wt(e, n ? Mr(t) : t, zt);
}
function wt(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608),
		i = N?.get(e);
	if (!r || (i !== void 0 && (i.e || !e.equals.call(i, t)))) {
		var a = Gt.ensure();
		((e.f & 67110914) == 2050 && dt(e),
			a.capture(e, t, r, !1, n),
			qe() && B !== null && B.f & 1024 && !(B.f & 96) && (G === null ? Un([e]) : G.push(e)));
	} else Ln && Nt(e);
	return t;
}
function Tt() {
	((_t = !1), nn(Et));
}
function Et() {
	for (let e of gt) {
		e.f & 1024 && A(e, n);
		let t;
		try {
			t = ir(e);
		} catch {
			t = !0;
		}
		t && Cr(e);
	}
	gt.clear();
}
function Dt(e) {
	Ct(e, e.v + 1);
}
var Ot = null,
	kt = null,
	j = null,
	At = null,
	M = null;
function jt(e) {
	M = e;
}
function Mt(e) {
	var t = (M = {
		reverted_values: new Map(M?.reverted_values),
		derived_cache: new Map(),
		parent: M
	});
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function Nt(e) {
	for (var t = M; t !== null; t = t.parent) (t.reverted_values.delete(e), t.derived_cache.clear());
}
var N = null,
	Pt = null,
	P = null,
	Ft = null,
	It = new Set(),
	Lt = !1,
	Rt = null,
	zt = null,
	Bt = 0,
	Vt = null,
	Ht = 0,
	Ut = 1,
	Wt = null,
	Gt = class r {
		id = Ut++;
		started = !1;
		linked = !0;
		prev = null;
		next = null;
		async_deriveds = new Map();
		current = new Map();
		previous = new Map();
		records = null;
		folded = [];
		#e = new Map();
		#t = new Map();
		#n = new Map();
		#r = null;
		#i = new Map();
		#a = [];
		#o = new Set();
		#s = new Set();
		is_fork = !1;
		merged = null;
		merge_requests = new Set();
		#c = !1;
		constructor() {
			(kt === null ? (Ot = kt = this) : ((kt.next = this), (this.prev = kt)), (kt = this));
		}
		#l() {
			return !1;
		}
		#u(e) {
			return this.#o.has(e) || (!!(e.f & 33554432) && !this.#s.has(e));
		}
		is_skipped(e) {
			for (var t = e; t !== null; t = t.parent) if (this.#u(t)) return !0;
			return !1;
		}
		is_blocked_by(e, t = null) {
			return !1;
		}
		skip_effect(e) {
			(this.#o.add(e), this.#s.delete(e));
		}
		unskip_effect(e) {
			((this.#o.delete(e) ||
				(!this.#s.has(e) && (e.f & 33554432 || this.folded.some((t) => t.#o.has(e))))) &&
				this.revalidate_branch(e),
				this.#s.add(e));
		}
		unskip_new_effect(e) {
			this.#s.add(e);
		}
		revalidate_branch(e) {
			for (var t = e.first; t !== null; t = t.next) {
				var r = t.f;
				!(r & 24576) &&
					!this.#u(t) &&
					(!(r & 131168) && t.fn !== null && this.schedule(t, n), this.revalidate_branch(t));
			}
		}
		#d() {
			var t = [];
			for (let a of this.#a)
				if (!(a.f & 16384 || !(a.f & 6144))) {
					for (var n = a, r = !1; n.parent !== null;) {
						n = n.parent;
						var i = n.f;
						if (i & 96) {
							if (!(i & 1024)) {
								r = !0;
								break;
							}
							n.f ^= e;
						}
					}
					r || t.push(n);
				}
			return ((this.#a = []), t);
		}
		#f() {
			for (var e = this; e !== null;) e = e.#p();
		}
		#p() {
			if (
				((j = At = this),
				M?.derived_cache.clear(),
				(this.started = !0),
				(Wt = this.id),
				this.#i.size > 0)
			) {
				for (let [e, t] of this.#i) this.#x(e, t);
				this.#i.clear();
			}
			this.activate();
			for (var e = (Rt = []), t = [], i = [], a = (zt = []); this.#a.length > 0;) {
				Bt++ > 1e3 && (this.#C(), qt());
				for (let n of this.#d())
					try {
						this.#m(n, e, t, i);
					} catch (e) {
						throw (rn(n, !0), this.#l() || this.discard(), e);
					}
				if (this.#a.length > 0) {
					for (let e of t) this.#a.push(e);
					for (let t of e) this.#a.push(t);
					((t.length = 0), (e.length = 0));
				}
			}
			if (((j = null), a.length > 0)) {
				var o = r.ensure();
				for (let e of a) e.f & 1024 || o.schedule(e, n);
			}
			if (((Rt = null), (zt = null), this.merge_requests.size > 0)) {
				let n = Array.from(this.merge_requests, rt)
					.filter((e) => e !== this && e.linked && !e.is_fork)
					.sort((e, t) => e.id - t.id);
				if ((this.merge_requests.clear(), n.length > 0)) {
					(this.#y(t), this.#y(e));
					for (var s = this, c = n.length; c--;) {
						var l = n[c];
						l !== s && (l.#_(s), (s = l));
					}
					return s;
				}
			}
			if (this.#l()) {
				(this.#y(t), this.#y(e));
				for (let e of this.#o) rn(e);
				return a.length > 0 ? j : null;
			}
			let u = this.#h();
			if (u) return (this.#y(t), this.#y(e), u.#_(this), u);
			for (let t of i) t.is_pending && t.is_ready(this) && t.reveal(e);
			(this.#S(!0), this.#b(this.#e));
			var d = Jt,
				f = Yt;
			try {
				((Jt = !0), $t(e, $t(t)));
			} finally {
				((Jt = d), (Yt = f));
			}
			this.#r?.resolve();
			var p = j;
			if (
				(this.#n.size === 0 && (this.#a.length === 0 || p !== null) && this.#C(),
				p !== null && M !== null)
			)
				for (let [e, t] of M.reverted_values)
					p.previous.get(e)?.wv !== t.wv && M.reverted_values.delete(e);
			return p;
		}
		#m(t, n, r, i) {
			t.f ^= e;
			for (var a = t.first; a !== null;) {
				var o = a.f,
					s = !!(o & 96);
				if (!((s && o & 1024) || o & 139264 || this.#u(a)) && a.fn !== null) {
					s ? (a.f ^= e) : o & 4 ? n.push(a) : ir(a) && Cr(a);
					var c = a.first;
					if (c !== null) {
						a = c;
						continue;
					}
				}
				for (; a !== null;) {
					if ((a.f & 16512) == 128) {
						var l = a.b;
						l.is_pending && l.is_ready(this) && i.push(l);
					}
					var u = a.next;
					if (u !== null) {
						a = u;
						break;
					}
					a = a.parent;
				}
			}
		}
		#h() {
			for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && this.#g(e)) return e;
			return null;
		}
		#g(e) {
			for (let t of this.current.keys()) if (e.current.has(t)) return !0;
			return !1;
		}
		#_(e) {
			for (let t of e.merge_requests) this.merge_requests.add(t);
			e.merge_requests.clear();
			for (let [t, n] of e.current) {
				if (!this.previous.has(t)) {
					let n = e.previous.get(t);
					n && this.previous.set(t, n);
				}
				this.current.set(t, n);
			}
			for (let [t, n] of e.async_deriveds) {
				let e = this.async_deriveds.get(t);
				(e && e !== n && n.promise.then(e.resolve, e.reject), this.async_deriveds.set(t, n));
			}
			for (let [t, n] of e.records ?? [])
				t.f & 16 ||
					(this.records?.get(t), (this.records ??= new Map()).set(t, n), e.records?.delete(t));
			if ((e.async_deriveds.clear(), e.#n.size > 0)) {
				for (let [t, n] of e.#n) this.#n.set(t, (this.#n.get(t) ?? 0) + n);
				e.#n.clear();
			}
			if (e.#i.size > 0) {
				for (let [t, n] of e.#i) this.#v(t, n);
				e.#i.clear();
			}
			let t = () => e.discard();
			(this.oncommit(t), this.ondiscard(t), (e.merged = this), e.#C());
		}
		#v(e, t) {
			(t === 2048 || this.#i.get(e) !== 2048) && this.#i.set(e, t);
		}
		#y(r) {
			for (var i = 0; i < r.length; i += 1) {
				var a = r[i],
					o = a.f & (t | n);
				o !== 0 && (this.#v(a, a.dv === null ? n : o), A(a, e));
			}
		}
		capture(e, n, r, i = !1, a = null) {
			var o = this.previous.get(e),
				s = en(this, e);
			(o === void 0 &&
				((o = s?.previous.get(e)),
				o === void 0 &&
					e.v !== w &&
					(o = { v: e.v, wv: e.wv, e: (e.f & p) !== 0, assigned: (e.f & m) !== 0 }),
				o !== void 0 && this.previous.set(e, o)),
				Ln ? Nt(e) : o !== void 0 && (M?.reverted_values.set(e, o), M?.derived_cache.clear()));
			var c = { v: n, wv: r ? e.wv : $n(), e: i, assigned: !!(e.f & 2), async: (e.f & f) !== 0 };
			(this.current.set(e, c),
				Jt && (Yt ??= new Set()).add(e),
				N?.set(e, c),
				r && Yn(),
				Pt?.delete(e),
				!this.is_fork && s !== null && s.previous.set(e, c),
				!this.is_fork && !r && s === null && tn(e, c),
				r ||
					((Vt = null),
					(Ht = 0),
					this.mark(e, t, a),
					(Vt = null),
					pn && gt.size > 0 && !_t && Tt()));
		}
		deactivate() {
			j = At = N = Pt = P = null;
		}
		flush() {
			var e = Mt(this.previous);
			try {
				if ((this.#f(), It.size > 0)) for (let e of It) (It.delete(e), e.linked && !e.#c && e.#f());
			} finally {
				((Bt = 0), (Ft = null), (Rt = null), (zt = null), (M = e.parent), this.deactivate());
			}
		}
		discard() {
			this.#b(this.#t);
			for (let e of this.async_deriveds.values()) e.reject(st);
			(this.#C(), this.#r?.resolve());
		}
		commit_writes() {}
		increment(e) {}
		decrement(e) {}
		oncommit(e) {
			this.#e.set(e, Zt?.size ? Zt : null);
		}
		ondiscard(e) {
			this.#t.set(e, Zt?.size ? Zt : null);
		}
		#b(e) {
			(Y(() => {
				for (let [n, r] of e)
					if (r === null) n(this);
					else {
						var t = Mt();
						for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
						try {
							n(this);
						} finally {
							M = t.parent;
						}
					}
			}),
				e.clear());
		}
		settled() {
			return (this.#r ??= Te()).promise;
		}
		static ensure() {
			if (j === null) {
				let e = (j = new r());
				At === null &&
					!Lt &&
					Xe(() => {
						e.started || e.flush();
					});
			}
			return j;
		}
		activate() {
			((j = this), (P = this), Wt !== this.id && (Wt = null), (N = Pt = null));
		}
		get_record(e) {
			for (var t = this.records?.get(e), n = this.folded.length; t === void 0 && n--;)
				t = this.folded[n].records?.get(e);
			return t;
		}
		mark(e, r, i = null) {
			var a = e.reactions;
			if (a !== null) {
				var o = qe(),
					s = a.length;
				if (((Ht += s), Ht > 1e5 && Vt === null && (Vt = new Set()), Vt !== null)) {
					if (Vt.has(e)) return;
					Vt.add(e);
				}
				for (var c = 0; c < s; c++) {
					var l = a[c],
						u = l.f;
					if (o || l !== B) {
						var d = (u & t) === 0;
						if (pn && u & 131072) this.is_fork || (d && A(l, r), gt.add(l));
						else if (u & 2) {
							d && A(l, r);
							var f = l;
							(Pt?.delete(f), this.mark(f, n, i));
						} else if (d) {
							var p = l;
							(u & 16 && Xt !== null && (A(p, r), Xt.add(p)),
								i === null ? this.schedule(p, r) : (A(p, r), i.push(p)));
						}
					}
				}
			}
		}
		schedule(e, t) {
			if (((Ft = e), P !== null && P !== this && e !== L)) this.#v(e, e.f & 2097152 ? t : n);
			else {
				if (At !== this && L === null) {
					if (this.prev !== null || this.next !== null || this.is_fork) {
						this.#v(e, n);
						return;
					}
					t = n;
				}
				this.#x(e, t);
			}
		}
		#x(e, t) {
			(e.f & 2048 || A(e, t), this.#a.push(e));
		}
		#S(e = !1) {
			var t = this.records;
			if (t !== null) {
				this.records = null;
				for (let [r, i] of t)
					if (!(r.f & 16386)) {
						var n = !!(r.f & 4194304) && sr(i) && !sr(r);
						if (e && !n && (_r(r, i), r.f & 4194304))
							for (let e = Ot; e !== null; e = e.next)
								e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(st);
						yr(r);
					}
			}
		}
		#C() {
			if (this.linked) {
				var e = this.prev,
					t = this.next;
				(e === null ? (Ot = t) : (e.next = t),
					t === null ? (kt = e) : (t.prev = e),
					(this.linked = !1),
					this.#S());
			}
		}
	};
function Kt(e) {
	var t = Lt,
		n = P === j ? null : P;
	Lt = !0;
	try {
		var r;
		for (e && (Kt(), (r = e())); ;) {
			if ((Ze(), j === null)) return r;
			j.flush();
		}
	} finally {
		((Lt = t), (P = n));
	}
}
function qt() {
	try {
		Ne();
	} catch (e) {
		De(e, Ft);
	}
}
var Jt = !1,
	Yt = null,
	Xt = null,
	Zt = null;
function Qt(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return (t.defer_effect(e), !0);
	return !1;
}
function $t(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !j?.is_skipped(i) && !Qt(i) && ir(i)) {
			Xt = new Set();
			var a = Wn;
			if (
				(Cr(i),
				i.edges === null &&
					i.first === null &&
					i.nodes === null &&
					i.teardown === null &&
					i.ac === null &&
					Tn(i),
				Xt?.size > 0)
			) {
				var o = M;
				t !== null && Mt(t);
				var s = Zt;
				Zt = new Map(t);
				try {
					for (let e of Xt) {
						if (e.f & 24576 || j?.is_skipped(e)) continue;
						let t = [e],
							n = e.parent;
						for (; n !== null;) (Xt.has(n) && (Xt.delete(n), t.push(n)), (n = n.parent));
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || j?.is_skipped(n) || Cr(n);
						}
					}
				} finally {
					((Zt = s), Xt?.clear(), (M = o));
				}
			}
			if (Wn !== a && j !== null && Yt !== null)
				for (let e of Yt) {
					var c = j.current.get(e);
					c !== void 0 && c.wv > a && (t ??= new Map()).set(e, c);
				}
		}
		Yt?.clear();
	}
	return ((Xt = null), t);
}
function en(e, t) {
	for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
	return n;
}
function tn(e, t) {
	(Yn(),
		(e.v = t.v),
		(e.wv = t.wv),
		(e.f = t.e ? e.f | p : e.f & ~p),
		e.f & 2 && ((e.f |= m), at(e)));
}
function nn(e) {
	var t = N,
		n = Pt,
		r = P;
	N = Pt = P = null;
	try {
		e();
	} finally {
		((N = t), (Pt = n), (P = r));
	}
}
function rn(t, n = !1) {
	if (!(!n && t.f & 32 && t.f & 1024)) {
		A(t, e);
		for (var r = t.first; r !== null;) (rn(r, n), (r = r.next));
	}
}
function an(e) {
	(B === null && (L === null && Me(e), je()), Ln && Ae(e));
}
function on(e, t) {
	var n = t.last;
	n === null ? (t.last = t.first = e) : ((n.next = e), (e.prev = n), (t.last = e));
}
function sn(e, n) {
	var i = B;
	i !== null && i.f & 8192 && (e |= r);
	var a = {
			ctx: k,
			deps: null,
			dv: null,
			edges: null,
			nodes: null,
			f: e | t | 512,
			first: null,
			fn: n,
			last: null,
			next: null,
			parent: i,
			b: i && i.b,
			prev: null,
			teardown: null,
			wv: 0,
			ac: null,
			r: tt
		},
		s = a;
	if (e & 4) Rt === null ? Gt.ensure().schedule(a, t) : Rt.push(a);
	else if (n !== null) {
		try {
			Cr(a);
		} catch (e) {
			throw (I(a), e);
		}
		s.edges === null &&
			s.teardown === null &&
			s.nodes === null &&
			s.first === s.last &&
			!(s.f & 524288) &&
			((s = s.first), e & 16 && e & 65536 && s !== null && (s.f |= o));
	}
	if (s !== null && ((s.parent = i), i !== null && on(s, i), L !== null && L.f & 2 && !(e & 64))) {
		var c = L;
		(c.effects ??= []).push(s);
	}
	return a;
}
function cn() {
	return L !== null && !R;
}
function ln(t) {
	let n = sn(8, null);
	return (A(n, e), (n.teardown = t), n);
}
function un(e) {
	an(`$effect`);
	var t = B.f;
	if (!L && t & 32 && k !== null && !k.i) {
		var n = k;
		(n.e ??= []).push(e);
	} else return dn(e);
}
function dn(e) {
	return sn(4 | l, e);
}
function fn(e) {
	return (an(`$effect.pre`), sn(8 | l, e));
}
var pn = !1;
function mn(e) {
	Gt.ensure();
	let t = sn(64 | c, e);
	return (e = {}) =>
		new Promise((n) => {
			e.outro
				? En(t, () => {
						(I(t), n(void 0));
					})
				: (I(t), n(void 0));
		});
}
function hn(e) {
	return sn(4, e);
}
function gn(e, t) {
	var n = k,
		r = { effect: null, ran: !1, deps: e };
	(n.l.$.push(r),
		(r.effect = vn(() => {
			if ((e(), !r.ran)) {
				r.ran = !0;
				var n = B;
				try {
					(V(n.parent), Y(t));
				} finally {
					V(n);
				}
			}
		})));
}
function _n() {
	var e = k;
	vn(() => {
		for (var t of e.l.$) {
			t.deps();
			var r = t.effect;
			(r.f & 1024 && r.edges !== null && A(r, n), ir(r) && Cr(r), (t.ran = !1));
		}
	});
}
function vn(e, t = 0) {
	return sn(8 | t, e);
}
function yn(e, t = [], n = [], r = []) {
	nt(r, t, n, (t) => {
		sn(8, () => {
			e(...t.map(J));
		});
	});
}
function bn(e, t = 0) {
	return sn(16 | t, e);
}
function F(e) {
	return sn(32 | c, e);
}
function xn(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = Ln,
			r = Rn,
			i = M,
			a = L;
		(zn(!0), z(null));
		try {
			t.call(null);
		} catch (t) {
			De(t, e.parent);
		} finally {
			(zn(n, r), jt(i), z(a));
		}
	}
}
function Sn(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		var r = n.next;
		(n.f & 64 ? (n.parent = null) : I(n, t), (n = r));
	}
}
function Cn(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		(t.f & 32 || I(t), (t = n));
	}
}
function I(e, t = !0) {
	var n = !1;
	try {
		((t || e.f & 262144) &&
			e.nodes !== null &&
			e.nodes.end !== null &&
			(wn(e.nodes.start, e.nodes.end), (n = !0)),
			(e.f |= a),
			Sn(e, t && !n),
			Sr(e));
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		xn(e);
	} finally {
	}
	((e.f ^= a), (e.f |= 16384));
	var i = e.parent;
	(i !== null && i.first !== null && Tn(e),
		(e.next =
			e.prev =
			e.teardown =
			e.ctx =
			e.deps =
			e.dv =
			e.edges =
			e.fn =
			e.nodes =
			e.ac =
			e.b =
			e.r =
				null));
}
function wn(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : X(e);
		(ci(e), (e = n));
	}
}
function Tn(e) {
	var t = e.parent,
		n = e.prev,
		r = e.next;
	(n !== null && (n.next = r),
		r !== null && (r.prev = n),
		t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n)));
}
function En(e, t, n = !0) {
	var r = [];
	((e.f |= 256), Dn(e, r, !0));
	var i = () => {
			(n && I(e), t && t());
		},
		a = r.length;
	if (a > 0) {
		var o = M,
			s = () => {
				if (!--a) {
					var e = M;
					try {
						(o && (o.derived_cache.clear(), jt(o)), i());
					} finally {
						o && jt(e);
					}
				}
			};
		for (var c of r) c.out(s);
	} else i();
}
function Dn(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= r;
		var i = e.nodes && e.nodes.t;
		if (i !== null) for (let e of i) (e.is_global || n) && t.push(e);
		for (var a = e.first; a !== null;) {
			var o = a.next;
			if (!(a.f & 64)) {
				var s = !!(a.f & 65536) || (!!(a.f & 32) && !!(e.f & 16));
				Dn(a, t, s ? n : !1);
			}
			a = o;
		}
	}
}
function On(e) {
	((e.f &= -257), kn(e, !0));
}
function kn(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		((e.f ^= r), e.f & 1024 || Gt.ensure().schedule(e, n));
		for (var i = e.first; i !== null;) {
			var a = i.next,
				o = !!(i.f & 65536) || !!(i.f & 32);
			(kn(i, o ? t : !1), (i = a));
		}
		var s = e.nodes && e.nodes.t;
		if (s !== null) for (let e of s) (e.is_global || t) && e.in();
	}
}
function An(e, t) {
	if (e.nodes)
		try {
			for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
				var i = n === r ? null : X(n);
				(Q(t, n), (n = i));
			}
		} finally {
		}
}
var jn = null;
function Mn(e) {
	T && Wr(e) !== null && Yr(e);
}
var Nn = !1;
function Pn() {
	Nn ||
		((Nn = !0),
		yi(
			document,
			`reset`,
			(e) => {
				Promise.resolve().then(() => {
					if (!e.defaultPrevented) for (let t of e.target.elements) t[S]?.();
				});
			},
			{ capture: !0 }
		));
}
function Fn(e) {
	var t = L,
		n = B;
	(z(null), V(null));
	try {
		return e();
	} finally {
		(z(t), V(n));
	}
}
function In(e, t, n, r = n) {
	e.addEventListener(t, () => Fn(n));
	let i = e[S];
	((e[S] = i
		? () => {
				(i(), r(!0));
			}
		: () => r(!0)),
		Pn());
}
var Ln = !1,
	Rn = 0;
function zn(e, t = Wn) {
	((Ln = e), (Rn = t));
}
var Bn = { v: void 0, wv: 0, e: !1, assigned: !1 },
	L = null,
	R = !1;
function z(e) {
	L = e;
}
var B = null;
function V(e) {
	B = e;
}
var H = null;
function Vn(e) {
	L !== null && (L.f & 2097152 || L.f & 2) && (H ??= new Set()).add(e);
}
var U = null,
	W = 0,
	Hn = null,
	G = null;
function Un(e) {
	G = e;
}
var Wn = 1,
	Gn = 0,
	Kn = Gn;
function qn(e) {
	Kn = e;
}
var K = 0,
	q = null,
	Jn = 0;
function Yn() {
	K !== 0 && (q?.clear(), Jn++);
}
function Xn() {
	((K = 0), (q = null));
}
function Zn(e) {
	if (q !== null) {
		var t = q.get(e);
		if (t && t.entry.wv === t.wv) return t.entry;
	}
}
function Qn(e, t, n) {
	q !== null && n === Jn && q.set(e, { entry: t, wv: t.wv });
}
function $n(e = !1) {
	return (e || Yn(), ++Wn);
}
function er(e) {
	return N === null ? (ft(e), e.wv) : e.f & 2 ? pt(e).wv : (N.get(e) ?? e).wv;
}
function tr(e, t) {
	if (e !== null) {
		K !== 0 && N !== null && ((K += t.length), K > 1e5 && (q ??= new Map()));
		for (var n = 0; n < t.length; n++) if (er(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function nr(e, t, n = null) {
	if (e !== null)
		for (var r = 0; r < e.length; r++) {
			var i = e[r];
			if (i.f & 2) {
				var a = i;
				if ((N === null ? ft(i) : (a = pt(i)), a.wv > t)) {
					if (a === i ? i.f & 67108864 : !(`dv` in a)) return !0;
					if (n === null) n = new Set();
					else if (n.has(a)) continue;
					if (nr(a.deps, t, n)) return !0;
					n.add(a);
				}
			} else if (er(i) > t) return !0;
		}
	return !1;
}
function rr(e) {
	return (!!(e.f & 4194320) && P?.get_record(e)) || e;
}
function ir(t) {
	var n = t.f;
	if (!(n & 6144)) return !1;
	if (n & 67108864) {
		if (nr(t.deps, t.wv)) return !0;
	} else if (n & 2048) return !0;
	else {
		var r = rr(t),
			i = r.deps,
			a = r.dv;
		if (a === null) return !0;
		if (N === null) {
			var o = K !== 0,
				s = Jn;
			if (o && ((K += a.length), K > 1e5 && ((q ??= new Map()), !(n & 512) && q.get(t) === null)))
				return !1;
			for (var c = 0, l = a.length; c < l; c++) {
				var u = i[c];
				if ((ft(u), u.wv !== a[c])) return !0;
			}
			o && (n & 514) == 2 && s === Jn && q?.set(t, null);
		} else if (!tr(i, a)) return !0;
	}
	return (n & 512 && A(t, e), !1);
}
function ar(e, r, i = !0) {
	var a = e.reactions;
	if (a !== null && !(H !== null && H.has(e)))
		for (var o = 0; o < a.length; o++) {
			var s = a[o];
			s.f & 2 ? ar(s, r, !1) : r === s && j.schedule(s, i ? t : n);
		}
}
var or = null;
function sr({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function cr(e, t) {
	return (
		e !== null &&
		!e.is_fork &&
		!t.is_fork &&
		t.id < e.id &&
		(N === null || t.previous.size === 0 || e.folded.includes(t))
	);
}
function lr(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : P !== null && P === j;
}
function ur(e) {
	var t = U,
		n = W,
		r = Hn,
		a = G,
		o = L,
		s = H,
		c = k,
		l = R,
		u = Kn,
		f = e.f;
	((U = null),
		(W = 0),
		(Hn = null),
		(G = null),
		(L = f & 96 ? null : e),
		(H = null),
		Ue(e.ctx),
		(R = !1),
		(Kn = ++Gn));
	var p = or;
	or = null;
	try {
		e.f |= d;
		var m = (0, e.fn)();
		if (
			((e.f |= i),
			dr(e, f, m, !1),
			qe() && G !== null && !R && (U !== null || W > 0) && !(e.f & 6146))
		)
			for (var h = 0; h < G.length; h++) ar(G[h], e);
		if (o !== null && o !== e) {
			if ((Gn++, o.deps !== null)) for (let e = 0; e < n; e += 1) o.deps[e].rv = Gn;
			if (t !== null) for (let e of t) e.rv = Gn;
			G !== null && (a === null ? (a = G) : a.push(...G));
		}
		return m;
	} catch (t) {
		var g = t;
		try {
			g = Ee(t);
		} finally {
			dr(e, f, g, g === t);
		}
		return g;
	} finally {
		(or?.signal,
			(e.f ^= d),
			(U = t),
			(W = n),
			(Hn = r),
			(G = a),
			(L = o),
			(H = s),
			Ue(c),
			(R = l),
			(Kn = u),
			(or = p));
	}
}
function dr(e, t, n, r) {
	var i = e.deps,
		a = W + (U === null ? 0 : U.length),
		o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && Ln) {
			for (var s = 0, c = 0; c < a; c++) {
				var l = c < W ? i[c] : U[c - W];
				s = Math.max(s, kr(l));
			}
			Bn = { v: n, wv: s, e: r, assigned: (t & m) !== 0 };
		} else if (
			(t & 2 && N === null && Ot !== null && Ot.next !== null && mr(e, t),
			U === null && N === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320))
		) {
			for (var u = 0; u < a; u++) o[u] = i[u].wv;
			(o.length !== a && (o.length = a), t & 2 && fr(e, n, r));
		} else pr(e, t, a, n, r);
	}
}
function fr(e, t, n) {
	var r = e.f & ~m;
	((n || r & 8388608 || !e.equals(t)) && ((e.v = t), (e.wv = $n(!0)), (r = n ? r | p : r & ~p)),
		(e.f = r),
		at(e));
}
function pr(e, t, n, r, i) {
	var a = lr(t);
	if (N !== null && t & 2) {
		var o = N.get(e);
		o !== void 0 && o.wv !== e.wv && (a = !0);
	}
	var s = e.deps,
		c = s;
	(U !== null || W !== s?.length) && (c = W === 0 ? U : s.slice(0, W).concat(U ?? []));
	for (var l = !a && N === null && e.dv !== null ? e.dv : [], u = 0; u < n; u++) {
		var d = c[u];
		((l[u] = hr(d)), N !== null && t & 2 && (l[u] !== d.wv || (d.f & 1026) == 2) && (a = !0));
	}
	(l.length !== n && (l.length = n), !a && N !== null && t & 2 && mr(e, t));
	var f = a || vr(e),
		p = cn() && !!(e.f & 512),
		m = e.edges;
	if (a && m !== null) {
		if (U !== null) {
			e.edges = m = m.slice();
			for (d of U) pe.call(m, d) || (m.push(d), p && (d.reactions ??= []).push(e));
		}
	} else if (!f && m === s) {
		if (m !== null) for (u = W; u < m.length; u++) xr(e, m[u]);
		if (p && U !== null) for (d of U) (d.reactions ??= []).push(e);
		e.edges = c;
	} else {
		var h = new Set(c);
		if (f)
			for (var g = Ot; g !== null; g = g.next) for (d of g.records?.get(e)?.deps ?? []) h.add(d);
		var _ = f ? Array.from(h) : c;
		for (d of m ?? []) h.delete(d) || xr(e, d);
		if (p) for (d of h) (d.reactions ??= []).push(e);
		e.edges = _;
	}
	if (a) {
		var v = P;
		(v.records ??= new Map()).set(
			e,
			t & 2
				? { deps: c, dv: l, v: r, e: i, wv: gr(e, v, r, i), ac: or }
				: { deps: c, dv: l, ac: or }
		);
	} else ((e.deps = c), (e.dv = l), t & 2 && (fr(e, r, i), P?.records?.delete(e)));
}
function mr(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (
			var r, i = null, a = i !== null && j !== null && j.is_fork && !i.signal.aborted, o = Ot;
			o !== null;
			o = o.next
		)
			o !== P &&
				!o.records?.has(e) &&
				(i === null || a || cr(j, o)) &&
				((r ??= { deps: e.deps, dv: n.slice(), v: e.v, wv: e.wv, e: (t & p) !== 0 }),
				(o.records ??= new Map()).set(e, r));
		a && r !== void 0 && ((r.ac = i), (e.ac = null));
	}
}
function hr(e) {
	if (N === null) return e.wv;
	if (e.f & 2) {
		var t = Pt.get(e);
		return t === void 0 ? (Hn?.get(e) ?? -1) : t.wv;
	}
	return (N.get(e) ?? e).wv;
}
function gr(e, t, n, r) {
	if (!r) {
		var i = t.get_record(e);
		if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
		if (!(e.f & 8388608) && e.equals(n)) return e.wv;
	}
	return $n(!0);
}
function _r(e, t) {
	if (((e.deps = t.deps), (e.dv = e.f & 2 ? t.dv.slice() : t.dv), e.f & 2)) {
		var n = e;
		((n.v = t.v), (n.wv = t.wv), (n.f = (t.e ? n.f | p : n.f & ~p) & ~m), at(n));
	}
	((e.ac = t.ac ?? null), (t.ac = null));
}
function vr(e) {
	for (var t = Ot; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function yr(e) {
	var t = e.edges,
		n = e.deps;
	if (!(t === n || vr(e))) {
		for (var r of t) (n !== null && pe.call(n, r)) || xr(e, r);
		e.edges = n;
	}
}
function br(e, t) {
	var n = (e.reactions ??= []);
	pe.call(n, t) || n.push(t);
}
function xr(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = fe.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? (n = t.reactions = null) : ((n[r] = n[i]), n.pop());
		}
	}
	if (n === null && t.f & 2 && (U === null || !pe.call(U, t))) {
		var a = t;
		(a.f & 512 && ((a.f ^= 512), Pt?.delete(a)), a.v !== w && at(a), mt(a), Sr(a));
	}
}
function Sr(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) xr(e, t[n]);
}
function Cr(t) {
	var n = t.f;
	if (!(n & 16384)) {
		A(t, e);
		var r = B;
		B = t;
		try {
			(n & 16777232 ? Cn(t) : Sn(t), xn(t));
			var i = ur(t);
			((t.teardown = typeof i == `function` ? i : null), (t.wv = Wn));
		} finally {
			B = r;
		}
	}
}
async function wr() {
	(await Promise.resolve(), Kt());
}
function Tr() {
	return Gt.ensure().settled();
}
function J(e) {
	var t = e.f,
		n = !!(t & 2);
	jn?.add(e);
	var r = null;
	if (L !== null && !R && !(B !== null && B.f & 16384) && (H === null || !H.has(e))) {
		var a = L.deps;
		if (L.f & 2097152)
			e.rv < Gn &&
				((e.rv = Gn),
				U === null && a !== null && a[W] === e ? W++ : U === null ? (U = [e]) : U.push(e));
		else {
			r = L;
			var o = L.edges;
			((o !== null && pe.call(o, e)) || (L.edges = o === null ? [e] : [...o, e]), br(e, L));
		}
	}
	if (Ln) {
		var s = Or(e);
		if (s !== void 0) {
			if (s.e) throw s.v;
			return s.v;
		}
	}
	var c;
	if (n) {
		var l = e,
			u = !(l.f & 512) && !R && L !== null && !!(L.f & 512),
			d = !(l.f & i);
		if ((u && (l.f |= 512), !(t & 512) && !d && K === 0)) {
			K = 1;
			try {
				N === null ? ft(l) : (c = pt(l));
			} finally {
				Xn();
			}
		} else N === null ? ft(l) : (c = pt(l));
		if (c !== void 0 && !(l.f & 512) && L !== null && !R && L.f & 2097152) {
			var f = (Hn ??= new Map()).get(l);
			Hn.set(l, f === void 0 || f === c.wv ? c.wv : -1);
		}
		u && !d && (ht(l), Dr(l));
	} else N !== null && (c = N.get(e));
	if ((r !== null && Er(r, e, c === void 0 ? e.wv : c.wv), c !== void 0 && c !== e)) {
		if (c.e) throw c.v;
		return c.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function Er(e, t, n) {
	var r = rr(e),
		i = r.deps;
	r.dv === null ||
		(i !== null && pe.call(i, t)) ||
		((r.deps = i === null ? [t] : [...i, t]), r.dv.push(n));
}
function Dr(e) {
	if (((e.f |= 512), e.edges !== null))
		for (let t of e.edges) (br(t, e), t.f & 2 && !(t.f & 512) && (ht(t), Dr(t)));
}
function Or(e) {
	var t = e.wv > Rn ? void 0 : M?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e,
		r = (M ?? Mt()).derived_cache,
		i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? N?.get(n),
		o = a === void 0 ? (n.f & m) !== 0 : a.assigned,
		s = a === void 0 && !o ? n.dv : null,
		c = n.deps ?? [],
		l = o || s !== null,
		u = s?.length ?? c.length;
	a ??= { v: n.v, wv: n.wv, e: (n.f & p) !== 0, assigned: (n.f & m) !== 0 };
	for (var d = 0; l && d < u; d++) {
		var f = kr(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return (
		l
			? (i = a)
			: (dt(n), (i = Bn), a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)),
		r.set(n, i),
		i
	);
}
function kr(e) {
	return (Or(e) ?? N?.get(e) ?? e).wv;
}
function Y(e) {
	var t = R;
	try {
		return ((R = !0), e());
	} finally {
		R = t;
	}
}
function Ar(e) {
	if (!(typeof e != `object` || !e || e instanceof EventTarget)) {
		if (h in e) jr(e);
		else if (!Array.isArray(e))
			for (let t in e) {
				let n = e[t];
				typeof n == `object` && n && h in n && jr(n);
			}
	}
}
function jr(e, t = new Set()) {
	if (typeof e == `object` && e && !(e instanceof EventTarget) && !t.has(e)) {
		(t.add(e), e instanceof Date && e.getTime());
		for (let n in e)
			try {
				jr(e[n], t);
			} catch {}
		let n = be(e);
		if (
			n !== Object.prototype &&
			n !== Array.prototype &&
			n !== Map.prototype &&
			n !== Set.prototype &&
			n !== Date.prototype
		) {
			let t = _e(n);
			for (let n in t) {
				let r = t[n].get;
				if (r)
					try {
						r.call(e);
					} catch {}
			}
		}
	}
}
function Mr(e) {
	if (typeof e != `object` || !e || h in e || g in e) return e;
	let t = be(e);
	if (t !== ve && t !== ye) return e;
	var n = new Map(),
		r = de(e),
		i = yt(0),
		a = null,
		o = Kn,
		s = (e) => {
			if (Kn === o) return e();
			var t = L,
				n = Kn;
			(z(null), qn(o));
			var r = e();
			return (z(t), qn(n), r);
		};
	return (
		r && n.set(`length`, yt(e.length, a)),
		new Proxy(e, {
			defineProperty(e, t, r) {
				((`value` in r && r.configurable !== !1 && r.enumerable !== !1 && r.writable !== !1) ||
					Le(),
					xt(i));
				var o = n.get(t);
				return (
					o === void 0
						? s(() => {
								var e = yt(r.value, a);
								return (n.set(t, e), e);
							})
						: Ct(o, r.value, !0),
					!0
				);
			},
			deleteProperty(e, t) {
				xt(i);
				var r = n.get(t);
				if (r === void 0) {
					if (t in e) {
						let e = s(() => yt(w, a));
						(n.set(t, e), Dt(i));
					}
				} else (Ct(r, w), Dt(i));
				return !0;
			},
			get(t, r, i) {
				if (r === h) return e;
				var o = n.get(r),
					c = r in t;
				if (
					(o === void 0 &&
						(!c || ge(t, r)?.writable) &&
						((o = s(() => yt(Mr(c ? t[r] : w), a))), n.set(r, o)),
					o !== void 0)
				) {
					var l = J(o);
					return l === w ? void 0 : l;
				}
				return Reflect.get(t, r, i);
			},
			getOwnPropertyDescriptor(e, t) {
				this.has?.(e, t);
				var r = Reflect.getOwnPropertyDescriptor(e, t),
					i = n.get(t);
				if (i !== void 0) {
					var a = J(i);
					if (a === w) return;
					if (r && `value` in r) r.value = a;
					else return { enumerable: !0, configurable: !0, value: a, writable: !0 };
				}
				return r;
			},
			has(e, t) {
				if (t === h) return !0;
				var r = n.get(t),
					i = (r !== void 0 && r.v !== w) || Reflect.has(e, t);
				return (r !== void 0 || ((B !== null || L !== null) && (!i || ge(e, t)?.writable))) &&
					(r === void 0 && ((r = s(() => yt(i ? Mr(e[t]) : w, a))), n.set(t, r)), J(r) === w)
					? !1
					: i;
			},
			set(e, t, o, c) {
				xt(i);
				var l = n.get(t),
					u = t in e;
				if (r && t === `length`)
					for (var d = o; d < l.v; d += 1) {
						var f = n.get(d + ``);
						f === void 0 ? d in e && ((f = s(() => yt(w, a))), n.set(d + ``, f)) : Ct(f, w);
					}
				if (l === void 0)
					(!u || ge(e, t)?.writable) && ((l = s(() => yt(void 0, a))), Ct(l, Mr(o)), n.set(t, l));
				else {
					u = l.v !== w;
					var p = s(() => Mr(o));
					Ct(l, p);
				}
				var m = Reflect.getOwnPropertyDescriptor(e, t);
				if ((m?.set && m.set.call(c, o), !u)) {
					if (r && typeof t == `string`) {
						var h = n.get(`length`),
							g = Number(t);
						Number.isInteger(g) && g >= h.v && Ct(h, g + 1);
					}
					Dt(i);
				}
				return !0;
			},
			ownKeys(e) {
				J(i);
				var t = Reflect.ownKeys(e).filter((e) => {
					var t = n.get(e);
					return t === void 0 || t.v !== w;
				});
				for (var [r, a] of n) a.v !== w && !(r in e) && t.push(r);
				return t;
			},
			setPrototypeOf() {
				Re();
			}
		})
	);
}
function Nr(e) {
	try {
		if (typeof e == `object` && e && h in e) return e[h];
	} catch {}
	return e;
}
function Pr(e, t) {
	return Object.is(Nr(e), Nr(t));
}
var Fr,
	Ir,
	Lr,
	Rr = Fe,
	zr = Fe;
function Br() {
	if (Fr === void 0) {
		((Fr = window), (Ir = document), (Lr = /Firefox/.test(navigator.userAgent)));
		var e = Element.prototype,
			t = Node.prototype,
			n = Text.prototype;
		((Rr = ge(t, `firstChild`).get),
			(zr = ge(t, `nextSibling`).get),
			xe(e) && ((e[b] = void 0), (e[y] = null), (e[x] = void 0), (e.__e = void 0)),
			xe(n) && (n[ee] = void 0));
	}
}
function Vr(e) {
	return document.createTextNode(e);
}
function Hr() {
	return document.createTextNode(``);
}
function Ur() {
	return document.createTextNode(``);
}
function Wr(e) {
	return Rr.call(e);
}
function X(e) {
	return zr.call(e);
}
function Gr(e, t) {
	if (!T) return Wr(e);
	var n = Wr(D);
	if (n === null) n = Q(D, Hr());
	else if (t && Z(n) !== 3) {
		var r = Hr();
		return (oi(n, r), O(r), r);
	}
	return (t && ti(n), O(n), n);
}
function Kr(e, t = !1) {
	if (!T) {
		var n = Wr(e);
		return ni(n) && di(n) === `` ? X(n) : n;
	}
	if (t) {
		if (Z(D) !== 3) {
			var r = Hr();
			return (D && oi(D, r), O(r), r);
		}
		ti(D);
	}
	return D;
}
function qr(e, t = !1) {
	if (!T) return Wr(e);
	var n = Gr(e, t);
	return (se(e), n);
}
function Jr(e, t = 1, n = !1) {
	let r = T ? D : e;
	for (var i; t--;) ((i = r), (r = X(r)));
	if (!T) return r;
	if (n) {
		if (Z(r) !== 3) {
			var a = Hr();
			return (r === null ? i && si(i, a) : oi(r, a), O(a), a);
		}
		ti(r);
	}
	return (O(r), r);
}
function Yr(e) {
	e.textContent = ``;
}
function Xr() {
	return Zt !== null && !!(B.f & i);
}
function Zr(e, t, n) {
	return t == null || t === `http://www.w3.org/1999/xhtml`
		? n
			? document.createElement(e, { is: n })
			: document.createElement(e)
		: n
			? document.createElementNS(t, e, { is: n })
			: document.createElementNS(t, e);
}
function Qr() {
	return document.createDocumentFragment();
}
function $r(e = ``) {
	return document.createComment(e);
}
function ei(e, t, n = ``) {
	if (t.startsWith(`xlink:`)) e.setAttributeNS(`http://www.w3.org/1999/xlink`, t, n);
	else return e.setAttribute(t, n);
}
function ti(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && Z(t) === 3;) (t.remove(), (e.nodeValue += t.nodeValue), (t = e.nextSibling));
}
function ni(e) {
	return e instanceof Comment;
}
function Z(e) {
	if (e != null) return e.nodeType;
}
function ri(e) {
	return e.nodeName;
}
function ii(e) {
	return e.lastChild;
}
function ai(e) {
	return e.parentNode;
}
function Q(e, t) {
	return e.appendChild(t);
}
function oi(e, t) {
	e.before(t);
}
function si(e, t) {
	e.after(t);
}
function ci(e) {
	e.remove();
}
function li(e, t) {
	return e.removeChild(t);
}
function ui(e, t) {
	e.nodeValue = t;
}
function di(e) {
	return e.nodeValue;
}
function fi(e, t) {
	e.value = t ?? ``;
}
function pi(e, t) {
	return e.getAttribute(t);
}
function mi(e, t) {
	e.removeAttribute(t);
}
function hi(e, t) {
	return e.hasAttribute(t);
}
function gi(e, t) {
	e.innerHTML = t;
}
function _i(e, t) {
	return e.cloneNode(t);
}
function vi(e, t) {
	return document.importNode(e, t);
}
function yi(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function bi(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function xi(e, t, n) {
	e.classList.toggle(t, n);
}
(Br(),
	typeof window < `u` && ((globalThis.__svelte ??= {}).v ??= new Set()).add(`5`),
	[
		...`allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(
			`.`
		)
	]);
var Si = [`touchstart`, `touchmove`];
function Ci(e) {
	return Si.includes(e);
}
var wi = Symbol(`events`),
	Ti = Symbol(`propagation stopped at`),
	Ei = new Set(),
	Di = new Set();
function Oi(e, t, n, r = {}) {
	var i = tt != null;
	function a(...e) {
		if (i) return Fn(() => n?.apply(this, e));
		var a = e[0];
		if ((r.capture || Pi.call(t, a), r.capture || a[Ti] !== t)) return Fn(() => n?.call(this, a));
	}
	return (
		!i && (e.startsWith(`pointer`) || e.startsWith(`touch`) || e === `wheel`)
			? ((a.__removed = !1),
				Xe(() => {
					a.__removed || yi(t, e, a, r);
				}))
			: yi(t, e, a, r),
		a
	);
}
function ki(e, t, n, r, i) {
	var a = { capture: r, passive: i },
		o = Oi(e, t, n, a);
	tt == null &&
		(t === document.body || t === window || t === document || t instanceof HTMLMediaElement) &&
		ln(() => {
			((o.__removed = !0), bi(t, e, o, a));
		});
}
var Ai = new Map();
function ji(e) {
	var t = new Set(),
		n = (n) => {
			for (var r = 0; r < n.length; r++) {
				var i = n[r];
				if (!t.has(i)) {
					t.add(i);
					var a = Ci(i);
					for (let t of [e, document]) {
						var o = Ai.get(t);
						o === void 0 && ((o = new Map()), Ai.set(t, o));
						var s = o.get(i);
						s === void 0
							? (t.addEventListener(i, Pi, { passive: a }), o.set(i, 1))
							: o.set(i, s + 1);
					}
				}
			}
		};
	return (
		n(me(Ei)),
		Di.add(n),
		() => {
			for (var r of t)
				for (let t of [e, document]) {
					var i = Ai.get(t),
						a = i.get(r);
					--a == 0
						? (t.removeEventListener(r, Pi), i.delete(r), i.size === 0 && Ai.delete(t))
						: i.set(r, a);
				}
			Di.delete(n);
		}
	);
}
var Mi = null,
	Ni = !1;
function Pi(e) {
	var t = this,
		n = e.cancelBubble;
	if (!(n && e[Ti] === t)) {
		n || delete e[Ti];
		var r = t.ownerDocument,
			i = e.type,
			a = e.composedPath?.() || [],
			o = a[0] || e.target;
		((Mi = e),
			Ni ||
				((Ni = !0),
				setTimeout(() => {
					((Ni = !1), (Mi = null));
				})));
		var s = 0,
			c = Mi === e && e[wi];
		if (c) {
			var l = a.indexOf(c);
			if (l !== -1 && (t === document || t === window)) {
				e[wi] = t;
				return;
			}
			var u = a.indexOf(t);
			if (u === -1) return;
			l <= u && (s = l);
		}
		if (((o = a[s] || e.target), o !== t)) {
			he(e, `currentTarget`, {
				configurable: !0,
				get() {
					return o || r;
				}
			});
			var d = L,
				f = B;
			(z(null), V(null));
			try {
				for (var p, m = []; o !== null && o !== t;) {
					try {
						var h = o[wi]?.[i];
						h == null || (o.disabled && e.target !== o) || h.call(o, e);
					} catch (e) {
						p ? m.push(e) : (p = e);
					}
					if (e.cancelBubble) {
						n || (e[Ti] = t);
						break;
					}
					(s++, (o = s < a.length ? a[s] : null));
				}
				if (p) {
					for (let e of m)
						queueMicrotask(() => {
							throw e;
						});
					throw p;
				}
			} finally {
				((o = null), (e[wi] = t), delete e.currentTarget, z(d), V(f));
			}
		}
	}
}
var Fi =
	globalThis?.window?.trustedTypes &&
	globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`, { createHTML: (e) => e });
function Ii(e) {
	return Fi?.createHTML(e) ?? e;
}
function Li(e) {
	var t = Zr(`template`);
	return (gi(t, Ii(e.replaceAll(`<!>`, `<!---->`))), t.content);
}
function Ri(e, t) {
	var n = B;
	n.nodes === null && (n.nodes = { start: e, end: t, a: null, t: null });
}
function zi(e, t) {
	var n = !!(t & 1),
		r = !!(t & 2),
		i,
		a = !e.startsWith(`<!>`);
	return () => {
		if (T) return (Ri(D, null), D);
		i === void 0 && ((i = Li(a ? e : `<!>` + e)), n || (i = Wr(i)));
		var t = r || Lr ? vi(i, !0) : _i(i, !0);
		return (n ? Ri(Wr(t), ii(t)) : Ri(t, t), t);
	};
}
function Bi(e = ``) {
	if (!T) {
		var t = Vr(e + ``);
		return (Ri(t, t), t);
	}
	var n = D;
	return (Z(n) === 3 ? ti(n) : (oi(n, (n = Hr())), O(n)), Ri(n, n), n);
}
function Vi() {
	if (T) return (Ri(D, null), D);
	var e = Qr(),
		t = $r(``),
		n = Ur();
	return (Q(e, t), Q(e, n), Ri(t, n), e);
}
function Hi(e, t) {
	if (T) {
		var n = B;
		((n.f & 32768 && n.nodes.end !== null) || (n.nodes.end = D), oe());
	} else e !== null && oi(e, t);
}
var Ui = o | c,
	Wi = !1;
function Gi(e, t, n, r) {
	((Wi = !0), new Ki(e, t, n, r));
}
var Ki = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = T ? D : null;
	#n;
	#r;
	#i;
	#a = null;
	#o = null;
	#s = null;
	#c = null;
	local_pending_count = 0;
	#l = [];
	#u = new Map();
	effect_pending = null;
	effect_pending_subscriber = null;
	constructor(e, t, n, r) {
		((this.#e = e),
			(this.#n = t),
			(this.#r = (e) => {
				var t = B;
				((t.b = this), (t.f |= 128), n(e));
			}),
			(this.parent = B.b),
			(this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e)),
			(this.#i = bn(() => {
				if (T) {
					let e = ue(this.#t);
					oe();
					let t = e === `[!`;
					if (e.startsWith(`[?`)) {
						let t = JSON.parse(e.slice(2));
						this.#f(t);
					} else t ? this.#h() : this.#d();
				} else this.#g();
			}, Ui)),
			T && (this.#e = D));
	}
	#d() {
		var e = T;
		try {
			this.#a = F(() => this.#r(this.#e));
		} catch (t) {
			(e && E(!0), this.error(t));
		}
	}
	#f(e) {
		let t = this.#n.failed,
			{ reset: n, invoke_onerror: r } = this.#p(e);
		(Xe(r),
			t &&
				(this.#s = F(() => {
					t(
						this.#e,
						() => e,
						() => n
					);
				})));
	}
	#p(e) {
		var t = !1,
			n = !1;
		let r = () => {
			this.#m() ||
				(t
					? ae()
					: ((t = !0),
						n && Be(),
						this.#s !== null &&
							En(this.#s, () => {
								this.#s = null;
							}),
						this.#_(() => {
							this.#g();
						})));
		};
		return {
			reset: r,
			invoke_onerror: () => {
				if (!this.#m())
					try {
						((n = !0), this.#n.onerror?.(e, r), (n = !1));
					} catch (e) {
						De(e, this.#i && this.#i.parent);
					}
			}
		};
	}
	#m() {
		return !!(this.#i.f & 33570816);
	}
	#h() {
		let e = this.#n.pending;
		e &&
			((this.is_pending = !0),
			(this.#o = F(() => e(this.#e))),
			Xe(() => {
				if (!this.#m())
					try {
						var e = (this.#c = Qr()),
							t = Ur();
						(Q(e, t),
							(this.#a = this.#_(() => {
								try {
									return F(() => this.#r(t));
								} catch (e) {
									try {
										this.error(e);
									} catch (e) {
										De(e, this.#i.parent);
									}
									return null;
								}
							})),
							this.#a !== null &&
								this.#u.size === 0 &&
								((this.is_pending = !1),
								oi(this.#e, e),
								(this.#c = null),
								En(this.#o, () => {
									this.#o = null;
								})));
					} finally {
					}
			}));
	}
	#g() {
		try {
			((this.is_pending = this.has_pending_snippet()),
				(this.local_pending_count = 0),
				(this.#a = F(() => {
					this.#r(this.#e);
				})),
				(this.is_pending = !1));
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	has_pending_snippet() {
		return !!this.#n.pending;
	}
	#_(e) {
		var t = B,
			n = L,
			r = k;
		(V(this.#i), z(this.#i), Ue(this.#i.ctx));
		try {
			return (Gt.ensure(), e());
		} finally {
			(V(t), z(n), Ue(r));
		}
	}
	is_ready(e) {
		return !0;
	}
	reveal(e) {
		this.is_pending = !1;
		for (let n of this.#l) (A(n, t), e.push(n));
		if (
			((this.#l.length = 0),
			this.#o &&
				En(this.#o, () => {
					this.#o = null;
				}),
			this.#c)
		)
			try {
				(oi(this.#e, this.#c), (this.#c = null));
			} finally {
			}
	}
	increment(e, t) {}
	decrement(e, t) {}
	update_effect_pending(e) {}
	error(e) {
		if (e === C || !Wi || (!this.#n.onerror && !this.#n.failed)) throw e;
		this.#v(e);
	}
	#v(e) {
		if (!Wi) return;
		((this.#a &&= (I(this.#a), null)),
			(this.#o &&= (I(this.#o), null)),
			(this.#s &&= (I(this.#s), null)),
			T && (O(this.#t), ce(), O(le())));
		let t = this.#n.failed,
			n = (e) => {
				if (this.#m()) return;
				let { reset: n, invoke_onerror: r } = this.#p(e);
				(r(),
					t &&
						!this.#m() &&
						(this.#s = this.#_(() => {
							try {
								return F(() => {
									var r = B;
									((r.b = this),
										(r.f |= 128),
										t(
											this.#e,
											() => e,
											() => n
										));
								});
							} catch (e) {
								return (De(e, this.#i.parent), null);
							}
						})));
			};
		Xe(() => {
			if (!this.#m()) {
				var t;
				try {
					t = this.transform_error(e);
				} catch (e) {
					De(e, this.#i && this.#i.parent);
					return;
				}
				typeof t == `object` && t && typeof t.then == `function`
					? t.then(n, (e) => De(e, this.#i && this.#i.parent))
					: n(t);
			}
		});
	}
};
function qi(e, t) {
	var n = t == null ? `` : typeof t == `object` ? `${t}` : t;
	n !== (e[ee] ??= di(e)) && ((e[ee] = n), ui(e, `${n}`));
}
function Ji(e, t) {
	return Xi(e, t);
}
function Yi(e, t) {
	t.intro = t.intro ?? !1;
	let n = t.target,
		r = T,
		i = D;
	try {
		for (var a = Wr(n); a && (Z(a) !== 8 || di(a) !== `[`);) a = X(a);
		if (!a) throw C;
		(E(!0), O(a));
		let r = Xi(e, { ...t, anchor: a });
		return (E(!1), r);
	} catch (r) {
		if (
			r instanceof Error &&
			r.message
				.split(
					`
`
				)
				.some((e) => e.startsWith(`https://svelte.dev/e/`))
		)
			throw r;
		return (
			r !== C && console.warn(`Failed to hydrate: `, r),
			t.recover === !1 && Pe(),
			Yr(n),
			E(!1),
			Ji(e, t)
		);
	} finally {
		(E(r), O(i));
	}
}
function Xi(e, t) {
	return Zi(e, t);
}
function Zi(
	e,
	{
		target: t,
		anchor: n,
		props: r = {},
		events: i,
		context: a,
		intro: o = !0,
		transformError: s,
		renderer: c
	}
) {
	var l = void 0,
		u = mn(() => {
			var o = n ?? Q(t, Ur());
			new Ki(
				o,
				{ pending: () => {} },
				(t) => {
					We({});
					var n = k;
					if (
						(a && (n.c = a),
						i && (r.$$events = i),
						T && Ri(t, null),
						(l = e(t, r) || Ke()),
						T && ((B.nodes.end = D), D === null || Z(D) !== 8 || di(D) !== `]`))
					)
						throw (re(), C);
					Ge();
				},
				s
			);
			var u = c ? null : ji(t);
			return () => {
				if ((u?.(), o !== n)) {
					var e = ai(o);
					e && li(e, o);
				}
			};
		});
	return (Qi.set(l, u), l);
}
var Qi = new WeakMap(),
	$i = class {
		anchor;
		#e = new Map();
		#t = new Map();
		#n = new Map();
		#r = new Set();
		#i = !0;
		#a = null;
		constructor(e, t = !0) {
			((this.anchor = e), (this.#i = t), (this.#a = tt));
		}
		#o = (e) => {
			if (this.#e.has(e))
				try {
					var t = this.#e.get(e),
						n = this.#t.get(t);
					if (n) (On(n), this.#r.delete(t));
					else {
						var r = this.#n.get(t);
						r &&
							(On(r.effect),
							this.#t.set(t, r.effect),
							this.#n.delete(t),
							ci(ii(r.fragment)),
							oi(this.anchor, r.fragment),
							(n = r.effect),
							(n.f &= ~u));
					}
					this.#s(e);
					for (let [e, r] of this.#t) {
						if (e === t || this.#r.has(e)) continue;
						let i = () => {
							if (Array.from(this.#e.values()).includes(e)) {
								var t = Qr();
								(An(r, t), Q(t, Ur()), this.#n.set(e, { effect: r, fragment: t }));
							} else I(r);
							(this.#r.delete(e), this.#t.delete(e));
						};
						this.#i || !n ? (this.#r.add(e), En(r, i, !1)) : i();
					}
				} finally {
				}
		};
		#s = (e) => {
			for (let t of this.#e.keys()) (t !== e && t.linked) || this.#e.delete(t);
			let t = Array.from(this.#e.values());
			for (let [e, n] of this.#n) t.includes(e) || (I(n.effect), this.#n.delete(e));
		};
		ensure(e, t) {
			var n = j,
				r = Xr();
			if (t && !this.#t.has(e) && !this.#n.has(e)) {
				if (r) {
					var i = Qr(),
						a = Ur();
					Q(i, a);
					var o = F(() => t(a));
					((o.f |= u), n.unskip_new_effect(o), this.#n.set(e, { effect: o, fragment: i }));
				} else
					this.#t.set(
						e,
						F(() => t(this.anchor))
					);
			}
			if ((this.#e.set(n, e), r)) {
				for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
				for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
				(n.oncommit(this.#o), n.ondiscard(this.#s));
			} else (T && (this.anchor = D), this.#o(n));
		}
	};
function ea(e) {
	(k === null && Oe(`onMount`),
		Ve && k.l !== null
			? ta(k).m.push(e)
			: un(() => {
					let t = Y(e);
					if (typeof t == `function`) return t;
				}));
}
function ta(e) {
	var t = e.l;
	return (t.u ??= { a: [], b: [], m: [] });
}
function na(e, t, n = !1) {
	var r;
	T && ((r = D), oe());
	var i = new $i(e),
		a = n ? o : 0;
	function s(e, t) {
		if (T) {
			var n = ue(r);
			if (e !== parseInt(n.substring(1))) {
				var a = le();
				(O(a), (i.anchor = a), E(!1), i.ensure(e, t), E(!0));
				return;
			}
		}
		i.ensure(e, t);
	}
	bn(() => {
		var e = !1;
		(t((t, n = 0) => {
			((e = !0), s(n, t));
		}),
			e || s(-1, null));
	}, a);
}
var ra = [
	...` 	
\r\f\xA0\v﻿`
];
function ia(e, t, n) {
	var r = e == null ? `` : `` + e;
	if ((t && (r = r ? r + ` ` + t : t), n)) {
		for (var i of Object.keys(n))
			if (n[i]) r = r ? r + ` ` + i : i;
			else if (r.length)
				for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
					var s = o + a;
					(o === 0 || ra.includes(r[o - 1])) && (s === r.length || ra.includes(r[s]))
						? (r = (o === 0 ? `` : r.substring(0, o)) + r.substring(s + 1))
						: (o = s);
				}
	}
	return r === `` ? null : r;
}
function aa(e, t, n) {
	for (var r = [], i = t.length, a, o = 0; o < i; o++) {
		let n = t[o];
		En(
			n,
			() => {
				if (a) {
					if ((a.pending.delete(n), a.done.add(n), a.pending.size === 0)) {
						var t = e.outrogroups;
						(sa(e, me(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null));
					}
				} else r.push(n);
			},
			!1
		);
	}
	if (r.length === i) {
		var s = n !== null && e.pending.size === 0;
		if (s) {
			var c = n,
				l = ai(c);
			(Yr(l), Q(l, c), e.items.clear());
		}
		sa(e, t, !s);
	} else {
		a = { pending: new Set(t), done: new Set(r) };
		for (let e of r) a.pending.delete(e);
		(e.outrogroups ??= new Set()).add(a);
	}
}
function oa(e) {
	var t = new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function sa(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? oa(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a)
			? ((a.f |= u),
				An(a, Qr()),
				a !== e.effect.last && ($(e, a.prev, a.next), $(e, e.effect.last, a), $(e, a, null)))
			: I(t[i], n);
	}
}
function ca(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var la = new WeakMap(),
	ua = {};
function da() {
	var e = la.get(tt ?? ua);
	if (e) return e;
	var t = Ur();
	return (la.set(tt ?? ua, t), t);
}
function fa(e, t, n, r, i, a = null) {
	var o = e,
		s = new Map();
	if (t & 4) {
		var c = e;
		o = T ? O(Wr(c)) : Q(c, Ur());
	}
	T && oe();
	var l = null,
		d = lt(() => {
			var e = n();
			return de(e) ? e : e == null ? [] : me(e);
		}),
		f = new Map(),
		p = !0;
	function m(e) {
		if (!(_.effect.f & 16384)) {
			try {
				_.pending.delete(e);
				var n = J(d);
				((_.fallback = l),
					ma(_, n, o, t, r),
					l !== null &&
						(n.length === 0
							? l.f & 33554432
								? ((l.f ^= u), ga(l, null, o))
								: On(l)
							: En(l, () => {
									l = null;
								})));
			} finally {
			}
			g();
		}
	}
	function h(e) {
		(_.pending.delete(e), _.effect.f & 16384 || g());
	}
	function g() {
		for (var e, t = _.effect.last; t !== null;) {
			var n = t.prev;
			if (t.f & 32 && t !== l) {
				if (!(t.f & 33554432)) break;
				((e ??= oa(_)), !e.has(t) && !ca(_, t) && I(t));
			}
			t = n;
		}
	}
	var _ = {
		effect: bn(() => {
			var e = J(d),
				c = e.length;
			let g = !1;
			T && (ue(o) === `[!`) != (c === 0) && ((o = le()), O(o), E(!1), (g = !0));
			for (var _ = new Set(), v = j, y = Xr(), b = 0; b < c; b += 1) {
				T && Z(D) === 8 && di(D) === `]` && ((o = D), (g = !0), E(!1));
				var x = e[b],
					ee = r(x, b),
					S = p ? null : s.get(ee);
				(S
					? (S.v && wt(S.v, x), S.i && wt(S.i, b), y && v.unskip_effect(S.e))
					: ((S = ha(s, p ? o : da(), x, ee, b, i, t, n)),
						p || ((S.e.f |= u), y && v.unskip_new_effect(S.e)),
						s.set(ee, S)),
					_.add(ee));
			}
			if (
				(c === 0 &&
					a &&
					!l &&
					(p
						? (l = F(() => a(o)))
						: ((l = F(() => a(da()))), (l.f |= u), y && v.unskip_new_effect(l))),
				y && l !== null && (c === 0 ? v.unskip_effect(l) : v.skip_effect(l)),
				c > _.size && ke(``, ``, ``),
				T && c > 0 && O(le()),
				!p)
			) {
				if ((f.set(v, _), y)) {
					for (let [e, t] of s) _.has(e) || v.skip_effect(t.e);
					(v.oncommit(m), v.ondiscard(h));
				} else m(v);
			}
			(g && E(!0), J(d));
		}),
		flags: t,
		items: s,
		pending: f,
		outrogroups: null,
		fallback: l
	};
	((p = !1), T && (o = D));
}
function pa(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function ma(e, t, n, r, i) {
	var a = !!(r & 8),
		o = t.length,
		s = e.items,
		c = pa(e.effect.first),
		l,
		d = null,
		f,
		p = [],
		m = [],
		h,
		g,
		_,
		v;
	if (a)
		for (v = 0; v < o; v += 1)
			((h = t[v]),
				(g = i(h, v)),
				(_ = s.get(g).e),
				_.f & 33554432 || (_.nodes?.a?.measure(), (f ??= new Set()).add(_)));
	for (v = 0; v < o; v += 1) {
		if (((h = t[v]), (g = i(h, v)), (_ = s.get(g).e), e.outrogroups !== null))
			for (let t of e.outrogroups) (t.pending.delete(_), t.done.delete(_));
		if (
			(_.f & 8192 && (On(_), a && (_.nodes?.a?.unfix(), (f ??= new Set()).delete(_))),
			_.f & 33554432)
		) {
			if (((_.f ^= u), _ === c)) ga(_, null, n);
			else {
				var y = d ? d.next : c;
				(_ === e.effect.last && (e.effect.last = _.prev),
					_.prev && (_.prev.next = _.next),
					_.next && (_.next.prev = _.prev),
					$(e, d, _),
					$(e, _, y),
					ga(_, y, n),
					(d = _),
					(p = []),
					(m = []),
					(c = pa(d.next)));
				continue;
			}
		}
		if (_ !== c) {
			if (l !== void 0 && l.has(_)) {
				if (p.length < m.length) {
					var b = m[0],
						x;
					d = b.prev;
					var ee = p[0],
						S = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) ga(p[x], b, n);
					for (x = 0; x < m.length; x += 1) l.delete(m[x]);
					($(e, ee.prev, S.next),
						$(e, d, ee),
						$(e, S, b),
						(c = b),
						(d = S),
						--v,
						(p = []),
						(m = []));
				} else
					(l.delete(_),
						ga(_, c, n),
						$(e, _.prev, _.next),
						$(e, _, d === null ? e.effect.first : d.next),
						$(e, d, _),
						(d = _));
				continue;
			}
			for (p = [], m = []; c !== null && c !== _;)
				((l ??= new Set()).add(c), m.push(c), (c = pa(c.next)));
			if (c === null) continue;
		}
		(_.f & 33554432 || p.push(_), (d = _), (c = pa(_.next)));
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups)
			t.pending.size === 0 && (sa(e, me(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (c !== null || l !== void 0) {
		var te = [];
		if (l !== void 0) for (_ of l) _.f & 8192 || te.push(_);
		for (; c !== null;) (!(c.f & 8192) && c !== e.fallback && te.push(c), (c = pa(c.next)));
		var C = te.length;
		if (C > 0) {
			var w = r & 4 && o === 0 ? n : null;
			if (a) {
				for (v = 0; v < C; v += 1) {
					var ne = te[v].nodes?.a;
					(ne?.measure(), ne?.capture_size());
				}
				for (v = 0; v < C; v += 1) te[v].nodes?.a?.set_position();
				for (v = 0; v < C; v += 1) te[v].nodes?.a?.set_transform();
			}
			aa(e, te, w);
		}
	}
	a &&
		Xe(() => {
			if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
		});
}
function ha(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? (o & 16 ? vt(n) : bt(n, !1, !1)) : null,
		l = o & 2 ? vt(i) : null;
	return {
		v: c,
		i: l,
		e: F(
			() => (
				a(t, c ?? n, l ?? i, s),
				() => {
					e.delete(r);
				}
			)
		)
	};
}
function ga(e, t, n) {
	if (e.nodes)
		for (
			var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n;
			r !== null;
		) {
			var o = X(r);
			if ((oi(a, r), r === i)) return;
			r = o;
		}
}
function $(e, t, n) {
	(t === null ? (e.effect.first = n) : (t.next = n),
		n === null ? (e.effect.last = t) : (n.prev = t));
}
function _a(e, t, n, r, i, a) {
	if ((T && oe(), t.$$host?.$$shadowRoot)) {
		let t = Zr(`slot`);
		if ((n !== 'default' && ei(t, `name`, n), Hi(e, t), i !== null)) {
			let e = Ur();
			(Q(t, e), i(e));
		}
	} else {
		var o = t.$$slots?.[n],
			s = !1;
		(o === !0 && ((o = t[n === 'default' ? `children` : n]), (s = !0)),
			o === void 0 ? i !== null && i(e) : o(e, s ? () => r : r));
	}
}
function va(e, t, n) {
	var r;
	T && ((r = D), oe());
	var i = new $i(e);
	bn(() => {
		var e = t() ?? null;
		if (T && (ue(r) === `[`) != (e !== null)) {
			var a = le();
			(O(a), (i.anchor = a), E(!1), i.ensure(e, e && ((t) => n(t, e))), E(!0));
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, o);
}
function ya(e, t) {
	let n = null,
		r = T;
	var i;
	if (T) {
		n = D;
		for (var a = Wr(document.head); a !== null && (Z(a) !== 8 || di(a) !== e);) a = X(a);
		if (a === null) E(!1);
		else {
			var o = X(a);
			(ci(a), O(o));
		}
	}
	T || (i = Q(document.head, Ur()));
	try {
		bn(() => {
			var e = F(() => t(i));
			((e.f |= s),
				T ||
					(e.nodes === null
						? (e.nodes = { start: i, end: i, a: null, t: null })
						: (e.nodes.end = i)));
		});
	} finally {
		r && (E(!0), O(n));
	}
}
function ba(e, t, n, r, i, a) {
	var o = e[b];
	if (T || o !== n || o === void 0) {
		var s = ia(n, r, a);
		((T && s === pi(e, `class`)) ||
			(s == null ? mi(e, `class`) : t ? (e.className = s) : ei(e, `class`, s)),
			(e[b] = n));
	} else if (a && i !== a)
		for (var c in a) {
			var l = !!a[c];
			(i == null || l !== !!i[c]) && xi(e, c, l);
		}
	return a;
}
function xa(e, t) {
	t ? hi(e, `selected`) || ei(e, `selected`, ``) : mi(e, `selected`);
}
function Sa(e, t) {
	var n = e.__defaultValue,
		r = e.multiple,
		i = r ? (n ?? []) : null;
	if (!r || de(i)) {
		var a = e.selectedIndex,
			o = t && r ? new Set(e.selectedOptions) : null;
		for (var s of e.options) {
			var c = Ea(s);
			xa(s, r ? i.includes(c) : Pr(c, n));
		}
		if (t) {
			if (o !== null)
				for (s of e.options) {
					var l = o.has(s);
					s.selected !== l && (s.selected = l);
				}
			else e.selectedIndex !== a && (e.selectedIndex = a);
		}
	}
}
function Ca(e, t, n = !1) {
	if (e.multiple) {
		if (t == null) return;
		if (!de(t)) return ie();
		for (var r of e.options) r.selected = t.includes(Ea(r));
	} else {
		for (r of e.options)
			if (Pr(Ea(r), t)) {
				r.selected = !0;
				return;
			}
		(n && t === void 0) || (e.selectedIndex = -1);
	}
}
function wa(e) {
	var t = new MutationObserver((t) => {
		t.every(Da) || (`__defaultValue` in e && Sa(e, !1), `__value` in e && Ca(e, e.__value));
	});
	(t.observe(e, { childList: !0, subtree: !0, attributes: !0, attributeFilter: [`value`] }),
		ln(() => {
			t.disconnect();
		}));
}
function Ta(e, t, n = t) {
	var r = new WeakSet(),
		i = !0;
	(In(e, `change`, (t) => {
		var i = t ? `[selected]` : `:checked`,
			a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), Ea);
		else {
			var o = e.querySelector(i) ?? e.querySelector(`option:not([disabled])`);
			a = o && Ea(o);
		}
		(n(a), (e.__value = a), j !== null && r.add(j));
	}),
		hn(() => {
			var a = t();
			if (!(e === document.activeElement && r.has(P))) {
				if ((Ca(e, a, i), i && a === void 0)) {
					var o = e.querySelector(`:checked`);
					o !== null && ((a = Ea(o)), n(a));
				}
				((e.__value = a), (i = !1));
			}
		}));
}
function Ea(e) {
	return `__value` in e ? e.__value : e.value;
}
function Da(e) {
	if (e.target.closest(`selectedcontent`) !== null) return !0;
	if (e.type === `childList`) {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === `SELECTEDCONTENT`);
	}
	return !1;
}
var Oa = Symbol(`is custom element`),
	ka = Symbol(`is html`),
	Aa = te ? `link` : `LINK`,
	ja = te ? `progress` : `PROGRESS`;
function Ma(e) {
	if (T) {
		var t = !1,
			n = () => {
				if (!t) {
					if (((t = !0), hi(e, `value`))) {
						var n = e.value;
						(Pa(e, `value`, null), (e.value = n));
					}
					if (hi(e, `checked`)) {
						var r = e.checked;
						(Pa(e, `checked`, null), (e.checked = r));
					}
				}
			};
		((e[S] = n), Xe(n), Pn());
	}
}
function Na(e, t) {
	var n = Fa(e);
	n.value !== (n.value = t ?? void 0) &&
		(tt != null || e.value !== t || (t === 0 && ri(e) === ja)) &&
		fi(e, t);
}
function Pa(e, t, n, r) {
	var i = Fa(e);
	if (!(
		T && ((i[t] = pi(e, t)), t === `src` || t === `srcset` || (t === `href` && ri(e) === Aa))
	)) {
		var a = i[t];
		a !== (i[t] = n) &&
			(t === `loading` && (e[v] = n),
			n == null
				? mi(e, t)
				: typeof n != `string` && La(e).has(t)
					? (e[t] = n)
					: (!T || (typeof n != `number` && typeof n != `boolean`) || a !== String(n)) &&
						ei(e, t, n));
	}
}
function Fa(e) {
	return (e[y] ??= {
		[Oa]: ri(e).includes(`-`),
		[ka]: tt == null && e.namespaceURI === `http://www.w3.org/1999/xhtml`
	});
}
var Ia = new Map();
function La(e) {
	var t = pi(e, `is`),
		n = t || ri(e),
		r = Ia.get(n);
	if (r) return r;
	((r = new Set()),
		(customElements && (t || n.includes(`-`)) && !customElements.get(t || n.toLowerCase())) ||
			Ia.set(n, r));
	for (var i, a = e, o = Element.prototype; o !== a;) {
		for (var s in ((i = _e(a)), i))
			i[s].set && s !== `innerHTML` && s !== `textContent` && s !== `innerText` && r.add(s);
		a = be(a);
	}
	return r;
}
function Ra(e, t, n = t) {
	var r = new WeakSet();
	(In(e, `input`, async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (((a = Ba(e) ? Va(a) : a), n(a), j !== null && r.add(j), await wr(), a !== (a = t()))) {
			var o = e.selectionStart,
				s = e.selectionEnd,
				c = e.value.length;
			if (((e.value = a ?? ``), s !== null)) {
				var l = e.value.length;
				o === s && s === c && l > c
					? ((e.selectionStart = l), (e.selectionEnd = l))
					: ((e.selectionStart = o), (e.selectionEnd = Math.min(s, l)));
			}
		}
	}),
		((T && e.defaultValue !== e.value) || (Y(t) == null && e.value)) &&
			(n(Ba(e) ? Va(e.value) : e.value), j !== null && r.add(j)),
		vn(() => {
			var n = t();
			(e === document.activeElement && r.has(P)) ||
				(Ba(e) && n === Va(e.value)) ||
				((e.type !== `date` || n || e.value) && n !== e.value && (e.value = n ?? ``));
		}));
}
function za(e, t, n = t) {
	(In(e, `change`, (t) => {
		n(t ? e.defaultChecked : e.checked);
	}),
		((T && e.defaultChecked !== e.checked) || Y(t) == null) && n(e.checked),
		vn(() => {
			e.checked = !!t();
		}));
}
function Ba(e) {
	var t = e.type;
	return t === `number` || t === `range`;
}
function Va(e) {
	return e === `` ? null : +e;
}
function Ha(e, t) {
	return e === t || e?.[h] === t;
}
function Ua(e = Ke(), t, n, r) {
	var i = k.r,
		a = B;
	return (
		hn(() => {
			var o, s;
			return (
				vn(() => {
					((o = s),
						(s = r?.() || []),
						Y(() => {
							Ha(n(...s), e) || (t(e, ...s), o && Ha(n(...o), e) && t(null, ...o));
						}));
				}),
				() => {
					let r = a;
					for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
					let o = () => {
							s && Ha(n(...s), e) && t(null, ...s);
						},
						c = r.teardown;
					r.teardown = () => {
						(o(), c?.());
					};
				}
			);
		}),
		e
	);
}
function Wa(e) {
	return function (...t) {
		return (t[0].preventDefault(), e?.apply(this, t));
	};
}
function Ga(e = !1) {
	let t = k,
		n = t.l.u;
	if (!n) return;
	let r = () => Ar(t.s);
	if (e) {
		let e = 0,
			n = {},
			i = ot(() => {
				let r = !1,
					i = t.s;
				for (let e in i) i[e] !== n[e] && ((n[e] = i[e]), (r = !0));
				return (r && e++, e);
			});
		r = () => J(i);
	}
	(n.b.length &&
		fn(() => {
			(Ka(t, r), we(n.b));
		}),
		un(() => {
			let e = Y(() => n.m.map(Ce));
			return () => {
				for (let t of e) typeof t == `function` && t();
			};
		}),
		n.a.length &&
			un(() => {
				(Ka(t, r), we(n.a));
			}));
}
function Ka(e, t) {
	if (e.l.s) for (let t of e.l.s) J(t);
	t();
}
function qa(e, t, n) {
	if (e == null) return (t(void 0), n && n(void 0), Se);
	let r = Y(() => e.subscribe(t, n));
	return r.unsubscribe ? () => r.unsubscribe() : r;
}
var Ja = [];
function Ya(e, t = Se) {
	let n = null,
		r = new Set();
	function i(t) {
		if ($e(e, t) && ((e = t), n)) {
			let t = !Ja.length;
			for (let t of r) (t[1](), Ja.push(t, e));
			if (t) {
				for (let e = 0; e < Ja.length; e += 2) Ja[e][0](Ja[e + 1]);
				Ja.length = 0;
			}
		}
	}
	function a(t) {
		i(t(e));
	}
	function o(o, s = Se) {
		let c = [o, s];
		return (
			r.add(c),
			r.size === 1 && (n = t(i, a) || Se),
			o(e),
			() => {
				(r.delete(c), r.size === 0 && n && (n(), (n = null)));
			}
		);
	}
	return { set: i, update: a, subscribe: o };
}
function Xa(e) {
	let t;
	return (qa(e, (e) => (t = e))(), t);
}
var Za = !1,
	Qa = Symbol(`unmounted`);
function $a(e, t, n) {
	let r = (n[t] ??= { store: null, source: bt(void 0), unsubscribe: Se });
	if (r.store !== e && !(Qa in n)) {
		if ((r.unsubscribe(), (r.store = e ?? null), e == null))
			((r.source.v = void 0), (r.unsubscribe = Se));
		else {
			var i = !0;
			((r.unsubscribe = qa(e, (e) => {
				i ? (r.source.v = e) : St(r.source, e);
			})),
				(i = !1));
		}
	}
	return e && Qa in n ? Xa(e) : J(r.source);
}
function eo() {
	let e = {};
	function t() {
		ln(() => {
			for (var t in e) e[t].unsubscribe();
			he(e, Qa, { enumerable: !1, value: !0 });
		});
	}
	return [e, t];
}
function to(e) {
	var t = Za;
	try {
		return ((Za = !1), [e(), Za]);
	} finally {
		Za = t;
	}
}
function no(e, t, n, r) {
	var i = !Ve || !!(n & 2),
		a = !!(n & 8),
		o = !!(n & 16),
		s = r,
		c = !0,
		l = void 0,
		u = () => (o && i ? ((l ??= ot(r)), J(l)) : (c && ((c = !1), (s = o ? Y(r) : r)), s));
	let d;
	if (a) {
		var f = h in e || _ in e;
		d = ge(e, t)?.set ?? (f && t in e ? (n) => (e[t] = n) : void 0);
	}
	var p,
		m = !1;
	(a ? ([p, m] = to(() => e[t])) : (p = e[t]),
		p === void 0 && r !== void 0 && ((p = u()), d && (i && Ie(t), d(p))));
	var g = i
		? () => {
				var n = e[t];
				return n === void 0 ? u() : ((c = !0), n);
			}
		: () => {
				var n = e[t];
				return (n !== void 0 && (s = void 0), n === void 0 ? s : n);
			};
	if (i && !(n & 4)) return g;
	if (d) {
		var v = e.$$legacy;
		return function (e, t) {
			return arguments.length > 0 ? ((!i || !t || v || m) && d(t ? g() : e), e) : g();
		};
	}
	var y = !1,
		b = (n & 1 ? ot : lt)(() => ((y = !1), g()));
	a && J(b);
	var x = B;
	return function (e, t) {
		if (arguments.length > 0) {
			let n = t ? J(b) : i && a ? Mr(e) : e;
			return (St(b, n), (y = !0), s !== void 0 && (s = n), e);
		}
		return (Ln && y) || x.f & 16384 ? b.v : J(b);
	};
}
export {
	We as $,
	ki as A,
	wr as B,
	Ji as C,
	Vi as D,
	Hi as E,
	qr as F,
	_n as G,
	Mn as H,
	Jr as I,
	St as J,
	yn as K,
	Ar as L,
	Fr as M,
	Gr as N,
	zi as O,
	Kr as P,
	Ge as Q,
	J as R,
	Yi as S,
	Gi as T,
	hn as U,
	Y as V,
	gn as W,
	lt as X,
	yt as Y,
	ct as Z,
	va as _,
	Ga as a,
	na as b,
	za as c,
	Pa as d,
	He as et,
	Na as f,
	ya as g,
	ba as h,
	Ya as i,
	Ir as j,
	Bi as k,
	Ra as l,
	wa as m,
	eo as n,
	ce as nt,
	Wa as o,
	Ta as p,
	bt as q,
	$a as r,
	se as rt,
	Ua as s,
	no as t,
	Se as tt,
	Ma as u,
	_a as v,
	qi as w,
	ea as x,
	fa as y,
	Tr as z
};
