document.querySelectorAll('[data-event]').forEach((element) => {
  element.textContent = EVENT[element.dataset.event] || '';
});

const schedule = document.querySelector('#schedule');
EVENT.workshops.forEach((session) => {
  const row = document.createElement('article');
  row.className = 'session';
  const time = document.createElement('div');
  time.className = 'session-time';
  time.textContent = session.time;
  const content = document.createElement('div');
  const tag = document.createElement('span');
  tag.className = 'session-tag';
  tag.textContent = session.tag;
  const title = document.createElement('h3');
  title.textContent = session.title;
  const description = document.createElement('p');
  description.textContent = session.description;
  content.append(tag, title, description);
  const icon = document.createElement('span');
  icon.className = 'session-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = '✳';
  row.append(time, content, icon);
  schedule.append(row);
});

