"""Serve a versão compilada localmente, sem dependências de terceiros."""
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import webbrowser

folder = Path(__file__).resolve().parent / 'dist'
if not (folder / 'index.html').is_file():
    raise SystemExit('Extraia o ZIP completo; a pasta dist nao foi encontrada.')
handler = partial(SimpleHTTPRequestHandler, directory=str(folder))
try:
    server = ThreadingHTTPServer(('127.0.0.1', 4173), handler)
except OSError:
    server = ThreadingHTTPServer(('127.0.0.1', 0), handler)
url = f'http://127.0.0.1:{server.server_port}'
print(f'BURGER STUDIO: {url}\nMantenha esta janela aberta. Ctrl+C encerra o site.')
webbrowser.open(url)
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
finally:
    server.server_close()
