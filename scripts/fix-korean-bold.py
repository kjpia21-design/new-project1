# 한국어 본문에서 굵은 글씨(**…**)가 조사 앞 문장부호 때문에 깨지는 곳을 <strong>…</strong>으로 바꾼다.
# 사용: python3 scripts/fix-korean-bold.py src/content/docs/ko/<path>.mdx ...  (코드 블록·인라인 코드·frontmatter는 건드리지 않음)
import re,sys,unicodedata
def punct(c): return unicodedata.category(c)[0] in 'PS'
def hangul(c): return '가'<=c<='힣' or 'ㄱ'<=c<='ㆎ'
pair=re.compile(r'\*\*(?!\s)(.+?)(?<!\s)\*\*')
def fixline(line):
    # protect inline code
    codes=[]
    def keep(m): codes.append(m.group(0)); return f'\x00{len(codes)-1}\x00'
    tmp=re.sub(r'`[^`]*`',keep,line)
    def rep(m):
        s,e=m.start(),m.end(); inner=m.group(1)
        before=tmp[s-1] if s>0 else ' '; after=tmp[e] if e<len(tmp) else ' '
        # resolve placeholders for edge chars
        last=inner[-1]; first=inner[0]
        if last=='\x00': last='`'
        if first=='\x00': first='`'
        bad=(punct(last) and hangul(after)) or (punct(first) and hangul(before))
        return f'<strong>{inner}</strong>' if bad else m.group(0)
    out=pair.sub(rep,tmp)
    return re.sub(r'\x00(\d+)\x00',lambda m:codes[int(m.group(1))],out)
for p in sys.argv[1:]:
    lines=open(p).read().split('\n'); infence=False; fm=0; n=0
    for i,l in enumerate(lines):
        if i==0 and l=='---': fm=1; continue
        if fm==1:
            if l=='---': fm=2
            continue
        if l.lstrip().startswith('```'): infence=not infence; continue
        if infence: continue
        nl=fixline(l)
        if nl!=l: lines[i]=nl; n+=1
    if n: open(p,'w').write('\n'.join(lines)); print(p,n)
