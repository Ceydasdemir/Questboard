const { readQuests } = require('../helpers/storage');

// Kahraman başına kazanılan XP ve genel durum özeti
function getSummary(req, res) {
  const quests = readQuests();
  const heroes = {};

  for (const q of quests) {
    if (!heroes[q.assignee]) heroes[q.assignee] = { xp: 0, completed: 0, open: 0 };
    if (q.status === 'completed') {
      heroes[q.assignee].xp += q.xp;
      heroes[q.assignee].completed += 1;
    } else {
      heroes[q.assignee].open += 1;
    }
  }

  const leaderboard = Object.entries(heroes)
    .map(([name, stats]) => ({ name, level: Math.floor(stats.xp / 100) + 1, ...stats }))
    .sort((a, b) => b.xp - a.xp);

  res.status(200).json({
    success: true,
    data: {
      total: quests.length,
      todo: quests.filter((q) => q.status === 'todo').length,
      inProgress: quests.filter((q) => q.status === 'in_progress').length,
      completed: quests.filter((q) => q.status === 'completed').length,
      leaderboard,
    },
  });
}

module.exports = { getSummary };
