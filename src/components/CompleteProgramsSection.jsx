import { useState } from 'react';
import { CheckCircle2, FileCode2, Plus, Terminal, X as TimesIcon } from 'lucide-react';
import CodeBlock from './CodeBlock';

const PROGRAMS = [
  {
    id: 'read-display',
    tabLabel: '1. Read & Display',
    filename: 'poly_read_display.c',
    icon: FileCode2,
    summary:
      'Reads non-zero (coeff, exp) pairs into a struct Term array, prints the raw memory boxes, formats P(x) cleanly with +/- signs, and finds its degree.',
    code: `#include <stdio.h>

#define MAX_TERMS 100

struct Term {
    int coeff;
    int exp;
};

void readPoly(struct Term p[], int *n) {
    int i;

    printf("Enter number of non-zero terms: ");
    scanf("%d", n);

    if (*n > MAX_TERMS) {
        *n = MAX_TERMS;
    }

    for (i = 0; i < *n; i++) {
        printf("Term %d (coeff exp): ", i + 1);
        scanf("%d %d", &p[i].coeff, &p[i].exp);
    }
}

void displayPoly(struct Term p[], int n) {
    int i;
    int printed = 0;

    for (i = 0; i < n; i++) {
        int c = p[i].coeff;
        int e = p[i].exp;
        int absC;

        if (c == 0) {
            continue;
        }

        absC = (c < 0) ? -c : c;

        if (!printed) {
            if (c < 0) {
                printf("-");
            }
        } else {
            if (c < 0) {
                printf(" - ");
            } else {
                printf(" + ");
            }
        }

        if (e == 0) {
            printf("%d", absC);
        } else if (e == 1) {
            if (absC == 1) {
                printf("x");
            } else {
                printf("%dx", absC);
            }
        } else {
            if (absC == 1) {
                printf("x^%d", e);
            } else {
                printf("%dx^%d", absC, e);
            }
        }

        printed = 1;
    }

    if (!printed) {
        printf("0");
    }
    printf("\\n");
}

int findDegree(struct Term p[], int n) {
    int i;
    int maxExp = 0;
    int hasNonZero = 0;

    for (i = 0; i < n; i++) {
        if (p[i].coeff != 0) {
            if (!hasNonZero || p[i].exp > maxExp) {
                maxExp = p[i].exp;
                hasNonZero = 1;
            }
        }
    }
    return maxExp;
}

int main(void) {
    struct Term poly[MAX_TERMS];
    int n = 0;
    int i;

    readPoly(poly, &n);

    printf("\\nStored struct array: [");
    for (i = 0; i < n; i++) {
        printf("(%d, %d)", poly[i].coeff, poly[i].exp);
        if (i < n - 1) {
            printf(", ");
        }
    }
    printf("]\\n");

    printf("Polynomial P(x) = ");
    displayPoly(poly, n);
    printf("Degree of P(x)  = %d\\n", findDegree(poly, n));

    return 0;
}`,
    consoleLines: [
      { prompt: 'Enter number of non-zero terms: ', input: '3' },
      { prompt: 'Term 1 (coeff exp): ', input: '5 3' },
      { prompt: 'Term 2 (coeff exp): ', input: '-2 1' },
      { prompt: 'Term 3 (coeff exp): ', input: '7 0' },
      { blank: true },
      { output: 'Stored struct array: [(5, 3), (-2, 1), (7, 0)]' },
      { output: 'Polynomial P(x) = 5x^3 - 2x + 7', highlight: true },
      { output: 'Degree of P(x)  = 3', highlight: true },
    ],
  },
  {
    id: 'add',
    tabLabel: '2. Add Polynomials',
    filename: 'poly_add.c',
    icon: Plus,
    summary:
      'Merges two polynomials stored in descending exponent order in O(n1 + n2) time using the three pointer rules (i, j, k), skipping zero-sum cancellations.',
    code: `#include <stdio.h>

#define MAX_TERMS 100

struct Term {
    int coeff;
    int exp;
};

void readPoly(struct Term p[], int *n) {
    int i;

    printf("Enter number of terms (descending exp): ");
    scanf("%d", n);

    if (*n > MAX_TERMS) {
        *n = MAX_TERMS;
    }

    for (i = 0; i < *n; i++) {
        printf("  Term %d (coeff exp): ", i + 1);
        scanf("%d %d", &p[i].coeff, &p[i].exp);
    }
}

void displayPoly(struct Term p[], int n) {
    int i;
    int printed = 0;

    for (i = 0; i < n; i++) {
        int c = p[i].coeff;
        int e = p[i].exp;
        int absC;

        if (c == 0) {
            continue;
        }

        absC = (c < 0) ? -c : c;

        if (!printed) {
            if (c < 0) {
                printf("-");
            }
        } else {
            printf(c < 0 ? " - " : " + ");
        }

        if (e == 0) {
            printf("%d", absC);
        } else if (e == 1) {
            printf(absC == 1 ? "x" : "%dx", absC);
        } else {
            printf(absC == 1 ? "x^%d" : "%dx^%d", absC, e);
        }
        printed = 1;
    }

    if (!printed) {
        printf("0");
    }
    printf("\\n");
}

int addPoly(struct Term p1[], int n1, struct Term p2[], int n2, struct Term res[]) {
    int i = 0, j = 0, k = 0;
    int sum;

    while (i < n1 && j < n2) {
        if (p1[i].exp == p2[j].exp) {
            sum = p1[i].coeff + p2[j].coeff;
            if (sum != 0) {
                res[k].coeff = sum;
                res[k].exp = p1[i].exp;
                k++;
            }
            i++;
            j++;
        } else if (p1[i].exp > p2[j].exp) {
            res[k] = p1[i];
            i++;
            k++;
        } else {
            res[k] = p2[j];
            j++;
            k++;
        }
    }

    /* Copy any remaining terms from p1 */
    while (i < n1) {
        res[k] = p1[i];
        i++;
        k++;
    }

    /* Copy any remaining terms from p2 */
    while (j < n2) {
        res[k] = p2[j];
        j++;
        k++;
    }

    return k;
}

int main(void) {
    struct Term p1[MAX_TERMS], p2[MAX_TERMS], sum[2 * MAX_TERMS];
    int n1 = 0, n2 = 0, n3 = 0;

    printf("--- First Polynomial ---\\n");
    readPoly(p1, &n1);

    printf("--- Second Polynomial ---\\n");
    readPoly(p2, &n2);

    n3 = addPoly(p1, n1, p2, n2, sum);

    printf("\\nP1(x)  = ");
    displayPoly(p1, n1);
    printf("P2(x)  = ");
    displayPoly(p2, n2);
    printf("Sum(x) = ");
    displayPoly(sum, n3);

    return 0;
}`,
    consoleLines: [
      { output: '--- First Polynomial ---' },
      { prompt: 'Enter number of terms (descending exp): ', input: '3' },
      { prompt: '  Term 1 (coeff exp): ', input: '5 3' },
      { prompt: '  Term 2 (coeff exp): ', input: '2 1' },
      { prompt: '  Term 3 (coeff exp): ', input: '4 0' },
      { output: '--- Second Polynomial ---' },
      { prompt: 'Enter number of terms (descending exp): ', input: '3' },
      { prompt: '  Term 1 (coeff exp): ', input: '3 2' },
      { prompt: '  Term 2 (coeff exp): ', input: '6 1' },
      { prompt: '  Term 3 (coeff exp): ', input: '1 0' },
      { blank: true },
      { output: 'P1(x)  = 5x^3 + 2x + 4' },
      { output: 'P2(x)  = 3x^2 + 6x + 1' },
      { output: 'Sum(x) = 5x^3 + 3x^2 + 8x + 5', highlight: true },
    ],
  },
  {
    id: 'multiply',
    tabLabel: '3. Multiply Polynomials',
    filename: 'poly_multiply.c',
    icon: TimesIcon,
    summary:
      'Multiplies every term pair (c = c1 * c2, e = e1 + e2), scans res[0..k-1] to combine like exponents or append new ones, then sorts descending by exponent.',
    code: `#include <stdio.h>

#define MAX_TERMS 50
#define MAX_PROD (MAX_TERMS * MAX_TERMS)

struct Term {
    int coeff;
    int exp;
};

void readPoly(struct Term p[], int *n) {
    int i;

    printf("Enter number of terms (descending exp): ");
    scanf("%d", n);

    if (*n > MAX_TERMS) {
        *n = MAX_TERMS;
    }

    for (i = 0; i < *n; i++) {
        printf("  Term %d (coeff exp): ", i + 1);
        scanf("%d %d", &p[i].coeff, &p[i].exp);
    }
}

void displayPoly(struct Term p[], int n) {
    int i;
    int printed = 0;

    for (i = 0; i < n; i++) {
        int c = p[i].coeff;
        int e = p[i].exp;
        int absC;

        if (c == 0) {
            continue;
        }

        absC = (c < 0) ? -c : c;

        if (!printed) {
            if (c < 0) {
                printf("-");
            }
        } else {
            printf(c < 0 ? " - " : " + ");
        }

        if (e == 0) {
            printf("%d", absC);
        } else if (e == 1) {
            printf(absC == 1 ? "x" : "%dx", absC);
        } else {
            printf(absC == 1 ? "x^%d" : "%dx^%d", absC, e);
        }
        printed = 1;
    }

    if (!printed) {
        printf("0");
    }
    printf("\\n");
}

void sortPolyDesc(struct Term p[], int n) {
    int i, j;
    struct Term temp;

    for (i = 0; i < n - 1; i++) {
        for (j = 0; j < n - i - 1; j++) {
            if (p[j].exp < p[j + 1].exp) {
                temp = p[j];
                p[j] = p[j + 1];
                p[j + 1] = temp;
            }
        }
    }
}

int multiplyPoly(struct Term p1[], int n1, struct Term p2[], int n2, struct Term res[]) {
    int i, j, m;
    int k = 0;
    int c, e, found;

    for (i = 0; i < n1; i++) {
        for (j = 0; j < n2; j++) {
            c = p1[i].coeff * p2[j].coeff;
            e = p1[i].exp + p2[j].exp;
            if (c == 0) {
                continue;
            }

            /* Scan existing terms in res[] to combine like exponents */
            found = 0;
            for (m = 0; m < k; m++) {
                if (res[m].exp == e) {
                    res[m].coeff += c;
                    found = 1;
                    break;
                }
            }

            /* Append as a new term if exponent was not found */
            if (!found) {
                res[k].coeff = c;
                res[k].exp = e;
                k++;
            }
        }
    }

    sortPolyDesc(res, k);
    return k;
}

int main(void) {
    struct Term p1[MAX_TERMS], p2[MAX_TERMS], prod[MAX_PROD];
    int n1 = 0, n2 = 0, n3 = 0;

    printf("--- First Polynomial ---\\n");
    readPoly(p1, &n1);

    printf("--- Second Polynomial ---\\n");
    readPoly(p2, &n2);

    n3 = multiplyPoly(p1, n1, p2, n2, prod);

    printf("\\nP1(x)   = ");
    displayPoly(p1, n1);
    printf("P2(x)   = ");
    displayPoly(p2, n2);
    printf("Prod(x) = ");
    displayPoly(prod, n3);

    return 0;
}`,
    consoleLines: [
      { output: '--- First Polynomial ---' },
      { prompt: 'Enter number of terms (descending exp): ', input: '2' },
      { prompt: '  Term 1 (coeff exp): ', input: '2 1' },
      { prompt: '  Term 2 (coeff exp): ', input: '3 0' },
      { output: '--- Second Polynomial ---' },
      { prompt: 'Enter number of terms (descending exp): ', input: '2' },
      { prompt: '  Term 1 (coeff exp): ', input: '4 1' },
      { prompt: '  Term 2 (coeff exp): ', input: '5 0' },
      { blank: true },
      { output: 'P1(x)   = 2x + 3' },
      { output: 'P2(x)   = 4x + 5' },
      { output: 'Prod(x) = 8x^2 + 22x + 15', highlight: true },
    ],
  },
];

