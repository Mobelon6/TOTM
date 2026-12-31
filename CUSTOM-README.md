# TOTM 3.15.0

## Медиатека

- Нажмите на папку, чтобы раскрыть файлы и вложенные папки. Ветки раскрываются независимо. Поиск обходит раскрытые ветки вместе с закрытыми подпапками. Очистка фильтра возвращает дерево к прежнему состоянию.
- Режимы «Эскизы», «Плитка» и «Изображения» переключаются над деревом. Потяните за нижний край окна для изменения высоты. Стрелка вверх в строке режимов сворачивает навигацию.
- ЛКМ на изображении открывает локальный просмотр. При наведении доступны параметры, общее окно, полный экран, портрет и размещение на сцене. Для видео режим портрета скрыт. Наведите на кнопку показа для выбора получателей, либо нажмите её с Shift. Для сцены второе действие заполняет область.
- Нажмите контур закладки для редактирования. Плюс рядом с папкой добавляет её, корзина убирает закладку, клик по подписи открывает переименование. Enter сохраняет, Esc отменяет. В обычном режиме можно перетащить закладку или открыть папку щелчком. Путь и имя самой папки при этом сохраняются.
- Панель «История» имеет собственный режим просмотра. Метла очищает общую историю после подтверждения. Если слева недостаточно места, панель открывается справа или поверх дерева.
- В настройках можно скрыть вкладку истории Foundry отдельно для мастера и игроков. Ограничения доступа к истории и исключения участников сохраняют силу.

## Показ игрокам

Параметр «Показывать изображения игрокам через TOTM Popout» по умолчанию выключен. Он переключает штатный общий показ из окна изображения Foundry на синхронизированное окно TOTM. Адресные вызовы других модулей с явным списком получателей, видеозаписи и локальный просмотр сохраняют прежнее поведение. Собственные команды сторонних модулей, обходящие ImagePopout.shareImage, не перехватываются.

Проверки в репозитории выполняются командами `node --test tests/*.mjs` и `CHROMIUM=/путь/к/chrome python tests/portrait.py`. Для браузерных тестов используются Playwright и имитация служб Foundry.

# TOTM 3.14.3-totm.14

Для изображений Popout сохраняет исходную яркость. Fullscreen с включённым Darkness следует освещению просматриваемой сцены, включая смену сцены в свёрнутом режиме. Настройки видео сохранены.

