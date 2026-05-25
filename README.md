# @swayloop/eslint-config

swayloop org 공통 ESLint flat config. Node + TypeScript 베이스라인.

## 설치

```bash
pnpm add -D @swayloop/eslint-config eslint typescript
```

## 사용

`eslint.config.js`:

```js
import swayloopConfig from '@swayloop/eslint-config';
export default swayloopConfig;
```

확장:

```js
import swayloopConfig from '@swayloop/eslint-config';

export default [
  ...swayloopConfig,
  {
    rules: {
      'no-console': 'off',
    },
  },
];
```

## 포함된 plugin / preset

| 출처 | 역할 |
|---|---|
| `@eslint/js` recommended | JS 베이스 룰 |
| `typescript-eslint` recommended | TS 베이스 룰 |
| `eslint-config-prettier` | Prettier 와 충돌하는 포매팅 룰 비활성화 |

## 에이전트 친화 룰

자동 수정 가능한 룰은 `error` 가 아닌 `warn` 으로 셋업해서, 에이전트가 PR 만들 때 빌드를 깨뜨리지 않고 점진적으로 정리할 수 있게 함.

| 룰 | 레벨 | 비고 |
|---|---|---|
| `@typescript-eslint/no-unused-vars` | warn | `_` prefix 는 무시 |
| `@typescript-eslint/no-explicit-any` | warn | 점진 마이그레이션용 |
| `no-console` | warn | 디버깅 흔적 검출 |

## React 변형

(예정) `@swayloop/eslint-config/react` — `eslint-plugin-react-hooks` + `eslint-plugin-react-refresh` 추가. 필요해지면 follow-up issue 로 추가.

## 표준

브랜치/커밋/릴리즈 규칙은 [swayloop/.github](https://github.com/swayloop/.github/blob/main/docs/workflow.md) 참고.
