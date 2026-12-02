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
			var r = fi(n) ?? ``;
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
		(e && li(n), (n = i));
	}
}
function ue(e) {
	if (!e || Z(e) !== 8) throw (re(), C);
	return fi(e) ?? ``;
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
	xe = Object.isExtensible;
function Se(e) {
	return typeof e == `function`;
}
var k = () => {};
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
	var t = H;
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
var A = null;
function Ue(e) {
	A = e;
}
function We(e, t = !1, n) {
	A = {
		p: A,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: H,
		l: Ve && !t ? { s: null, u: null, $: [] } : null
	};
}
function Ge(e) {
	var t = A,
		n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) un(r);
	}
	return (e !== void 0 && (t.x = e), (t.i = !0), (A = t.p), Ke(e));
}
function Ke(e = {}) {
	return (he(e, g, { value: !0 }), e);
}
function qe() {
	return !Ve || (A !== null && A.l === null);
}
var Je = [];
function Ye() {
	var e = Je;
	((Je = []), we(e));
}
function Xe(e) {
	if (Je.length === 0 && !It) {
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
function j(e, t) {
	e.f = (e.f & it) | t;
}
function at(t) {
	t.f & 512 || t.edges === null ? j(t, e) : j(t, n);
}
function ot(e) {
	var n = 2 | t;
	return (
		H !== null && (H.f |= c),
		{
			ctx: A,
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
			parent: H,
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
		for (var n = 0; n < t.length; n += 1) R(t[n]);
	}
}
function dt(e) {
	var t = H,
		n = e.parent;
	if (!In && n !== null && e.v !== w && n.f & 24576) return (ne(), at(e), e.v);
	U(n);
	try {
		return (ut(e), dr(e));
	} finally {
		U(t);
	}
}
function ft(e) {
	var t = e;
	if (ar(t)) {
		var n = I?.records,
			r = n?.get(t);
		r !== void 0 && nr(r.deps, r.dv) ? (n.delete(t), vr(t, r)) : dt(t);
	}
}
function pt(e) {
	var t = F,
		n = t.get(e);
	if (n !== void 0 || (q !== null && !(e.f & 512) && ((n = Qn(e)), n !== void 0))) return n;
	var r = Yn,
		i = I,
		a = P.get(e),
		o = a ?? e,
		s = a === void 0 ? (e.f & m) !== 0 : a.assigned,
		c = i.get_record(e);
	return (
		s && !rr((c ?? e).deps, o.wv)
			? (n = o)
			: c !== void 0 && nr(c.deps, c.dv)
				? (n = c)
				: a === void 0 && !s && e.dv !== null && nr(e.deps, e.dv)
					? (n = e)
					: (dt(e), (n = i.records?.get(e) ?? e)),
		e.f & 512 ? t.set(e, n) : q !== null && $n(e, n, r),
		n
	);
}
function mt(e) {
	if (e.effects !== null)
		for (let t of e.effects)
			(t.teardown || t.f & 0x8000000) &&
				(t.teardown?.(), t.fn !== null && (t.teardown = k), Cr(t), xn(t));
}
function ht(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && wr(t);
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
	return (t || (r.equals = et), Ve && n && A !== null && A.l !== null && (A.l.s ??= []).push(r), r);
}
function xt(e) {
	z !== null &&
		(!B || z.f & 131072) &&
		qe() &&
		z.f & 4325394 &&
		(Bn === null || !Bn.has(e)) &&
		ze();
}
function St(e, t, n = !1) {
	return (xt(e), Ct(e, t, n));
}
function Ct(e, t, n = !1) {
	return wt(e, n ? Nr(t) : t, Rt);
}
function wt(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608),
		i = P?.get(e);
	if (!r || (i !== void 0 && (i.e || !e.equals.call(i, t)))) {
		var a = Wt.ensure();
		((e.f & 67110914) == 2050 && dt(e),
			a.capture(e, t, r, !1, n),
			qe() && H !== null && H.f & 1024 && !(H.f & 96) && (K === null ? Un([e]) : K.push(e)));
	} else In && Nt(e);
	return t;
}
function Tt() {
	((_t = !1), tn(Et));
}
function Et() {
	for (let e of gt) {
		e.f & 1024 && j(e, n);
		let t;
		try {
			t = ar(e);
		} catch {
			t = !0;
		}
		t && wr(e);
	}
	gt.clear();
}
function Dt(e) {
	Ct(e, e.v + 1);
}
var Ot = null,
	kt = null,
	M = null,
	At = null,
	N = null;
function jt(e) {
	N = e;
}
function Mt(e) {
	var t = (N = {
		reverted_values: new Map(N?.reverted_values),
		derived_cache: new Map(),
		parent: N
	});
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function Nt(e) {
	for (var t = N; t !== null; t = t.parent) (t.reverted_values.delete(e), t.derived_cache.clear());
}
var P = null,
	F = null,
	I = null,
	Pt = null,
	Ft = new Set(),
	It = !1,
	Lt = null,
	Rt = null,
	zt = 0,
	Bt = null,
	Vt = 0,
	Ht = 1,
	Ut = null,
	Wt = class r {
		id = Ht++;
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
				((M = At = this),
				N?.derived_cache.clear(),
				(this.started = !0),
				(Ut = this.id),
				this.#i.size > 0)
			) {
				for (let [e, t] of this.#i) this.#x(e, t);
				this.#i.clear();
			}
			this.activate();
			for (var e = (Lt = []), t = [], i = [], a = (Rt = []); this.#a.length > 0;) {
				zt++ > 1e3 && (this.#C(), Kt());
				for (let n of this.#d())
					try {
						this.#m(n, e, t, i);
					} catch (e) {
						throw (nn(n, !0), this.#l() || this.discard(), e);
					}
				if (this.#a.length > 0) {
					for (let e of t) this.#a.push(e);
					for (let t of e) this.#a.push(t);
					((t.length = 0), (e.length = 0));
				}
			}
			if (((M = null), a.length > 0)) {
				var o = r.ensure();
				for (let e of a) e.f & 1024 || o.schedule(e, n);
			}
			if (((Lt = null), (Rt = null), this.merge_requests.size > 0)) {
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
				for (let e of this.#o) nn(e);
				return a.length > 0 ? M : null;
			}
			let u = this.#h();
			if (u) return (this.#y(t), this.#y(e), u.#_(this), u);
			for (let t of i) t.is_pending && t.is_ready(this) && t.reveal(e);
			(this.#S(!0), this.#b(this.#e));
			var d = qt,
				f = Jt;
			try {
				((qt = !0), Qt(e, Qt(t)));
			} finally {
				((qt = d), (Jt = f));
			}
			this.#r?.resolve();
			var p = M;
			if (
				(this.#n.size === 0 && (this.#a.length === 0 || p !== null) && this.#C(),
				p !== null && N !== null)
			)
				for (let [e, t] of N.reverted_values)
					p.previous.get(e)?.wv !== t.wv && N.reverted_values.delete(e);
			return p;
		}
		#m(t, n, r, i) {
			t.f ^= e;
			for (var a = t.first; a !== null;) {
				var o = a.f,
					s = !!(o & 96);
				if (!((s && o & 1024) || o & 139264 || this.#u(a)) && a.fn !== null) {
					s ? (a.f ^= e) : o & 4 ? n.push(a) : ar(a) && wr(a);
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
				o !== 0 && (this.#v(a, a.dv === null ? n : o), j(a, e));
			}
		}
		capture(e, n, r, i = !1, a = null) {
			var o = this.previous.get(e),
				s = $t(this, e);
			(o === void 0 &&
				((o = s?.previous.get(e)),
				o === void 0 &&
					e.v !== w &&
					(o = { v: e.v, wv: e.wv, e: (e.f & p) !== 0, assigned: (e.f & m) !== 0 }),
				o !== void 0 && this.previous.set(e, o)),
				In ? Nt(e) : o !== void 0 && (N?.reverted_values.set(e, o), N?.derived_cache.clear()));
			var c = { v: n, wv: r ? e.wv : er(), e: i, assigned: !!(e.f & 2), async: (e.f & f) !== 0 };
			(this.current.set(e, c),
				qt && (Jt ??= new Set()).add(e),
				P?.set(e, c),
				r && Xn(),
				F?.delete(e),
				!this.is_fork && s !== null && s.previous.set(e, c),
				!this.is_fork && !r && s === null && en(e, c),
				r ||
					((Bt = null),
					(Vt = 0),
					this.mark(e, t, a),
					(Bt = null),
					fn && gt.size > 0 && !_t && Tt()));
		}
		deactivate() {
			M = At = P = F = I = null;
		}
		flush() {
			var e = Mt(this.previous);
			try {
				if ((this.#f(), Ft.size > 0)) for (let e of Ft) (Ft.delete(e), e.linked && !e.#c && e.#f());
			} finally {
				((zt = 0), (Pt = null), (Lt = null), (Rt = null), (N = e.parent), this.deactivate());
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
			this.#e.set(e, Xt?.size ? Xt : null);
		}
		ondiscard(e) {
			this.#t.set(e, Xt?.size ? Xt : null);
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
							N = t.parent;
						}
					}
			}),
				e.clear());
		}
		settled() {
			return (this.#r ??= Te()).promise;
		}
		static ensure() {
			if (M === null) {
				let e = (M = new r());
				At === null &&
					!It &&
					Xe(() => {
						e.started || e.flush();
					});
			}
			return M;
		}
		activate() {
			((M = this), (I = this), Ut !== this.id && (Ut = null), (P = F = null));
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
				if (((Vt += s), Vt > 1e5 && Bt === null && (Bt = new Set()), Bt !== null)) {
					if (Bt.has(e)) return;
					Bt.add(e);
				}
				for (var c = 0; c < s; c++) {
					var l = a[c],
						u = l.f;
					if (o || l !== H) {
						var d = (u & t) === 0;
						if (fn && u & 131072) this.is_fork || (d && j(l, r), gt.add(l));
						else if (u & 2) {
							d && j(l, r);
							var f = l;
							(F?.delete(f), this.mark(f, n, i));
						} else if (d) {
							var p = l;
							(u & 16 && Yt !== null && (j(p, r), Yt.add(p)),
								i === null ? this.schedule(p, r) : (j(p, r), i.push(p)));
						}
					}
				}
			}
		}
		schedule(e, t) {
			if (((Pt = e), I !== null && I !== this && e !== z)) this.#v(e, e.f & 2097152 ? t : n);
			else {
				if (At !== this && z === null) {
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
			(e.f & 2048 || j(e, t), this.#a.push(e));
		}
		#S(e = !1) {
			var t = this.records;
			if (t !== null) {
				this.records = null;
				for (let [r, i] of t)
					if (!(r.f & 16386)) {
						var n = !!(r.f & 4194304) && cr(i) && !cr(r);
						if (e && !n && (vr(r, i), r.f & 4194304))
							for (let e = Ot; e !== null; e = e.next)
								e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(st);
						br(r);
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
function Gt(e) {
	var t = It,
		n = I === M ? null : I;
	It = !0;
	try {
		var r;
		for (e && (Gt(), (r = e())); ;) {
			if ((Ze(), M === null)) return r;
			M.flush();
		}
	} finally {
		((It = t), (I = n));
	}
}
function Kt() {
	try {
		Ne();
	} catch (e) {
		De(e, Pt);
	}
}
var qt = !1,
	Jt = null,
	Yt = null,
	Xt = null;
function Zt(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return (t.defer_effect(e), !0);
	return !1;
}
function Qt(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !M?.is_skipped(i) && !Zt(i) && ar(i)) {
			Yt = new Set();
			var a = Wn;
			if (
				(wr(i),
				i.edges === null &&
					i.first === null &&
					i.nodes === null &&
					i.teardown === null &&
					i.ac === null &&
					wn(i),
				Yt?.size > 0)
			) {
				var o = N;
				t !== null && Mt(t);
				var s = Xt;
				Xt = new Map(t);
				try {
					for (let e of Yt) {
						if (e.f & 24576 || M?.is_skipped(e)) continue;
						let t = [e],
							n = e.parent;
						for (; n !== null;) (Yt.has(n) && (Yt.delete(n), t.push(n)), (n = n.parent));
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || M?.is_skipped(n) || wr(n);
						}
					}
				} finally {
					((Xt = s), Yt?.clear(), (N = o));
				}
			}
			if (Wn !== a && M !== null && Jt !== null)
				for (let e of Jt) {
					var c = M.current.get(e);
					c !== void 0 && c.wv > a && (t ??= new Map()).set(e, c);
				}
		}
		Jt?.clear();
	}
	return ((Yt = null), t);
}
function $t(e, t) {
	for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
	return n;
}
function en(e, t) {
	(Xn(),
		(e.v = t.v),
		(e.wv = t.wv),
		(e.f = t.e ? e.f | p : e.f & ~p),
		e.f & 2 && ((e.f |= m), at(e)));
}
function tn(e) {
	var t = P,
		n = F,
		r = I;
	P = F = I = null;
	try {
		e();
	} finally {
		((P = t), (F = n), (I = r));
	}
}
function nn(t, n = !1) {
	if (!(!n && t.f & 32 && t.f & 1024)) {
		j(t, e);
		for (var r = t.first; r !== null;) (nn(r, n), (r = r.next));
	}
}
function rn(e) {
	(H === null && (z === null && Me(e), je()), In && Ae(e));
}
function an(e, t) {
	var n = t.last;
	n === null ? (t.last = t.first = e) : ((n.next = e), (e.prev = n), (t.last = e));
}
function on(e, n) {
	var i = H;
	i !== null && i.f & 8192 && (e |= r);
	var a = {
			ctx: A,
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
	if (e & 4) Lt === null ? Wt.ensure().schedule(a, t) : Lt.push(a);
	else if (n !== null) {
		try {
			wr(a);
		} catch (e) {
			throw (R(a), e);
		}
		s.edges === null &&
			s.teardown === null &&
			s.nodes === null &&
			s.first === s.last &&
			!(s.f & 524288) &&
			((s = s.first), e & 16 && e & 65536 && s !== null && (s.f |= o));
	}
	if (s !== null && ((s.parent = i), i !== null && an(s, i), z !== null && z.f & 2 && !(e & 64))) {
		var c = z;
		(c.effects ??= []).push(s);
	}
	return a;
}
function sn() {
	return z !== null && !B;
}
function cn(t) {
	let n = on(8, null);
	return (j(n, e), (n.teardown = t), n);
}
function ln(e) {
	rn(`$effect`);
	var t = H.f;
	if (!z && t & 32 && A !== null && !A.i) {
		var n = A;
		(n.e ??= []).push(e);
	} else return un(e);
}
function un(e) {
	return on(4 | l, e);
}
function dn(e) {
	return (rn(`$effect.pre`), on(8 | l, e));
}
var fn = !1;
function pn(e) {
	Wt.ensure();
	let t = on(64 | c, e);
	return (e = {}) =>
		new Promise((n) => {
			e.outro
				? Tn(t, () => {
						(R(t), n(void 0));
					})
				: (R(t), n(void 0));
		});
}
function mn(e) {
	return on(4, e);
}
function hn(e, t) {
	var n = A,
		r = { effect: null, ran: !1, deps: e };
	(n.l.$.push(r),
		(r.effect = _n(() => {
			if ((e(), !r.ran)) {
				r.ran = !0;
				var n = H;
				try {
					(U(n.parent), Y(t));
				} finally {
					U(n);
				}
			}
		})));
}
function gn() {
	var e = A;
	_n(() => {
		for (var t of e.l.$) {
			t.deps();
			var r = t.effect;
			(r.f & 1024 && r.edges !== null && j(r, n), ar(r) && wr(r), (t.ran = !1));
		}
	});
}
function _n(e, t = 0) {
	return on(8 | t, e);
}
function vn(e, t = [], n = [], r = []) {
	nt(r, t, n, (t) => {
		on(8, () => {
			e(...t.map(J));
		});
	});
}
function yn(e, t = 0) {
	return on(16 | t, e);
}
function L(e) {
	return on(32 | c, e);
}
function bn(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = In,
			r = Ln,
			i = N,
			a = z;
		(Rn(!0), V(null));
		try {
			t.call(null);
		} catch (t) {
			De(t, e.parent);
		} finally {
			(Rn(n, r), jt(i), V(a));
		}
	}
}
function xn(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		var r = n.next;
		(n.f & 64 ? (n.parent = null) : R(n, t), (n = r));
	}
}
function Sn(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		(t.f & 32 || R(t), (t = n));
	}
}
function R(e, t = !0) {
	var n = !1;
	try {
		((t || e.f & 262144) &&
			e.nodes !== null &&
			e.nodes.end !== null &&
			(Cn(e.nodes.start, e.nodes.end), (n = !0)),
			(e.f |= a),
			xn(e, t && !n),
			Cr(e));
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		bn(e);
	} finally {
	}
	((e.f ^= a), (e.f |= 16384));
	var i = e.parent;
	(i !== null && i.first !== null && wn(e),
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
function Cn(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : X(e);
		(li(e), (e = n));
	}
}
function wn(e) {
	var t = e.parent,
		n = e.prev,
		r = e.next;
	(n !== null && (n.next = r),
		r !== null && (r.prev = n),
		t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n)));
}
function Tn(e, t, n = !0) {
	var r = [];
	((e.f |= 256), En(e, r, !0));
	var i = () => {
			(n && R(e), t && t());
		},
		a = r.length;
	if (a > 0) {
		var o = N,
			s = () => {
				if (!--a) {
					var e = N;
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
function En(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= r;
		var i = e.nodes && e.nodes.t;
		if (i !== null) for (let e of i) (e.is_global || n) && t.push(e);
		for (var a = e.first; a !== null;) {
			var o = a.next;
			if (!(a.f & 64)) {
				var s = !!(a.f & 65536) || (!!(a.f & 32) && !!(e.f & 16));
				En(a, t, s ? n : !1);
			}
			a = o;
		}
	}
}
function Dn(e) {
	((e.f &= -257), On(e, !0));
}
function On(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		((e.f ^= r), e.f & 1024 || Wt.ensure().schedule(e, n));
		for (var i = e.first; i !== null;) {
			var a = i.next,
				o = !!(i.f & 65536) || !!(i.f & 32);
			(On(i, o ? t : !1), (i = a));
		}
		var s = e.nodes && e.nodes.t;
		if (s !== null) for (let e of s) (e.is_global || t) && e.in();
	}
}
function kn(e, t) {
	if (e.nodes)
		try {
			for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
				var i = n === r ? null : X(n);
				(Q(t, n), (n = i));
			}
		} finally {
		}
}
var An = null;
function jn(e) {
	T && Gr(e) !== null && Xr(e);
}
var Mn = !1;
function Nn() {
	Mn ||
		((Mn = !0),
		bi(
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
function Pn(e) {
	var t = z,
		n = H;
	(V(null), U(null));
	try {
		return e();
	} finally {
		(V(t), U(n));
	}
}
function Fn(e, t, n, r = n) {
	e.addEventListener(t, () => Pn(n));
	let i = e[S];
	((e[S] = i
		? () => {
				(i(), r(!0));
			}
		: () => r(!0)),
		Nn());
}
var In = !1,
	Ln = 0;
function Rn(e, t = Wn) {
	((In = e), (Ln = t));
}
var zn = { v: void 0, wv: 0, e: !1, assigned: !1 },
	z = null,
	B = !1;
function V(e) {
	z = e;
}
var H = null;
function U(e) {
	H = e;
}
var Bn = null;
function Vn(e) {
	z !== null && (z.f & 2097152 || z.f & 2) && (Bn ??= new Set()).add(e);
}
var W = null,
	G = 0,
	Hn = null,
	K = null;
function Un(e) {
	K = e;
}
var Wn = 1,
	Gn = 0,
	Kn = Gn;
function qn(e) {
	Kn = e;
}
var Jn = 0,
	q = null,
	Yn = 0;
function Xn() {
	Jn !== 0 && (q?.clear(), Yn++);
}
function Zn() {
	((Jn = 0), (q = null));
}
function Qn(e) {
	if (q !== null) {
		var t = q.get(e);
		if (t && t.entry.wv === t.wv) return t.entry;
	}
}
function $n(e, t, n) {
	q !== null && n === Yn && q.set(e, { entry: t, wv: t.wv });
}
function er(e = !1) {
	return (e || Xn(), ++Wn);
}
function tr(e) {
	return P === null ? (ft(e), e.wv) : e.f & 2 ? pt(e).wv : (P.get(e) ?? e).wv;
}
function nr(e, t) {
	if (e !== null) {
		Jn !== 0 && P !== null && ((Jn += t.length), Jn > 1e5 && (q ??= new Map()));
		for (var n = 0; n < t.length; n++) if (tr(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function rr(e, t, n = null) {
	if (e !== null)
		for (var r = 0; r < e.length; r++) {
			var i = e[r];
			if (i.f & 2) {
				var a = i;
				if ((P === null ? ft(i) : (a = pt(i)), a.wv > t)) {
					if (a === i ? i.f & 67108864 : !(`dv` in a)) return !0;
					if (n === null) n = new Set();
					else if (n.has(a)) continue;
					if (rr(a.deps, t, n)) return !0;
					n.add(a);
				}
			} else if (tr(i) > t) return !0;
		}
	return !1;
}
function ir(e) {
	return (!!(e.f & 4194320) && I?.get_record(e)) || e;
}
function ar(t) {
	var n = t.f;
	if (!(n & 6144)) return !1;
	if (n & 67108864) {
		if (rr(t.deps, t.wv)) return !0;
	} else if (n & 2048) return !0;
	else {
		var r = ir(t),
			i = r.deps,
			a = r.dv;
		if (a === null) return !0;
		if (P === null) {
			var o = Jn !== 0,
				s = Yn;
			if (o && ((Jn += a.length), Jn > 1e5 && ((q ??= new Map()), !(n & 512) && q.get(t) === null)))
				return !1;
			for (var c = 0, l = a.length; c < l; c++) {
				var u = i[c];
				if ((ft(u), u.wv !== a[c])) return !0;
			}
			o && (n & 514) == 2 && s === Yn && q?.set(t, null);
		} else if (!nr(i, a)) return !0;
	}
	return (n & 512 && j(t, e), !1);
}
function or(e, r, i = !0) {
	var a = e.reactions;
	if (a !== null && !(Bn !== null && Bn.has(e)))
		for (var o = 0; o < a.length; o++) {
			var s = a[o];
			s.f & 2 ? or(s, r, !1) : r === s && M.schedule(s, i ? t : n);
		}
}
var sr = null;
function cr({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function lr(e, t) {
	return (
		e !== null &&
		!e.is_fork &&
		!t.is_fork &&
		t.id < e.id &&
		(P === null || t.previous.size === 0 || e.folded.includes(t))
	);
}
function ur(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : I !== null && I === M;
}
function dr(e) {
	var t = W,
		n = G,
		r = Hn,
		a = K,
		o = z,
		s = Bn,
		c = A,
		l = B,
		u = Kn,
		f = e.f;
	((W = null),
		(G = 0),
		(Hn = null),
		(K = null),
		(z = f & 96 ? null : e),
		(Bn = null),
		Ue(e.ctx),
		(B = !1),
		(Kn = ++Gn));
	var p = sr;
	sr = null;
	try {
		e.f |= d;
		var m = (0, e.fn)();
		if (
			((e.f |= i),
			fr(e, f, m, !1),
			qe() && K !== null && !B && (W !== null || G > 0) && !(e.f & 6146))
		)
			for (var h = 0; h < K.length; h++) or(K[h], e);
		if (o !== null && o !== e) {
			if ((Gn++, o.deps !== null)) for (let e = 0; e < n; e += 1) o.deps[e].rv = Gn;
			if (t !== null) for (let e of t) e.rv = Gn;
			K !== null && (a === null ? (a = K) : a.push(...K));
		}
		return m;
	} catch (t) {
		var g = t;
		try {
			g = Ee(t);
		} finally {
			fr(e, f, g, g === t);
		}
		return g;
	} finally {
		(sr?.signal,
			(e.f ^= d),
			(W = t),
			(G = n),
			(Hn = r),
			(K = a),
			(z = o),
			(Bn = s),
			Ue(c),
			(B = l),
			(Kn = u),
			(sr = p));
	}
}
function fr(e, t, n, r) {
	var i = e.deps,
		a = G + (W === null ? 0 : W.length),
		o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && In) {
			for (var s = 0, c = 0; c < a; c++) {
				var l = c < G ? i[c] : W[c - G];
				s = Math.max(s, Ar(l));
			}
			zn = { v: n, wv: s, e: r, assigned: (t & m) !== 0 };
		} else if (
			(t & 2 && P === null && Ot !== null && Ot.next !== null && hr(e, t),
			W === null && P === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320))
		) {
			for (var u = 0; u < a; u++) o[u] = i[u].wv;
			(o.length !== a && (o.length = a), t & 2 && pr(e, n, r));
		} else mr(e, t, a, n, r);
	}
}
function pr(e, t, n) {
	var r = e.f & ~m;
	((n || r & 8388608 || !e.equals(t)) && ((e.v = t), (e.wv = er(!0)), (r = n ? r | p : r & ~p)),
		(e.f = r),
		at(e));
}
function mr(e, t, n, r, i) {
	var a = ur(t);
	if (P !== null && t & 2) {
		var o = P.get(e);
		o !== void 0 && o.wv !== e.wv && (a = !0);
	}
	var s = e.deps,
		c = s;
	(W !== null || G !== s?.length) && (c = G === 0 ? W : s.slice(0, G).concat(W ?? []));
	for (var l = !a && P === null && e.dv !== null ? e.dv : [], u = 0; u < n; u++) {
		var d = c[u];
		((l[u] = gr(d)), P !== null && t & 2 && (l[u] !== d.wv || (d.f & 1026) == 2) && (a = !0));
	}
	(l.length !== n && (l.length = n), !a && P !== null && t & 2 && hr(e, t));
	var f = a || yr(e),
		p = sn() && !!(e.f & 512),
		m = e.edges;
	if (a && m !== null) {
		if (W !== null) {
			e.edges = m = m.slice();
			for (d of W) pe.call(m, d) || (m.push(d), p && (d.reactions ??= []).push(e));
		}
	} else if (!f && m === s) {
		if (m !== null) for (u = G; u < m.length; u++) Sr(e, m[u]);
		if (p && W !== null) for (d of W) (d.reactions ??= []).push(e);
		e.edges = c;
	} else {
		var h = new Set(c);
		if (f)
			for (var g = Ot; g !== null; g = g.next) for (d of g.records?.get(e)?.deps ?? []) h.add(d);
		var _ = f ? Array.from(h) : c;
		for (d of m ?? []) h.delete(d) || Sr(e, d);
		if (p) for (d of h) (d.reactions ??= []).push(e);
		e.edges = _;
	}
	if (a) {
		var v = I;
		(v.records ??= new Map()).set(
			e,
			t & 2
				? { deps: c, dv: l, v: r, e: i, wv: _r(e, v, r, i), ac: sr }
				: { deps: c, dv: l, ac: sr }
		);
	} else ((e.deps = c), (e.dv = l), t & 2 && (pr(e, r, i), I?.records?.delete(e)));
}
function hr(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (
			var r, i = null, a = i !== null && M !== null && M.is_fork && !i.signal.aborted, o = Ot;
			o !== null;
			o = o.next
		)
			o !== I &&
				!o.records?.has(e) &&
				(i === null || a || lr(M, o)) &&
				((r ??= { deps: e.deps, dv: n.slice(), v: e.v, wv: e.wv, e: (t & p) !== 0 }),
				(o.records ??= new Map()).set(e, r));
		a && r !== void 0 && ((r.ac = i), (e.ac = null));
	}
}
function gr(e) {
	if (P === null) return e.wv;
	if (e.f & 2) {
		var t = F.get(e);
		return t === void 0 ? (Hn?.get(e) ?? -1) : t.wv;
	}
	return (P.get(e) ?? e).wv;
}
function _r(e, t, n, r) {
	if (!r) {
		var i = t.get_record(e);
		if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
		if (!(e.f & 8388608) && e.equals(n)) return e.wv;
	}
	return er(!0);
}
function vr(e, t) {
	if (((e.deps = t.deps), (e.dv = e.f & 2 ? t.dv.slice() : t.dv), e.f & 2)) {
		var n = e;
		((n.v = t.v), (n.wv = t.wv), (n.f = (t.e ? n.f | p : n.f & ~p) & ~m), at(n));
	}
	((e.ac = t.ac ?? null), (t.ac = null));
}
function yr(e) {
	for (var t = Ot; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function br(e) {
	var t = e.edges,
		n = e.deps;
	if (!(t === n || yr(e))) {
		for (var r of t) (n !== null && pe.call(n, r)) || Sr(e, r);
		e.edges = n;
	}
}
function xr(e, t) {
	var n = (e.reactions ??= []);
	pe.call(n, t) || n.push(t);
}
function Sr(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = fe.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? (n = t.reactions = null) : ((n[r] = n[i]), n.pop());
		}
	}
	if (n === null && t.f & 2 && (W === null || !pe.call(W, t))) {
		var a = t;
		(a.f & 512 && ((a.f ^= 512), F?.delete(a)), a.v !== w && at(a), mt(a), Cr(a));
	}
}
function Cr(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) Sr(e, t[n]);
}
function wr(t) {
	var n = t.f;
	if (!(n & 16384)) {
		j(t, e);
		var r = H;
		H = t;
		try {
			(n & 16777232 ? Sn(t) : xn(t), bn(t));
			var i = dr(t);
			((t.teardown = typeof i == `function` ? i : null), (t.wv = Wn));
		} finally {
			H = r;
		}
	}
}
async function Tr() {
	(await Promise.resolve(), Gt());
}
function Er() {
	return Wt.ensure().settled();
}
function J(e) {
	var t = e.f,
		n = !!(t & 2);
	An?.add(e);
	var r = null;
	if (z !== null && !B && !(H !== null && H.f & 16384) && (Bn === null || !Bn.has(e))) {
		var a = z.deps;
		if (z.f & 2097152)
			e.rv < Gn &&
				((e.rv = Gn),
				W === null && a !== null && a[G] === e ? G++ : W === null ? (W = [e]) : W.push(e));
		else {
			r = z;
			var o = z.edges;
			((o !== null && pe.call(o, e)) || (z.edges = o === null ? [e] : [...o, e]), xr(e, z));
		}
	}
	if (In) {
		var s = kr(e);
		if (s !== void 0) {
			if (s.e) throw s.v;
			return s.v;
		}
	}
	var c;
	if (n) {
		var l = e,
			u = !(l.f & 512) && !B && z !== null && !!(z.f & 512),
			d = !(l.f & i);
		if ((u && (l.f |= 512), !(t & 512) && !d && Jn === 0)) {
			Jn = 1;
			try {
				P === null ? ft(l) : (c = pt(l));
			} finally {
				Zn();
			}
		} else P === null ? ft(l) : (c = pt(l));
		if (c !== void 0 && !(l.f & 512) && z !== null && !B && z.f & 2097152) {
			var f = (Hn ??= new Map()).get(l);
			Hn.set(l, f === void 0 || f === c.wv ? c.wv : -1);
		}
		u && !d && (ht(l), Or(l));
	} else P !== null && (c = P.get(e));
	if ((r !== null && Dr(r, e, c === void 0 ? e.wv : c.wv), c !== void 0 && c !== e)) {
		if (c.e) throw c.v;
		return c.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function Dr(e, t, n) {
	var r = ir(e),
		i = r.deps;
	r.dv === null ||
		(i !== null && pe.call(i, t)) ||
		((r.deps = i === null ? [t] : [...i, t]), r.dv.push(n));
}
function Or(e) {
	if (((e.f |= 512), e.edges !== null))
		for (let t of e.edges) (xr(t, e), t.f & 2 && !(t.f & 512) && (ht(t), Or(t)));
}
function kr(e) {
	var t = e.wv > Ln ? void 0 : N?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e,
		r = (N ?? Mt()).derived_cache,
		i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? P?.get(n),
		o = a === void 0 ? (n.f & m) !== 0 : a.assigned,
		s = a === void 0 && !o ? n.dv : null,
		c = n.deps ?? [],
		l = o || s !== null,
		u = s?.length ?? c.length;
	a ??= { v: n.v, wv: n.wv, e: (n.f & p) !== 0, assigned: (n.f & m) !== 0 };
	for (var d = 0; l && d < u; d++) {
		var f = Ar(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return (
		l
			? (i = a)
			: (dt(n), (i = zn), a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)),
		r.set(n, i),
		i
	);
}
function Ar(e) {
	return (kr(e) ?? P?.get(e) ?? e).wv;
}
function Y(e) {
	var t = B;
	try {
		return ((B = !0), e());
	} finally {
		B = t;
	}
}
function jr(e) {
	if (!(typeof e != `object` || !e || e instanceof EventTarget)) {
		if (h in e) Mr(e);
		else if (!Array.isArray(e))
			for (let t in e) {
				let n = e[t];
				typeof n == `object` && n && h in n && Mr(n);
			}
	}
}
function Mr(e, t = new Set()) {
	if (typeof e == `object` && e && !(e instanceof EventTarget) && !t.has(e)) {
		(t.add(e), e instanceof Date && e.getTime());
		for (let n in e)
			try {
				Mr(e[n], t);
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
function Nr(e) {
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
			var t = z,
				n = Kn;
			(V(null), qn(o));
			var r = e();
			return (V(t), qn(n), r);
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
						((o = s(() => yt(Nr(c ? t[r] : w), a))), n.set(r, o)),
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
				return (r !== void 0 || ((H !== null || z !== null) && (!i || ge(e, t)?.writable))) &&
					(r === void 0 && ((r = s(() => yt(i ? Nr(e[t]) : w, a))), n.set(t, r)), J(r) === w)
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
					(!u || ge(e, t)?.writable) && ((l = s(() => yt(void 0, a))), Ct(l, Nr(o)), n.set(t, l));
				else {
					u = l.v !== w;
					var p = s(() => Nr(o));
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
function Pr(e) {
	try {
		if (typeof e == `object` && e && h in e) return e[h];
	} catch {}
	return e;
}
function Fr(e, t) {
	return Object.is(Pr(e), Pr(t));
}
var Ir,
	Lr,
	Rr,
	zr = Fe,
	Br = Fe;
function Vr() {
	if (Ir === void 0) {
		((Ir = window), (Lr = document), (Rr = /Firefox/.test(navigator.userAgent)));
		var e = Element.prototype,
			t = Node.prototype,
			n = Text.prototype;
		((zr = ge(t, `firstChild`).get),
			(Br = ge(t, `nextSibling`).get),
			xe(e) && ((e[b] = void 0), (e[y] = null), (e[x] = void 0), (e.__e = void 0)),
			xe(n) && (n[ee] = void 0));
	}
}
function Hr(e) {
	return document.createTextNode(e);
}
function Ur() {
	return document.createTextNode(``);
}
function Wr() {
	return document.createTextNode(``);
}
function Gr(e) {
	return zr.call(e);
}
function X(e) {
	return Br.call(e);
}
function Kr(e, t) {
	if (!T) return Gr(e);
	var n = Gr(D);
	if (n === null) n = Q(D, Ur());
	else if (t && Z(n) !== 3) {
		var r = Ur();
		return (si(n, r), O(r), r);
	}
	return (t && ni(n), O(n), n);
}
function qr(e, t = !1) {
	if (!T) {
		var n = Gr(e);
		return ri(n) && fi(n) === `` ? X(n) : n;
	}
	if (t) {
		if (Z(D) !== 3) {
			var r = Ur();
			return (D && si(D, r), O(r), r);
		}
		ni(D);
	}
	return D;
}
function Jr(e, t = !1) {
	if (!T) return Gr(e);
	var n = Kr(e, t);
	return (se(e), n);
}
function Yr(e, t = 1, n = !1) {
	let r = T ? D : e;
	for (var i; t--;) ((i = r), (r = X(r)));
	if (!T) return r;
	if (n) {
		if (Z(r) !== 3) {
			var a = Ur();
			return (r === null ? i && ci(i, a) : si(r, a), O(a), a);
		}
		ni(r);
	}
	return (O(r), r);
}
function Xr(e) {
	e.textContent = ``;
}
function Zr() {
	return Xt !== null && !!(H.f & i);
}
function Qr(e, t, n) {
	return t == null || t === `http://www.w3.org/1999/xhtml`
		? n
			? document.createElement(e, { is: n })
			: document.createElement(e)
		: n
			? document.createElementNS(t, e, { is: n })
			: document.createElementNS(t, e);
}
function $r() {
	return document.createDocumentFragment();
}
function ei(e = ``) {
	return document.createComment(e);
}
function ti(e, t, n = ``) {
	if (t.startsWith(`xlink:`)) e.setAttributeNS(`http://www.w3.org/1999/xlink`, t, n);
	else return e.setAttribute(t, n);
}
function ni(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && Z(t) === 3;) (t.remove(), (e.nodeValue += t.nodeValue), (t = e.nextSibling));
}
function ri(e) {
	return e instanceof Comment;
}
function Z(e) {
	if (e != null) return e.nodeType;
}
function ii(e) {
	return e.nodeName;
}
function ai(e) {
	return e.lastChild;
}
function oi(e) {
	return e.parentNode;
}
function Q(e, t) {
	return e.appendChild(t);
}
function si(e, t) {
	e.before(t);
}
function ci(e, t) {
	e.after(t);
}
function li(e) {
	e.remove();
}
function ui(e, t) {
	return e.removeChild(t);
}
function di(e, t) {
	e.nodeValue = t;
}
function fi(e) {
	return e.nodeValue;
}
function pi(e, t) {
	e.value = t ?? ``;
}
function mi(e, t) {
	return e.getAttribute(t);
}
function hi(e, t) {
	e.removeAttribute(t);
}
function gi(e, t) {
	return e.hasAttribute(t);
}
function _i(e, t) {
	e.innerHTML = t;
}
function vi(e, t) {
	return e.cloneNode(t);
}
function yi(e, t) {
	return document.importNode(e, t);
}
function bi(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function xi(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function Si(e, t, n) {
	e.classList.toggle(t, n);
}
(Vr(),
	typeof window < `u` && ((globalThis.__svelte ??= {}).v ??= new Set()).add(`5`),
	[
		...`allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(
			`.`
		)
	]);
var Ci = [`touchstart`, `touchmove`];
function wi(e) {
	return Ci.includes(e);
}
var Ti = Symbol(`events`),
	Ei = Symbol(`propagation stopped at`),
	Di = new Set(),
	Oi = new Set();
function ki(e, t, n, r = {}) {
	var i = tt != null;
	function a(...e) {
		if (i) return Pn(() => n?.apply(this, e));
		var a = e[0];
		if ((r.capture || Fi.call(t, a), r.capture || a[Ei] !== t)) return Pn(() => n?.call(this, a));
	}
	return (
		!i && (e.startsWith(`pointer`) || e.startsWith(`touch`) || e === `wheel`)
			? ((a.__removed = !1),
				Xe(() => {
					a.__removed || bi(t, e, a, r);
				}))
			: bi(t, e, a, r),
		a
	);
}
function Ai(e, t, n, r, i) {
	var a = { capture: r, passive: i },
		o = ki(e, t, n, a);
	tt == null &&
		(t === document.body || t === window || t === document || t instanceof HTMLMediaElement) &&
		cn(() => {
			((o.__removed = !0), xi(t, e, o, a));
		});
}
var ji = new Map();
function Mi(e) {
	var t = new Set(),
		n = (n) => {
			for (var r = 0; r < n.length; r++) {
				var i = n[r];
				if (!t.has(i)) {
					t.add(i);
					var a = wi(i);
					for (let t of [e, document]) {
						var o = ji.get(t);
						o === void 0 && ((o = new Map()), ji.set(t, o));
						var s = o.get(i);
						s === void 0
							? (t.addEventListener(i, Fi, { passive: a }), o.set(i, 1))
							: o.set(i, s + 1);
					}
				}
			}
		};
	return (
		n(me(Di)),
		Oi.add(n),
		() => {
			for (var r of t)
				for (let t of [e, document]) {
					var i = ji.get(t),
						a = i.get(r);
					--a == 0
						? (t.removeEventListener(r, Fi), i.delete(r), i.size === 0 && ji.delete(t))
						: i.set(r, a);
				}
			Oi.delete(n);
		}
	);
}
var Ni = null,
	Pi = !1;
function Fi(e) {
	var t = this,
		n = e.cancelBubble;
	if (!(n && e[Ei] === t)) {
		n || delete e[Ei];
		var r = t.ownerDocument,
			i = e.type,
			a = e.composedPath?.() || [],
			o = a[0] || e.target;
		((Ni = e),
			Pi ||
				((Pi = !0),
				setTimeout(() => {
					((Pi = !1), (Ni = null));
				})));
		var s = 0,
			c = Ni === e && e[Ti];
		if (c) {
			var l = a.indexOf(c);
			if (l !== -1 && (t === document || t === window)) {
				e[Ti] = t;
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
			var d = z,
				f = H;
			(V(null), U(null));
			try {
				for (var p, m = []; o !== null && o !== t;) {
					try {
						var h = o[Ti]?.[i];
						h == null || (o.disabled && e.target !== o) || h.call(o, e);
					} catch (e) {
						p ? m.push(e) : (p = e);
					}
					if (e.cancelBubble) {
						n || (e[Ei] = t);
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
				((o = null), (e[Ti] = t), delete e.currentTarget, V(d), U(f));
			}
		}
	}
}
var Ii =
	globalThis?.window?.trustedTypes &&
	globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`, { createHTML: (e) => e });
function Li(e) {
	return Ii?.createHTML(e) ?? e;
}
function Ri(e) {
	var t = Qr(`template`);
	return (_i(t, Li(e.replaceAll(`<!>`, `<!---->`))), t.content);
}
function zi(e, t) {
	var n = H;
	n.nodes === null && (n.nodes = { start: e, end: t, a: null, t: null });
}
function Bi(e, t) {
	var n = !!(t & 1),
		r = !!(t & 2),
		i,
		a = !e.startsWith(`<!>`);
	return () => {
		if (T) return (zi(D, null), D);
		i === void 0 && ((i = Ri(a ? e : `<!>` + e)), n || (i = Gr(i)));
		var t = r || Rr ? yi(i, !0) : vi(i, !0);
		return (n ? zi(Gr(t), ai(t)) : zi(t, t), t);
	};
}
function Vi(e = ``) {
	if (!T) {
		var t = Hr(e + ``);
		return (zi(t, t), t);
	}
	var n = D;
	return (Z(n) === 3 ? ni(n) : (si(n, (n = Ur())), O(n)), zi(n, n), n);
}
function Hi() {
	if (T) return (zi(D, null), D);
	var e = $r(),
		t = ei(``),
		n = Wr();
	return (Q(e, t), Q(e, n), zi(t, n), e);
}
function Ui(e, t) {
	if (T) {
		var n = H;
		((n.f & 32768 && n.nodes.end !== null) || (n.nodes.end = D), oe());
	} else e !== null && si(e, t);
}
var Wi = o | c,
	Gi = !1;
function Ki(e, t, n, r) {
	((Gi = !0), new qi(e, t, n, r));
}
var qi = class {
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
					var t = H;
					((t.b = this), (t.f |= 128), n(e));
				}),
				(this.parent = H.b),
				(this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e)),
				(this.#i = yn(() => {
					if (T) {
						let e = ue(this.#t);
						oe();
						let t = e === `[!`;
						if (e.startsWith(`[?`)) {
							let t = JSON.parse(e.slice(2));
							this.#f(t);
						} else t ? this.#h() : this.#d();
					} else this.#g();
				}, Wi)),
				T && (this.#e = D));
		}
		#d() {
			var e = T;
			try {
				this.#a = L(() => this.#r(this.#e));
			} catch (t) {
				(e && E(!0), this.error(t));
			}
		}
		#f(e) {
			let t = this.#n.failed,
				{ reset: n, invoke_onerror: r } = this.#p(e);
			(Xe(r),
				t &&
					(this.#s = L(() => {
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
								Tn(this.#s, () => {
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
				(this.#o = L(() => e(this.#e))),
				Xe(() => {
					if (!this.#m())
						try {
							var e = (this.#c = $r()),
								t = Wr();
							(Q(e, t),
								(this.#a = this.#_(() => {
									try {
										return L(() => this.#r(t));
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
									si(this.#e, e),
									(this.#c = null),
									Tn(this.#o, () => {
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
					(this.#a = L(() => {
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
			var t = H,
				n = z,
				r = A;
			(U(this.#i), V(this.#i), Ue(this.#i.ctx));
			try {
				return (Wt.ensure(), e());
			} finally {
				(U(t), V(n), Ue(r));
			}
		}
		is_ready(e) {
			return !0;
		}
		reveal(e) {
			this.is_pending = !1;
			for (let n of this.#l) (j(n, t), e.push(n));
			if (
				((this.#l.length = 0),
				this.#o &&
					Tn(this.#o, () => {
						this.#o = null;
					}),
				this.#c)
			)
				try {
					(si(this.#e, this.#c), (this.#c = null));
				} finally {
				}
		}
		increment(e, t) {}
		decrement(e, t) {}
		update_effect_pending(e) {}
		error(e) {
			if (e === C || !Gi || (!this.#n.onerror && !this.#n.failed)) throw e;
			this.#v(e);
		}
		#v(e) {
			if (!Gi) return;
			((this.#a &&= (R(this.#a), null)),
				(this.#o &&= (R(this.#o), null)),
				(this.#s &&= (R(this.#s), null)),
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
									return L(() => {
										var r = H;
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
	},
	Ji = !0;
function Yi(e, t) {
	var n = t == null ? `` : typeof t == `object` ? `${t}` : t;
	n !== (e[ee] ??= fi(e)) && ((e[ee] = n), di(e, `${n}`));
}
function Xi(e, t) {
	return Qi(e, t);
}
function Zi(e, t) {
	t.intro = t.intro ?? !1;
	let n = t.target,
		r = T,
		i = D;
	try {
		for (var a = Gr(n); a && (Z(a) !== 8 || fi(a) !== `[`);) a = X(a);
		if (!a) throw C;
		(E(!0), O(a));
		let r = Qi(e, { ...t, anchor: a });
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
			Xr(n),
			E(!1),
			Xi(e, t)
		);
	} finally {
		(E(r), O(i));
	}
}
function Qi(e, t) {
	return $i(e, t);
}
function $i(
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
		u = pn(() => {
			var u = n ?? Q(t, Wr());
			new qi(
				u,
				{ pending: () => {} },
				(t) => {
					We({});
					var n = A;
					if (
						(a && (n.c = a),
						i && (r.$$events = i),
						T && zi(t, null),
						(Ji = o),
						(l = e(t, r) || Ke()),
						(Ji = !0),
						T && ((H.nodes.end = D), D === null || Z(D) !== 8 || fi(D) !== `]`))
					)
						throw (re(), C);
					Ge();
				},
				s
			);
			var d = c ? null : Mi(t);
			return () => {
				if ((d?.(), u !== n)) {
					var e = oi(u);
					e && ui(e, u);
				}
			};
		});
	return (ea.set(l, u), l);
}
var ea = new WeakMap(),
	ta = class {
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
					if (n) (Dn(n), this.#r.delete(t));
					else {
						var r = this.#n.get(t);
						r &&
							(Dn(r.effect),
							this.#t.set(t, r.effect),
							this.#n.delete(t),
							li(ai(r.fragment)),
							si(this.anchor, r.fragment),
							(n = r.effect),
							(n.f &= ~u));
					}
					this.#s(e);
					for (let [e, r] of this.#t) {
						if (e === t || this.#r.has(e)) continue;
						let i = () => {
							if (Array.from(this.#e.values()).includes(e)) {
								var t = $r();
								(kn(r, t), Q(t, Wr()), this.#n.set(e, { effect: r, fragment: t }));
							} else R(r);
							(this.#r.delete(e), this.#t.delete(e));
						};
						this.#i || !n ? (this.#r.add(e), Tn(r, i, !1)) : i();
					}
				} finally {
				}
		};
		#s = (e) => {
			for (let t of this.#e.keys()) (t !== e && t.linked) || this.#e.delete(t);
			let t = Array.from(this.#e.values());
			for (let [e, n] of this.#n) t.includes(e) || (R(n.effect), this.#n.delete(e));
		};
		ensure(e, t) {
			var n = M,
				r = Zr();
			if (t && !this.#t.has(e) && !this.#n.has(e)) {
				if (r) {
					var i = $r(),
						a = Wr();
					Q(i, a);
					var o = L(() => t(a));
					((o.f |= u), n.unskip_new_effect(o), this.#n.set(e, { effect: o, fragment: i }));
				} else
					this.#t.set(
						e,
						L(() => t(this.anchor))
					);
			}
			if ((this.#e.set(n, e), r)) {
				for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
				for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
				(n.oncommit(this.#o), n.ondiscard(this.#s));
			} else (T && (this.anchor = D), this.#o(n));
		}
	};
function na(e) {
	(A === null && Oe(`onMount`),
		Ve && A.l !== null
			? ra(A).m.push(e)
			: ln(() => {
					let t = Y(e);
					if (typeof t == `function`) return t;
				}));
}
function ra(e) {
	var t = e.l;
	return (t.u ??= { a: [], b: [], m: [] });
}
function ia(e, t, n = !1) {
	var r;
	T && ((r = D), oe());
	var i = new ta(e),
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
	yn(() => {
		var e = !1;
		(t((t, n = 0) => {
			((e = !0), s(n, t));
		}),
			e || s(-1, null));
	}, a);
}
var aa = Symbol(`NaN`);
function oa(e, t, n) {
	T && oe();
	var r = new ta(e),
		i = !qe();
	yn(() => {
		var e = t();
		(e !== e && (e = aa), i && typeof e == `object` && e && (e = {}), r.ensure(e, n));
	});
}
var sa = [
	...` 	
\r\f\xA0\v﻿`
];
function ca(e, t, n) {
	var r = e == null ? `` : `` + e;
	if ((t && (r = r ? r + ` ` + t : t), n)) {
		for (var i of Object.keys(n))
			if (n[i]) r = r ? r + ` ` + i : i;
			else if (r.length)
				for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
					var s = o + a;
					(o === 0 || sa.includes(r[o - 1])) && (s === r.length || sa.includes(r[s]))
						? (r = (o === 0 ? `` : r.substring(0, o)) + r.substring(s + 1))
						: (o = s);
				}
	}
	return r === `` ? null : r;
}
function la(e, t, n) {
	for (var r = [], i = t.length, a, o = 0; o < i; o++) {
		let n = t[o];
		Tn(
			n,
			() => {
				if (a) {
					if ((a.pending.delete(n), a.done.add(n), a.pending.size === 0)) {
						var t = e.outrogroups;
						(da(e, me(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null));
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
				l = oi(c);
			(Xr(l), Q(l, c), e.items.clear());
		}
		da(e, t, !s);
	} else {
		a = { pending: new Set(t), done: new Set(r) };
		for (let e of r) a.pending.delete(e);
		(e.outrogroups ??= new Set()).add(a);
	}
}
function ua(e) {
	var t = new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function da(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? ua(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a)
			? ((a.f |= u),
				kn(a, $r()),
				a !== e.effect.last && ($(e, a.prev, a.next), $(e, e.effect.last, a), $(e, a, null)))
			: R(t[i], n);
	}
}
function fa(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var pa = new WeakMap(),
	ma = {};
function ha() {
	var e = pa.get(tt ?? ma);
	if (e) return e;
	var t = Wr();
	return (pa.set(tt ?? ma, t), t);
}
function ga(e, t, n, r, i, a = null) {
	var o = e,
		s = new Map();
	if (t & 4) {
		var c = e;
		o = T ? O(Gr(c)) : Q(c, Wr());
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
					va(_, n, o, t, r),
					l !== null &&
						(n.length === 0
							? l.f & 33554432
								? ((l.f ^= u), ba(l, null, o))
								: Dn(l)
							: Tn(l, () => {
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
				((e ??= ua(_)), !e.has(t) && !fa(_, t) && R(t));
			}
			t = n;
		}
	}
	var _ = {
		effect: yn(() => {
			var e = J(d),
				c = e.length;
			let g = !1;
			T && (ue(o) === `[!`) != (c === 0) && ((o = le()), O(o), E(!1), (g = !0));
			for (var _ = new Set(), v = M, y = Zr(), b = 0; b < c; b += 1) {
				T && Z(D) === 8 && fi(D) === `]` && ((o = D), (g = !0), E(!1));
				var x = e[b],
					ee = r(x, b),
					S = p ? null : s.get(ee);
				(S
					? (S.v && wt(S.v, x), S.i && wt(S.i, b), y && v.unskip_effect(S.e))
					: ((S = ya(s, p ? o : ha(), x, ee, b, i, t, n)),
						p || ((S.e.f |= u), y && v.unskip_new_effect(S.e)),
						s.set(ee, S)),
					_.add(ee));
			}
			if (
				(c === 0 &&
					a &&
					!l &&
					(p
						? (l = L(() => a(o)))
						: ((l = L(() => a(ha()))), (l.f |= u), y && v.unskip_new_effect(l))),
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
function _a(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function va(e, t, n, r, i) {
	var a = !!(r & 8),
		o = t.length,
		s = e.items,
		c = _a(e.effect.first),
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
			(_.f & 8192 && (Dn(_), a && (_.nodes?.a?.unfix(), (f ??= new Set()).delete(_))),
			_.f & 33554432)
		) {
			if (((_.f ^= u), _ === c)) ba(_, null, n);
			else {
				var y = d ? d.next : c;
				(_ === e.effect.last && (e.effect.last = _.prev),
					_.prev && (_.prev.next = _.next),
					_.next && (_.next.prev = _.prev),
					$(e, d, _),
					$(e, _, y),
					ba(_, y, n),
					(d = _),
					(p = []),
					(m = []),
					(c = _a(d.next)));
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
					for (x = 0; x < p.length; x += 1) ba(p[x], b, n);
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
						ba(_, c, n),
						$(e, _.prev, _.next),
						$(e, _, d === null ? e.effect.first : d.next),
						$(e, d, _),
						(d = _));
				continue;
			}
			for (p = [], m = []; c !== null && c !== _;)
				((l ??= new Set()).add(c), m.push(c), (c = _a(c.next)));
			if (c === null) continue;
		}
		(_.f & 33554432 || p.push(_), (d = _), (c = _a(_.next)));
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups)
			t.pending.size === 0 && (da(e, me(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (c !== null || l !== void 0) {
		var te = [];
		if (l !== void 0) for (_ of l) _.f & 8192 || te.push(_);
		for (; c !== null;) (!(c.f & 8192) && c !== e.fallback && te.push(c), (c = _a(c.next)));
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
			la(e, te, w);
		}
	}
	a &&
		Xe(() => {
			if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
		});
}
function ya(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? (o & 16 ? vt(n) : bt(n, !1, !1)) : null,
		l = o & 2 ? vt(i) : null;
	return {
		v: c,
		i: l,
		e: L(
			() => (
				a(t, c ?? n, l ?? i, s),
				() => {
					e.delete(r);
				}
			)
		)
	};
}
function ba(e, t, n) {
	if (e.nodes)
		for (
			var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n;
			r !== null;
		) {
			var o = X(r);
			if ((si(a, r), r === i)) return;
			r = o;
		}
}
function $(e, t, n) {
	(t === null ? (e.effect.first = n) : (t.next = n),
		n === null ? (e.effect.last = t) : (n.prev = t));
}
function xa(e, t, n, r, i, a) {
	if ((T && oe(), t.$$host?.$$shadowRoot)) {
		let t = Qr(`slot`);
		if ((n !== 'default' && ti(t, `name`, n), Ui(e, t), i !== null)) {
			let e = Wr();
			(Q(t, e), i(e));
		}
	} else {
		var o = t.$$slots?.[n],
			s = !1;
		(o === !0 && ((o = t[n === 'default' ? `children` : n]), (s = !0)),
			o === void 0 ? i !== null && i(e) : o(e, s ? () => r : r));
	}
}
function Sa(e, t, n) {
	var r;
	T && ((r = D), oe());
	var i = new ta(e);
	yn(() => {
		var e = t() ?? null;
		if (T && (ue(r) === `[`) != (e !== null)) {
			var a = le();
			(O(a), (i.anchor = a), E(!1), i.ensure(e, e && ((t) => n(t, e))), E(!0));
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, o);
}
var Ca = () => performance.now(),
	wa = { tick: (e) => requestAnimationFrame(e), now: () => Ca(), tasks: new Set() };
function Ta() {
	let e = wa.now();
	(wa.tasks.forEach((t) => {
		t.c(e) || (wa.tasks.delete(t), t.f());
	}),
		wa.tasks.size !== 0 && wa.tick(Ta));
}
function Ea(e) {
	let t;
	return (
		wa.tasks.size === 0 && wa.tick(Ta),
		{
			promise: new Promise((n) => {
				wa.tasks.add((t = { c: e, f: n }));
			}),
			abort() {
				wa.tasks.delete(t);
			}
		}
	);
}
function Da(e, t) {
	Pn(() => {
		e.dispatchEvent(new CustomEvent(t));
	});
}
function Oa(e) {
	if (e === `float`) return `cssFloat`;
	if (e === `offset`) return `cssOffset`;
	if (e.startsWith(`--`)) return e;
	let t = e.split(`-`);
	return t.length === 1
		? t[0]
		: t[0] +
				t
					.slice(1)
					.map((e) => e[0].toUpperCase() + e.slice(1))
					.join(``);
}
function ka(e) {
	let t = {},
		n = e.split(`;`);
	for (let e of n) {
		let [n, r] = e.split(`:`);
		if (!n || r === void 0) break;
		let i = Oa(n.trim());
		t[i] = r.trim();
	}
	return t;
}
var Aa = (e) => e;
function ja(e, t, n, r) {
	var i = !!(e & 1),
		a = !!(e & 2),
		o = i && a,
		s = !!(e & 4),
		c = o ? `both` : i ? `in` : `out`,
		l,
		u = t.inert,
		d = t.style.overflow,
		f,
		p;
	function m() {
		return Pn(() => (l ??= n()(t, r?.() ?? {}, { direction: c })));
	}
	var h = {
			is_global: s,
			in() {
				((t.inert = u),
					i
						? (a || f?.abort(),
							(f = Ma(
								t,
								m(),
								p,
								1,
								() => {
									Da(t, `introstart`);
								},
								() => {
									(Da(t, `introend`), f?.abort(), (f = l = void 0), (t.style.overflow = d));
								}
							)))
						: (p?.abort(), p?.reset?.()));
			},
			out(e) {
				a
					? ((t.inert = !0),
						(p = Ma(
							t,
							m(),
							f,
							0,
							() => {
								Da(t, `outrostart`);
							},
							() => {
								(Da(t, `outroend`), e?.());
							}
						)))
					: (e?.(), (l = void 0));
			},
			stop: () => {
				(f?.abort(), p?.abort());
			}
		},
		g = H;
	if (((g.nodes.t ??= []).push(h), i && Ji)) {
		var _ = s;
		if (!_) {
			for (var v = g.parent; v && v.f & 65536;) for (; (v = v.parent) && !(v.f & 16););
			_ = !v || !!(v.f & 32768);
		}
		_ &&
			mn(() => {
				Y(() => h.in());
			});
	}
}
function Ma(e, t, n, r, i, a) {
	var o = r === 1,
		s = !1;
	if (Se(t)) {
		var c;
		return (
			Xe(() => {
				s || (c = Ma(e, t({ direction: o ? `in` : `out` }), n, r, i, a));
			}),
			{
				abort: () => {
					((s = !0), c?.abort());
				},
				deactivate: () => c?.deactivate(),
				reset: () => c?.reset(),
				t: () => c?.t() ?? 1 - r
			}
		);
	}
	n?.deactivate();
	let { delay: l = 0, duration: u = 0, css: d, tick: f, easing: p = Aa } = t ?? {};
	var m,
		h = () => 1 - r;
	function g() {
		((h = () => r), f?.(r, 1 - r), a());
	}
	function _() {
		i();
		var t = n?.t() ?? 1 - r;
		n?.abort();
		var a = r - t,
			s = u * Math.abs(a);
		if (s) {
			var c = [],
				l = !1;
			if (d)
				for (var _ = Math.ceil(s / (1e3 / 60)), v = 0; v <= _; v += 1) {
					var y = t + a * p(v / _),
						b = ka(d(y, 1 - y));
					(c.push(b), (l ||= b.overflow === `hidden`));
				}
			(l && (e.style.overflow = `hidden`),
				(h = () => {
					var e = m.currentTime;
					return t + a * p(e / s);
				}),
				f &&
					Ea(() => {
						if (m.playState !== `running`) return !1;
						var e = h();
						return (f(e, 1 - e), !0);
					}),
				(m = e.animate(c, { duration: s, fill: `forwards` })),
				(m.onfinish = g));
		} else {
			if (d && !o) {
				var x = ka(d(r, 1 - r));
				m = e.animate([x], { duration: 0, fill: `forwards` });
			}
			g();
		}
	}
	return (
		!u && !l
			? _()
			: Xe(() => {
					if (!s) {
						var t = [];
						if (o && n === void 0 && (f && f(0, 1), d)) {
							var r = ka(d(0, 1));
							t.push(r, r);
						}
						((m = e.animate(t, { duration: l, fill: `forwards` })),
							(m.onfinish = () => {
								(m.cancel(), _());
							}));
					}
				}),
		{
			abort: () => {
				((s = !0), m && (m.cancel(), (m.effect = null), (m.onfinish = k)));
			},
			deactivate: () => {
				a = k;
			},
			reset: () => {
				r === 0 && f?.(1, 0);
			},
			t: () => h()
		}
	);
}
function Na(e, t) {
	let n = null,
		r = T;
	var i;
	if (T) {
		n = D;
		for (var a = Gr(document.head); a !== null && (Z(a) !== 8 || fi(a) !== e);) a = X(a);
		if (a === null) E(!1);
		else {
			var o = X(a);
			(li(a), O(o));
		}
	}
	T || (i = Q(document.head, Wr()));
	try {
		yn(() => {
			var e = L(() => t(i));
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
function Pa(e, t, n, r, i, a) {
	var o = e[b];
	if (T || o !== n || o === void 0) {
		var s = ca(n, r, a);
		((T && s === mi(e, `class`)) ||
			(s == null ? hi(e, `class`) : t ? (e.className = s) : ti(e, `class`, s)),
			(e[b] = n));
	} else if (a && i !== a)
		for (var c in a) {
			var l = !!a[c];
			(i == null || l !== !!i[c]) && Si(e, c, l);
		}
	return a;
}
function Fa(e, t) {
	t ? gi(e, `selected`) || ti(e, `selected`, ``) : hi(e, `selected`);
}
function Ia(e, t) {
	var n = e.__defaultValue,
		r = e.multiple,
		i = r ? (n ?? []) : null;
	if (!r || de(i)) {
		var a = e.selectedIndex,
			o = t && r ? new Set(e.selectedOptions) : null;
		for (var s of e.options) {
			var c = Ba(s);
			Fa(s, r ? i.includes(c) : Fr(c, n));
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
function La(e, t, n = !1) {
	if (e.multiple) {
		if (t == null) return;
		if (!de(t)) return ie();
		for (var r of e.options) r.selected = t.includes(Ba(r));
	} else {
		for (r of e.options)
			if (Fr(Ba(r), t)) {
				r.selected = !0;
				return;
			}
		(n && t === void 0) || (e.selectedIndex = -1);
	}
}
function Ra(e) {
	var t = new MutationObserver((t) => {
		t.every(Va) || (`__defaultValue` in e && Ia(e, !1), `__value` in e && La(e, e.__value));
	});
	(t.observe(e, { childList: !0, subtree: !0, attributes: !0, attributeFilter: [`value`] }),
		cn(() => {
			t.disconnect();
		}));
}
function za(e, t, n = t) {
	var r = new WeakSet(),
		i = !0;
	(Fn(e, `change`, (t) => {
		var i = t ? `[selected]` : `:checked`,
			a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), Ba);
		else {
			var o = e.querySelector(i) ?? e.querySelector(`option:not([disabled])`);
			a = o && Ba(o);
		}
		(n(a), (e.__value = a), M !== null && r.add(M));
	}),
		mn(() => {
			var a = t();
			if (!(e === document.activeElement && r.has(I))) {
				if ((La(e, a, i), i && a === void 0)) {
					var o = e.querySelector(`:checked`);
					o !== null && ((a = Ba(o)), n(a));
				}
				((e.__value = a), (i = !1));
			}
		}));
}
function Ba(e) {
	return `__value` in e ? e.__value : e.value;
}
function Va(e) {
	if (e.target.closest(`selectedcontent`) !== null) return !0;
	if (e.type === `childList`) {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === `SELECTEDCONTENT`);
	}
	return !1;
}
var Ha = Symbol(`is custom element`),
	Ua = Symbol(`is html`),
	Wa = te ? `link` : `LINK`,
	Ga = te ? `progress` : `PROGRESS`;
function Ka(e) {
	if (T) {
		var t = !1,
			n = () => {
				if (!t) {
					if (((t = !0), gi(e, `value`))) {
						var n = e.value;
						(Ja(e, `value`, null), (e.value = n));
					}
					if (gi(e, `checked`)) {
						var r = e.checked;
						(Ja(e, `checked`, null), (e.checked = r));
					}
				}
			};
		((e[S] = n), Xe(n), Nn());
	}
}
function qa(e, t) {
	var n = Ya(e);
	n.value !== (n.value = t ?? void 0) &&
		(tt != null || e.value !== t || (t === 0 && ii(e) === Ga)) &&
		pi(e, t);
}
function Ja(e, t, n, r) {
	var i = Ya(e);
	if (!(
		T && ((i[t] = mi(e, t)), t === `src` || t === `srcset` || (t === `href` && ii(e) === Wa))
	)) {
		var a = i[t];
		a !== (i[t] = n) &&
			(t === `loading` && (e[v] = n),
			n == null
				? hi(e, t)
				: typeof n != `string` && Za(e).has(t)
					? (e[t] = n)
					: (!T || (typeof n != `number` && typeof n != `boolean`) || a !== String(n)) &&
						ti(e, t, n));
	}
}
function Ya(e) {
	return (e[y] ??= {
		[Ha]: ii(e).includes(`-`),
		[Ua]: tt == null && e.namespaceURI === `http://www.w3.org/1999/xhtml`
	});
}
var Xa = new Map();
function Za(e) {
	var t = mi(e, `is`),
		n = t || ii(e),
		r = Xa.get(n);
	if (r) return r;
	((r = new Set()),
		(customElements && (t || n.includes(`-`)) && !customElements.get(t || n.toLowerCase())) ||
			Xa.set(n, r));
	for (var i, a = e, o = Element.prototype; o !== a;) {
		for (var s in ((i = _e(a)), i))
			i[s].set && s !== `innerHTML` && s !== `textContent` && s !== `innerText` && r.add(s);
		a = be(a);
	}
	return r;
}
function Qa(e, t, n = t) {
	var r = new WeakSet();
	(Fn(e, `input`, async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (((a = eo(e) ? to(a) : a), n(a), M !== null && r.add(M), await Tr(), a !== (a = t()))) {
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
			(n(eo(e) ? to(e.value) : e.value), M !== null && r.add(M)),
		_n(() => {
			var n = t();
			(e === document.activeElement && r.has(I)) ||
				(eo(e) && n === to(e.value)) ||
				((e.type !== `date` || n || e.value) && n !== e.value && (e.value = n ?? ``));
		}));
}
function $a(e, t, n = t) {
	(Fn(e, `change`, (t) => {
		n(t ? e.defaultChecked : e.checked);
	}),
		((T && e.defaultChecked !== e.checked) || Y(t) == null) && n(e.checked),
		_n(() => {
			e.checked = !!t();
		}));
}
function eo(e) {
	var t = e.type;
	return t === `number` || t === `range`;
}
function to(e) {
	return e === `` ? null : +e;
}
function no(e, t) {
	return e === t || e?.[h] === t;
}
function ro(e = Ke(), t, n, r) {
	var i = A.r,
		a = H;
	return (
		mn(() => {
			var o, s;
			return (
				_n(() => {
					((o = s),
						(s = r?.() || []),
						Y(() => {
							no(n(...s), e) || (t(e, ...s), o && no(n(...o), e) && t(null, ...o));
						}));
				}),
				() => {
					let r = a;
					for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
					let o = () => {
							s && no(n(...s), e) && t(null, ...s);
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
function io(e) {
	return function (...t) {
		return (t[0].preventDefault(), e?.apply(this, t));
	};
}
function ao(e = !1) {
	let t = A,
		n = t.l.u;
	if (!n) return;
	let r = () => jr(t.s);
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
		dn(() => {
			(oo(t, r), we(n.b));
		}),
		ln(() => {
			let e = Y(() => n.m.map(Ce));
			return () => {
				for (let t of e) typeof t == `function` && t();
			};
		}),
		n.a.length &&
			ln(() => {
				(oo(t, r), we(n.a));
			}));
}
function oo(e, t) {
	if (e.l.s) for (let t of e.l.s) J(t);
	t();
}
function so(e, t, n) {
	if (e == null) return (t(void 0), n && n(void 0), k);
	let r = Y(() => e.subscribe(t, n));
	return r.unsubscribe ? () => r.unsubscribe() : r;
}
var co = [];
function lo(e, t = k) {
	let n = null,
		r = new Set();
	function i(t) {
		if ($e(e, t) && ((e = t), n)) {
			let t = !co.length;
			for (let t of r) (t[1](), co.push(t, e));
			if (t) {
				for (let e = 0; e < co.length; e += 2) co[e][0](co[e + 1]);
				co.length = 0;
			}
		}
	}
	function a(t) {
		i(t(e));
	}
	function o(o, s = k) {
		let c = [o, s];
		return (
			r.add(c),
			r.size === 1 && (n = t(i, a) || k),
			o(e),
			() => {
				(r.delete(c), r.size === 0 && n && (n(), (n = null)));
			}
		);
	}
	return { set: i, update: a, subscribe: o };
}
function uo(e) {
	let t;
	return (so(e, (e) => (t = e))(), t);
}
var fo = !1,
	po = Symbol(`unmounted`);
function mo(e, t, n) {
	let r = (n[t] ??= { store: null, source: bt(void 0), unsubscribe: k });
	if (r.store !== e && !(po in n)) {
		if ((r.unsubscribe(), (r.store = e ?? null), e == null))
			((r.source.v = void 0), (r.unsubscribe = k));
		else {
			var i = !0;
			((r.unsubscribe = so(e, (e) => {
				i ? (r.source.v = e) : St(r.source, e);
			})),
				(i = !1));
		}
	}
	return e && po in n ? uo(e) : J(r.source);
}
function ho() {
	let e = {};
	function t() {
		cn(() => {
			for (var t in e) e[t].unsubscribe();
			he(e, po, { enumerable: !1, value: !0 });
		});
	}
	return [e, t];
}
function go(e) {
	var t = fo;
	try {
		return ((fo = !1), [e(), fo]);
	} finally {
		fo = t;
	}
}
function _o(e, t, n, r) {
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
	(a ? ([p, m] = go(() => e[t])) : (p = e[t]),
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
	var x = H;
	return function (e, t) {
		if (arguments.length > 0) {
			let n = t ? J(b) : i && a ? Nr(e) : e;
			return (St(b, n), (y = !0), s !== void 0 && (s = n), e);
		}
		return (In && y) || x.f & 16384 ? b.v : J(b);
	};
}
export {
	ct as $,
	Bi as A,
	J as B,
	na as C,
	Ki as D,
	Yi as E,
	Kr as F,
	mn as G,
	Tr as H,
	qr as I,
	vn as J,
	hn as K,
	Jr as L,
	Ai as M,
	Lr as N,
	Ui as O,
	Ir as P,
	lt as Q,
	Yr as R,
	ia as S,
	Xi as T,
	Y as U,
	Er as V,
	jn as W,
	St as X,
	bt as Y,
	yt as Z,
	ja as _,
	ao as a,
	se as at,
	ga as b,
	$a as c,
	Ja as d,
	Ge as et,
	qa as f,
	Na as g,
	Pa as h,
	lo as i,
	ce as it,
	Vi as j,
	Hi as k,
	Qa as l,
	Ra as m,
	ho as n,
	He as nt,
	io as o,
	za as p,
	gn as q,
	mo as r,
	k as rt,
	ro as s,
	_o as t,
	We as tt,
	Ka as u,
	Sa as v,
	Zi as w,
	oa as x,
	xa as y,
	jr as z
};
