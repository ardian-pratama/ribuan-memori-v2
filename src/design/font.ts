import { continueRender, delayRender } from 'remotion';

const h = delayRender('font');
const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Fraunces:wght@600&display=swap';
link.onload = () => {
  Promise.all([document.fonts.load('600 100px Fraunces'), document.fonts.load('700 68px Caveat')])
    .finally(() => continueRender(h));
};
link.onerror = () => continueRender(h);
document.head.appendChild(link);
