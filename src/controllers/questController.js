const { readQuests, writeQuests } = require('../helpers/storage');

// Zorluğa göre kazanılan XP
const XP_BY_PRIORITY = { low: 10, medium: 25, high: 50 };

function findIndex(quests, idParam) {
  return quests.findIndex((q) => q.id === Number(idParam));
}

// GET /quests?status=&priority=&assignee=&keyword=&sort=&page=&limit=
function listQuests(req, res) {
  let quests = readQuests();
  const { status, priority, assignee, keyword, sort } = req.query;

  if (status) quests = quests.filter((q) => q.status === status);
  if (priority) quests = quests.filter((q) => q.priority === priority);
  if (assignee) quests = quests.filter((q) => q.assignee.toLowerCase() === assignee.toLowerCase());
  if (keyword) {
    const k = keyword.toLowerCase();
    quests = quests.filter((q) => q.title.toLowerCase().includes(k) || q.description.toLowerCase().includes(k));
  }
  if (sort === 'xp') quests.sort((a, b) => b.xp - a.xp);
  else if (sort === 'createdAt') quests.sort((a, b) => a.createdAt.localeCompare(b.createdAt));

  const total = quests.length;
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
  const data = quests.slice((page - 1) * limit, page * limit);

  res.status(200).json({ success: true, total, page, limit, data });
}

// GET /quests/:id
function getQuest(req, res) {
  const quest = readQuests().find((q) => q.id === Number(req.params.id));
  if (!quest) return res.status(404).json({ success: false, message: 'Quest bulunamadı' });
  res.status(200).json({ success: true, data: quest });
}

// POST /quests
function createQuest(req, res) {
  const quests = readQuests();
  const { title, description = '', priority, assignee } = req.body;
  const now = new Date().toISOString();

  const quest = {
    id: quests.length ? Math.max(...quests.map((q) => q.id)) + 1 : 1,
    title: title.trim(),
    description: description.trim(),
    priority,
    assignee: assignee.trim(),
    status: 'todo',
    xp: XP_BY_PRIORITY[priority],
    createdAt: now,
    updatedAt: now,
  };

  quests.push(quest);
  writeQuests(quests);
  res.status(201).json({ success: true, message: 'Yeni quest panoya asıldı', data: quest });
}

// PUT /quests/:id
function updateQuest(req, res) {
  const quests = readQuests();
  const index = findIndex(quests, req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Quest bulunamadı' });

  const { title, description, priority, assignee, status } = req.body;
  const quest = quests[index];

  if (title !== undefined) quest.title = title.trim();
  if (description !== undefined) quest.description = description.trim();
  if (assignee !== undefined) quest.assignee = assignee.trim();
  if (priority !== undefined) {
    quest.priority = priority;
    quest.xp = XP_BY_PRIORITY[priority];
  }
  if (status !== undefined) quest.status = status;
  quest.updatedAt = new Date().toISOString();

  writeQuests(quests);
  res.status(200).json({ success: true, message: 'Quest güncellendi', data: quest });
}

// DELETE /quests/:id
function deleteQuest(req, res) {
  const quests = readQuests();
  const index = findIndex(quests, req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Quest bulunamadı' });

  const [removed] = quests.splice(index, 1);
  writeQuests(quests);
  res.status(200).json({ success: true, message: 'Quest panodan indirildi', data: removed });
}

module.exports = { listQuests, getQuest, createQuest, updateQuest, deleteQuest };
