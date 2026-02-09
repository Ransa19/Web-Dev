const date = new Date(2012, 1, 20, 3, 12);
alert(date);


function getWeekDay(date) {
  const days = ['ВС', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ'];

  return days[date.getDay()];
}


function getLocalDay(date) {
  let day = date.getDay();

  if (day === 0) {
    day = 7;
  }

  return day;
}


function getDateAgo(date, days) {
  const dateCopy = new Date(date);

  dateCopy.setDate(date.getDate() - days);
  return dateCopy.getDate();
}


function getLastDayOfMonth(year, month) {
  const date = new Date(year, month + 1, 0);
  return date.getDate();
}


function getSecondsToday() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = now - today;

  return Math.round(diff / 1000);
}


function getSecondsToTomorrow() {
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const diff = tomorrow - now;

  return Math.round(diff / 1000);
}


function formatDate(date) {
  const diff = new Date() - date;

  if (diff < 1000) {
    return 'прямо сейчас';
  }

  const sec = Math.floor(diff / 1000);
  if (sec < 60) {
    return `${sec} сек. назад`;
  }

  const min = Math.floor(diff / 60000);
  if (min < 60) {
    return `${min} мин. назад`;
  }

  const d = date;
  let dArr = [
    `0${d.getDate()}`,
    `0${d.getMonth() + 1}`,
    `${d.getFullYear()}`,
    `0${d.getHours()}`,
    `0${d.getMinutes()}`,
  ].map((component) => component.slice(-2));

  return `${dArr.slice(0, 3).join('.')} ${dArr.slice(3).join(':')}`;
}