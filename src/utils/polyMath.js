/**
 * Polynomial utility functions and step-by-step trace generators
 * for the Addition (two-pointer merge) and Multiplication (nested loop + scan) visualizers.
 */

export function formatSuperscript(exp) {
  const supMap = {
    '0': '⁰',
    '1': '¹',
    '2': '²',
    '3': '³',
    '4': '⁴',
    '5': '⁵',
    '6': '⁶',
    '7': '⁷',
    '8': '⁸',
    '9': '⁹',
    '-': '⁻',
  };
  return String(exp)
    .split('')
    .map((ch) => supMap[ch] || ch)
    .join('');
}

export function formatTermText(coeff, exp, isFirst = true) {
  if (coeff === 0) return '';
  const absC = Math.abs(coeff);
  const sign = isFirst ? (coeff < 0 ? '-' : '') : coeff < 0 ? ' - ' : ' + ';

  if (exp === 0) {
    return `${sign}${absC}`;
  }
  const coeffPart = absC === 1 ? '' : `${absC}`;
  if (exp === 1) {
    return `${sign}${coeffPart}x`;
  }
  return `${sign}${coeffPart}x${formatSuperscript(exp)}`;
}

export function formatPolynomial(terms) {
  const nonZero = terms.filter((t) => t.coeff !== 0);
  if (nonZero.length === 0) return '0';
  return nonZero
    .map((t, idx) => formatTermText(t.coeff, t.exp, idx === 0))
    .join('');
}

export function normalizeDescending(terms) {
  const map = new Map();
  for (const term of terms) {
    if (term.coeff === 0) continue;
    map.set(term.exp, (map.get(term.exp) || 0) + term.coeff);
  }
  return Array.from(map.entries())
    .filter(([, coeff]) => coeff !== 0)
    .sort((a, b) => b[0] - a[0])
    .map(([exp, coeff]) => ({ coeff, exp }));
}

export const ADDITION_C_LINES = [
  'int addPoly(struct Term p1[], int n1, struct Term p2[], int n2, struct Term res[]) {',
  '    int i = 0, j = 0, k = 0, sum;',
  '    while (i < n1 && j < n2) {',
  '        if (p1[i].exp == p2[j].exp) {',
  '            sum = p1[i].coeff + p2[j].coeff;',
  '            if (sum != 0) {',
  '                res[k].coeff = sum; res[k].exp = p1[i].exp; k++;',
  '            }',
  '            i++; j++;',
  '        } else if (p1[i].exp > p2[j].exp) {',
  '            res[k] = p1[i]; i++; k++;',
  '        } else {',
  '            res[k] = p2[j]; j++; k++;',
  '        }',
  '    }',
  '    while (i < n1) { res[k] = p1[i]; i++; k++; }',
  '    while (j < n2) { res[k] = p2[j]; j++; k++; }',
  '    return k;',
  '}',
];

