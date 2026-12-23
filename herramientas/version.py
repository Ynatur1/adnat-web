"""Pone en cada página la versión (?v=) de sus archivos JS y CSS, según su contenido.

Correr antes de publicar un cambio en js/ o css/:  python3 herramientas/version.py
Así el navegador nunca mezcla una página nueva con archivos viejos guardados.
Se detiene si una página usa una imagen que no existe.
Al final crea de nuevo las páginas por medida y por marca (herramientas/paginas.js, necesita Node).
"""
import hashlib
import pathlib
import re
import subprocess
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent


def con_version(m):
    datos = (RAIZ / m[2]).read_bytes()
    return f'{m[1]}{m[2]}?v={hashlib.sha256(datos).hexdigest()[:8]}"'


def imagenes_que_faltan():
    usadas = set()
    for archivo in [*RAIZ.glob("*.html"), *RAIZ.glob("js/*.js"), *RAIZ.glob("css/*.css")]:
        texto = archivo.read_text(encoding="utf-8")
        for ruta in re.findall(r"img/[\w./-]+\.(?:webp|png|jpe?g|svg)", texto):
            usadas.add((archivo.name, ruta))
        # imágenes junto al buscador del inicio: solo se escribe lo que va después de "busca-"
        busca = re.search(r"const BUSCA=\{(.*?)\n\};", texto, re.S)
        for nombre in re.findall(r"\['([^']+)'", busca[1]) if busca else []:
            usadas.add((archivo.name, f"img/busca-{nombre}.webp"))
    datos = (RAIZ / "js/productos-data.js").read_text(encoding="utf-8")
    for nombre in re.findall(r'"g":"([^"]+)"', datos):
        usadas.add(("productos-data.js", f"img/p/{nombre}.webp"))
    return sorted(u for u in usadas if not (RAIZ / u[1]).is_file())


faltan = imagenes_que_faltan()
if faltan:
    sys.exit("Estas imágenes no existen:\n" + "\n".join(f"  {donde}: {ruta}" for donde, ruta in faltan))

for pagina in sorted(RAIZ.glob("*.html")):
    texto = pagina.read_text(encoding="utf-8")
    nuevo = re.sub(r'((?:src|href)=")((?:js|css)/[^"?]+)(?:\?v=\w+)?"', con_version, texto)
    if nuevo != texto:
        pagina.write_text(nuevo, encoding="utf-8")
        print("actualizada", pagina.name)

subprocess.run(["node", str(RAIZ / "herramientas" / "paginas.js")], check=True)
