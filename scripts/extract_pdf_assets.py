#!/usr/bin/env python3
import json, base64, io
from pathlib import Path

import fitz  # PyMuPDF

pdf_path = Path('public/koncept.pdf')
out_json = Path('public/pdf-data.json')

if not pdf_path.exists():
    raise SystemExit('Place source PDF at public/koncept.pdf')

doc = fitz.open(pdf_path)
text_parts = []
images = []
for page in doc:
    text_parts.append(page.get_text('text'))
    for img in page.get_images(full=True):
        xref = img[0]
        img_data = doc.extract_image(xref)
        b = img_data['image']
        ext = img_data.get('ext', 'png')
        b64 = base64.b64encode(b).decode('ascii')
        images.append(f'data:image/{ext};base64,{b64}')

payload = {'text': '\n'.join(text_parts).strip(), 'images': images}
out_json.write_text(json.dumps(payload))
print(f'Wrote {out_json} with {len(images)} images')
