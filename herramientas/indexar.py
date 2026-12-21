#!/usr/bin/env python3
"""Crea catalogos/indice.json, que usa el buscador de catalogos.html.

Uso:  python3 herramientas/indexar.py
Lee catalogos/pdf/*.pdf con pdftotext. Las páginas sin texto (escaneadas o con
el texto convertido en curvas) se leen con OCR si tesseract está instalado.
Con TEXTOS=<carpeta> usa <id>.json (lista de textos por página) si existe.

Las reglas de normalización deben ser iguales a las de js/catalogos.js (norm).
"""
import json, os, re, shutil, subprocess, sys, tempfile, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PDFS = ROOT / "catalogos" / "pdf"
STOP = set("""DE LA EL LOS LAS UN UNA Y O EN CON PARA POR DEL AL SE SU SUS QUE ES SON COMO MAS NO SIN LO A E
THE AND FOR WITH OF TO IN ON IS ARE AT BY OR AS AN BE IT ITS THIS THAT FROM CAN YOUR ALL WWW COM HTTP""".split())

SIZES = [
    # 205/55R16, 110/70-17, LT285/70R17, 540/65 R 30
    (re.compile(r"(?<![\d.])(\d{2,3})/(\d{2,3})\s?(?:Z?RF?|D|B|-)?\s?-?(\d{2}(?:\.5)?)(?![\d])"), lambda m: f"{m[1]}/{m[2]}-{m[3]}"),
    # 31X10.50R15, 25X8-12
    (re.compile(r"(?<![\d.])(\d{2,3}(?:\.\d{1,2})?)\s?X\s?(\d{1,2}(?:\.\d{1,2})?)\s?(?:R|-)\s?(\d{1,2}(?:\.5)?)(?![\d.])"), lambda m: f"{dec(m[1])}X{dec(m[2])}-{m[3]}"),
    # 11R22.5, 12.00R20, 18.4-34, 3.00-18
    (re.compile(r"(?<![\d./X])(\d{1,2}(?:\.\d{1,2})?)\s?(?:R|-)\s?(\d{2}(?:\.5)?)(?![\d.])"), lambda m: f"{dec(m[1])}-{m[2]}"),
]


def dec(x):
    return x.rstrip("0").rstrip(".") if "." in x else x


def norm(text, sizes, digits):
    s = unicodedata.normalize("NFD", text.upper())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn").replace("×", "X").replace("–", "-").replace(",", ".")
    out = set()
    if sizes:
        for rx, key in SIZES:
            out.update(key(m) for m in rx.finditer(s))
            s = rx.sub(" ", s)
    s = re.sub(r"\b(\d{1,2})W[\s/-]?(\d{2})\b", r"\1W\2", s)
    out.update(a + b for a, b in re.findall(r"\b([A-Z]{1,3})[ -]?(\d{1,4}[A-Z]?)\b", s))
    for w in re.findall(r"[A-Z0-9]+", s):
        if len(w) < 2 or len(w) > 18 or w in STOP:
            continue
        if w.isdigit() and not (digits and 3 <= len(w) <= 5):
            continue
        out.add(w)
    return out


def pages(pdf):
    given = os.environ.get("TEXTOS")
    if given and (Path(given) / f"{pdf.stem}.json").exists():
        return json.loads((Path(given) / f"{pdf.stem}.json").read_text())
    texts = subprocess.run(["pdftotext", str(pdf), "-"], capture_output=True, check=True).stdout.decode("utf8", "ignore").split("\f")[:-1]
    if shutil.which("tesseract"):
        with tempfile.TemporaryDirectory() as tmp:
            for i, t in enumerate(texts):
                if len(t.strip()) < 60:
                    img = f"{tmp}/p"
                    subprocess.run(["pdftoppm", "-r", "170", "-gray", "-cropbox", "-f", str(i + 1), "-l", str(i + 1), "-singlefile", str(pdf), img], check=True)
                    texts[i] = subprocess.run(["tesseract", img + ".pgm", "-", "--psm", "11"], capture_output=True).stdout.decode("utf8", "ignore")
    return texts


def main():
    tires = set(re.findall(r'\{id:"([^"]+)",b:"[^"]+",div:"llantas"', (ROOT / "js" / "catalogos-data.js").read_text(encoding="utf8")))
    docs, inv, base = [], {}, 0
    for pdf in sorted(PDFS.glob("*.pdf")):
        tire = pdf.stem in tires
        texts = pages(pdf)
        docs.append([pdf.stem, len(texts)])
        for i, t in enumerate(texts):
            for w in norm(t, tire, not tire):
                inv.setdefault(w, []).append(base + i)
        base += len(texts)
    index = {}
    for w in sorted(inv):
        prev, out = 0, []
        for p in inv[w]:
            out.append(p - prev)
            prev = p
        index[w] = out if len(out) > 1 else out[0]
    dest = ROOT / "catalogos" / "indice.json"
    dest.write_text(json.dumps({"docs": docs, "t": index}, separators=(",", ":")), encoding="utf8")
    print(f"{len(docs)} catálogos, {base} páginas, {len(index)} términos, {dest.stat().st_size // 1024} KB")


if __name__ == "__main__":
    sys.exit(main())
