/* =====================================================================
 * blog-data.js 를 "가벼운 목록 파일 + 글별 본문 파일"로 나누는 배포용 도구
 * ---------------------------------------------------------------------
 * 사용:  node tools/split-blog-data.js <출력폴더>
 *   입력  blog-data.js           (tools/sync-blog.js 가 만든 전체 파일 — 저장소에는 이 파일을 그대로 둡니다)
 *   출력  <출력폴더>/blog-data.js          목록용(글 제목·날짜·요약·대표이미지·검색용 본문 글자). 이름이 같아 index.html 은 그대로 씁니다
 *         <출력폴더>/blog-bodies/<글번호>.json   글 본문(blocks)
 * 배포 워크플로(.github/workflows/sync-and-deploy.yml)가 배포 직전에만 실행하므로
 * 저장소의 blog-data.js 와 개발 화면(전체 파일 그대로 읽음)에는 영향이 없습니다.
 * 위탁안내 글(KEEP_INLINE_CATS)은 첫 화면에서 바로 쓰므로 본문을 목록 파일 안에 남깁니다.
 * ===================================================================== */
const KEEP_INLINE_CATS = ['위탁절차'];

// 목록 화면 검색에 쓰는 본문 글자 (index.html 의 postSearchText 와 같은 규칙: 문단 글자 + text 블록)
function bodyText(blocks) {
    return (blocks || []).map(b => b.t === 'paragraphs'
        ? (b.paras || []).map(x => x.text || '').join(' ')
        : (b.t === 'text' && typeof b.v === 'string' ? b.v : '')).join(' ').replace(/\s+/g, ' ').trim();
}

// text: blog-data.js 전체 내용 → { indexText, bodies: { 글번호: JSON 문자열 }, stats }
function splitBlogData(text) {
    const m = text.match(/^([\s\S]*?)const BLOG_DATA = ([\s\S]*?);\s*$/);
    if (!m) throw new Error('blog-data.js 형식을 알아보지 못했습니다.');
    const header = m[1];
    const data = JSON.parse(m[2]);
    if (!data || !Array.isArray(data.posts)) throw new Error('blog-data.js 에 posts 가 없습니다.');
    const bodies = {};
    const posts = data.posts.map(p => {
        const { blocks, ...rest } = p;
        const id = String(p.id);
        if (!/^[0-9A-Za-z_-]+$/.test(id)) throw new Error('글 번호 형식이 이상합니다: ' + id);
        if (!blocks) return rest;
        if (KEEP_INLINE_CATS.includes(p.cat)) return { ...rest, blocks };
        bodies[id] = JSON.stringify({ blocks });
        return { ...rest, q: bodyText(blocks) };
    });
    const out = { ...data, posts, split: true };
    const indexText = header + 'const BLOG_DATA = ' + JSON.stringify(out) + ';\n';
    return { indexText, bodies, stats: { posts: posts.length, bodies: Object.keys(bodies).length, indexBytes: indexText.length } };
}

if (typeof module !== 'undefined') module.exports = { splitBlogData, bodyText };

if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
    const fs = require('fs');
    const path = require('path');
    const outDir = process.argv[2];
    if (!outDir) { console.error('사용법: node tools/split-blog-data.js <출력폴더>'); process.exit(1); }
    const src = path.join(__dirname, '..', 'blog-data.js');
    const { indexText, bodies, stats } = splitBlogData(fs.readFileSync(src, 'utf8'));
    fs.mkdirSync(path.join(outDir, 'blog-bodies'), { recursive: true });
    fs.writeFileSync(path.join(outDir, 'blog-data.js'), indexText, 'utf8');
    for (const [id, json] of Object.entries(bodies)) fs.writeFileSync(path.join(outDir, 'blog-bodies', id + '.json'), json, 'utf8');
    console.log(`분할 완료: 글 ${stats.posts}개, 본문 파일 ${stats.bodies}개, 목록 파일 ${Math.round(stats.indexBytes / 1024)}KB`);
}
