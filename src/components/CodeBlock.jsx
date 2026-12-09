import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

const C_KEYWORDS = new Set([
  'struct',
  'int',
  'void',
  'char',
  'float',
  'double',
  'return',
  'if',
  'else',
  'while',
  'for',
  'break',
  'continue',
  'sizeof',
  'const',
  'typedef',
]);

const C_TYPES_OR_BUILTINS = new Set(['printf', 'scanf', 'Term', 'MAX_TERMS', 'MAX_PROD']);

/**
 * Tokenizes a single line of C code into styled spans safely without HTML injection.
 */
function tokenizeLine(line, inBlockCommentStart) {
  const tokens = [];
  let i = 0;
  let inBlockComment = inBlockCommentStart;

  while (i < line.length) {
    if (inBlockComment) {
      const endIdx = line.indexOf('*/', i);
      if (endIdx === -1) {
        tokens.push({ type: 'comment', text: line.slice(i) });
        return { tokens, inBlockComment: true };
      }
      tokens.push({ type: 'comment', text: line.slice(i, endIdx + 2) });
      i = endIdx + 2;
      inBlockComment = false;
      continue;
    }

    // Preprocessor directive at start of trimmed line
    if (i === 0 && line.trimStart().startsWith('#')) {
      const leading = line.slice(0, line.indexOf('#'));
      if (leading) tokens.push({ type: 'plain', text: leading });
      const rest = line.slice(line.indexOf('#'));
      const spaceIdx = rest.search(/\s/);
      if (spaceIdx === -1) {
        tokens.push({ type: 'preprocessor', text: rest });
        return { tokens, inBlockComment: false };
      }
      tokens.push({ type: 'preprocessor', text: rest.slice(0, spaceIdx) });
      i = line.indexOf('#') + spaceIdx;
      continue;
    }

    // Block comment start
    if (line[i] === '/' && line[i + 1] === '*') {
      const endIdx = line.indexOf('*/', i + 2);
      if (endIdx === -1) {
        tokens.push({ type: 'comment', text: line.slice(i) });
        return { tokens, inBlockComment: true };
      }
      tokens.push({ type: 'comment', text: line.slice(i, endIdx + 2) });
      i = endIdx + 2;
      continue;
    }

    // Line comment
    if (line[i] === '/' && line[i + 1] === '/') {
      tokens.push({ type: 'comment', text: line.slice(i) });
      break;
    }

    // String or header angle-bracket literal after #include
    if (line[i] === '"') {
      let j = i + 1;
      while (j < line.length && line[j] !== '"') {
        if (line[j] === '\\') j++;
        j++;
      }
      tokens.push({ type: 'string', text: line.slice(i, j + 1) });
      i = j + 1;
      continue;
    }

    if (line[i] === '<' && line.trimStart().startsWith('#include')) {
      const endIdx = line.indexOf('>', i + 1);
      if (endIdx !== -1) {
        tokens.push({ type: 'string', text: line.slice(i, endIdx + 1) });
        i = endIdx + 1;
        continue;
      }
    }

    // Number literal
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[A-Za-z0-9_]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[0-9.]/.test(line[j])) j++;
      tokens.push({ type: 'number', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifier / Keyword
    if (/[A-Za-z_]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j++;
      const word = line.slice(i, j);
      if (C_KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', text: word });
      } else if (C_TYPES_OR_BUILTINS.has(word)) {
        tokens.push({ type: 'builtin', text: word });
      } else if (line[j] === '(') {
        tokens.push({ type: 'function', text: word });
      } else {
        tokens.push({ type: 'plain', text: word });
      }
      i = j;
      continue;
    }

    // Operators & punctuation
    if (/[+\-*/%=<>!&|{}()[\];,.]/.test(line[i])) {
      tokens.push({ type: 'operator', text: line[i] });
      i++;
      continue;
    }

    // Whitespace / other
    let j = i;
    while (j < line.length && !/[A-Za-z0-9_"/#<+\-*/%=<>!&|{}()[\];,.]/.test(line[j])) j++;
    tokens.push({ type: 'plain', text: line.slice(i, j) });
    i = j;
  }

  return { tokens, inBlockComment };
}

const TOKEN_CLASSES = {
  keyword: 'text-turquoise-300 font-medium',
  preprocessor: 'text-rose-300',
  builtin: 'text-sand-300',
  function: 'text-turquoise-200',
  string: 'text-emerald-300',
  number: 'text-amber-300',
  comment: 'text-cocoa-300 italic',
  operator: 'text-sand-200',
  plain: 'text-sand-50',
};

function tokenizeAllLines(lines) {
  const result = [];
  let inComment = false;
  for (const line of lines) {
    const res = tokenizeLine(line, inComment);
    inComment = res.inBlockComment;
    result.push(res.tokens);
  }
  return result;
}

export default function CodeBlock({
  code,
  filename = 'program.c',
  badge,
  highlightLines = [],
  showLineNumbers = true,
  compact = false,
  maxHeightClass = '',
}) {
  const [copied, setCopied] = useState(false);

  const lines = Array.isArray(code) ? code : code.split('\n');
  const highlightSet = new Set(highlightLines);
  const tokenizedLines = tokenizeAllLines(lines);

  const handleCopy = async () => {
    const rawText = Array.isArray(code) ? code.join('\n') : code;
    try {
      await navigator.clipboard.writeText(rawText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback copy
      const textarea = document.createElement('textarea');
      textarea.value = rawText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-xl border border-cocoa-800 bg-cocoa-950 shadow-lg">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-cocoa-800/90 bg-cocoa-900/95 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-sand-300/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-turquoise-400/90" />
          </div>
          <div className="ml-1 flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-turquoise-300" />
            <span className="font-mono text-xs font-medium text-sand-100">{filename}</span>
          </div>
          {badge && (
            <span className="hidden rounded-full border border-turquoise-400/30 bg-turquoise-500/20 px-2 py-0.5 text-[10px] font-medium text-turquoise-200 sm:inline-block">
              {badge}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-cocoa-700 bg-cocoa-800 px-2.5 py-1 text-xs font-medium text-sand-100 transition hover:border-turquoise-500 hover:bg-cocoa-700 active:scale-[0.98]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-turquoise-300" />
              <span className="text-turquoise-200">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-sand-300" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>

      {/* Code Lines */}
      <div className={`code-scroll overflow-x-auto ${maxHeightClass ? `${maxHeightClass} overflow-y-auto` : ''}`}>
        <pre className={`${compact ? 'py-3 text-xs leading-6' : 'py-4 text-[13px] leading-6'} font-mono`}>
          <code>
            {tokenizedLines.map((tokens, idx) => {
              const lineNum = idx + 1;
              const isHighlighted = highlightSet.has(lineNum);
              return (
                <div
                  key={lineNum}
                  className={`flex px-4 transition-colors duration-150 ${
                    isHighlighted
                      ? 'border-l-2 border-turquoise-400 bg-turquoise-400/15'
                      : 'border-l-2 border-transparent hover:bg-cocoa-900/65'
                  }`}
                >
                  {showLineNumbers && (
                    <span
                      className={`mr-4 inline-block w-6 shrink-0 select-none text-right text-xs ${
                        isHighlighted ? 'font-bold text-turquoise-300' : 'text-cocoa-500'
                      }`}
                    >
                      {lineNum}
                    </span>
                  )}
                  <span className="whitespace-pre">
                    {tokens.length === 0
                      ? ' '
                      : tokens.map((tok, tIdx) => (
                          <span key={tIdx} className={TOKEN_CLASSES[tok.type]}>
                            {tok.text}
                          </span>
                        ))}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
}
