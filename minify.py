import re
import sys

def minify_css(css):
    # Remove comments
    css = re.sub(r'/\*[\s\S]*?\*/', '', css)
    # Collapse whitespace
    css = re.sub(r'\s+', ' ', css)
    # Remove space around symbols
    css = re.sub(r'\s*([{}:;,])\s*', r'\1', css)
    # Remove trailing semicolon before closing brace
    css = re.sub(r';}', '}', css)
    return css.strip()

def minify_js(js):
    # Remove single-line comments (naive but safe enough here: no // inside strings/urls in this file)
    lines = js.split('\n')
    out_lines = []
    in_block_comment = False
    for line in lines:
        stripped = line.strip()
        if stripped.startswith('/**') or stripped.startswith('/*'):
            in_block_comment = True
        if in_block_comment:
            if '*/' in stripped:
                in_block_comment = False
            continue
        if stripped.startswith('//'):
            continue
        out_lines.append(line)
    js = '\n'.join(out_lines)
    # Collapse blank lines
    js = re.sub(r'\n\s*\n+', '\n', js)
    # Trim leading/trailing whitespace per line
    js = '\n'.join(l.strip() for l in js.split('\n') if l.strip())
    return js

if __name__ == '__main__':
    mode, infile, outfile = sys.argv[1], sys.argv[2], sys.argv[3]
    content = open(infile, encoding='utf-8').read()
    if mode == 'css':
        result = minify_css(content)
    elif mode == 'js':
        result = minify_js(content)
    else:
        raise ValueError('mode must be css or js')
    open(outfile, 'w', encoding='utf-8').write(result)
    print(f'{infile} -> {outfile}: {len(content)} -> {len(result)} bytes')
