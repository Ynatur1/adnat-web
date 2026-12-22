"""Pone en cada página la versión (?v=) de sus archivos JS y CSS, según su contenido.

Correr antes de publicar un cambio en js/ o css/:  python3 herramientas/version.py
Así el navegador nunca mezcla una página nueva con archivos viejos guardados.
Al final crea de nuevo las páginas por medida y por marca (herramientas/paginas.js, necesita Node).
"""
import hashlib
import pathlib
import re
import subprocess

RAIZ = pathlib.Path(__file__).resolve().parent.parent


def con_version(m):
    datos = (RAIZ / m[2]).read_bytes()
    return f'{m[1]}{m[2]}?v={hashlib.sha256(datos).hexdigest()[:8]}"'


for pagina in sorted(RAIZ.glob("*.html")):
    texto = pagina.read_text(encoding="utf-8")
    nuevo = re.sub(r'((?:src|href)=")((?:js|css)/[^"?]+)(?:\?v=\w+)?"', con_version, texto)
    if nuevo != texto:
        pagina.write_text(nuevo, encoding="utf-8")
        print("actualizada", pagina.name)

subprocess.run(["node", str(RAIZ / "herramientas" / "paginas.js")], check=True)