Целевая сборка Foundry 14.371. Селекторы портретов сопоставлены с шаблонами D&D 6.1.2. Живой мир не запускался.
При загрузке Popout запоздавший пакет от того же GM больше не вытесняет новую позицию. Очередь очищается после открытия. Ограничен размер истории закрытий у GM.
Меню портрета отслеживает изменение размера изображения, остаётся в границах окна и снимается при закрытии листа. Изменений данных мира нет.
Установка поверх Data/modules/totm. Проверки в репозитории — node --test tests/*.mjs и python tests/portrait.py с Playwright и Chromium.

# TOTM 3.14.3-totm.11

Цель: Foundry VTT 14.368. D&D5e 6.0.5 не проходила интеграционный тест в живом мире.

- На листах актёров у ГМ появляются кнопки показать Popout и Portrait при наведении на портрет. Иконки SVG больше не зависят от Font Awesome.
- Общее Popout ГМ перетаскивает по X/Y и изменяет его размер колёсиком мыши над изображением (вверх увеличить, вниз уменьшить). Масштаб общий, от 25% до 300% исходного размера с локальным ограничением по экрану клиента. Игроки не могут перемещать или масштабировать общий Popout.
- Размер и положение синхронизируются между участниками. Кнопки над изображением круглые: «×» только у ГМ закрывает всем, «−» доступна каждому и сворачивает только его собственное окно. При разворачивании применяются последние координаты и масштаб ГМ.
- Миграций settings, flags или документов нет. Для установки замените содержимое `Data/modules/totm/` файлами из архива после создания резервной копии.

# TOTM 3.14.3-totm.10

Цель: Foundry 14.368; поддержка листов D&D5e 6.0.x реализована на основе шаблонов этой ветки, но живой тест на 6.0.5 не выполнен. История предыдущих сборок ниже относится к их состоянию на момент выпуска.

- В листе актёра наведите курсор на его портрет: кнопки Popout и Portrait появляются у ГМ прямо над изображением. Каждая сразу показывает текущее видимое изображение всем активным участникам. При активном видео доступен только Popout.
- Общий Popout можно перетаскивать за изображение **только ГМ**, с синхронизацией X/Y другим клиентам. Перемещение ограничено областью браузера. Удержание без сдвига и Alt+ЛКМ сохраняют действия меток/курсора.
- Общий Popout имеет плавающие кнопки непосредственно над артом: «−» сворачивает только локально (включая игроков), «×» у ГМ закрывает всем участникам сеанса. Разворачивание — через свёрнутую панель Foundry. Локальные popout показывают обычное локальное закрытие.
- Действия не меняют документы Actor, данные токенов, настройки или сохранённые флаги. Изменения координат существуют только в текущем сеансе показа.

## Обновление

Замените содержимое `Data/modules/totm/` файлами из ZIP, сохранив резервную копию прежней версии. Не меняйте ID модуля; миграция с Share Media остаётся отдельной процедурой, описанной ниже.

---

# TOTM 3.14.3-totm.8

TOTM is a standalone custom fork based on Share Media 3.14.3 and the previous
`3.14.3-custom.4` build. This build targets **Foundry VTT 14.368** and is verified against the public API surface used by **D&D5e 5.3.3**. The module itself remains system-agnostic and does not declare D&D5e as a hard dependency.

## Existing custom behavior retained

- Popout and Fullscreen in/out transitions.
- Optional frameless replacement popout.
- Persistent Media Browser layout/state preferences.
- Existing popout, fullscreen, scene media, browser and sidebar behavior.
- Existing chat messages remain readable; new chat sharing is replaced by Portrait mode.

## Portrait mode and fullscreen overlay tokens

- Portrait mode is a fixed visual-novel overlay and does not participate in
  Foundry's application layout.
- On the GM client, the X button dismisses that portrait for everyone, while
  the crossed-users button dismisses it for players only and leaves it open
  for all GM clients. On player clients, X remains local-only.
- Dragging an Actor onto a shared Fullscreen image creates an `OverlayToken`
  on that image's dedicated canvas. It uses `actor.img`; it does not create a
  Scene `TokenDocument` and does not use the Actor's prototype token.
- Every participant viewing that Fullscreen session can move and resize these
  objects. Movement is synchronized per object across clients.
- Folding or closing the shared image hides or removes its overlay objects;
  they never remain on the Scene canvas.

See `CHANGES-RU.md` for controls, settings, limitations, and the test checklist.

## New: shared-image cursors and pings

Popout and Fullscreen **images** now have a synchronized interaction surface.
Videos are intentionally excluded.

- Other users' cursors are shown only when their Foundry `SHOW_CURSOR`
  permission allows it.
- Long left-click: normal pulse ping.
- Quick Alt+left-click: cross marker.
- Alt+long left-click: warning/alert ping.
- Shift/pull ping is intentionally not implemented for shared images.
- Pings require the Foundry `PING_CANVAS` permission.
- Coordinates are normalized to the visible image itself, so users can have
  different window sizes/aspect ratios without cursor drift.
- Letterbox/pillarbox space outside the actual image is not interactive.
- Minimized/folded/closed image windows do not display incoming cursors or
  pings. Transient pings that happened while hidden are not replayed later.
- Each share action gets a fresh interaction-session id; separate shared images
  cannot mix their cursors or pings.

## Migration from the previous Share Media custom build

TOTM has a new Foundry package id: `totm`. This is necessary for it to be a real
standalone module rather than another replacement build with id `share-media`.

Share Media also provides the custom RegionBehavior subtype
`share-media.ShareRegion`. Foundry makes module-provided subtypes invalid when
the module that owns them is disabled, so worlds that use Share Media Regions
must migrate them before the old package is turned off.

Use this sequence:

1. Back up the world.
2. Install TOTM **without removing the current Share Media module**.
3. Enable both Share Media and TOTM for one reload.
4. While Share Media is active, TOTM runs in migration-only mode. It copies the
   old world/client settings, copies `share-media` document flags to `totm`, and
   converts `share-media.ShareRegion` behaviors to `totm.ShareRegion`.
5. Wait for the GM notification saying the migration completed successfully.
   If TOTM reports any migration error, keep Share Media enabled and inspect the
   browser console; do not proceed.
6. Disable Share Media, leave TOTM enabled, and reload Foundry.
7. TOTM now starts normally using the migrated data.

The legacy flags are deliberately left in place as rollback data; TOTM reads
and writes its own `totm` namespace after migration.
