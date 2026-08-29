import glob

for ext in ['src/**/*.jsx', 'src/**/*.js', 'src/**/*.html']:
    for f in glob.glob(ext, recursive=True):
        with open(f, 'r', encoding='utf-8') as fp:
            content = fp.read()
        if r'\"' in content:
            cleaned = content.replace(r'\"', '"')
            with open(f, 'w', encoding='utf-8') as fp:
                fp.write(cleaned)
            print('Cleaned quotes in:', f)
print('Done cleaning quotes.')
