"""Validate deploy-critical references in the standalone static portfolio."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re

ROOT = Path(__file__).resolve().parents[1] / 'flow-portfolio'

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.references, self.project_keys = [], [], []
        self.h1_count = 0
        self.has_viewport = False
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        if 'data-project' in attrs:
            self.project_keys.append(attrs['data-project'])
        self.h1_count += tag == 'h1'
        self.has_viewport |= tag == 'meta' and attrs.get('name') == 'viewport'
        for attr in ('href', 'src'):
            if attrs.get(attr):
                self.references.append(attrs[attr])

page = Page()
page.feed((ROOT / 'index.html').read_text())
errors = []
if len(page.ids) != len(set(page.ids)):
    errors.append('Duplicate HTML IDs')
if page.h1_count != 1:
    errors.append('Expected exactly one main heading')
if not page.has_viewport:
    errors.append('Missing responsive viewport metadata')
for reference in page.references:
    parsed = urlsplit(reference)
    if parsed.scheme or parsed.netloc:
        continue
    if not parsed.path:
        if parsed.fragment and parsed.fragment not in page.ids:
            errors.append(f'Missing section: {reference}')
        continue
    target = (ROOT / unquote(parsed.path)).resolve()
    if not target.is_relative_to(ROOT.resolve()) or not target.is_file():
        errors.append(f'Missing or out-of-root asset: {reference}')
for reference in re.findall(r'url\(["\']?([^\)"\']+)', (ROOT / 'styles.css').read_text()):
    if not urlsplit(reference).scheme and not (ROOT / reference).is_file():
        errors.append(f'Missing CSS asset: {reference}')
if not (ROOT / 'assets/Ammar-Ahmad-Resume.pdf').read_bytes().startswith(b'%PDF-'):
    errors.append('Résumé is not a PDF')
if not (ROOT / 'assets/OFL.txt').is_file():
    errors.append('Missing bundled font license')
if errors:
    raise SystemExit('\n'.join(errors))
print('Flow checks passed: headings, unique IDs, anchors, local assets, fonts, and résumé.')
