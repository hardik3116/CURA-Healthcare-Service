export const logger = {
  step: (action, details) => {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`\n────────────────────────────────────────────────────────────`);
    console.log(`🚀 STEP : ${action}`);
    console.log(`📝 INFO : ${details}`);
    console.log(`⏰ TIME : ${timestamp}`);
    console.log(`────────────────────────────────────────────────────────────\n`);
  },
  info: (msg) => console.log(`  🔹 [INFO] ${msg}`),
  error: (msg) => console.log(`  ❌ [ERROR] ${msg}`),
  warn: (msg) => console.log(`  ⚠️ [WARN] ${msg}`)
};

export default logger;
