# korean-geocode — 주소 좌표 변환 (Korean address geocoding)

[![npm](https://img.shields.io/npm/v/korean-geocode.svg)](https://www.npmjs.com/package/korean-geocode) [![license](https://img.shields.io/npm/l/korean-geocode.svg)](LICENSE)

**한국 주소를 좌표로 변환하는 지오코딩 Node.js 라이브러리.** Convert Korean addresses to coordinates.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

## 30초 시작

```bash
npm install korean-geocode
```

```js
const { geocodeAddress } = require('korean-geocode');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await geocodeAddress({ address: 'sample-address' });
console.log(result.data);
```

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-geocode)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await geocodeAddress({ address: 'sample-address' }, { test: true });
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `geocodeAddress()` | 주소 좌표 변환 | 30P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `geocodeAddress(input, options?)` — 주소 좌표 변환

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 필수 | 조회할 IPv4 주소 또는 도메인입니다. 예: `168.126.63.1`, `apick.app`. 도메인은 `https://`·경로 없이 호스트 이름만 보냅니다. IPv6는 받지 않습니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 자주 묻는 질문

**도로명과 지번 모두 되나요?**

address 에 도로명 또는 지번 주소를 넘깁니다.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

**먼저 요금 없이 확인할 수 있나요?**

`{ test: true }` 옵션으로 요금 없는 고정 응답을 받아 연동을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-parcel-tracking | [npm](https://www.npmjs.com/package/korean-parcel-tracking) | [GitHub](https://github.com/lead788/korean-parcel-tracking) |

## 링크

- [개발가이드](https://apick.app/dev_guide/location?utm_source=github&utm_medium=lib&utm_campaign=korean-geocode)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-geocode)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
