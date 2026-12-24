import { answer } from './answers.js';
import './chat.css';

const byId = id => document.getElementById(id);
const guide = byId('guide');
const launcher = byId('ask');
const conversation = byId('conversation');
const input = byId('question');
const suggestions = byId('suggestions');
let previous = '';
const initial = ['What has he built?', 'What roles is he looking for?', 'Show me his CV'];
const followUps = {
  projects: ['PhishGuard results', 'NexaCloud', 'Web Document Tools', 'Other projects', 'University projects'],
  more: ['DocPrivacy', 'Hey Marta', 'Maze Escape', 'GeneriQ'],
  documents: ['Does it upload files?', 'Other projects'],
  marta: ['How do voice commands work?', 'Other projects'],
  university: ['Dissertation', 'Leadership', 'Practical labs'],
  labs: ['Network design', 'Payment database', 'Web application security'],
  risk: ['Cloud security', 'Other projects'],
  phishing: ['How accurate is it?', 'Other projects'],
  mysql: ['How will he test it?', 'Technical skills'],
  work: ['Co-op Food', 'Awards', 'Leadership'],
  education: ['Year 2 grades', 'Certifications', 'Projects'],
  fallback: ['Who is Uttam?', 'Work experience', 'Contact Uttam']
};

function showPrompts(questions) {
  suggestions.replaceChildren(...questions.map(question => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = question;
    button.addEventListener('click', () => ask(question));
    return button;
  }));
}

function bubble(text, user = false) {
  const message = document.createElement('div');
  message.className = user ? 'bubble visitor' : 'bubble';
  message.textContent = text;
  return message;
}

function ask(question) {
  if (!question.trim()) return;
  const { topic, text, links } = answer(question, previous);
  previous = topic;
  const reply = bubble(text);
  const actions = document.createElement('div');
  for (const [label, href] of links) {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = label;
    if (href.endsWith('.pdf')) link.download = '';
    if (href.startsWith('https://')) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    if (href.startsWith('#')) link.addEventListener('click', event => {
      guide.close();
      const target = document.getElementById(href.slice(1));
      const button = target?.querySelector('button[aria-haspopup="dialog"]');
      if (button) {
        event.preventDefault();
        target.scrollIntoView({block:'center', behavior:'instant'});
        button.focus({preventScroll:true});
        button.click();
      }
    });
    actions.append(link);
  }
  reply.append(actions);
  conversation.append(bubble(question.trim(), true), reply);
  while (conversation.childElementCount > 40) conversation.firstElementChild.remove();
  showPrompts(followUps[topic] || ['Projects', 'Work experience', 'Contact Uttam'].filter(
    prompt => answer(prompt).topic !== topic
  ));
  input.value = '';
  input.focus({preventScroll:true});
  reply.scrollIntoView({block:'start', behavior:'instant'});
}

byId('ask-form').addEventListener('submit', event => {
  event.preventDefault();
  ask(input.value);
});
launcher.hidden = false;
launcher.addEventListener('click', () => {
  guide.showModal();
  if (matchMedia('(pointer:fine)').matches) input.focus();
});
byId('close-guide').addEventListener('click', () => guide.close());
byId('clear-chat').addEventListener('click', () => {
  conversation.replaceChildren();
  previous = '';
  input.value = '';
  showPrompts(initial);
  input.focus();
});
guide.addEventListener('click', event => {
  if (event.target !== guide) return;
  const rect = guide.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) guide.close();
});
showPrompts(initial);
if (location.hash === '#ask') launcher.click();
