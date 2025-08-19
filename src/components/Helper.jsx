// utils/helper.js
export const formatForecastData = (list) => {
  const dailyData = {};

  list.forEach((item) => {
    const date = item.dt_txt.split(" ")[0]; // e.g. "2025-08-19"
    if (!dailyData[date]) {
      dailyData[date] = [];
    }
    dailyData[date].push(item);
  });

  const formatted = Object.keys(dailyData).map((date) => {
    const temps = dailyData[date].map((d) => d.main.temp);
    const min = Math.min(...temps);
    const max = Math.max(...temps);
    const condition = dailyData[date][0].weather[0].main;

    return {
      date,
      min: Math.round(min),
      max: Math.round(max),
      condition,
    };
  });

  return formatted.slice(0, 5); // first 5 days
};
