from pathlib import Path
css_path = Path(r'c:\xampp\htdocs\OTCWebsite\css\style.css')
css = css_path.read_text(encoding='utf-8')
print('length', len(css))
print('comments', css.count('/*'), css.count('*/'))
print('open braces', css.count('{'))
print('close braces', css.count('}'))
stack = []
pairs = {'{': '}', '(': ')', '[': ']'}
for i, ch in enumerate(css):
    if ch in '{([':
        stack.append((ch, i))
    elif ch in '})]':
        if not stack:
            print('unexpected closing', ch, 'at', i)
            break
        op, pos = stack.pop()
        if pairs.get(op) != ch:
            print('mismatch', op, 'at', pos, 'with', ch, 'at', i)
            break
else:
    if stack:
        print('unclosed items', stack[-5:])
    else:
        print('balanced ok')
