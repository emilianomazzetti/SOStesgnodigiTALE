"""Converte il PDF delle Indicazioni 2025 (bozza) in file md per ordine e disciplina."""
import sys, re, subprocess, os
"""Uso: python3 scripts/indicazioni_converti.py <pdf> indicazioni/md/2025-bozza, poi scripts/indicazioni_dividi.py."""
pdf, outdir = sys.argv[1], sys.argv[2]
raw = subprocess.run(['pdftotext', pdf, '-'], capture_output=True, text=True, check=True).stdout
pages = raw.split('\f')  # pages[i] = pagina pdf i+1; numero stampato = i

# (file, titolo, prima pagina pdf, ultima pagina pdf)
SEZ = [
 ('premessa-e-curricolo.md', 'Premessa, finalità, profilo dello studente, organizzazione del curricolo', 2, 22),
 ('infanzia/infanzia.md', 'Scuola dell’infanzia: campi di esperienza', 23, 35),
 ('primo-ciclo/italiano.md', 'Italiano', 37, 48),
 ('primo-ciclo/latino-lel.md', 'Latino per l’educazione linguistica (LEL)', 49, 52),
 ('primo-ciclo/inglese.md', 'Lingua inglese', 53, 60),
 ('primo-ciclo/seconda-lingua-comunitaria.md', 'Seconda lingua comunitaria', 61, 68),
 ('primo-ciclo/storia.md', 'Storia', 69, 78),
 ('primo-ciclo/geografia.md', 'Geografia', 79, 87),
 ('primo-ciclo/stem.md', 'Istruzione integrata STEM', 88, 90),
 ('primo-ciclo/matematica.md', 'Matematica', 91, 101),
 ('primo-ciclo/tecnologia.md', 'Tecnologia', 102, 108),
 ('primo-ciclo/scienze.md', 'Scienze', 109, 116),
 ('primo-ciclo/musica.md', 'Musica', 117, 122),
 ('primo-ciclo/strumento-musicale.md', 'Strumento musicale', 123, 128),
 ('primo-ciclo/arte-e-immagine.md', 'Arte e immagine', 129, 133),
 ('primo-ciclo/educazione-motoria-fisica.md', 'Educazione motoria – Educazione fisica', 134, 141),
]
FULL = 95
def is_heading(l):
    letters = re.sub(r'[^A-Za-zÀ-ÿ]', '', l)
    return len(letters) >= 4 and letters.isupper() and len(l) < 110

def convert(lines):
    out, para = [], ''
    def flush():
        nonlocal para
        if para: out.append(para.strip()); para = ''
    for i, l in enumerate(lines):
        s = l.strip()
        if not s: flush(); continue
        if is_heading(s):
            flush(); out.append('\n## ' + s + '\n'); continue
        if s.startswith(('•', '- ', '– ', '·')) and len(s) > 2:
            flush(); para = '- ' + s.lstrip('•-–·').strip()
        elif para and len(lines[i-1].rstrip()) < FULL and not para.startswith('- '):
            flush(); para = s
        elif para and para.startswith('- ') and len(lines[i-1].rstrip()) < FULL and s[:1].isupper():
            flush(); para = s
        else:
            para = (para + ' ' + s) if para else s
    flush()
    return '\n\n'.join(x for x in out)

src = os.path.basename(pdf)
for fn, title, a, b in SEZ:
    body = []
    for p in range(a, b + 1):
        lines = pages[p-1].splitlines()
        while lines and not lines[-1].strip(): lines.pop()
        if lines and lines[-1].strip() == str(p-1): lines.pop()  # numero di pagina
        body.append(f'<!-- pagina {p-1} del documento (pdf {p}) -->\n\n' + convert(lines))
    path = os.path.join(outdir, fn); os.makedirs(os.path.dirname(path), exist_ok=True)
    head = (f'# {title}\n\n'
            f'> **BOZZA – non è il testo ufficiale.** Fonte: `indicazioni/originali/{src}`, '
            f'“Nuove Indicazioni 2025 – Materiali per il dibattito pubblico” (marzo 2025), pagine {a-1}–{b-1}. '
            'Conversione automatica: prima di citare un obiettivo, confrontalo con il PDF e con il testo del D.M. 221/2025.\n\n')
    open(path, 'w', encoding='utf-8').write(head + '\n\n'.join(body) + '\n')
    print(fn, os.path.getsize(path))
