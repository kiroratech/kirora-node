import { describe, it, expect } from 'vitest';
import { client, json, sent } from '../../test/helpers.js';

describe('smsSenders', () => {
  it('lists and gets senders and sender groups', async () => {
    const { kirora, calls } = client([
      json({ data: [{ id: 's1' }] }),
      json({ data: { id: 's1' } }),
      json({ data: [{ id: 'g1' }] }),
      json({ data: { id: 'g1' } }),
    ]);

    await kirora.smsSenders.list({ hidden: true });
    await kirora.smsSenders.get('s1');
    await kirora.smsSenders.listGroups();
    await kirora.smsSenders.getGroup('g1');

    expect(calls.map(sent)).toMatchObject([
      { method: 'GET', path: '/v1/sms-senders?hidden=true' },
      { method: 'GET', path: '/v1/sms-senders/s1' },
      { method: 'GET', path: '/v1/sms-sender-groups' },
      { method: 'GET', path: '/v1/sms-sender-groups/g1' },
    ]);
  });
});