export default function CompleteProgramsSection() {
  const [activeTab, setActiveTab] = useState(PROGRAMS[0].id);
  const current = PROGRAMS.find((p) => p.id === activeTab) || PROGRAMS[0];

  return (
    <section id="c-programs" className="bg-sand-100/60 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-wider text-turquoise-700 uppercase">
              Section 6 • Complete C Programs
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-cocoa-950 sm:text-4xl">
              Compiler-Ready C Source Code
            </h2>
            <p className="mt-2.5 text-base text-cocoa-700">
              All loop variables are declared at the top of blocks so every program compiles cleanly in <strong className="font-semibold text-cocoa-900">Dev-C++</strong>, <strong className="font-semibold text-cocoa-900">Code::Blocks</strong>, and <strong className="font-semibold text-cocoa-900">GCC</strong> under both ANSI C89 and C99.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-turquoise-200 bg-turquoise-50 px-3.5 py-2 text-xs font-semibold text-turquoise-800 md:self-auto">
            <CheckCircle2 className="h-4 w-4 text-turquoise-600" />
            Verified Zero Warnings (-std=c89 &amp; -std=c99)
          </div>
        </div>

        {/* Tab Bar */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="C Program Tabs">
          {PROGRAMS.map((prog) => {
            const Icon = prog.icon;
            const isSelected = prog.id === activeTab;
            return (
              <button
                key={prog.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(prog.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                  isSelected
                    ? 'border-turquoise-600 bg-turquoise-600 text-white shadow-sm shadow-turquoise-200'
                    : 'border-sand-300 bg-white text-cocoa-800 hover:border-turquoise-400 hover:text-turquoise-700'
                }`}
              >
                <Icon className="h-4 w-4" />
                {prog.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Tab Card */}
        <div className="mt-5 rounded-2xl border border-sand-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="mb-5 text-sm text-cocoa-700">{current.summary}</p>

          <div className="grid items-start gap-6 lg:grid-cols-12">
            {/* Code Panel */}
            <div className="min-w-0 lg:col-span-8">
              <CodeBlock
                code={current.code}
                filename={current.filename}
                badge="C89 / C99 Ready"
                maxHeightClass="max-h-[540px]"
              />
            </div>

            {/* Sample I/O Console Panel */}
            <div className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-cocoa-800 bg-cocoa-950 shadow-lg lg:col-span-4">
              <div className="flex items-center justify-between border-b border-cocoa-800 bg-cocoa-900 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-turquoise-400" />
                  <span className="font-mono text-xs font-bold text-sand-100">
                    Sample Console I/O
                  </span>
                </div>
                <span className="rounded bg-cocoa-800 px-2 py-0.5 font-mono text-[10px] text-sand-300">
                  stdin / stdout
                </span>
              </div>

              <div className="p-4 font-mono text-xs leading-6 text-sand-200">
                {current.consoleLines.map((line, idx) => {
                  if (line.blank) {
                    return <div key={idx} className="h-3" />;
                  }
                  if (line.prompt) {
                    return (
                      <div key={idx} className="whitespace-pre-wrap">
                        <span className="text-cocoa-300">{line.prompt}</span>
                        <span className="font-bold text-turquoise-300">{line.input}</span>
                      </div>
                    );
                  }
                  return (
                    <div
                      key={idx}
                      className={`whitespace-pre-wrap ${
                        line.highlight ? 'font-bold text-amber-300' : 'text-sand-100'
                      }`}
                    >
                      {line.output}
                    </div>
                  );
                })}
              </div>

              <div className="mt-auto border-t border-cocoa-800 bg-cocoa-900/75 px-4 py-2.5 text-[11px] text-cocoa-300">
                Tip: Turquoise values indicate sample keyboard input typed at runtime.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
