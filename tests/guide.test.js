import { test } from 'node:test';
import assert from 'node:assert/strict';
import { answer } from '../src/answers.js';

const cases = [
  ['Tell me about Uttam Yadav', 'intro'],
  ['What has he built?', 'projects'],
  ['What roles is he looking for?', 'goals'],
  ['When will Uttam graduate?', 'education'],
  ['What was his Year 1 average?', 'grades'],
  ['What programming languages does he know?', 'skills'],
  ['What languages does he speak?', 'languages'],
  ['Tell me about his project management experience with Generic Medicine Nepal', 'leadership'],
  ['What is GeneriQ?', 'generiq'],
  ['What did he win at UEL?', 'awards'],
  ['Is he ISC2 certified?', 'learning'],
  ['What does he do at Co-op?', 'coop'],
  ['How can I contact him?', 'contact'],
  ['Show me his CV', 'cv'],
  ['How accurate is the phishing detector?', 'results'],
  ['What was his dissertation evaluation?', 'evaluation'],
  ['What is his salary?', 'fallback'],
  ['Who is his favourite actor?', 'fallback'],
  ['Where does he work?', 'work'],
  ['What cloud security experience does he have?', 'cloud'],
  ['NexaCloud project', 'risk'],
  ['Explain his Windows Server lab', 'windows'],
  ['Tell me about his Linux automation project', 'linux'],
  ['Can I see his GitHub?', 'github']
];
test('portfolio guide answers the main questions and declines unknown facts', () => {
  for (const [question,topic] of cases) {
    const reply = answer(question);
    assert.equal(reply.topic, topic, question);
    assert.ok(reply.text);
    for (const [,href] of reply.links) assert.match(href,/^(#|\.\/|https:\/\/|mailto:)/);
  }
});
test('follow-ups distinguish measured phishing results from planned dissertation tests', () => {
  assert.match(answer('How accurate is it?', 'phishing').text, /98\.5%/);
  assert.match(answer('How will he test it?', 'mysql').text, /planned/);
  assert.equal(answer('How accurate is it?').topic,'fallback');
});