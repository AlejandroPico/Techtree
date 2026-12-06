"""Garantías de la base de datos: se ejecutan en cada push antes de publicar."""
import json, sqlite3, subprocess, sys, unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


class DataTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        result = subprocess.run([sys.executable, str(ROOT / 'tools' / 'build_data.py')], capture_output=True, text=True)
        assert result.returncode == 0, result.stdout + result.stderr
        cls.data = json.loads((ROOT / 'public' / 'data' / 'techtree.json').read_text(encoding='utf-8'))
        cls.by = {n['id']: n for n in cls.data['nodes']}

    def test_requirements_exist_and_precede(self):
        for n in self.data['nodes']:
            for r in n['requires']:
                self.assertIn(r, self.by, f"{n['id']} requiere {r}")
                self.assertLessEqual(self.by[r]['year'], n['year'], f"{n['id']} es anterior a su requisito {r}")

    def test_only_documented_roots(self):
        """Solo los primeros gestos técnicos pueden carecer de requisitos; todo lo demás viene de algo."""
        roots = {n['id'] for n in self.data['nodes'] if not n['requires'] and not n['unreviewed']}
        self.assertEqual(roots, {'percusion-dura', 'uso-fuego', 'cuerda', 'cuerda-primitiva', 'ambar'})

    def test_every_node_is_complete(self):
        for n in self.data['nodes']:
            self.assertRegex(n['id'], r'^[a-z0-9]+(-[a-z0-9]+)*$')
            self.assertTrue(n['name'] and len(n["summary"]) >= 6, n['id'])
            self.assertGreaterEqual(n['year'], -3400000); self.assertLessEqual(n['year'], 2026)
            self.assertLessEqual(len(n['requires']), 8, f"{n['id']}: los requisitos deben ser inmediatos, no toda la cadena")

    def test_no_redundant_self_or_duplicate_requirements(self):
        for n in self.data['nodes']:
            self.assertEqual(len(n['requires']), len(set(n['requires'])), n['id'])
            self.assertNotIn(n['id'], n['requires'])

    def test_single_tree(self):
        """Todo el árbol forma una sola pieza: ningún ámbito queda aislado del resto."""
        parent = {i: i for i, n in self.by.items() if not n['unreviewed']}
        def find(x):
            while parent[x] != x: parent[x] = parent[parent[x]]; x = parent[x]
            return x
        for n in self.data['nodes']:
            if n['unreviewed']: continue
            for r in n['requires']: parent[find(n['id'])] = find(r)
        self.assertEqual(len({find(i) for i in parent}), 1)

    def test_independent_project(self):
        """Techtree es un proyecto independiente: ningún texto ni identificador menciona otros proyectos."""
        for n in self.data['nodes']:
            self.assertFalse(n['id'].startswith('bmc-'), n['id'])
            for f in ('name', 'summary', 'people'):
                self.assertNotIn('blue marble', n[f].lower(), n['id'])

    def test_sqlite_matches_json(self):
        db = sqlite3.connect(ROOT / 'public' / 'data' / 'techtree.db')
        self.assertEqual(db.execute('SELECT count(*) FROM technology').fetchone()[0], len(self.data['nodes']))
        self.assertEqual(db.execute('SELECT count(*) FROM requirement').fetchone()[0], sum(len(n['requires']) for n in self.data['nodes']))
        self.assertEqual(db.execute("SELECT name FROM technology WHERE id='bombilla'").fetchone()[0], self.by['bombilla']['name'])


    def test_unreviewed_layer(self):
        """La capa de Wikidata se distingue por su prefijo y nunca es requisito de un avance revisado."""
        for n in self.data['nodes']:
            self.assertEqual(n['unreviewed'], n['id'].startswith('wd-'), n['id'])
            if not n['unreviewed']:
                self.assertFalse([r for r in n['requires'] if r.startswith('wd-')], n['id'])

    def test_independent_inventions(self):
        """Cada grupo de inventos independientes tiene al menos dos avances existentes y ninguno es precedente de otro."""
        groups = self.data.get('independent_inventions', [])
        self.assertGreaterEqual(len(groups), 20)
        def anc(i):
            out, stack = set(), list(self.by[i]['requires'])
            while stack:
                r = stack.pop()
                if r not in out: out.add(r); stack.extend(self.by[r]['requires'])
            return out
        for g in groups:
            self.assertGreaterEqual(len(g['ids']), 2); self.assertTrue(g['note'])
            for a in g['ids']:
                self.assertIn(a, self.by)
                self.assertFalse(set(g['ids']) & anc(a), a)

    def test_encyclopedia(self):
        """Los artículos compilan, enlazan a avances reales y su índice coincide con los archivos."""
        index = json.loads((ROOT / 'public' / 'data' / 'enciclopedia' / 'indice.json').read_text(encoding='utf-8'))
        for lang, table in index.items():
            for key, (estado, words, nivel, fase, title) in table.items():
                self.assertTrue(title, key)
                self.assertTrue(key.startswith('temas/') or key in self.by, key)
                self.assertIn(estado, ('borrador', 'completo')); self.assertIn(nivel, 'ABCT'); self.assertRegex(fase, r'^E\d\d$')
                self.assertTrue((ROOT / 'public' / 'data' / 'enciclopedia' / lang / f'{key}.md').exists(), key)
        self.assertEqual(index['es']['percusion-dura'][0], 'completo')
        for svg in (ROOT / 'enciclopedia' / 'medios').glob('*.svg'): self.assertIn('<title>', svg.read_text(encoding='utf-8'), svg.name)


if __name__ == '__main__':
    unittest.main()
