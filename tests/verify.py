import zipfile,io,hashlib,xml.etree.ElementTree as ET
from pathlib import Path
p=Path('.git/qa')
import os
orig=Path(os.environ['A5_PATH'])
assert hashlib.sha256(orig.read_bytes()).hexdigest()=='d5176509396b1e48a68db0e610f7c02895b3ed870a6d74d4b83ed4dd34f3ec19'
for name in ['three','orig']:
 z=zipfile.ZipFile(p/(name+'.zip'));assert len(z.namelist())==3
 for n,f in enumerate(z.namelist(),5):
  original=n==5 and name=='orig'
  src=zipfile.ZipFile(orig if original else p/('public-A'+str(n)+('-study' if n==5 else '-blank')+'.docx'))
  out=zipfile.ZipFile(io.BytesIO(z.read(f)))
  assert out.read('word/document.xml')==zipfile.ZipFile(p/('original5.docx' if original else 'test%d.docx'%n)).read('word/document.xml')
  for k in src.namelist():
   if k!='word/document.xml':assert src.read(k)==out.read(k)
  a,b=[ET.fromstring(i.read('word/document.xml')) for i in (src,out)]
  assert [i.tag for i in a.iter()]==[i.tag for i in b.iter()]
  t=''.join(b.itertext());print(f,t.count('010000N0040000E'),t.count('0100N00400E'),len(b.findall('.//{*}tbl')))
  assert '010000N0040000E' in t and 'Лист' in t
  if n==7:assert 'DOF/270210' in t and t.count('0100N00400E')==2
  if n==7:
   assert t.count('<<=')==8 and 'C/ Командир' in t and ' ) <<=' in t.split('C/ Командир')[-1]
  assert not any('AERO' in item for item in b.itertext())
