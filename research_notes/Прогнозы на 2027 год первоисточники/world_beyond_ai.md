# Серьёзные прогнозы на 2027 год вне ИИ (состояние на 6 ноября 2026) — ЧАСТИЧНЫЕ заметки

СТАТУС (обновлено после возобновления): основной список закрыт; в конце файла раздел "ДОПОЛНЕНИЕ" и сводная таблица. Первая версия была прервана по лимиту, поэтому ниже часть пунктов "Gaps" в старых разделах устарела: робототехника, беспилотники, квантовые, синтез, Mars-окно, Китай-Луна, ESA, затмение, IHME, GLP-1 рынок теперь покрыты в ДОПОЛНЕНИИ. Всё ещё не получено: Met Office на 2027 (выйдет в декабре), WEO-2026 (18 нояб), значения WPP на 2027, сырой текст UNEP/SOFI/Waymo/Baidu Q3, GAO 2026. Встроенный браузер после возобновления открылся (tab-2), но не понадобился: WebFetch и PDF через PyMuPDF дали доступ. Старый текст: Закрыты: климат, ENSO, энергетика (нефть, ВИЭ), пандемическое соглашение, демография (долгосрочно), еда, часть здоровья (GLP-1, ИИ-лекарства), часть космоса (Artemis, Starship). НЕ исследованы совсем: робототехника, беспилотники, квантовые вычисления и PQC, термоядерный синтез, Mars-окно, Китай-Луна, ESA 2027, IHME, рынок GLP-1 (IQVIA), затмение 2 авг 2027 как scheduled fact. Эти пункты помечены в разделе Gaps как "не проверено", цифр из памяти я не вставлял.

Ограничения среды: встроенный браузер недоступен (tabs_create всегда отказывал: достигнут лимит вкладок; вкладки других исследователей не трогал). Поэтому: PDF читал сырым текстом через WebFetch + PyMuPDF (уровень [П]); HTML через WebFetch даёт пересказ суммаризатора ([Ч]); WebSearch-сводки без открытия первоисточника — [В]. Сайты unep.org, oecd.org, agri-outlook.org, population.un.org, sdg.iisd.org отдали 403/блок.

Шкала проверки: [П] сырой первичный текст; [Ч] первичный через суммаризатор/частично; [В] только вторичные.
Типы: official forecast / scientific projection / company roadmap / regulatory date / scheduled fact / sell-side forecast.

## Климат: WMO, NOAA CPC, Copernicus, Met Office, UNEP, COP

### Takeaway
Все ключевые службы сходятся: 2026 идёт к рекордно тёплому или второму по теплу году, а 2027 с очень высокой вероятностью станет новым рекордом из-за сильнейшего Эль-Ниньо, пик которого придётся на конец 2026. Официальные годовые прогнозы Met Office на 2026 (Dec 2025) оказались занижены: 1.46 против текущей оценки около 1.52.

