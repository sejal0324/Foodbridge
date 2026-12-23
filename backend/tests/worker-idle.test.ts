import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { JobWorker } from '../src/jobs/worker.js';

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

it('stops querying the database when idle and resumes on the next request', async () => {
  const query = vi.fn(async () => ({ rows: [], rowCount: 0 }));
  const worker = new JobWorker({ query } as never, { error: vi.fn(), warn: vi.fn() } as never, 1000, 60_000);
  worker.start();
  await vi.advanceTimersByTimeAsync(30_000);
  expect(query).toHaveBeenCalled();

  await vi.advanceTimersByTimeAsync(60_000);
  query.mockClear();
  await vi.advanceTimersByTimeAsync(600_000);
  expect(query).not.toHaveBeenCalled();

  worker.touch();
  await vi.advanceTimersByTimeAsync(5_000);
  expect(query).toHaveBeenCalled();
  await worker.stop();
});
