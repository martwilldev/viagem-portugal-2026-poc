"""
Bridge JS → Python: lê diario/data.js via node e retorna dicts Python.

Uso:
    from parse_data import load_diario

    data = load_diario()                          # carrega tudo
    data = load_diario(('FINANCEIRO',))           # só FINANCEIRO
    data = load_diario(('DIAS', 'CIDADES'))       # múltiplas chaves
"""

import subprocess
import json
import os

_ROOT = os.path.join(os.path.dirname(__file__), '..')


def load_diario(keys=('METADADOS', 'DIAS', 'CIDADES', 'FINANCEIRO', 'CHECKLISTS')):
    """Lê diario/data.js via node e retorna dict com as chaves solicitadas."""
    js_path = os.path.join(_ROOT, 'diario', 'data.js')
    with open(js_path, encoding='utf-8') as f:
        js = f.read()
    obj_str = '{' + ','.join(f'"{k}":{k}' for k in keys) + '}'
    code = js + f'\nconsole.log(JSON.stringify({obj_str}));'
    result = subprocess.run(
        ['node', '-e', code],
        capture_output=True, text=True, cwd=_ROOT
    )
    if result.returncode != 0:
        raise RuntimeError(f'node error:\n{result.stderr}')
    return json.loads(result.stdout)
