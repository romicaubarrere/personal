import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { feedbackEndpoint } from '../src/data/feedback-config.mjs';

test('WEB-083 rejects arbitrary URLs and disables unconfigured feedback', () => {
  for (const input of [undefined, '', 'https://example.com/f/test', 'http://formspree.io/f/test', 'https://formspree.io/f/test?email=x', 'https://formspree.io/f/test#x', 'https://formspree.io.evil/f/test']) assert.equal(feedbackEndpoint(input), null);
  assert.equal(feedbackEndpoint(' https://formspree.io/f/abc123 '), 'https://formspree.io/f/abc123');
});
test('WEB-083 renders no live form without a configured endpoint', async () => {
  for (const page of ['index.html','en.html','pt.html']) {
    const html = await readFile(new URL('../dist/' + page, import.meta.url), 'utf8');
    const endpoint = feedbackEndpoint(process.env.PUBLIC_FEEDBACK_FORM_ENDPOINT);
    if (!endpoint) assert.doesNotMatch(html, /id="feedback-form"/);
    else {
      assert.ok(html.includes('action="' + endpoint + '"'));
      assert.match(html, /id="feedback-message"/);
      assert.match(html, /role="status"/);
    }
  }
});
