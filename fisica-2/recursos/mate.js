/* Fórmulas: convierte una notación breve tipo TeX en MathML (web), OMML (Word) o texto. */
(function (raiz) {
  const SIM = { to: '→', infty: '∞', le: '≤', ge: '≥', ne: '≠', cdot: '·', times: '×', pm: '±', Delta: 'Δ', delta: 'δ', eps: 'ε', theta: 'θ', pi: 'π', R: 'ℝ', N: 'ℕ', Z: 'ℤ', Q: 'ℚ', cup: '∪', cap: '∩', in: '∈', approx: '≈', circ: '∘', implies: '⇒', iff: '⇔', dots: '…', alpha: 'α', beta: 'β', L: 'ℒ', lambda: 'λ', rho: 'ρ', Gamma: 'Γ', emptyset: '∅', forall: '∀', exists: '∃', mu: 'μ', phi: 'φ', Phi: 'Φ', omega: 'ω', Omega: 'Ω', sigma: 'σ', tau: 'τ', eta: 'η', kappa: 'κ', gamma: 'γ', nabla: '∇', partial: '∂', ll: '≪', gg: '≫', propto: '∝', fem: 'ℰ' };
  const FUN = { sen: 'sen', cos: 'cos', tan: 'tan', cot: 'cot', sec: 'sec', csc: 'csc', ln: 'ln', log: 'log', arcsen: 'arcsen', arccos: 'arccos', arctan: 'arctan' };
  const LET = new Set(['Δ', 'δ', 'ε', 'θ', 'β', 'π', 'ℝ', 'ℕ', 'ℤ', 'ℚ', '∞', 'α', 'λ', 'ρ', 'Γ', 'ℒ', '∅', '…', 'μ', 'φ', 'Φ', 'ω', 'Ω', 'σ', 'τ', 'η', 'κ', 'γ', '∇', '∂', 'ℰ']);
  function leer(s) {
    let i = 0;
    const grupo = () => { while (s[i] === ' ') i++; if (s[i] === '{') { i++; const r = fila('}'); i++; return r; } return [atomo()]; };
    function atomo() {
      const c = s[i];
      if (c === '\\') {
        i++; if (!/[A-Za-z]/.test(s[i])) { const x = s[i++]; return x === ',' || x === ';' || x === ' ' ? { t: 'esp' } : { t: 'op', v: x }; }
        let n = ''; while (i < s.length && /[A-Za-z]/.test(s[i])) n += s[i++];
        if (n === 'frac') { const a = grupo(), b = grupo(); return { t: 'frac', a, b }; }
        if (n === 'sqrt') { let g = null; if (s[i] === '[') { i++; g = fila(']'); i++; } return { t: 'raiz', a: grupo(), g }; }
        if (n === 'abs') return { t: 'par', l: '|', r: '|', a: grupo() };
        if (n === 'p') return { t: 'par', l: '(', r: ')', a: grupo() };
        if (n === 'c') return { t: 'par', l: '[', r: ']', a: grupo() };
        if (n === 'ev') return { t: 'par', l: '', r: '|', a: grupo() };
        if (n === 'v') { while (s[i] !== '{') i++; const j = s.indexOf('}', i), v = s.slice(i + 1, j); i = j + 1; return { t: 'vec', v }; }
        if (n === 'oint') return { t: 'gran', v: '∮' };
        if (n === 'text') { while (s[i] !== '{') i++; const j = s.indexOf('}', i), v = s.slice(i + 1, j); i = j + 1; return { t: 'txt', v }; }
        if (n === 'lim') return { t: 'lim' };
        if (n === 'int' || n === 'sum') return { t: 'gran', v: n === 'int' ? '∫' : '∑' };
        if (FUN[n]) return { t: 'fun', v: FUN[n] };
        if (SIM[n]) return LET.has(SIM[n]) ? { t: 'id', v: SIM[n] } : { t: 'op', v: SIM[n] };
        throw Error('comando desconocido \\' + n + ' en ' + s);
      }
      if (c === '(' || c === '[') { i++; const a = fila(')]'); if (i >= s.length) throw Error('paréntesis sin cerrar en ' + s); const r = s[i++]; return { t: 'par', l: c, r, a, corto: 1 }; }
      if (/[0-9]/.test(c)) { let n = ''; while (i < s.length && (/[0-9]/.test(s[i]) || (/[.,]/.test(s[i]) && /[0-9]/.test(s[i + 1] || '') && !(s[i] === ',' && !/^\d{3}(?!\d)/.test(s.slice(i + 1)))))) n += s[i++]; return { t: 'num', v: n }; }
      if (/[A-Za-zÀ-ÿ]/.test(c)) { i++; return { t: 'id', v: c }; }
      i++; return { t: 'op', v: c === '-' ? '−' : c === "'" ? '′' : c };
    }
    function fila(fin) {
      const o = [];
      while (i < s.length && !(fin && fin.includes(s[i]))) {
        if (s[i] === ' ') { i++; continue; }
        if (s[i] === '^' || s[i] === '_') { const q = s[i++], g = grupo(), b = o[o.length - 1]; if (b.t === 'sc') b[q === '^' ? 'sup' : 'sub'] = g; else o[o.length - 1] = { t: 'sc', b, [q === '^' ? 'sup' : 'sub']: g }; continue; }
        if (s[i] === '{') { i++; o.push({ t: 'fila', a: fila('}') }); i++; continue; }
        o.push(atomo());
      }
      return o;
    }
    return fila('');
  }
  const x = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  /* MathML */
  const mm = a => a.map((n, k) => {
    const f = v => `<mrow>${mm(v)}</mrow>`;
    switch (n.t) {
      case 'num': return `<mn>${n.v}</mn>`; case 'id': return n.v.length > 1 || /[ℝℕℤℚ∞ΔΓΦΩ∇∂ℰℒ…∅]/.test(n.v) ? `<mi mathvariant="normal">${n.v}</mi>` : `<mi>${n.v}</mi>`;
      case 'op': return n.v === '|' ? '<mo stretchy="false">|</mo>' : n.v === '−' && (k === 0 || (a[k - 1].t === 'op' && !')]′'.includes(a[k - 1].v))) ? '<mo form="prefix">−</mo>' : /[()[\]]/.test(n.v) ? `<mo stretchy="false">${n.v}</mo>` : n.v === '′' ? '<mo lspace="0" rspace="0">′</mo>' : `<mo>${x(n.v)}</mo>`;
      case 'vec': return `<mi mathvariant="normal" style="font-weight:700">${n.v}</mi>`; case 'fun': return `<mi>${n.v}</mi><mspace width=".17em"/>`; case 'txt': return `<mtext>${x(n.v).replace(/ /g, '\u00a0')}</mtext>`; case 'esp': return '<mspace width=".35em"/>';
      case 'frac': return `<mfrac>${f(n.a)}${f(n.b)}</mfrac>`; case 'raiz': return n.g ? `<mroot>${f(n.a)}${f(n.g)}</mroot>` : `<msqrt>${mm(n.a)}</msqrt>`;
      case 'par': if (n.corto) { const alto = /frac|sum/.test(JSON.stringify(n.a)); return `<mrow><mo stretchy="${alto}">${n.l}</mo>${mm(n.a)}<mo stretchy="${alto}">${n.r}</mo></mrow>`; } return `<mrow>${n.l ? `<mo>${n.l}</mo>` : ''}${mm(n.a)}<mo${n.l === '|' || !n.l ? ' stretchy="true"' : ''}>${n.r}</mo></mrow>`;
      case 'lim': return '<mi>lím</mi>'; case 'gran': return `<mo>${n.v}</mo>`; case 'fila': return f(n.a);
      case 'sc': { if (n.b.t === 'lim') return `<munder><mi>lím</mi>${f(n.sub)}</munder><mspace width=".17em"/>`;
        const fu = n.b.t === 'fun', b = fu ? `<mi>${n.b.v}</mi>` : `<mrow>${mm([n.b])}</mrow>`, u = n.b.t === 'gran' && n.b.v === '∑';
        const r = n.sup && n.sub ? `<${u ? 'munderover' : 'msubsup'}>${b}${f(n.sub)}${f(n.sup)}</${u ? 'munderover' : 'msubsup'}>` : n.sup ? `<msup>${b}${f(n.sup)}</msup>` : `<${u ? 'munder' : 'msub'}>${b}${f(n.sub)}</${u ? 'munder' : 'msub'}>`;
        return r + (fu ? '<mspace width=".17em"/>' : ''); }
    }
  }).join('');
  /* OMML */
  const omml = (a, col, tam, bold) => {
    const wr = `<w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/>${bold ? '<w:b/>' : ''}${col ? `<w:color w:val="${col}"/>` : ''}${tam ? `<w:sz w:val="${tam}"/><w:szCs w:val="${tam}"/>` : ''}</w:rPr>`;
    const r = (t, p) => `<m:r>${p === 2 ? '<m:rPr><m:nor/></m:rPr>' : p ? '<m:rPr><m:sty m:val="p"/></m:rPr>' : bold ? '<m:rPr><m:sty m:val="bi"/></m:rPr>' : ''}${wr}<m:t xml:space="preserve">${x(t)}</m:t></m:r>`;
    const ct = `<m:ctrlPr>${wr}</m:ctrlPr>`;
    const e = v => F(v);
    const F = a => { let o = '';
      for (let k = 0; k < a.length; k++) { const n = a[k];
        switch (n.t) {
          case 'num': o += r(n.v, 1); break; case 'vec': o += r([...n.v].map(c => { const k = c.charCodeAt(0); return String.fromCodePoint(k < 91 ? 0x1D400 + k - 65 : 0x1D41A + k - 97); }).join(''), 1); break; case 'id': o += r(n.v, /[ℝℕℤℚ∞ΔΓΦΩ∇∂ℰℒ…∅]/.test(n.v)); break;
          case 'op': o += r(n.v, n.v === '+' && k === a.length - 1 ? 2 : 1); break; case 'fun': o += r(n.v + (a[k + 1] && a[k + 1].t !== 'par' && a[k + 1].t !== 'op' ? '\u2009' : ''), 2); break;
          case 'txt': o += r(n.v, 2); break; case 'esp': o += r('\u2003', 1); break;
          case 'frac': o += `<m:f><m:fPr>${ct}</m:fPr><m:num>${e(n.a)}</m:num><m:den>${e(n.b)}</m:den></m:f>`; break;
          case 'raiz': o += `<m:rad><m:radPr>${n.g ? '' : '<m:degHide m:val="1"/>'}${ct}</m:radPr><m:deg>${n.g ? e(n.g) : ''}</m:deg><m:e>${e(n.a)}</m:e></m:rad>`; break;
          case 'par': if (n.corto && '()[]'.includes(n.l + n.r) && !/"(frac|gran|raiz)"/.test(JSON.stringify(n.a))) { o += r(n.l, 1) + F(n.a) + r(n.r, 1); break; } o += `<m:d><m:dPr><m:begChr m:val="${n.l}"/><m:endChr m:val="${n.r}"/>${ct}</m:dPr><m:e>${e(n.a)}</m:e></m:d>`; break;
          case 'lim': o += r('lím', 2); break; case 'gran': o += r(n.v, 1); break; case 'fila': o += F(n.a); break;
          case 'sc':
            if (n.b.t === 'lim') { o += `<m:func><m:funcPr>${ct}</m:funcPr><m:fName><m:limLow><m:limLowPr>${ct}</m:limLowPr><m:e>${r('lím', 2)}</m:e><m:lim>${e(n.sub)}</m:lim></m:limLow></m:fName><m:e>${F(a.slice(k + 1))}</m:e></m:func>`; return o; }
            if (n.b.t === 'gran') { let j = k + 1; o += `<m:nary><m:naryPr><m:chr m:val="${n.b.v}"/><m:limLoc m:val="${n.b.v === '∑' ? 'undOvr' : 'subSup'}"/>${n.sub ? '' : '<m:subHide m:val="1"/>'}${n.sup ? '' : '<m:supHide m:val="1"/>'}${ct}</m:naryPr><m:sub>${n.sub ? e(n.sub) : ''}</m:sub><m:sup>${n.sup ? e(n.sup) : ''}</m:sup><m:e>${a[j] ? F([a[j]]) : ''}</m:e></m:nary>`; k = j; break; }
            { const b = `<m:e>${n.b.t === 'fun' ? r(n.b.v, 2) : F([n.b])}</m:e>`; o += n.sup && n.sub ? `<m:sSubSup><m:sSubSupPr>${ct}</m:sSubSupPr>${b}<m:sub>${e(n.sub)}</m:sub><m:sup>${e(n.sup)}</m:sup></m:sSubSup>` : n.sup ? `<m:sSup><m:sSupPr>${ct}</m:sSupPr>${b}<m:sup>${e(n.sup)}</m:sup></m:sSup>` : `<m:sSub><m:sSubPr>${ct}</m:sSubPr>${b}<m:sub>${e(n.sub)}</m:sub></m:sSub>`; }
        } }
      return o; };
    return F(a);
  };
  const M = { leer, mathml: (s, bl) => `<math${bl ? ' display="block"' : ''}>${mm(leer(s))}</math>`, omml: (s, o = {}) => `<m:oMath xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">${omml(leer(s), o.color, o.size, o.bold)}</m:oMath>`,
    /* texto con fórmulas entre $...$ */
    web: s => String(s).split('$').map((p, i) => i % 2 ? M.mathml(p) : p).join('') };
  if (typeof module !== 'undefined') module.exports = M; else raiz.MATE = M;
})(this);