export function generateAdditionSteps(rawP1, rawP2) {
  const p1 = rawP1.map((t) => ({ ...t }));
  const p2 = rawP2.map((t) => ({ ...t }));
  const n1 = p1.length;
  const n2 = p2.length;
  const steps = [];

  let i = 0;
  let j = 0;
  let k = 0;
  let res = [];

  steps.push({
    stepIndex: 0,
    rule: 'init',
    i,
    j,
    k,
    activeP1Index: n1 > 0 ? 0 : null,
    activeP2Index: n2 > 0 ? 0 : null,
    activeResIndex: null,
    res: [],
    highlightLines: [2],
    bannerTitle: 'Initialize Pointers',
    bannerDetail: `Start two-pointer merge with i = 0 (P1), j = 0 (P2), and k = 0 (Result).`,
    calculation: `Ready to compare p1[0] and p2[0]`,
    pointerAction: 'i = 0, j = 0, k = 0',
  });

  while (i < n1 && j < n2) {
    const t1 = p1[i];
    const t2 = p2[j];

    if (t1.exp === t2.exp) {
      const sum = t1.coeff + t2.coeff;
      if (sum !== 0) {
        const nextRes = [...res, { coeff: sum, exp: t1.exp, source: 'merged' }];
        steps.push({
          stepIndex: steps.length,
          rule: 'equal',
          i,
          j,
          k,
          activeP1Index: i,
          activeP2Index: j,
          activeResIndex: k,
          res: nextRes,
          highlightLines: [4, 5, 6, 7, 9],
          bannerTitle: 'Rule 1: Equal Exponents (p1[i].exp == p2[j].exp)',
          bannerDetail: `Both terms have exponent ${t1.exp}. Add coefficients (${t1.coeff} + (${t2.coeff}) = ${sum}), store in res[${k}], and advance i, j, k.`,
          calculation: `${t1.coeff} + (${t2.coeff}) = ${sum} → (${sum}, ${t1.exp})`,
          pointerAction: 'i++, j++, k++',
        });
        res = nextRes;
        k++;
      } else {
        const nextRes = [...res];
        steps.push({
          stepIndex: steps.length,
          rule: 'equal-zero',
          i,
          j,
          k,
          activeP1Index: i,
          activeP2Index: j,
          activeResIndex: null,
          res: nextRes,
          highlightLines: [4, 5, 6, 9],
          bannerTitle: 'Rule 1: Equal Exponents Cancel Out (sum == 0)',
          bannerDetail: `Both terms have exponent ${t1.exp}, but ${t1.coeff} + (${t2.coeff}) = 0. Skip storing a zero term and advance i and j.`,
          calculation: `${t1.coeff} + (${t2.coeff}) = 0 (skipped)`,
          pointerAction: 'i++, j++ (k unchanged)',
        });
      }
      i++;
      j++;
    } else if (t1.exp > t2.exp) {
      const nextRes = [...res, { coeff: t1.coeff, exp: t1.exp, source: 'p1' }];
      steps.push({
        stepIndex: steps.length,
        rule: 'p1-greater',
        i,
        j,
        k,
        activeP1Index: i,
        activeP2Index: j,
        activeResIndex: k,
        res: nextRes,
        highlightLines: [10, 11],
        bannerTitle: 'Rule 2: P1 Exponent Larger (p1[i].exp > p2[j].exp)',
        bannerDetail: `Exponent ${t1.exp} > ${t2.exp}. Copy p1[${i}] = (${t1.coeff}, ${t1.exp}) directly to res[${k}], then advance i and k.`,
        calculation: `Copy p1[${i}] → (${t1.coeff}, ${t1.exp})`,
        pointerAction: 'i++, k++ (j waits)',
      });
      res = nextRes;
      i++;
      k++;
    } else {
      const nextRes = [...res, { coeff: t2.coeff, exp: t2.exp, source: 'p2' }];
      steps.push({
        stepIndex: steps.length,
        rule: 'p2-greater',
        i,
        j,
        k,
        activeP1Index: i,
        activeP2Index: j,
        activeResIndex: k,
        res: nextRes,
        highlightLines: [12, 13],
        bannerTitle: 'Rule 3: P2 Exponent Larger (p1[i].exp < p2[j].exp)',
        bannerDetail: `Exponent ${t1.exp} < ${t2.exp}. Copy p2[${j}] = (${t2.coeff}, ${t2.exp}) directly to res[${k}], then advance j and k.`,
        calculation: `Copy p2[${j}] → (${t2.coeff}, ${t2.exp})`,
        pointerAction: 'j++, k++ (i waits)',
      });
      res = nextRes;
      j++;
      k++;
    }
  }

  while (i < n1) {
    const t1 = p1[i];
    const nextRes = [...res, { coeff: t1.coeff, exp: t1.exp, source: 'p1' }];
    steps.push({
      stepIndex: steps.length,
      rule: 'tail-p1',
      i,
      j,
      k,
      activeP1Index: i,
      activeP2Index: null,
      activeResIndex: k,
      res: nextRes,
      highlightLines: [16],
      bannerTitle: 'Cleanup Loop: Copy Remaining P1 Term',
      bannerDetail: `P2 is exhausted (j == ${n2}). Copy leftover p1[${i}] = (${t1.coeff}, ${t1.exp}) to res[${k}].`,
      calculation: `Copy remaining p1[${i}] → (${t1.coeff}, ${t1.exp})`,
      pointerAction: 'i++, k++',
    });
    res = nextRes;
    i++;
    k++;
  }

  while (j < n2) {
    const t2 = p2[j];
    const nextRes = [...res, { coeff: t2.coeff, exp: t2.exp, source: 'p2' }];
    steps.push({
      stepIndex: steps.length,
      rule: 'tail-p2',
      i,
      j,
      k,
      activeP1Index: null,
      activeP2Index: j,
      activeResIndex: k,
      res: nextRes,
      highlightLines: [17],
      bannerTitle: 'Cleanup Loop: Copy Remaining P2 Term',
      bannerDetail: `P1 is exhausted (i == ${n1}). Copy leftover p2[${j}] = (${t2.coeff}, ${t2.exp}) to res[${k}].`,
      calculation: `Copy remaining p2[${j}] → (${t2.coeff}, ${t2.exp})`,
      pointerAction: 'j++, k++',
    });
    res = nextRes;
    j++;
    k++;
  }

  steps.push({
    stepIndex: steps.length,
    rule: 'done',
    i,
    j,
    k,
    activeP1Index: null,
    activeP2Index: null,
    activeResIndex: null,
    res: [...res],
    highlightLines: [18],
    bannerTitle: 'Addition Complete!',
    bannerDetail: `Merged in linear O(n1 + n2) time. Returned k = ${k} term${k === 1 ? '' : 's'}: ${formatPolynomial(res)}.`,
    calculation: `Sum(x) = ${formatPolynomial(res)}`,
    pointerAction: `return ${k}`,
  });

  return steps;
}

