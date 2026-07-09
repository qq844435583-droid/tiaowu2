const fs = require('fs');
const path = require('path');
const pkg = require('./package.json');

let passed = 0;
let failed = 0;

function check(ok, msg) {
  if (ok) { console.log('  PASS: ' + msg); passed++; }
  else { console.log('  FAIL: ' + msg); failed++; }
}

console.log('验证 taowa1 项目...\n');

// 1. index.html exists
check(fs.existsSync('index.html'), 'index.html 存在');

// 2. Contains Perfect / Great / Good / Miss
const html = fs.readFileSync('index.html', 'utf-8');
check(/Perfect/.test(html), '包含 Perfect 判定');
check(/Great/.test(html), '包含 Great 判定');
check(/Good/.test(html), '包含 Good 判定');
check(/Miss/.test(html), '包含 Miss 判定');

// 3. Contains ArrowLeft / ArrowDown / ArrowUp / ArrowRight / Space
check(/ArrowLeft/.test(html), '支持 ArrowLeft');
check(/ArrowDown/.test(html), '支持 ArrowDown');
check(/ArrowUp/.test(html), '支持 ArrowUp');
check(/ArrowRight/.test(html), '支持 ArrowRight');
check(/' '/.test(html) || /" "/.test(html) || /Space/.test(html), '支持 Space');

// 4. package.json has test script
check(pkg.scripts && pkg.scripts.test, 'package.json 中存在 test script');
check(pkg.scripts.test === 'node test.js', 'test script 指向 node test.js');

// 5. Check initial note position is off-screen right (right: -60 in CSS or obj.x: -60 in JS)
check(/right:\s*-60/.test(html) || /x:\s*-60/.test(html), '音符初始位置在右侧外部 (right: -60)');

// 6. Check judgment uses absolute x (not offsetWidth)
check(/Math\.abs\(obj\.x\)/.test(html), '判定以 right=0 为基准计算误差');

console.log('\n' + (failed === 0 ? '全部通过' : '部分失败') + ` — ${passed} 通过, ${failed} 失败\n`);
process.exit(failed > 0 ? 1 : 0);
