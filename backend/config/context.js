import { AsyncLocalStorage } from 'async_hooks';
import { v4 as uuidv4 } from 'uuid';

const context = new AsyncLocalStorage();

export const runWithContext = (callback) => {
  const store = new Map();
  store.set('correlationId', uuidv4());
  return context.run(store, callback);
};

export const getContext = () => {
  return context.getStore();
};

export const setContextValue = (key, value) => {
  const store = context.getStore();
  if (store) {
    store.set(key, value);
  }
};

export const getContextValue = (key) => {
  const store = context.getStore();
  return store ? store.get(key) : null;
};

export const getCorrelationId = () => getContextValue('correlationId');