import { HttpRequest, InvocationContext } from '@azure/functions';
import { health } from './health';

describe('health function', () => {
  it('returns 200 with a healthy status', async () => {
    const request = new HttpRequest({
      method: 'GET',
      url: 'http://localhost/api/health',
    });
    const response = await health(request, new InvocationContext());

    expect(response.status).toBe(200);
    expect(response.jsonBody).toMatchObject({
      status: 'healthy',
      service: 'task-manager-functions',
    });
  });
});
