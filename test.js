const fs = require('fs');
const pkg = require('./package.json');

let passed = 0;
let failed = 0;

function check(ok, msg) {
  if (ok) { console.log('  PASS: ' + msg); passed++; }
  else { console.log('  FAIL: ' + msg); failed++; }
}

console.log('验证节奏按键游戏 MVP...\n');

check(fs.existsSync('index.html'), 'index.html 存在');
check(fs.existsSync('style.css'), 'style.css 存在');
check(fs.existsSync('main.js'), 'main.js 存在');

const html = fs.readFileSync('index.html', 'utf-8');
const js = fs.readFileSync('main.js', 'utf-8');

check(/JUDGE_X\s*=/.test(js), 'main.js 中包含 JUDGE_X 常量');

const chartMatch = js.match(/CHARTS\s*=\s*\[([\s\S]*?)\];/);
check(chartMatch !== null, '存在 CHARTS 谱面数据');

const chartCount = (js.match(/\{[\s\S]*?id:\s*'/g) || []).length;
check(chartCount >= 2, '至少有两个谱面');

const audioRefs = (js.match(/audio:\s*'music\/song1\.mp3'/g) || []).length;
check(audioRefs >= 2, '两个谱面都引用 music/song1.mp3');

check(/src\s*=\s*"music\/song1\.mp3"/.test(html), 'HTML 引用 music/song1.mp3');
check(/<audio/.test(html), '存在 audio 元素');
check(/Demo Song/.test(js), '存在 Demo Song');
check(/Demo Song Hard/.test(js), '存在 Demo Song Hard');

check(/time:\s*[\d.]+/.test(js), '谱面 notes 包含 time');

const keyCounts = {};
['ArrowLeft','ArrowDown','ArrowUp','ArrowRight',' '].forEach(function(k) {
  const re = new RegExp("key: '" + k.replace(' ', ' ') + "'", 'g');
  const matches = js.match(re);
  keyCounts[k] = matches ? matches.length : 0;
});
check(keyCounts['ArrowLeft'] > 0, '谱面覆盖 ArrowLeft');
check(keyCounts['ArrowDown'] > 0, '谱面覆盖 ArrowDown');
check(keyCounts['ArrowUp'] > 0, '谱面覆盖 ArrowUp');
check(keyCounts['ArrowRight'] > 0, '谱面覆盖 ArrowRight');
check(keyCounts[' '] > 0, '谱面覆盖 Space');

const css = fs.readFileSync('style.css', 'utf-8');
check(/dancer/.test(html), 'index.html 中存在 dancer 结构');
check(/\.dancer/.test(css), 'style.css 中存在 dancer 样式');
check(/@keyframes/.test(css), 'style.css 中存在 @keyframes 动画');
check(/triggerDancerHit/.test(js), 'main.js 中存在命中联动逻辑');
check(/triggerDancerMiss/.test(js), 'main.js 中存在 Miss 联动逻辑');
check(/type:\s*'hold'/.test(js), '谱面存在 type: hold 长按音符');
check(/duration:/.test(js), 'hold note 包含 duration');
check(/(combop|hype|energetic).*dancer/.test(js) || /combo\s*>=\s*10/.test(js), 'JS 根据 combo 更新 dancer 状态');
check(/\.note-tail/.test(css), 'CSS 存在 hold note 尾部样式');
check(/hold-active/.test(css), 'CSS 存在 hold-active 激活样式');
check(/type:\s*'hold'[\s\S]*?duration:\s*1[.\d]/.test(js), 'hold note 有 duration 值');
const holdCount = (js.match(/type:\s*'hold'/g) || []).length;
check(holdCount >= 6, '总计至少 6 个 hold note（2+4）');
check(/keyup/.test(js) && /processKeyUp/.test(js), '存在 keyup 处理逻辑');
check(/activeHolds/.test(js), '存在长按状态管理');
check(/\.song-btn/.test(html) || /songSelect/.test(js), '存在曲目选择 UI');
check(/progressFill/.test(js) || /progress/.test(html), '存在歌曲进度条');

const demoBlock = js.match(/id:\s*'demo'[\s\S]*?notes\s*:\s*\[([\s\S]*?)\]/);
if (demoBlock) {
  const timeRegex = /time:\s*([\d.]+)/g;
  let match;
  const times = [];
  while ((match = timeRegex.exec(demoBlock[0])) !== null) {
    times.push(parseFloat(match[1]));
  }
  let minInterval = 999;
  for (let i = 1; i < times.length; i++) {
    const diff = times[i] - times[i-1];
    if (diff > 0.01 && diff < minInterval) {
      minInterval = diff;
    }
  }
  const hasIntro = times.some(t => t >= 1.0 && t <= 5.0);
  const hasOutro = times.some(t => t >= 31.0 && t <= 36.0);
  check(minInterval >= 0.3, 'Demo Song 无 0.3 秒密集爆发段（最小间隔 ' + minInterval.toFixed(2) + 's）');
  check(hasIntro && hasOutro, 'Demo Song 包含 intro/outro 段落结构');
}

check(/currentTime/.test(js), '使用 audio.currentTime 同步');
check(/Math\.floor\(combo\s*\/\s*10\)/.test(js), '包含 Combo 倍率逻辑');
check(/hitRate/.test(js), '包含 hitRate 命中率');
check(/computeGrade/.test(js), '包含 Grade 评级计算');
check(/Perfect/.test(js), '包含 Perfect');
check(/Great/.test(js), '包含 Great');
check(/Good/.test(js), '包含 Good');
check(/Miss/.test(js), '包含 Miss');
check(/\.filter\(/.test(js) && /lane/.test(js), '按 key 过滤 notes');
check(!/setInterval/.test(js), '不使用定时器随机生成');
check(pkg.scripts && pkg.scripts.test, 'package.json 中存在 test script');
check(pkg.scripts.test === 'node test.js', 'test script 指向 node test.js');

console.log('\n' + (failed === 0 ? '全部通过' : '部分失败') + ' \u2014 ' + passed + ' \u901a\u8fc7, ' + failed + ' \u5931\u8d25\n');
process.exit(failed > 0 ? 1 : 0);
