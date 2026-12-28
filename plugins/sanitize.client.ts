import { defineNuxtPlugin } from '#app';
import DOMPurify from 'dompurify';

// DOMPurify 配置常數，允許 target 屬性以維護開新頁面時的安全性
const DEFAULT_PURIFY_OPTIONS = { ADD_ATTR: ['target'] } as const;

export default defineNuxtPlugin(() => {
  return {
    provide: {
      sanitize: (dirty: string) => DOMPurify.sanitize(dirty, DEFAULT_PURIFY_OPTIONS),
    },
  };
});
