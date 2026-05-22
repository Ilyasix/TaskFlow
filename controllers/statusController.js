async function getStatus(req, res) {
  const memoryUsage = process.memoryUsage();
  const cpuUsage = process.cpuUsage();

  res.json({
    app: "TaskFlow",
    uptime: Number(process.uptime().toFixed(2)),
    memoryUsage: {
      rss: memoryUsage.rss,
      heapTotal: memoryUsage.heapTotal,
      heapUsed: memoryUsage.heapUsed
    },
    cpuUsage: {
      user: cpuUsage.user,
      system: cpuUsage.system
    },
    timestamp: new Date().toISOString()
  });
}

module.exports = {
  getStatus
};