### Cited Findings
- WMO Global Annual to Decadal Climate Update 2026-2030 (выпуск 28 мая 2026, готовит Met Office как Lead Centre; PDF 29 стр., раздел Key Messages и "Predictions of Global Climate Indicators"): каждый год 2026-2030 будет на 1.3-1.9°C выше 1850-1900 (90% интервал). Вероятность хотя бы одного года выше 1.5°C: 91% ("very likely"). Среднее за 2026-2030 выше 1.5°C: 75%. Хотя бы один новый рекорд (текущий 2024, 1.55°C): 86%. Год выше 2°C: <1%. Пятилетнее среднее: 1.4-1.8°C (90%). Тип: official forecast. [П] — [WMO/Met Office PDF](https://hadleyserver.metoffice.gov.uk/wmolc/WMO_GADCU_2026-2035.pdf). Фрагмент: "very likely (91% chance) that global mean near-surface temperature will exceed 1.5°C".
- В том же документе: 2025 оценён в 1.43 ± 0.13°C над 1850-1900 (один из трёх самых тёплых). Niño 3.4 прогнозируется положительным (Эль-Ниньо) в декабре 2026 - феврале 2027, разброс ансамбля ±0.5°C, навык средний; на следующую зиму 2027/28 тоже есть признаки положительных аномалий, но навык низкий. Пятилетняя средняя оценка: 64% вероятности, что Niño 3.4 относительно тропиков выше нормы, "предпочтение Эль-Ниньо в 2027 и 2028". [П] — тот же PDF.
- NOAA CPC ENSO Diagnostic Discussion от 8 октября 2026: статус El Niño Advisory; "El Niño continues to strengthen, with a strong-to-very strong El Niño likely through January-March 2027" (вероятность этого более 83%); Niño-3.4 +2.1°C, Niño-3 +3.0°C, Niño-1+2 +3.9°C; шанс исторического события (3-мес. индекс +2.5°C и выше): 54% для SON, 83% для OND, 70% для NDJ. Следующее обсуждение 12 ноября 2026. Тип: official forecast (NOAA). [Ч] — [CPC](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.shtml).
- Copernicus C3S, бюллетень по сентябрю 2026 (опубликован 12 окт.): сентябрь 2026 второй по теплу, 16.27°C, +0.82°C к 1991-2020, +1.63°C к 1850-1900; январь-сентябрь 2026 на втором месте после 2024; 12 мес. (окт 2025 - сен 2026) +1.50°C; Niño 3.4 в сентябре 29.70°C (аномалия 2.99°C, рекорд для сентября); WMO ожидает очень сильное Эль-Ниньо с пиком к концу 2026 и сохранением "до как минимум февраля 2027". Тип: scientific observation + outlook. [Ч] — [C3S](https://climate.copernicus.eu/surface-air-temperature-september-2026). Вторично: учёный Copernicus Buontempo сказал, что 2027 может установить рекорды [В].
- Carbon Brief (Hausfather), 3 ноября 2026: 2026 около 1.52°C (90% диапазон 1.50-1.55), шанс побить 2024 около 67%; 2027 около 1.74°C (90%: 1.54-1.95), "96% chance of being warmer than any previous year"; 656 прогнозов из 14 моделей, пик Эль-Ниньо около 4°C в декабре. Тип: scientific projection (независимый анализ, не официальный). [Ч] — [Carbon Brief](https://www.carbonbrief.org/?p=84701). Апрельская версия (21 апр 2026) давала для 2026: 1.47°C, 19% на рекорд — прогноз сильно сместился за полгода [Ч] — [Carbon Brief, апрель](https://www.carbonbrief.org/state-of-the-climate-strong-el-nino-puts-2026-on-track-for-second-warmest-year/).
- Berkeley Earth, обновление за июль 2026 (опубл. 13 авг.): около 69% на рекорд 2026, 30% на второе место, около 99% на выше 1.5°C; "a strong chance of a further record is expected in 2027". Тип: scientific projection. [Ч] — [Berkeley Earth](https://berkeleyearth.org/?p=9536).
- Met Office, прогноз на 2026 (18 дек 2025): центр 1.46°C, диапазон 1.34-1.58°C над 1850-1900. Тип: official forecast. [Ч] — [Met Office](https://www.metoffice.gov.uk/about-us/news-and-media/media-centre/weather-and-climate-news/2025/2026-outlook-likely-another-year-above-1.4c). Прогноза на 2027 пока нет; по традиции выходит в декабре (ожидается около 18 дек 2026; это моё ожидание по циклу, не подтверждено). Обратите внимание: Carbon Brief теперь даёт 2026 около 1.52, то есть центр Met Office оказался ниже — это пример недооценки до развития Эль-Ниньо.
- UNEP Emissions Gap Report 2026 "The Point of Return" (21 окт 2026): при текущей политике до 2.8°C к 2100; при полной реализации NDC около 2.6°C; NDC + net-zero цели около 2.1°C; для траектории минимального овершута 1.5°C выбросы 2035 должны быть на 45% ниже уровня 2025 (в среднем -5.7% в год), NDC дают -11-15%. Тип: scientific projection (UN). [Ч] — [PBL](https://www.pbl.nl/en/publications/unep-emissions-gap-report-2026), [Renewable Matter](https://www.renewablematter.eu/en/emissions-gap-report-2026-current-climate-commitments-are-not-enough). Оригинал unep.org отдал 403. Разнобой: одни вторичные источники пишут "1.5°C недостижимо без значительного овершута", другие — "цель не отброшена, но переформулирована" [В].
- COP31: Анталья (Турция), 9-20 ноября 2026, саммит лидеров 11-12 ноября, председательствует Австралия (Chris Bowen) при логистике Турции. Тип: scheduled fact. [В] — [WebSearch-сводка](https://www.environewsnigeria.com/?p=84061). COP32: Аддис-Абеба (Эфиопия), 2027; решение африканской группы объявлено на COP30; точные даты в источниках не найдены. [Ч] — [Wikipedia](https://en.wikipedia.org/wiki/2027_United_Nations_Climate_Change_Conference).

### Inferences
- Для 2027 климатическая рамка на сегодня: рекордный год с вероятностью около 96% по Carbon Brief; WMO (май) был осторожнее (86% на рекорд в любом году 2026-2030), но уже тогда называл Эль-Ниньо 2027 фактором.
- Прогнозы 2026 по ходу года сдвинулись вверх; для отчёта лучше показывать динамику (апр 19% -> июль около 35% -> ноябрь 67% на рекорд 2026), чем одно число.
- Эль-Ниньо влияет и на сельское хозяйство: OECD-FAO прямо закладывает ENSO-событие 2027 в рыбные прогнозы (см. раздел Еда).

### Gaps
- Прогноз Met Office на 2027 не опубликован (ждать декабря 2026).
- UNEP сырой текст не прочитан (403); точная цифра выбросов 2025 в GtCO2e не проверена (один вторичный источник называл 58.4 Gt — [В], не использовать без проверки).
- Точные даты COP32 не найдены.
- Не прочитана полная версия дискуссии NOAA CPC (только пересказ), нет вероятностей Niño-3.4 по сезонам 2027 после января-марта.

## Энергопереход и нефть: IEA

### Takeaway
2026 — год крупного нефтяного шока из-за войны на Ближнем Востоке (в документах IEA: "Iran war"); IEA в октябре ожидает частичного восстановления в 2027, но спрос 2027 останется ниже 2025. WEO-2026 выходит 18 ноября 2026 (ещё не вышел).

### Cited Findings
- IEA Oil Market Report, октябрь 2026 (14 окт. 2026): спрос 2026 -2.6 mb/d до 102.4 mb/d; в 2027 восстановление на 2 mb/d, но на 620 kb/d (0.6%) ниже 2025; предложение 2026: 100.7 mb/d (-5.8 mb/d), 2027: +7.7 mb/d ("fragile"); запасы на 509 mb ниже довоенных (конец сентября); Dated Brent в сентябре в среднем $116.89/bbl; на момент написания Dated около $134, Brent около $107; рынок газойля остаётся тугим в 2027, профицит возможен только если конфликты разрешатся. Тип: official forecast (IEA). [Ч] — [IEA OMR Oct 2026](https://www.iea.org/reports/oil-market-report-october-2026).
- IEA Renewables 2026: рост мощностей ВИЭ за 2026-2031 почти 4 800 ГВт (на 57% больше, чем в предыдущие 6 лет); общая мощность вырастет почти на 85% с 2025 по 2031; солнце более трёх четвертей прироста; ветер + солнце более 28% генерации к 2031; прогноз для развивающихся рынков почти на 20% выше прошлогоднего, США пересмотрены вверх почти на 40%, Китай вниз на 5%. Тип: official forecast. [Ч] — [IEA Renewables 2026](https://www.iea.org/reports/renewables-2026/executive-summary). Дата публикации на странице не указана.
- IEA World Energy Outlook 2026: запуск 18 ноября 2026; будет включать несколько сценариев на фоне "ongoing energy crisis linked to the Middle East conflict". Тип: scheduled fact. [Ч] — [IEA event page](https://www.iea.org/events/world-energy-outlook-2026).

### Inferences
- Базовые прогнозы 2026-2027 по энергетике сейчас привязаны к исходу ближневосточного конфликта; любой отчёт, использующий довоенные прогнозы IEA (профицит нефти 2026 около 4 mb/d из ноября 2025) устарел.

### Gaps
- Содержание WEO-2026 недоступно (выход 18 ноября).
- Не найдены цифры IEA Electricity 2026 по 2027 и годовые прогнозы по газу/углю/ядерной энергии.
- Не проверен прогноз EIA/OPEC по 2027.

## Здоровье: пандемическое соглашение, GLP-1, ИИ-лекарства

### Takeaway
Приложение PABS не принято к WHA79 (май 2026), мандат продлён; решение возможно на специальной сессии WHA в 2026 или на WHA80 в мае 2027; IGWG9 идёт 2-13 ноября 2026. ИИ-лекарства: rentosertib (Insilico) вошёл в Phase III в сентябре 2026; Isomorphic по последним проверенным данным обещал первые клинические испытания до конца 2026 (сдвиг с конца 2025).

### Cited Findings
- WHO, 1 мая 2026: переговоры по PABS-приложению продлены; WHA79 попросят продолжить работу IGWG, результат — на WHA в мае 2027 или раньше на специальной сессии 2026; приложение необходимо для подписания и ратификации Pandemic Agreement (принят в мае 2025). Тип: regulatory/process date. [Ч] — [WHO news](https://www.who.int/news/item/01-05-2026-who-member-states-agree-to-extend-negotiations-on-pathogen-access-and-benefit-sharing-annex).
- Отчёт IGWG8 (14-18 сент. 2026, A/IGWG/8/4 от 25 сент.): переговоры по отдельным положениям (раздел II.B доступ, I.B термины, III.A управление) продолжены, сближение продолжится; неформальные встречи 5-9 октября; IGWG9 запланирована на 2-13 ноября 2026. [П] — [WHO A/IGWG/8/4](https://apps.who.int/gb/igwg/pdf_files/IGWG8/A_IGWG8_4-en.pdf). Фрагмент: "ninth meeting of the IGWG scheduled from 2 to 13 November 2026".
- Предварительная повестка IGWG9 (A/IGWG/9/1 от 27 окт 2026): пункты — проект текста PABS-приложения, предложения по приложениям D/E, "Next steps". [П] — [WHO A/IGWG/9/1](https://apps.who.int/gb/IGWG/pdf_files/IGWG9/A_IGWG9_1-en.pdf).
- Вторично: решение WHA79(7) продлило мандат; решение IGWG о созыве специальной сессии потребовалось бы не позднее 10 ноября 2026 (из планового документа IGWG; не проверено по первоисточнику) [В].
- WHO guideline по GLP-1 при ожирении (1 дек 2025): условные рекомендации (liraglutide, semaglutide, tirzepatide); "fewer than 10% of those who could benefit by 2030" получат доступ; ожирение затрагивает более 1 млрд человек, 3.7 млн смертей в 2024; GLP-1 включены в EML в сентябре 2025 только для диабета 2 типа высокого риска; в 2026 WHO обещает рамку приоритизации. Тип: scientific/WHO projection. [Ч] — [WHO](https://www.who.int/news/item/01-12-2025-who-issues-global-guideline-on-the-use-of-glp-1-medicines-in-treating-obesity).
- Insilico rentosertib: Phase III GENESIS-IPF-3 (NCT07687459), первый пациент дозирован, объявлено 10 сент. 2026; 320 пациентов, 47 центров в Китае, 52 недели; первичная конечная точка — годовая скорость снижения FVC; срок до регистрации по словам PI "three to four years under favorable conditions"; срок получения данных не назван. Тип: company roadmap (trial). [Ч] — [News-Medical](https://www.news-medical.net/news/20260910/Generative-AI-driven-drug-Rentosertib-enters-Phase-III-trial-for-idiopathic-pulmonary-fibrosis.aspx).
- Isomorphic Labs: Hassabis 20 янв 2026 (Давос) — первые клинические испытания "by the end of 2026"; ранее в 2025 он обещал клинические испытания к концу 2025 (Reuters называет это задержкой). Тип: company roadmap, зафиксированный слип. [Ч] — [Investing.com/Reuters](https://www.investing.com/news/stock-market-news/googlebacked-ai-drug-discovery-startup-isomorphic-labs-delays-clinical-trial-timeline-4456134). Подтверждения старта испытания на 6 ноября не найдено [В].

### Inferences
- Ратификация Pandemic Agreement в 2027 зависит от PABS: самая ранняя точка — специальная сессия WHA в конце 2026 (проверить итоги IGWG9 после 13 ноября), основная — WHA80 в мае 2027.
- Phase III rentosertib не даст результатов в 2027 с высокой вероятностью (52 недели лечения после набора); одобрение в 2027 нереалистично.

### Gaps
- Не исследованы: IHME-прогнозы, рынок GLP-1 (IQVIA, оценки Goldman/Morgan Stanley), решения FDA 2027, крупные болезни (малярия, ВИЧ, туберкулёз), перорального orforglipron/семаглутида и срок генериков semaglutide.
- Решение WHA79(7) не открыто по первоисточнику.

## Демография

### Takeaway
Последняя ревизия — UN WPP 2024: пик мирового населения около 10.3 млрд в середине 2080-х, TFR 2.3. Цифры именно на 2027 в полученных источниках не извлечены. Новой ревизии (WPP 2026) на сегодня не найдено; одна страница сообщает о сдвиге на июль 2027 — не подтверждено.

### Cited Findings
- UN DESA, World Population Prospects 2024, Ten key messages (июль 2024): пик около 10.3 млрд в середине 2080-х (с 8.2 млрд в 2024), затем снижение до 10.2 млрд к 2100; вероятность пика в этом веке 80%; TFR 2.3 (3.3 в 1990); в 63 странах (28% населения) численность уже достигла пика; ожидаемая продолжительность жизни 73.3 года в 2024, 77.4 к 2054; к 2080 людей 65+ больше, чем детей до 18. Тип: scientific projection (медианный вариант). [П] — [UN DESA key messages PDF](https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/key_messages_wpp_2024_20240709.pdf). Фрагмент: "peak of around 10.3 billion people in the mid-2080s".
- Страница UN Global Issues: Китай — крупнейшая потеря населения до 2100 (786 млн), Африка южнее Сахары +79% до 2.2 млрд к 2054. [Ч] — [UN](https://www.un.org/en/global-issues/population).
- Вторично: Индия около 1.7 млрд пик в начале 2060-х, остаётся крупнейшей страной до 2100; Индия обогнала Китай в 2023 [В] — [The Print](https://theprint.in/world/indias-population-to-peak-in-early-2060s-to-1-7-billion-before-declining-un/2171193/). Следующая ревизия WPP: единственный источник пишет о 11 июля 2027 [В] — [populationpyramids.org](https://www.populationpyramids.org/methodology); официального подтверждения нет.

### Gaps
- Значения WPP 2024 для 2027 (мир, Индия, Китай, TFR) не получены: population.un.org недоступен, 17-МБ PDF превышает лимит загрузки.
- Миграция на 2027 — не искал.

## Еда: OECD-FAO, SOFI

### Takeaway
OECD-FAO Outlook 2026-2035 (29 июня 2026) базово ожидает стабильные реальные цены и рост доходов на 9% за десятилетие, но впервые включает сценарий неблагоприятного шока 2026-2027 из-за войны на Ближнем Востоке (дорогая энергия и удобрения, цены растут сильнее именно в 2027). SOFI 2026: голод снижается третий год подряд.

### Cited Findings
- OECD-FAO Agricultural Outlook 2026-2035 (22-е издание, PDF 166 стр., Key messages, Executive Summary, Box 1.2): реальные цены "broadly stable at or below current levels"; доходы на работника +9% к 2035; вероятность 1 из 4, что доход 2035 будет минимум на 12% ниже базы (в странах с низким доходом более 20%); прямые выбросы ПГ сельского хозяйства +6.5% (животноводство 77%, удобрения 23%); стоимость сельхозпроизводства +13.3% до $4.01 трлн к 2035. Тип: official forecast (OECD/FAO). [П] — [PDF копия, mag.go.cr](https://mag.go.cr/download/93/documentos-cooperacion-internacional/5569/oecd_fao_agricultural_outlook_2026_-2035.pdf) (DOI 10.1787/47874669-en). Фрагмент: "broadly stable at or below current levels".
- Box 1.2 (неблагоприятный сценарий по IMF WEO весна 2026): энергия выше базы на 33% в 2026 и около 10% в 2027; реальные цены удобрений выше базы на 29% в 2026 и 17% в 2027; эффекты на цены усиливаются в 2027. Заметка: в базе "ENSO events in 2027 and 2031" снизят уловы в Южной Америке примерно на 2 Mt. [П] — тот же PDF.
- FAO/IFAD/UNICEF/WFP/WHO, SOFI 2026 (запуск в Риме 21 июля 2026): голодали около 645 млн человек в 2025 (7.8%; 8.1% в 2024; 8.6% в 2022; диапазон 608-696 млн по Torero); умеренная и тяжёлая нехватка продовольствия около 2.1 млрд (25.8%); недоступны здоровые диеты около 2.7 млрд; в 2030 около 510-520 млн голодающих. Тип: scientific/official estimate. [В] — [Vatican News](https://www.vaticannews.va/en/world/news/2026-07/fao-report-645-million-people-faced-hunger-in-2025.html) и сводка поиска; первичный текст SOFI не открыт.

### Inferences
- Для 2027 в еде работают два рычага: цена энергии и удобрений (шок) и Эль-Ниньо; OECD-FAO формально учитывает оба.

### Gaps
- FAO Food Outlook (июнь/ноябрь 2026) не искал; индекс цен FAO не проверялся.
- SOFI первичный текст не получен.

## Космос

### Takeaway
Artemis II завершён успешно (апрель 2026). NASA перестроила программу: Artemis III — лётный тест на низкой околоземной орбите с стыковкой с посадочными аппаратами (цель не раньше середины 2027, формально "2027"), первая посадка перенесена на Artemis IV (цель 2028). Это пример слипа плана: посадка исходно была в Artemis III.

### Cited Findings
- NASA, страница Artemis III: миссия на низкой орбите, экипаж из 4, цель запуска "2027" без точной даты; испытание одного или обоих HLS (rendezvous и docking). Тип: official schedule. [Ч] — [NASA Artemis III](https://www.nasa.gov/mission/artemis-iii/).
- SpacePolicyOnline (9 июня 2026): экипаж Artemis III — Randy Bresnik (командир), Luca Parmitano (ESA), Frank Rubio, Andre Douglas, дублёр Bob Hines; Isaacman: "to converge upon the Artemis III readiness date no earlier than this time next year"; Blue Moon MK2 pathfinder и Starship; посадка Artemis IV — цель 2028. [Ч] — [SpacePolicyOnline](https://spacepolicyonline.com/news/three-americans-and-a-european-named-crew-of-artemis-iii/).
- Artemis II: приводнение 10 апреля 2026 после 10-дневного облёта Луны (рекорд дальности). [В] — [сводка поиска](https://www.pbs.org/newshour/amp/science/nasa-sets-its-sights-on-artemis-iii-following-astronauts-historic-moon-flyby); некоторые источники называют 12 апреля, проверить по NASA.
- NASA OIG IG-26-004 (10 марта 2026) "NASA's Management of the Human Landing System Contracts": по вторичным сводкам контракты SpaceX +6%, Blue Origin менее +1% по стоимости; Starship HLS в числе главных рисков по графику; нет спасательной возможности для экипажа; пять рекомендаций. [В] — [Oversight.gov](https://www.oversight.gov/reports/audit/nasas-management-human-landing-system-contracts), [NASAWatch](https://nasawatch.com/2026/03/10/oig-report-nasa-management-of-human-landing-system-contracts/). Сам PDF прочесть не удалось (попытка прервана лимитом).
- Starship: Flight 12 (первый V3) 22 мая 2026; Flight 13 запущен 24 июля 2026 (20 Starlink V3); Flight 14 запущен 28 сентября 2026 — первая орбитальная попытка, без поимки корабля; дата Flight 15 не объявлена на 11 октября; орбитальная дозаправка не продемонстрирована, SpaceX ставит целью в 2026. Тип: company roadmap + факты. [В] — [сводка поиска, KeepTrack/другие](https://keeptrack.space/deep-dive/starship-launch-tracker); первичных источников SpaceX не открывал.

### Inferences
- Условия для Artemis III в 2027 зависят от готовности двух посадочных аппаратов-пасфайндеров, поэтому слип за 2027 вероятен; но это мой вывод, GAO/OIG прямого прогноза даты не дали (GAO 2026 по Artemis не найден).

### Gaps
- Не исследованы: Mars-окно конца 2026, китайская лунная цель 2030 (Mengzhou, Lanyue, Chang'e-7), события ESA 2027, GAO 2026 отчёт, затмение 2 августа 2027 (scheduled fact — не проверено по NASA Eclipse).
- Состояние Starship на ноябрь и проверка OIG по первичному тексту не завершены.

## Не исследовано (лимит): робототехника, беспилотные авто, квантовые вычисления, синтез, сводная таблица "official vs roadmap"

### Takeaway
Данных нет.

### Cited Findings
- Нет.

### Inferences
- Для сводной таблицы пока можно использовать только подтверждённые выше пункты: official forecast — WMO, NOAA CPC, IEA, OECD-FAO, UN WPP, NASA schedule; scientific projection — Carbon Brief, Berkeley Earth, UNEP; company roadmap — Insilico, Isomorphic, SpaceX; задокументированные слипы: Isomorphic (конец 2025 -> конец 2026), Artemis (посадка Artemis III -> Artemis IV 2028), Met Office 2026 (1.46 против около 1.52 по текущей оценке).

### Gaps
- IFR World Robotics 2026; Goldman Sachs и Morgan Stanley по humanoids; Tesla Optimus, Figure, Unitree и проверка прошлых сроков.
- Waymo (поездки, города на 2027), Tesla robotaxi против обещаний Маска, Baidu Apollo Go, регуляция.
- IBM roadmap (Kookaburra 2026, Cockatoo 2027, Starling 2029), Google, Quantinuum Helios/Apollo, NIST PQC (даты миграции), Global Risk Institute Quantum Threat Timeline.
- CFS SPARC первая плазма (цель 2027), ITER пересмотренный базис, Helion, DOE roadmap.
- Все эти пункты нужно исследовать заново; можно продолжить после сброса лимита в 18:20 по Тбилиси.

---
## ДОПОЛНЕНИЕ (возобновление работы): робототехника, беспилотники, квантовые, синтез — промежуточные данные

Робототехника:
- IFR World Robotics 2026 (24 сент 2026; презентация, 35 стр., слайды Forecast 2026+ и Focus: Humanoids): рост установок промышленных роботов 2026: Азия +11%, Европа +0%, Америка +2%; CAGR 2027-2029: Азия +8%, Европа +6%, Америка +2%; "Nearly 7,000 humanoid robots were sold worldwide in 2025" (полноразмерные, выше 140 см); IFR насчитал 174 производителя гуманоидов, более 50% в Китае; "Technology yet to prove reliability and efficiency". Тип: official/industry-body forecast. [П] — [IFR presentation](https://ifr.org/downloads/press_docs/Market_Presentation_WR_Press_Conference_2026.pdf).
- Вторично (пресс-релизы IFR в пересказе): мировой парк 5 млн (+9%) в 2025; Китай 354 тыс. установок; прогноз 655 тыс. в 2026 и 806 тыс. к 2029 [В] — [Robotics Tomorrow](https://www.roboticstomorrow.com/news/2026/09/24/five-million-robots-now-operate-in-factories-globally/27154/). Числа 655/806 в слайдах-тексте не найдены (графики), проверять по IFR press release.
- Goldman Sachs (sell-side forecast): по вторичным источникам в сентябре 2026 прогноз поставок гуманоидов 2035 повышен с 1.38 до около 6.5 млн, 2030 с 256 тыс. до 890 тыс., 2026 около 75 тыс., рынок 2035 около $138 млрд (было $38 млрд) [В] — [humanoid.guide](https://humanoid.guide/goldman-raises-2035-humanoid-robot-forecast-to-6-5-million/); сам отчёт Goldman не найден. Контраст: IFR фиксирует около 7 тыс. проданных полноразмерных гуманоидов в 2025, а Goldman ждёт 75 тыс. в 2026 (десятикратный скачок). BofA (март 2026) вторично: около 90 тыс. в 2026 [В].
- Tesla Optimus (company roadmap, Q3 2026 call, 21 окт 2026): Musk: выход на 20 000 в неделю займёт "at least a year, maybe a little longer"; внешние поставки около конца 2027 ("I do expect these issues to be solved around the end of next year"); чип AI5 в Optimus около апреля 2027. [Ч] — [транскрипт EVwire](https://evwire.com/p/tesla-tsla-q3-2026-earnings-call-full-transcript). Слип: цель 2025 года около 10 000 роботов, по вторичным данным, не выполнена [В] — [Nasdaq/Zacks](https://www.nasdaq.com/articles/why-teslas-optimus-story-more-promise-progress).
Беспилотники:
- Tesla Robotaxi (Q3 2026 call): "we're in six cities now", Даллас со следующего месяца, Cybercab только в Austin, поставки Cybercab клиентам к концу 2026, клиентские Model Y в парке около Q2 2027; кумулятивные unsupervised мили выросли в 8 раз за квартал [Ч] — тот же транскрипт. Прежнее обещание убрать мониторов к концу 2025 не выполнено; в январе 2026 в Austin часть поездок без монитора внутри (монитор в машине сопровождения), в парке было около 32 машин против обещанных 500 [В] — [Electrek](https://electrek.co/2026/01/22/tesla-didnt-remove-the-robotaxi-safety-monitor-it-just-moved-them-to-a-trailing-car/).
- Waymo: цель более 1 млн платных поездок в неделю к концу 2026 (co-CEO Mawakana, февраль 2026; база около 400 тыс. в 6 городах), около 500 тыс. в неделю в 10 городах к марту 2026; планы Лондон и Токио [В] — [Bloomberg](https://www.bloomberg.com/news/articles/2026-02-11/waymo-co-ceo-outlines-path-to-1-million-weekly-trips-in-2026). Свежих данных Waymo на октябрь и планов на 2027 не найдено.
- Baidu Apollo Go: 3.4 млн полностью беспилотных поездок в Q4 2025, пик более 300 тыс. в неделю, более 20 млн поездок всего и 26 городов (февраль 2026); Дубай (апрель 2026), Абу-Даби [В] — [CleanTechnica](https://cleantechnica.com/2026/02/27/apollo-go-reaches-20-million-trips-190-million-fully-driverless-kilometers/). Q3 2026 не найден.
Квантовые:
- IBM Quantum Roadmap (страница 2026): в 2026 первые примеры квантового преимущества с HPC; Nighthawk 7 500 вентилей в 2026; Kookaburra — один модуль Starling (логический процессор + квантовая память); Loon "strengthens our confidence in achieving large-scale, fault-tolerant quantum computing by 2029". Тип: company roadmap. [Ч] — [IBM](https://www.ibm.com/roadmaps/quantum/2026). Cockatoo 2027 и Starling 200 логических кубитов/100 млн операций в 2029 — по вторичным сводкам июня 2025 [В] — [Constellation Research](https://www.constellationr.com/insights/news/ibm-outlines-quantum-computing-roadmap-through-2029-fault-tolerant-systems). Заметка: страница 2026 не упоминает Cockatoo; Nighthawk 10 000 вентилей — цель 2027.
Синтез:
- CFS: страница SPARC говорит о Q>1 в 2027 ("net energy generation or Q>1"); о первой плазме на странице нет. Вторично: сборка в Devens, начало работы в 2027, цель Q>1 в L-моде; машина около 3/4 готова к середине 2026; исходный план 2018 был первая плазма 2025 (слип) [В] — [Wikipedia SPARC](https://en.wikipedia.org/wiki/SPARC_(tokamak)). Тип: company roadmap. [Ч] — [CFS](https://cfs.energy/technology/sparc).

Квантовая безопасность и синтез (продолжение):
- NIST IR 8547 "Transition to Post-Quantum Cryptography Standards", FINAL, 27 октября 2026 (черновик был 12 ноября 2024): квантоуязвимые подписи (ECDSA, EdDSA, RSA, параметры от 112 бит безопасности) "Deprecated after 2030", "Disallowed after 2035"; то же для key establishment; для федеральных систем высокой важности действуют более ранние сроки: перевод key establishment на квантостойкие до 31 декабря 2030 (EO 14412, OMB M-26-15). Тип: regulatory date. [П] — [NIST IR 8547 PDF](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf); страница публикации [Ч] — [CSRC](https://csrc.nist.gov/pubs/ir/8547/final). Фрагмент: "Deprecated after 2030 / Disallowed after 2035".
- Global Risk Institute, Quantum Threat Timeline Report 2025 (страница датирована 9 марта 2026), 26 экспертов: CRQC в течение 10 лет "quite possible (28-49%)", в течение 15 лет "likely (51-70%)". Тип: expert survey (scientific projection). [Ч] — [GRI](https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/). Для 2027 прямой оценки нет (горизонты 5/10/15 лет).
- Quantinuum: Helios (98 физ. кубитов, 48 логических по вторичным данным), Sol запланирован на 2027, Apollo (универсальный отказоустойчивый) 2029 (в пресс-релизе заголовок "by 2030"/"2029" расходится в заголовках — проверить) [В] — [Quantinuum press release](https://www.quantinuum.com/press-releases/quantinuum-unveils-accelerated-roadmap-to-achieve-universal-fault-tolerant-quantum-computing-by-2030). Тип: company roadmap. Первичный текст не прочитан.
- ITER (пресс-конференция по новому базису, июль 2024; PDF): "The 2016 Baseline envisioned achieving First Plasma in 2025"; новый базис: Start of Research Operation 2034, полная магнитная энергия 2036, D-D 2035, D-T 2039 (сдвиг с 2035); вторично доп. стоимость около €5 млрд [В]. Тип: official programme schedule. [П] — [ITER PDF](https://iter.org/sites/default/files/media/2024-07/baseline_press_conference_summary_july-2024_b.pdf). Данных о 2025-2026 пересмотре не найдено.

Космос, синтез, здоровье, гуманоиды (продолжение):
- China crewed lunar (CGTN, 1 нояб 2026): Wang Xiang (замглавного конструктора) на симпозиуме в Пекине: схема "две пуска, стыковка на окололунной орбите" (Lanyue + Mengzhou); цель — высадка астронавтов до 2030; выполнены: abort-тесты Mengzhou, посадка/взлёт Lanyue, низковысотная демонстрация Long March 10 (Вэньчан, 11 февр 2026). Тип: company/state programme target. [Ч] — [CGTN](https://news.cgtn.com/news/2026-11-01/China-unveils-detailed-two-launch-plan-for-first-manned-moon-landing-1RIAlmmOVgI/p.html). Сроки первых орбитальных полётов (Mengzhou-1 / LM-10A) противоречивы во вторичных источниках (2026 или начало 2027) [В].
- Mars-окно (конец 2026 - янв 2027): трекер обещаний (26 сент 2026): рейсов Starship на Mars не запланировано; Musk в феврале 2026: "SpaceX has already shifted focus to building a self-growing city on the Moon"; в сентябре 2024 обещал "first Starships to Mars will launch in 2 years"; в 2025 оценивал 50-50. Нет заявления SpaceX об официальной отмене. Японский MMX (Phobos) запускается в этом окне 20 окт 2026. Тип: company roadmap, зафиксированный слип. [В] — [SpaceNexus promise tracker](https://spacenexus.us/promises/starship-mars) (источник вторичный, сторонний). По данным того же трекера Starship вышел на орбиту впервые в полёте 14 (28 сент 2026); S-1 SpaceX даты Mars не содержит.
- ESA PLATO: старт на Ariane 6, страница ESA: "planned for April 2027", новость — "early 2027" (во вторичных источниках январь/март 2027). Тип: company/agency schedule. [Ч] — [ESA PLATO](https://www.esa.int/Science_Exploration/Space_Science/PLATO). Другие миссии ESA 2027 (Vega-C CO2M-B Q1 2027, Galileo на Ariane 6) — только вторично [В].
- Солнечное затмение 2 августа 2027: полное; максимум 6 мин 23 с в Египте; полоса: Гибралтар, север Африки, Египет, Саудовская Аравия, Йемен, Сомали; Испания — единственная страна Европы с полнотой (Сеута до 4 мин 48 с). Тип: scheduled fact (астрономический расчёт). [Ч] — [IGN España](https://astronomia.ign.es/en/web/guest/eclipses-de-sol-y-luna/eclipse-total-sol-de-2-de-agosto-2027).
- Helion (company roadmap): электричество для Microsoft от завода Orion в 2028 ("remains on track"); D-T синтез 150 млн °C заявлен в феврале 2026; Polaris пока без чистого прироста энергии; оценка компании $15.5 млрд, привлечено более $1.5 млрд [В] — [GeekWire](https://www.geekwire.com/2026/helion-hits-15-5b-valuation-with-465m-in-new-cash-to-commercialize-fusion-this-decade/). Финальные разрешения штата не подтверждены.
- IHME (Lancet 2024, GBD 2021 forecast): мировая продолжительность жизни 73.6 (2022) -> 78.1 (2050); HALE 64.8 -> 67.4; диабет — №3 по бремени к 2050. Тип: scientific projection. [В] — [News-Medical](https://www.news-medical.net/news/20240516/Global-life-expectancy-to-rise-by-nearly-5-years-by-2050-GBD-2021-study-predicts.aspx). Прогнозов IHME именно на 2027 не найдено.
- GLP-1 рынок (sell-side/IQVIA): IQVIA (2025) оптимистичный сценарий $60 млрд расходов на препараты от ожирения в 2029; по Reuters IQVIA перенесла ориентир рынка около $130 млрд с 2028 на 2034; Pfizer CEO ждёт $150 млрд к 2030. Тип: sell-side/industry forecast, разброс большой. [В] — [Reuters via TBS](https://www.tbsnews.net/world/global-economy/weight-loss-drug-forecasts-jump-150-billion-supply-grows-878826), [MHE](https://www.managedhealthcareexecutive.com/view/iqvia-predicts-spending-on-obesity-drugs-could-reach-60-billion-by-2029-pbmi-2025). Статус orforglipron и данные IQVIA 2026 не подтверждены.
- Unitree (company data): IPO на STAR Market 19 авг 2026 (+629% в дебюте); по проспекту 5 632 гуманоида продано за 2023-2025, более 5 500 в 2025; цель 2026: 10-20 тыс.; пятилетняя цель 75 тыс. гуманоидов в год; 74% выручки гуманоидов — исследования и образование. [В] — [China Daily/SSE](https://english.sse.com.cn/news/newsrelease/voice/c/c_20260811_10828578.shtml) и сводка поиска. Согласуется с IFR (около 7 тыс. всего в мире в 2025). Figure: подтверждённых целей 2026 не найдено.

## СВОДНАЯ ТАБЛИЦА: official forecast vs roadmap/company target (по проверенному)
| Пункт | Тип | Значение | Известный слип или сдвиг | Проверка |
|---|---|---|---|---|
| WMO: хотя бы один год 2026-30 выше 1.5°C | official forecast | 91%; рекорд 86%; среднее 5 лет выше 1.5: 75% | — | [П] |
| NOAA CPC Эль-Ниньо до JFM 2027 | official forecast | сильное-очень сильное, более 83% | — | [Ч] |
| Carbon Brief: 2027 рекорд | scientific projection | 96%, около 1.74°C | апр-ноя 2026 прогноз на 2026 вырос с 19% до 67% | [Ч] |
| Met Office на 2026 | official forecast | 1.46 (1.34-1.58) | оценка Carbon Brief около 1.52 | [Ч] |
| UNEP Gap 2026 | scientific projection | 2.8°C по текущей политике | — | [Ч] |
| IEA OMR окт 2026: нефть 2027 | official forecast | спрос +2 mb/d, но на 0.6% ниже 2025; предложение +7.7 mb/d | довоенный прогноз профицита 2026 отменён войной | [Ч] |
| IEA Renewables 2026 | official forecast | около 4 800 ГВт за 2026-31 | — | [Ч] |
| OECD-FAO 2026-35 | official forecast | реальные цены стабильны; выбросы +6.5% | сценарий 2027: удобрения +17% к базе | [П] |
| UN WPP 2024 | scientific projection | пик 10.3 млрд в 2080-х | следующая ревизия не подтверждена | [П] |
| PABS annex | regulatory date | IGWG9 2-13 нояб 2026; WHA80 май 2027 | срок WHA79 (май 2026) не выполнен | [П] |
| NIST IR 8547 | regulatory date | deprecated после 2030, disallowed после 2035 | draft 2024 -> final 27 окт 2026 | [П] |
| COP31 / COP32 | scheduled fact | Анталья 9-20 нояб 2026 / Аддис-Абеба 2027 | — | [В]/[Ч] |
| Затмение 2 авг 2027 | scheduled fact | 6 мин 23 с в Египте | — | [Ч] |
| Artemis III | official schedule | LEO-тест 2027, "no earlier than" середина 2027 | посадка перенесена на Artemis IV (2028) | [Ч] |
| IFR гуманоиды | industry body | около 7 000 в 2025 | — | [П] |
| Goldman гуманоиды | sell-side | 75 тыс. (2026), 890 тыс. (2030), 6.5 млн (2035) | прогноз 2035 повышен с 1.38 млн | [В] |
| Tesla Optimus | company roadmap | внешние поставки около конца 2027 | цель 10 000 шт. в 2025 не выполнена | [Ч]/[В] |
| Tesla Robotaxi | company roadmap | 6 городов, Cybercab клиентам до конца 2026 | обещание убрать мониторов к концу 2025 не выполнено | [Ч]/[В] |
| Waymo | company roadmap | цель 1 млн поездок/нед. к концу 2026 | подтверждения нет | [В] |
| IBM Kookaburra/Cockatoo/Starling | company roadmap | 2026 / 2027 / 2029 | изменений не найдено | [Ч]/[В] |
| Quantinuum Apollo | company roadmap | 2029 | риск сдвига (аналитики) | [В] |
| GRI Quantum Threat | expert survey | CRQC за 10 лет 28-49% | — | [Ч] |
| CFS SPARC | company roadmap | работа и Q>1 в 2027 | исходный план 2018: первая плазма 2025 | [Ч]/[В] |
| ITER | official programme | SRO 2034, D-T 2039 | план 2016: первая плазма 2025 | [П] |
| Helion Orion | company roadmap | электричество 2028 | не подтверждено | [В] |
| Insilico rentosertib | company roadmap | Phase III стартовал сент 2026 | — | [Ч] |
| Isomorphic | company roadmap | первые клинические испытания до конца 2026 | сдвиг с конца 2025 | [Ч] |
| Starship на Mars (окно 2026) | company roadmap | не запланировано | Musk 2024: "in 2 years"; 2025: 50-50 | [В] |
| China Moon | state target | высадка до 2030 | — | [Ч] |
| PLATO (ESA) | agency schedule | апрель 2027 (ESA) / "early 2027" | источники расходятся | [Ч] |
