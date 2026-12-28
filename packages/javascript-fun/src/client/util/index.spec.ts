import { afterEach, describe, expect, jest, test } from 'bun:test';
import { debounce, getNow } from '.';

describe('debounce', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  test('preserves the receiver for immediate and delayed calls', () => {
    jest.useFakeTimers();
    const calls: string[] = [];
    function record(this: { label: string }) {
      calls.push(this.label);
    }

    const delayed = { label: 'delayed', run: debounce(record, 1, false) };
    const immediate = { label: 'immediate', run: debounce(record, 1, true) };
    delayed.run();
    delayed.run();
    immediate.run();
    immediate.run();

    expect(calls).toEqual(['immediate']);
    jest.runAllTimers();
    expect(calls).toEqual(['immediate', 'delayed']);
  });
});

describe('getNow', () => {
  test('run onece', () => {
    expect(typeof getNow()).toBe('string');
  });
});
