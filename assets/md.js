// A small Markdown renderer for this library's files: headings, paragraphs, lists, tables, blockquotes,
// and fenced code.
// Everything is escaped; only a few inline tags (kbd, sub, b, em, strong, code, br) pass through.
(() => {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const ALLOWED = /&lt;(\/?)(kbd|sub|b|em|strong|code|br)&gt;/g;
  const slug = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

  function inline(src) {
    const codes = [];
    let s = src.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(esc(c)) - 1}\u0000`);
    s = esc(s).replace(ALLOWED, '<$1$2>');
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, h) => {
      const safe = /^(https?:|#|\.{0,2}\/|[\w-]+\.md)/.test(h) ? h : '#';
      return `<a href="${safe}"${/^https?:/.test(safe) ? ' rel="noopener" target="_blank"' : ''}>${t}</a>`;
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^\w*])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<em>$2</em>').replace(/(^|\W)_([^_\s][^_]*?)_(?!\w)/g, '$1<em>$2</em>');
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
  }

  function codeBlock(lang, body) {
    return `<pre><code class="language-${esc(lang || 'text')}">${esc(body)}</code></pre>`;
  }

  function render(text) {
    text = text.replace(/^---\n[\s\S]*?\n---\n?/, '').replace(/\r\n?/g, '\n');
    const lines = text.split('\n'), out = [];
    let i = 0, firstPara = true;
    const isBlockStart = l => /^(#{1,6} |```|~~~|> |[-*] |\d+\. |\|)/.test(l) || /^(-{3,}|\*{3,})$/.test(l.trim());
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }
      let m;
      if ((m = line.match(/^(`{3,}|~{3,})\s*(.*)$/))) {
        const fence = m[1], info = m[2].trim(), body = [];
        i++;
        // Closes on a line of the same fence character, at least as long as the opening fence.
        while (i < lines.length) {
          const t = lines[i].trim();
          if (t.length >= fence.length && t === fence[0].repeat(t.length)) break;
          body.push(lines[i++]);
        }
        i++;
        const [lang] = info.split(/\s+/);
        out.push(codeBlock(lang, body.join('\n')));
        continue;
      }
      if ((m = line.match(/^(#{1,6}) (.+)$/))) {
        const n = m[1].length, html = inline(m[2]), id = slug(m[2]);
        out.push(`<h${n} id="${id}">${html}</h${n}>`);
        i++; continue;
      }
      if (/^(-{3,}|\*{3,})$/.test(line.trim())) { out.push('<hr>'); i++; continue; }
      if (line.startsWith('|')) {
        const rows = [];
        while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
        const cells = r => r.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|'));
        const head = cells(rows[0]), body = rows.slice(/^\|[\s:|-]+\|?$/.test(rows[1] || '') ? 2 : 1).map(cells);
        out.push(`<div class="table"><table><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
        continue;
      }
      if (line.startsWith('> ')) {
        const q = [];
        while (i < lines.length && lines[i].startsWith('>')) q.push(lines[i++].replace(/^> ?/, ''));
        out.push(`<blockquote><p>${inline(q.join(' '))}</p></blockquote>`); continue;
      }
      if ((m = line.match(/^(\s*)([-*]|\d+\.) /))) {
        const ordered = /\d/.test(m[2]), items = [];
        while (i < lines.length && (m = lines[i].match(/^\s*([-*]|\d+\.) (.*)$/))) {
          let item = m[2]; i++;
          while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*([-*]|\d+\.) /.test(lines[i])) item += ' ' + lines[i++].trim();
          items.push(`<li>${inline(item)}</li>`);
        }
        out.push(ordered ? `<ol>${items.join('')}</ol>` : `<ul>${items.join('')}</ul>`); continue;
      }
      const para = [line];
      i++;
      while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) para.push(lines[i++]);
      const html = inline(para.join(' '));
      if (html.startsWith('<sub>')) out.push(html);
      else { out.push(`<p${firstPara ? ' class="lede"' : ''}>${html}</p>`); firstPara = false; }
    }
    return out.join('\n');
  }

  globalThis.DotMD = { render, esc };
})();
