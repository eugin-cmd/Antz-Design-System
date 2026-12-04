#!/usr/bin/env python3
# Antz Design System · consolidation (RFC-003, RFC-004). Used once per merge; kept for the 2.0 alias removal.
# Usage: see tools/consolidate_markup.py (markup) and the CHANGELOG entry for the merge.
"""Consolidation helper (RFC-003, RFC-004): copies every CSS rule of the old blocks under the new class names, right
after the original rule, and maps class tokens in markup. Old classes keep working (aliases until 2.0)."""
import re

def make(family_root, scopes, rename_el=None, hosts=None):
    """scopes: old block -> scope modifier (e.g. 'hero-photo' -> 'photo'). Returns (css_transform, class_map)."""
    rename_el = rename_el or {}
    hosts = hosts or {}  # old block -> other scopes whose roots also hold its elements
    blocks = sorted(scopes, key=len, reverse=True)
    alt = '|'.join(re.escape(b) for b in blocks)
    tok = re.compile(r'\.(' + alt + r')(__[a-z0-9-]+|--[a-z0-9-]+)?(?![a-z0-9_-])')

    def split_top(sel):
        out, depth, cur = [], 0, ''
        for ch in sel:
            if ch == '(':
                depth += 1
            elif ch == ')':
                depth -= 1
            if ch == ',' and depth == 0:
                out.append(cur); cur = ''
            else:
                cur += ch
        out.append(cur)
        return out

    def transform_sel(s):
        # Exactly one class is added to every selector that touches the old blocks: on the first block token.
        # That keeps every hero rule's specificity relative to the others (and to the rest of the stylesheet) unchanged
        # up to that one class, and the copies sit right after their originals, so the cascade order is kept too.
        out, pos, first = '', 0, True
        for m in tok.finditer(s):
            b, rest = m.group(1), m.group(2) or ''
            scope = f'.{family_root}--{scopes[b]}'
            out += s[pos:m.start()]
            if not rest:
                out += f'.{family_root}{scope}' if first else scope
            elif rest.startswith('--'):
                out += (scope if first else '') + f'.{family_root}{rest}'
            else:
                el = rest[2:]
                base = el.split('--')[0]
                name = rename_el.get((b, base), base) + ('--' + el.split('--', 1)[1] if '--' in el else '')
                el_scope = scope if not hosts.get(b) else ':is(' + ', '.join([scope] + [f'.{family_root}--{h}' for h in hosts[b]]) + ')'
                out += (el_scope + ' ' if first else '') + f'.{family_root}__{name}'
            first = False
            pos = m.end()
        return out + s[pos:]

    rule = re.compile(r'([^{}]*)\{([^{}]*)\}')
    def css_transform(css):
        def sub(m):
            pre, body = m.group(1), m.group(2)
            sel = re.sub(r'/\*.*?\*/', '', pre, flags=re.S).strip()
            if not sel or sel.startswith('@') or not tok.search(sel):
                return m.group(0)
            parts = [p.strip() for p in split_top(sel) if tok.search(p)]
            new = ', '.join(transform_sel(p) for p in parts)
            return m.group(0) + '\n' + new + ' {' + body + '}'
        return rule.sub(sub, css)

    def class_map(classes):
        out = []
        for c in classes.split():
            m = re.fullmatch(r'(' + alt + r')(__[a-z0-9-]+|--[a-z0-9-{}]+)?', c)
            if not m:
                out.append(c); continue
            b, rest = m.group(1), m.group(2) or ''
            if not rest:
                out += [family_root, f'{family_root}--{scopes[b]}']
            elif rest.startswith('--'):
                out.append(f'{family_root}{rest}')
            else:
                el = rest[2:]
                base = el.split('--')[0]
                out.append(f'{family_root}__{rename_el.get((b, base), base)}' + ('--' + el.split('--', 1)[1] if '--' in el else ''))
        return ' '.join(dict.fromkeys(out))
    return css_transform, class_map

def map_markup(text, class_map, escaped=False):
    q = r'\\"' if escaped else '"'
    pat = re.compile(r'class=' + q + r'(.*?)' + q)
    return pat.sub(lambda m: 'class=' + (q.replace('\\\\', '\\')) + class_map(m.group(1)) + (q.replace('\\\\', '\\')), text)