export const MULTIPLICATION_C_LINES = [
  'int multiplyPoly(struct Term p1[], int n1, struct Term p2[], int n2, struct Term res[]) {',
  '    int i, j, m, k = 0, c, e, found;',
  '    for (i = 0; i < n1; i++) {',
  '        for (j = 0; j < n2; j++) {',
  '            c = p1[i].coeff * p2[j].coeff;',
  '            e = p1[i].exp + p2[j].exp;',
  '            found = 0;',
  '            for (m = 0; m < k; m++) {',
  '                if (res[m].exp == e) {',
  '                    res[m].coeff += c; found = 1; break;',
  '                }',
  '            }',
  '            if (!found) {',
  '                res[k].coeff = c; res[k].exp = e; k++;',
  '            }',
  '        }',
  '    }',
  '    return k;',
  '}',
];

export function generateMultiplicationSteps(rawP1, rawP2) {
  const p1 = rawP1.map((t) => ({ ...t }));
  const p2 = rawP2.map((t) => ({ ...t }));
  const n1 = p1.length;
  const n2 = p2.length;
  const steps = [];

  let res = [];
  let k = 0;

  steps.push({
    stepIndex: 0,
    phase: 'init',
    i: 0,
    j: 0,
    m: null,
    k: 0,
    product: null,
    scanMatch: null,
    mergedIndex: null,
    appendedIndex: null,
    res: [],
    highlightLines: [2],
    bannerTitle: 'Initialize Result Counter',
    bannerDetail: 'Start with an empty result array (k = 0). Nested loops will pair every term in P1 with every term in P2.',
    formulaText: 'Ready: i = 0, j = 0, k = 0',
  });

  for (let i = 0; i < n1; i++) {
    for (let j = 0; j < n2; j++) {
      const c = p1[i].coeff * p2[j].coeff;
      const e = p1[i].exp + p2[j].exp;

      steps.push({
        stepIndex: steps.length,
        phase: 'multiply',
        i,
        j,
        m: null,
        k,
        product: { coeff: c, exp: e },
        scanMatch: null,
        mergedIndex: null,
        appendedIndex: null,
        res: res.map((t) => ({ ...t })),
        highlightLines: [3, 4, 5, 6, 7],
        bannerTitle: `Multiply Pair (p1[${i}], p2[${j}])`,
        bannerDetail: `Multiply coefficients (${p1[i].coeff} × ${p2[j].coeff} = ${c}) and add exponents (${p1[i].exp} + ${p2[j].exp} = ${e}).`,
        formulaText: `c = ${p1[i].coeff} × ${p2[j].coeff} = ${c},  e = ${p1[i].exp} + ${p2[j].exp} = ${e}`,
      });

      let found = false;
      for (let m = 0; m < k; m++) {
        const isMatch = res[m].exp === e;

        steps.push({
          stepIndex: steps.length,
          phase: 'scan-check',
          i,
          j,
          m,
          k,
          product: { coeff: c, exp: e },
          scanMatch: isMatch,
          mergedIndex: null,
          appendedIndex: null,
          res: res.map((t) => ({ ...t })),
          highlightLines: [8, 9],
          bannerTitle: `Scan res[${m}] (m = ${m} of 0..${k - 1})`,
          bannerDetail: isMatch
            ? `Match found! res[${m}].exp (${res[m].exp}) equals e (${e}).`
            : `No match at res[${m}]: res[${m}].exp (${res[m].exp}) ≠ ${e}. Continue scanning.`,
          formulaText: `Checking res[${m}].exp == ${e} → ${res[m].exp} == ${e} (${isMatch ? 'TRUE' : 'FALSE'})`,
        });

        if (isMatch) {
          const prevCoeff = res[m].coeff;
          res = res.map((t, idx) =>
            idx === m ? { ...t, coeff: t.coeff + c } : { ...t }
          );
          found = true;

          steps.push({
            stepIndex: steps.length,
            phase: 'scan-merge',
            i,
            j,
            m,
            k,
            product: { coeff: c, exp: e },
            scanMatch: true,
            mergedIndex: m,
            appendedIndex: null,
            res: res.map((t) => ({ ...t })),
            highlightLines: [10],
            bannerTitle: `Merged Into Existing Term res[${m}]!`,
            bannerDetail: `Added ${c} to res[${m}].coeff (${prevCoeff} + (${c}) = ${prevCoeff + c}) for exponent ${e}, then broke out of scan.`,
            formulaText: `res[${m}].coeff = ${prevCoeff} + (${c}) = ${prevCoeff + c}`,
          });
          break;
        }
      }

      if (!found) {
        res = [...res, { coeff: c, exp: e }];
        steps.push({
          stepIndex: steps.length,
          phase: 'scan-append',
          i,
          j,
          m: null,
          k,
          product: { coeff: c, exp: e },
          scanMatch: false,
          mergedIndex: null,
          appendedIndex: k,
          res: res.map((t) => ({ ...t })),
          highlightLines: [13, 14],
          bannerTitle: `Not Found — Appended New Box at res[${k}]`,
          bannerDetail:
            k === 0
              ? `Result array was empty, so (${c}, ${e}) is appended at res[0] and k becomes 1.`
              : `Scanned res[0..${k - 1}] without finding exponent ${e}. Append (${c}, ${e}) at res[${k}] and increment k.`,
          formulaText: `res[${k}] = { coeff: ${c}, exp: ${e} }; k = ${k + 1}`,
        });
        k++;
      }
    }
  }

  steps.push({
    stepIndex: steps.length,
    phase: 'done',
    i: n1,
    j: n2,
    m: null,
    k,
    product: null,
    scanMatch: null,
    mergedIndex: null,
    appendedIndex: null,
    res: res.map((t) => ({ ...t })),
    highlightLines: [18],
    bannerTitle: 'Multiplication Complete!',
    bannerDetail: `Processed all ${n1} × ${n2} = ${n1 * n2} term pairs into ${k} combined term${k === 1 ? '' : 's'}: ${formatPolynomial(res)}.`,
    formulaText: `Prod(x) = ${formatPolynomial(res)}`,
  });

  return steps;
}
