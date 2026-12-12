const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'quests.json');
const BAK_FILE = DATA_FILE + '.bak';
const TMP_FILE = DATA_FILE + '.tmp';

function parseFile(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

// Dosya yoksa boş liste döner. Bozuksa yedekten okumayı dener.
function readQuests() {
  if (!fs.existsSync(DATA_FILE)) return [];
  try {
    return parseFile(DATA_FILE);
  } catch (err) {
    console.error('quests.json okunamadı, yedek deneniyor:', err.message);
    if (fs.existsSync(BAK_FILE)) return parseFile(BAK_FILE);
    throw err;
  }
}

// Güvenli yazma: yedek al, geçici dosyaya yaz, sonra asıl dosyanın yerine koy.
// Yazma sırasında sunucu çökse bile quests.json yarım kalmaz.
function writeQuests(quests) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  if (fs.existsSync(DATA_FILE)) fs.copyFileSync(DATA_FILE, BAK_FILE);
  fs.writeFileSync(TMP_FILE, JSON.stringify(quests, null, 2));
  fs.renameSync(TMP_FILE, DATA_FILE);
}

module.exports = { readQuests, writeQuests };
