import { TestEnvironment } from 'jest-environment-jsdom';

/** В браузере адрес «/api/…» дополняется адресом сайта, а Node.js ждёт полный адрес */
class SiteRequest extends Request {
  constructor(input, init) {
    super(typeof input === 'string' ? new URL(input, 'http://localhost') : input, init);
  }
}

/** Браузерное окружение вместе с настоящим fetch из Node.js: в jsdom его нет */
export default class WebEnvironment extends TestEnvironment {
  async setup() {
    await super.setup();
    Object.assign(this.global, { fetch, Headers, Request: SiteRequest, Response });
    Object.assign(this.global, { AbortController, AbortSignal, TextEncoder, TextDecoder });
  }
}
