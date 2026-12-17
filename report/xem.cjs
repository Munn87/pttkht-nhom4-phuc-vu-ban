// Chạy từ thư mục bất kỳ. Chỉ biên dịch phần đã chọn, không ghi vào main.pdf.
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
process.chdir(__dirname);

const read = file => fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
const main = read('main.tex');
const parts = new Map();
let appendix = false, index = 0;
for (const line of main.split(/\r?\n/)) {
  if (line.startsWith('\\appendix')) appendix = true;
  const match = line.match(/^\\input\{chapters\/([^}]+)\}/);
  if (!match) continue;
  const file = match[1];
  const prefix = file.split('_')[0];
  const id = prefix === 'pl' && appendix ? String.fromCharCode(65 + index++)
    : prefix === '00b' ? '0B' : String(Number(prefix));
  parts.set(id, file);
}
const id = (process.argv[2] || '').toUpperCase();
const file = parts.get(id);
if (!file) {
  console.log('Dùng: node xem.cjs <mã>   Ví dụ: node xem.cjs 3');
  for (const [key, name] of parts) console.log(key.padEnd(4), name + '.tex');
  process.exit(id ? 1 : 0);
}

const dir = 'build/' + id;
fs.mkdirSync(dir, { recursive: true });
const job = dir + '/xem';
const setup = /^[A-E]$/.test(id)
  ? '\\appendix\\setcounter{chapter}{' + (id.charCodeAt(0) - 65) + '}'
  : /^[1-6]$/.test(id) ? '\\setcounter{chapter}{' + (Number(id) - 1) + '}' : '';
const source = main.split('\\begin{document}')[0];
fs.writeFileSync(job + '.tex', '\\PassOptionsToPackage{draft}{hyperref}\n' + source +
  '\\begin{document}\n' + setup + '\n\\input{chapters/' + file + '}\n\\end{document}\n');

const miktex = path.join(process.env.LOCALAPPDATA || '', 'Programs/MiKTeX/miktex/bin/x64/xelatex.exe');
const exe = process.platform === 'win32' && fs.existsSync(miktex) ? miktex : 'xelatex';
// Mượn nhãn của phần khác từ bản đầy đủ. Nhãn vừa tạo tại chỗ được ưu tiên.
const marker = '% preview-external';
const localAux = () => read(job + '.aux').split(marker)[0];
const labels = read('main.aux').split(/\r?\n/).filter(l => /^\\(newlabel|bibcite)\{/.test(l));
for (let pass = 1; pass <= 3; pass++) {
  const before = localAux();
  const external = labels.filter(l => !before.includes(l.slice(0, l.indexOf('}') + 1)));
  fs.writeFileSync(job + '.aux', before + marker + '\n' + external.join('\n') + '\n');
  console.log('Biên dịch', file, '· lượt', pass);
  const result = spawnSync(exe, ['-no-pdf', '-interaction=nonstopmode', '-halt-on-error',
    '-file-line-error', '-output-directory=' + dir, job + '.tex'], { encoding: 'utf8' });
  if (result.error || result.status !== 0) {
    console.error(result.error || result.stdout.slice(-1600), result.stderr || '');
    process.exit(1);
  }
  if (before === localAux()) break;
}
// Chỉ nhúng ảnh một lần sau khi số hình, bảng và tham chiếu đã ổn định.
const converter = exe === miktex ? path.join(path.dirname(exe), 'xdvipdfmx.exe') : 'xdvipdfmx';
const pdf = spawnSync(converter, ['-q', '-o', job + '.pdf', job + '.xdv'], { stdio: 'inherit' });
if (pdf.error || pdf.status !== 0) {
  console.error(pdf.error || 'Không thể xuất PDF. Kiểm tra quyền ghi hoặc đóng bản xem đang mở.');
  process.exit(1);
}
if (/undefined references|undefined citations|Rerun to get/i.test(read(job + '.log')))
  console.warn('Còn tham chiếu chưa cập nhật. Biên dịch main.tex để cập nhật nhãn liên chương.');
console.log(path.resolve(job + '.pdf'));
