/**
 * @swayloop/eslint-config
 *
 * swayloop org 공통 ESLint flat config. Node·TS 베이스라인.
 * - @eslint/js recommended
 * - typescript-eslint recommended
 * - prettier 호환 (포매팅 룰 비활성화)
 * - 자동 수정 가능한 룰은 warn (에이전트 친화적)
 */
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintConfigPrettier from 'eslint-config-prettier';

export default [
  {
    ignores: ['dist/**', 'node_modules/**', 'coverage/**', 'build/**', '**/*.d.ts'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-explicit-any': 'warn',
      'no-console': 'warn',
    },
  },
  eslintConfigPrettier,
];
