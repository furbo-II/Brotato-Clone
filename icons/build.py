import pathlib
d=pathlib.Path(__file__).parent
src=(d/'vorschau-src.html').read_text(); js=(d/'blob-icons.js').read_text()
(d/'icons-vorschau.html').write_text(src.replace('/*ICONS*/',js))
