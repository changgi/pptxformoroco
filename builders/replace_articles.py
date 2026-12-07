"""HTML 안의 ARTICLES 배열을 새 verbatim 32개 배열로 교체"""

html_path = '/home/claude/morocco/compagnon_package/Loi_69-99_Compagnon.html'
new_articles_path = '/tmp/articles_final.js'

with open(html_path, 'r', encoding='utf-8') as f:
    html = f.read()

with open(new_articles_path, 'r', encoding='utf-8') as f:
    new_articles_block = f.read().strip()

# 기존 ARTICLES 블록 찾기
start_marker = "const ARTICLES = ["
end_marker = "];"

start = html.find(start_marker)
if start == -1:
    raise Exception("ARTICLES start not found")

# end_marker는 ARTICLES 끝의 ]; — 가장 가까운 \n];\n 찾기
search_from = start + len(start_marker)
end = html.find("\n];\n", search_from)
if end == -1:
    raise Exception("ARTICLES end not found")
end += len("\n];")  # ];까지 포함

old_block = html[start:end]
print(f"Old ARTICLES block: {len(old_block)} chars (line ~{html[:start].count(chr(10))+1})")

# 새 블록으로 교체
new_html = html[:start] + new_articles_block + html[end:]

with open(html_path, 'w', encoding='utf-8') as f:
    f.write(new_html)

print(f"New ARTICLES block: {len(new_articles_block)} chars")
print(f"HTML size: {len(html)} -> {len(new_html)} chars")
print(f"Articles count: {new_articles_block.count('num')} (rough)")
