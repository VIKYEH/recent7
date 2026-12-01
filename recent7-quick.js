// recent7-quick.js：對照用。只用一句話請 AI 寫的版本放這裡。
// 函式名稱一樣叫 recent7，輸入、輸出的格式跟 recent7.js 一樣（見 README.md）。

function recent7(records, today) {
  if (!Array.isArray(records) || typeof today !== 'string') {
    return { minutes: 0, count: 0 };
  }

  const parts = today.split('-');
  if (parts.length !== 3) {
    return { minutes: 0, count: 0 };
  }

  const todayUtc = Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(todayUtc)) {
    return { minutes: 0, count: 0 };
  }

  const startStr = new Date(todayUtc - 6 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

  let minutes = 0;
  let count = 0;

  for (const record of records) {
    if (!record || typeof record.log_date !== 'string') {
      continue;
    }
    if (record.log_date >= startStr && record.log_date <= today) {
      count += 1;
      if (typeof record.minutes === 'number' && !Number.isNaN(record.minutes)) {
        minutes += record.minutes;
      }
    }
  }

  return { minutes, count };
}
