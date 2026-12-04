const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/eventsphere').then(async () => {
  const result = await mongoose.connection.db.collection('events').deleteMany({
    slug: { $nin: ['techexpo-global-2026', 'global-health-summit-2026'] }
  });
  console.log('Deleted:', result.deletedCount);
  await mongoose.disconnect();
});
