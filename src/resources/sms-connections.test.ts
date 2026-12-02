import { describe, it, expect } from 'vitest';
import { client, json, sent } from '../../test/helpers.js';

describe('smsConnections', () => {
  it('lists and gets connections', async () => {
    const { kirora, calls } = client([
      json({ data: [{ id: 'c1' }] }),
      json({ data: { id: 'c1' } }),
    ]);

    await expect(kirora.smsConnections.list()).resolves.toMatchObject([{ id: 'c1' }]);
    await expect(kirora.smsConnections.get('c1')).resolves.toMatchObject({ id: 'c1' });

    expect(calls.map(sent)).toMatchObject([
      { method: 'GET', path: '/v1/sms-connections' },
      { method: 'GET', path: '/v1/sms-connections/c1' },
    ]);
  });
});
