# Takt — Public Documentation (Vocs)

Публичная документация Takt. Работает на [Vocs](https://vocs.dev) (Vite + React, MDX).

- **Назначение:** пользовательская документация — установка, конфигурация,
  Network Guard, Limits/CodexBar, CLI-референс.
- **Стек:** Vocs (`vocs.config.ts` + `pages/**/*.mdx`), сборка `vocs build` → `dist/`.
- **Отдельный репозиторий:** `github.com/TaktAgents/docs`.

> Это **не** внутренняя планировочная документация (PRD / specs / tasks) — та живёт
> в `docs/` (репозиторий планирования). Здесь — только то, что видят пользователи.

Задачи на наполнение и настройку — фаза `docs-site` (`D-01 … D-06`) в
[../docs/tasks/](../docs/tasks/).

## Локальный запуск (после скаффолда, задача D-01)

```bash
npm install
npm run dev      # vocs dev
npm run build    # vocs build → dist/
```
