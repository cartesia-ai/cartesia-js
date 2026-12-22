import Cartesia from '@cartesia/cartesia-js';
import { WebSocketError } from '@cartesia/cartesia-js/resources/tts/internal-base';

jest.mock('ws', () => ({
  WebSocket: class {
    readyState = 1; // OPEN

    addEventListener(type: string, listener: () => void) {
      if (type === 'open') queueMicrotask(listener);
    }

    removeEventListener() {}

    send() {
      throw new Error('mock send failure');
    }
  },
}));

async function createContext() {
  const client = new Cartesia({ apiKey: 'test' });
  const ws = await client.tts.websocket();
  const ctx = ws.context({
    model_id: 'sonic-latest',
    voice: 'test-voice',
    output_format: { container: 'raw', encoding: 'pcm_s16le', sample_rate: 24000 },
  });
  return { ws, ctx };
}

test('ctx.push() rejects and emits a WebSocketError when a listener is registered', async () => {
  const { ws, ctx } = await createContext();
  const onError = jest.fn();
  ws.on('error', onError);

  await expect(ctx.push({ transcript: 'hello' })).rejects.toThrow('mock send failure');
  expect(onError).toHaveBeenCalledTimes(1);
  expect(onError.mock.calls[0]![0]).toBeInstanceOf(WebSocketError);
  expect(onError.mock.calls[0]![0]).toMatchObject({
    message: 'could not send data',
    cause: expect.objectContaining({ message: 'mock send failure' }),
  });
});

test('ctx.push() rejects without an unhandled rejection when no error listener is registered', async () => {
  const { ctx } = await createContext();

  await expect(ctx.push({ transcript: 'hello' })).rejects.toThrow('mock send failure');
  // Give Node a turn to report any detached rejection to Jest.
  await new Promise<void>((resolve) => setImmediate(resolve));
});
