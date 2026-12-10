"""Divide i file md per ordine (primaria/secondaria) e per campo di esperienza (infanzia)."""
import os, re, sys, glob
base = sys.argv[1]
def slug(s):
    s = s.lower().replace('’', ' ').replace("'", ' ')
    s = re.sub(r'[àá]', 'a', s); s = re.sub(r'[èé]', 'e', s); s = re.sub(r'[ìí]', 'i', s); s = re.sub(r'[òó]', 'o', s); s = re.sub(r'[ùú]', 'u', s)
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')
def split(path, rules, outdir):
    txt = open(path, encoding='utf-8').read()
    head, body = txt.split('\n\n', 2)[:2], txt.split('\n\n', 2)[2]
    title, note = head
    lines = body.split('\n'); cuts = [(0, 'introduzione', 'Introduzione')]
    for i, l in enumerate(lines):
        for rx, name in rules:
            m = re.match(rx, l)
            if m: cuts.append((i, name(m) if callable(name) else name, l.lstrip('# ').strip()))
    cuts.append((len(lines), None, None)); os.makedirs(outdir, exist_ok=True); page = ''
    made = []
    for (a, name, lab), (b, _, _) in zip(cuts, cuts[1:]):
        chunk = lines[a:b]
        prev = [l for l in lines[:a] if l.startswith('<!-- pagina')]
        if prev and not (chunk and chunk[0].startswith('<!-- pagina')): chunk = [prev[-1], ''] + chunk
        fn = os.path.join(outdir, name + '.md')
        open(fn, 'w', encoding='utf-8').write(f'{title} – {lab}\n\n{note}\n\n' + '\n'.join(chunk).strip() + '\n')
        made.append(fn)
    os.remove(path); return made
for f in sorted(glob.glob(os.path.join(base, 'primo-ciclo', '*.md'))):
    split(f, [(r'^## SCUOLA PRIMARIA\s*$', 'primaria'), (r'^## SCUOLA SECONDARIA DI PRIMO GRADO\s*$', 'secondaria')], f[:-3])
split(os.path.join(base, 'infanzia', 'infanzia.md'),
      [(r'^CAMPO DI ESPERIENZA (.+)$', lambda m: 'campo-' + slug(m.group(1)))], os.path.join(base, 'infanzia'))
for f in sorted(glob.glob(os.path.join(base, '**', '*.md'), recursive=True)): print(f[len(base)+1:], sum(1 for _ in open(f)))
