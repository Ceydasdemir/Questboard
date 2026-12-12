const express = require('express');
const logger = require('./middleware/logger');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const questRoutes = require('./routes/questRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.json({
    name: 'Quest Board API',
    message: 'Kahramanlar için görev panosu. Endpointler: /quests, /reports/summary',
  });
});

app.use('/quests', questRoutes);
app.use('/reports', reportRoutes);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Quest Board ${PORT} portunda çalışıyor: http://localhost:${PORT}`);
});
