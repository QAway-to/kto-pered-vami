# Рынок труда, навыки и ИИ: первоисточники на 2027 (по состоянию на 6 ноября 2026) — ЧАСТИЧНЫЙ раунд 2

СТАТУС: работа прервана достижением лимита использования модели («5-hour limit», сброс в 18:20 Asia/Tbilisi). Проверено по сырому тексту только ILO и WEF. Остальные блоки (OECD, IMF, World Bank, MGI, Goldman, Stanford/Yale/Fed/Anthropic/OpenAI/Indeed/ADP/Challenger, BLS, LinkedIn/Lightcast/PwC) в этом раунде НЕ открывались: их цифры остаются как в первом раунде (метки [Ч]/[В]) и не должны считаться верифицированными. Метки проверки: [П] сырой первичный текст прочитан; [Ч] частично/через сводку; [В] только вторичное. Типы: прогноз, сценарий, опрос ожиданий, измеренные данные, оценка экспозиции, заявление заинтересованной стороны.

Техника, которая сработала: (1) страницы ilo.org и weforum.org читаются через mcp__Claude_Browser__get_page_text/javascript_tool; (2) PDF — через WebFetch (файл сохраняется в tool-results), затем локальный pdftotext -layout. WebFetch на ilo.org один раз выдал «Unable to verify domain», повтор сработал. PDF WEF Future of Jobs 2025 (www3.weforum.org) больше 10 МБ и по WebFetch не берётся (таймаут 300 с, затем maxContentLength); вместо него читаются HTML-главы отчёта.

## 1. ILO: безработица 2026/2027, майский сценарий, экспозиция к GenAI

### Takeaway
Базовый прогноз ILO (14.01.2026): мировая безработица 4,9% в 2025 и 2026, 4,8% в 2027 по таблице (по тексту: рост на 1 млн человек к 2027, изменение ставки 2026–2027 всего −0,02 п.п., в таблице −0,1 из-за округления). Майский сценарий нефти (18.05.2026) — отдельный сценарий, не прогноз: +0,1 п.п. в 2026 и +0,5 п.п. в 2027 безработицы. Экспозиция к GenAI по ILO (май 2025) не обновлялась в 2026 в найденном; ИИ в ILO — риск и «экспозиция», без числа потерь на 2027.

### Cited Findings
- Прогноз [П]. Employment and Social Trends 2026, 14.01.2026, Таблица 1.1 (PDF-стр. 26, источник: «ILO modelled estimates, November 2025»): ставка безработицы, весь мир — 4,9 (2024), 4,9 (2025), 4,9 (2026), 4,8 (2027); число безработных, млн — 182,9; 184,2; 185,8; 186,9. Молодёжь (15–24): 12,3; 12,4; 12,3; 12,3 (ставка) и 66,2; 67,3; 67,5; 68,0 (млн) — [ILO, Employment and Social Trends 2026](https://www.ilo.org/publications/flagship-reports/employment-and-social-trends-2026). Горизонт 2026–2027. Примечание: в публичной таблице подписи строк (World/Low-income/…) разнесены при извлечении текста, значения молодёжи и мужчин/женщин по строкам нужно сверять по самой таблице; строки «Total World» и «Youth World» считаю надёжными по совпадению с текстом (12,4% в 2025).
- Прогноз [П], текст главы 1: «The global unemployment rate was estimated at 4.9 per cent in 2025, unchanged from 2024, and is projected to remain at a similar level until 2027»; «with a rise of 1 million in 2027 due to labour force growth»; jobs gap 408 млн в 2026 (около 403 млн в 2025), ставка jobs gap 10,1% в 2026; участие в рабочей силе снижается примерно на 0,2 п.п. в год до 60,5% в 2027 — тот же PDF, Key messages главы 1 и раздел «Unemployment and youth NEET» (вложен файл: [PDF в ILO repository](https://researchrepository.ilo.org/view/delivery/41ILO_INST/13147301370002676)). Молодёжная безработица «projected to remain close to that level through 2027»; NEET до 2027 «increasing modestly».
- Измеренные/прогнозные данные [П], пресс-релиз 14.01.2026: 4,9% = 186 млн в 2026; молодёжная безработица 12,4% в 2025; NEET около 260 млн; «While the full impact of AI on youth employment remains uncertain, its potential magnitude warrants close monitoring» — [ILO news](https://www.ilo.org/resource/news/global-job-quality-stagnates-despite-resilient-growth).
- Оценка экспозиции/выводы [П], глава 1 (стр. 6–7 печатного текста): «The latest wave of generative AI tools has not yet fundamentally reshaped employment patterns» (ссылка на del Rio-Chanona и др. 2025), «current analyses do not suggest that entire occupations will be automated away» (Gmyrek и др. 2025); конкретные группы — молодые работники и высококвалифицированные IT — могут быть затронуты сильнее (ссылки на Brynjolfsson–Chandar–Chen 2025 и Challenger 2025); фирмы колеблются с наймом из-за неопределённости. Рис. 1.9: доля занятости с высокой экспозицией для молодых с высшим образованием в мире 11,1% (сред. экспозиция 18,4%), для других молодых 8,3%?; точные подписи столбцов в извлечённом тексте перемешаны — использовать только как «выше у молодых с высшим образованием, особенно в странах с высоким доходом»; сверка рисунка по PDF не завершена.
- Сценарий [П], ILO brief «Employment and Social Trends: May 2026 Update», 18.05.2026, стр. 1 (Key messages): при росте цены нефти примерно на 50% относительно среднего января–февраля 2026 (шок распределён на март–май 2026) — часы работы −0,5% (2026) и −1,1% (2027), то есть 14 и 38 млн полных ставок; реальный трудовой доход −1,1% и −3,0% (около 1,1 и 3,0 трлн USD); безработица +0,1 п.п. (2026) и +0,5 п.п. (2027), то есть около +5 млн и +20 млн безработных. Арабские государства: часы −1,3% (быстрая деэскалация), −3,7% (затяжной конфликт), −10,2% (жёсткая эскалация). АТР: часы −0,7% и −1,5%, реальный доход −1,5% и −4,3%. Формулировка ILO: результаты «scenario-based estimate rather than a forecast» (стр. 3) и «not intended to predict the future course of the crisis» (стр. 2) — [ILO brief PDF](https://www.ilo.org/sites/default/files/2026-06/Brief_Employment%20and%20Social%20Trends.pdf); страница публикации: [ILO, Growing labour market risks of the Middle East crisis](https://www.ilo.org/publications/growing-labour-market-risks-middle-east-crisis). Технический отчёт (PDF сохранён, текст не читал): [Technical note](https://www.ilo.org/sites/default/files/2026-05/Technical%20Note%20EST%20May%202026%20Update.pdf).
- Оценка экспозиции [П], ILO Working Paper 140, 20.05.2025, резюме: «Globally, one in four workers are in an occupation with some GenAI exposure»; 3,3% глобальной занятости в высшей категории (градиент 4): женщины 4,7%, мужчины 2,4%; в странах с высоким доходом 9,6% женщин против 3,5% мужчин; общая экспозиция 11% занятости в LIC против 34% в HIC; доля градиентов 1–3 вместе 20,5%; средний балл автоматизации 0,29 (2025) против 0,30 (2023); 29 753 задачи польской классификации, 52 558 оценок, опрос 1 640 работающих. «Most jobs will be transformed rather than made redundant» — [ILO WP140, abstract и раздел выводов](https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure); [исследовательская справка](https://www.ilo.org/publications/generative-ai-and-jobs-2025-update).
- Оценка экспозиции (2026), [В]: ILO Working Paper 166 «Disruption without Dividend?» (Gmyrek, Viollaz, Winkler; фон для World Development Report 2026, 135 стран; развивающиеся страны получают разрыв раньше, чем выигрыш в производительности) — найдено только через сводку поиска, документ не открыт; DOI 10.54394/00033147.

### Inferences
- Для 2027 у ILO есть две «цифры»: базовая 4,8–4,9% (почти без изменений) и сценарная +0,5 п.п. от нефтяного шока. Они не конкурируют: сценарий не вошёл в базу и привязан к нефти, а не к ИИ.
- Источников «ILO-прогноза потерь от ИИ на 2027» нет; ILO прямо говорит, что влияние на молодёжь неопределённо.

### Gaps
- Не найдено более позднего обновления Trends (сентябрь–октябрь 2026) — по поиску ничего нет; страницу ilo.org/research-and-publications не листал.
- Не прочитан Technical Note и Global Employment Trends for Youth 2026 (август 2026; цифры 12,3% в 2026–2027 из первого раунда подтверждены только таблицей Trends 2026, не самим молодёжным докладом).
- Рисунок 1.9 и числа по Arab States/Asia — не сверены построчно.

## 2. WEF Future of Jobs 2025 и более новое

### Takeaway
Future of Jobs 2025 — опрос ожиданий работодателей (1 043 компании, более 14,1 млн работников, май–сентябрь 2024), горизонт 2025–2030, без вех 2027. Ключ: 170 млн создано, 92 млн вытеснено, нетто +78 млн (7% занятости); 39% навыков изменятся; 41% работодателей ждут сокращения штата из-за ИИ. Новее: сценарный документ WEF «Four Futures for Jobs in the New Economy» (7.01.2026), горизонт 2030.

### Cited Findings
- Опрос ожиданий [П], резюме (Key findings) на странице отчёта: «job creation and destruction ... will amount to 22% of today's total jobs»; создание 14% от текущей занятости = 170 млн, вытеснение 8% = 92 млн, нетто +7% = 78 млн; «two-fifths (39%) of their existing skill sets will be transformed or become outdated» в 2025–2030 (против 44% в 2023 и 57% в 2020); 50% работников прошли переобучение (41% в 2023); 63% работодателей называют разрыв в навыках главным барьером; 85% планируют приоритет апскиллинга, 70% наём новых навыков, 40% сокращения при устаревании навыков, 50% перевод внутри; 59 из 100 работников нуждаются в обучении к 2030 (29 апскилл на месте, 19 с перемещением, 11 без шансов); «half of employers plan to re-orient their business in response to AI, two-thirds plan to hire talent with specific AI skills, while 40% anticipate reducing their workforce where AI can automate tasks» — [WEF, The Future of Jobs Report 2025 (digest)](https://www.weforum.org/publications/the-future-of-jobs-report-2025/digest/)
- Опрос ожиданий [П], глава 4 «Workforce strategies»: 86% работодателей ждут трансформации бизнеса ИИ и обработкой информации к 2030 (финансы 97%, электроника 95%); 77% планируют переобучение; 69% наём специалистов по проектированию ИИ, 62% наём умеющих работать с ИИ, 49% перестройка бизнес-модели, 47% перевод сотрудников; «a significant share (41%) also expect to downsize their workforce as AI capabilities to replicate roles expand» (отдельно 41% — сокращения из-за устаревания навыков). Расхождение с резюме (40%) — разные формулировки/округления; в обоих случаях речь об ожиданиях работодателей — [WEF, глава 4](https://www.weforum.org/publications/the-future-of-jobs-report-2025/4-workforce-strategies). Закрывает проверку «41%» из первого раунда: цифра подтверждена [П] (в первом раунде помечена как непроверенная).
- Методология [П], Appendix: опрос Future of Jobs 2024, 38 вопросов, 12 языков, сбор мая–сентября 2024, Qualtrics; целевые компании от 500 сотрудников; «1,043 unique responses by global companies, collectively representing more than 14.1 million employees»; вне охвата малые предприятия и неформальный сектор; занятость через O*NET/ISCO; число 55 экономик и 22 отрасли — по главе о выборке, в Appendix строкой не проверил — [WEF, Report methodology](https://www.weforum.org/publications/the-future-of-jobs-report-2025/appendix-6d9e5fce68)
- Нумерации главы 2 (Jobs outlook) и вех 2027 [Ч]: ссылка на главу есть ([2. Jobs outlook](https://www.weforum.org/publications/the-future-of-jobs-report-2025/2-jobs-outlook)), текст не извлекался; специфичных меток 2027 в прочитанных частях нет — все цифры привязаны к 2030.
- Сценарий [Ч], WEF «Four Futures for Jobs in the New Economy: AI and Talent in 2030», белая книга, 7.01.2026, второй выпуск серии Scenarios for the Global Economy Dialogue Series; два измерения — темп развития ИИ и готовность рабочей силы; четыре сценария: Supercharged Progress, The Age of Displacement, Co-Pilot Economy, Stalled Progress; в 2026 серия продолжится — страница публикации прочитана [П], текст PDF не читал — [WEF, Four Futures](https://www.weforum.org/publications/four-futures-for-jobs-in-the-new-economy-ai-and-talent-in-2030); PDF (не открыт): https://reports.weforum.org/docs/WEF_Four_Futures_for_Jobs_in_the_New_Economy_AI_and_Talent_in_2030_2025.pdf. Цифры 54%/24% из Executive Opinion Survey 2024 — только по сводке поиска [В].

### Inferences
- «Нетто +78 млн» — результат экстраполяции ответов работодателей на глобальную занятость (с исключением малого бизнеса и неформалов); не измерение и не прогноз ИИ-эффекта отдельно.
- Сценарии 2026 WEF не содержат вероятностей; это упражнение на устойчивость, их нельзя цитировать как прогноз.

### Gaps
- Не прочитан PDF Four Futures; не проверено, вышло ли у WEF в 2026 что-то ещё про рынок труда с горизонтом 2027 (Chief Economists Outlook упоминается в сводке поиска, не открыт).
- PDF Future of Jobs 2025 (www3.weforum.org/docs/WEF_Future_of_Jobs_Report_2025.pdf) не удалось получить (более 10 МБ); номера страниц PDF для цифр не указаны, только главы.

## 3–8. OECD, IMF, World Bank; MGI; Goldman; молодёжный рынок (Stanford, Yale, ФРС, Anthropic, OpenAI, Indeed, ADP, Challenger); BLS; LinkedIn/Lightcast/PwC; вехи 2027

### Takeaway
НЕ ВЫПОЛНЕНО в этом раунде из-за лимита использования модели. Единственное, что переносится без изменений, — цифры первого раунда с их исходными метками; ни одна не получила статус [П].

### Cited Findings
- Нет новых верифицированных находок по этим блокам. См. раздел «Исправления» — по каждому пункту статус «не проверено».

### Inferences
- Для итогового отчёта на данный момент достаточно первичных данных только по ILO и WEF; остальное нельзя называть «проверенным по первоисточнику».

### Gaps
Список того, что осталось (в порядке приоритета для повторного запуска): Goldman (6–7% против более 9%, −16 тыс. в месяц, наличие числа на 2027); BLS EP 2025–35 (разработчики ПО, программисты, поддержка клиентов; последняя безработица, безработица молодых выпускников; страницы bls.gov читаются через браузер); Stanford «Canaries» (все версии, август 2026 и позже; страница уже читалась в первом раунде [ОТКРЫТ]); Yale Budget Lab, NY Fed (июнь 2026), St. Louis Fed, Dallas Fed, Fed Board, Anthropic Economic Index (2026), OpenAI GDPval, Indeed Hiring Lab, ADP, Challenger; OECD Employment Outlook 2026 (июль) и IMF (SDN 2024 «Gen-AI: Artificial Intelligence and the Future of Work» как источник 40%/60%; обновления 2026); World Bank (WDR 2026 и работы по ИИ и развивающимся странам); MGI «Agents, robots, and us» (ноябрь 2025) и обновления 2026; LinkedIn, Lightcast, PwC AI Jobs Barometer (премия за навыки ИИ).

## Промежуточные исправления (после ILO и WEF; итоговый раздел «Исправления к первому раунду» — в конце файла)

- ILO: безработица 4,9% в 2026 (около 186 млн) — ПОДТВЕРЖДЕНО [П] (Таблица 1.1: 185,8 млн; пресс-релиз: 186 млн). УТОЧНЕНО: первый раунд писал «цифра 2027 не найдена» — теперь есть: 4,8% (таблица), 186,9 млн, +1 млн к 2027; ставка 2026–2027 −0,02 п.п.
- ILO: jobs gap 408 млн — ПОДТВЕРЖДЕНО [П] (около 403 млн в 2025; ставка 10,1% в 2026).
- ILO: название издания «Employment and Social Trends 2026» — ПОДТВЕРЖДЕНО [П] (не «World Employment and Social Outlook»).
- ILO: молодёжная безработица 12,4% (2025), 12,3% 2026–2027 — ПОДТВЕРЖДЕНО [П] по Trends 2026 (Таблица 1.1); сам доклад Youth 2026 (август) не читал. NEET 20,0% (257 млн; в пресс-релизе «около 260 млн») — подтверждено.
- ILO май 2026: часы −0,5%/−1,1%, 14/38 млн ставок, доход −1,1%/−3,0%, безработица +0,1/+0,5 п.п., +5/+20 млн, Арабские государства −1,3/−3,7/−10,2%, АТР −0,7/−1,5% и −1,5/−4,3% — ВСЁ ПОДТВЕРЖДЕНО [П] по brief (стр. 1). Это сценарий, не прогноз (формулировка ILO подтверждена на стр. 3).
- ILO GenAI: 1 из 4; 3,3%; женщины 4,7%, мужчины 2,4%; средний балл 0,29 против 0,30; около 30 тыс. задач (29 753); 11% LIC против 34% HIC — ПОДТВЕРЖДЕНО [П] по WP140. Обновления после мая 2025 не найдено (кроме WP166 [В]).
- WEF: 170 млн создано, 92 млн вытеснено, +78 млн, 22% структурный сдвиг, 39% навыков, 63% барьер — ПОДТВЕРЖДЕНО [П]. «Около 40%» навыков в первом раунде — уточнено: 39%.
- WEF: «41% планируют сокращения из-за ИИ» — ПОДТВЕРЖДЕНО [П] (глава 4; резюме даёт 40%).
- WEF: выборка «около 1000 работодателей» — УТОЧНЕНО: 1 043 ответа, 14,1 млн работников, компании от 500 человек; 55 экономик/22 кластера в Appendix не проверены.
- WEF: «нет издания новее» — ОПРОВЕРГНУТО: есть Four Futures (7.01.2026), см. раздел 2; нового Future of Jobs нет (не найдено).
- OECD (4,9% до 2027; 72,1%; 76,7%; 2,2% реальные зарплаты), IMF 40%/60%, World Bank — НЕ ПРОВЕРЕНО в этом раунде.
- MGI (57% часов, 2,9 трлн USD) — НЕ ПРОВЕРЕНО.
- Goldman (6–7%, более 9% ≈ 15 млн, −16 тыс./мес.) — НЕ ПРОВЕРЕНО; конфликт цифр не разрешён.
- Stanford −19% (12.08.2026), Yale, NY Fed (две трети — удалённая работа; 5,6%; 42%), St. Louis Fed, Anthropic Economic Index, BLS (3,5%; разработчики +10%; программисты −7%; поддержка −5%), Амодеи (28.05.2025) — НЕ ПРОВЕРЕНО в этом раунде (Stanford уже был [ОТКРЫТ] в первом раунде).
- Россия/СНГ — вне рамок этого задания.

Вкладка браузера tab-9 использовалась только мной; к моменту остановки не закрыта (закрыть не успел из-за лимита).

---
## ДОПОЛНЕНИЕ A (раунд 2, продолжение): BLS [П]

### Takeaway
BLS проекции 2025–35 прочитаны по сырой таблице: разработчики ПО +10,2%, программисты −7,3%, клиентская поддержка −5,3%, офисная поддержка −4,0%; всего +3,5%. Безработица США в октябре 2026 — 4,1%; 20–24 года — 7,5%.

### Cited Findings
- Прогноз (проекция, горизонт 2035) [П]. BLS Table 1.2 «Occupational projections, 2025–35» (занятость, тыс.): всего 170 280,8 → 176 198,5, +5 917,6, +3,5%; Computer and mathematical occupations 5 493,6 → 5 896,7, +7,3%; Software developers (15-1252) 1 717,8 → 1 892,6, +174,7, +10,2%, медианная зарплата 135 980 USD; Computer programmers (15-1251) 110,8 → 102,7, −8,1, −7,3%, зарплата 100 390; Software QA analysts and testers 187,6 → 198,2, +5,7%; Web developers 87,4 → 90,6, +3,8%; Data scientists 275,6 → 371,0, +34,6%; Information security analysts +21,0%; Customer service representatives (43-4051) 2 666,0 → 2 524,1, −141,8, −5,3%, зарплата 44 770; Telemarketers 60,9 → 47,8, −21,4%; Claims adjusters/examiners −5,5%; Paralegals −0,3%; Office and administrative support (43-0000) 18 792,7 → 18 040,5, −752,1, −4,0% — [BLS, Table 1.2](https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm)
- Прогноз [П], BLS news release «Employment Projections — 2025–2035» (страница, Last Modified 27.08.2026): рост 3,5% против 10,9% за 2015–25; вводятся «New Artificial Intelligence Exposure Categories» (теоретическая и наблюдаемая экспозиция, страница bls.gov/emp/publications/ai-exposure-categories.htm — не читал); «generative AI ... may limit demand for some jobs in the arts, design, entertainment, sports, and media»; офисная поддержка падает быстрее всех группа (−4,0%, −752 100 — больше всех), продажи −1,4%, производство −0,4%; рост ИИ ожидается и поддержит спрос в вычислительных профессиях. BLS предупреждает о неопределённости долгосрочных проекций («Interpreting the Employment Projections») — [BLS release](https://www.bls.gov/news.release/ecopro.nr0.htm)
- Измеренные данные [П], BLS Employment Situation, октябрь 2026 (страница обновлена 06.11.2026): занятость вне с/х +165 000; безработица 4,1% (сентябрь 4,2%); 7,1 млн безработных; диапазон 4,1–4,3% с марта; участие 61,9%, E/P 59,3%; неполная занятость по экономическим причинам 4,8 млн (+339 тыс.) — [BLS Employment Situation](https://www.bls.gov/news.release/empsit.nr0.htm). Таблица A-10: безработица 20–24 года (с/к): июнь 7,1; июль 7,1; авг 7,1; сент 8,0; окт 7,5%; 25–34 года: 4,6; 4,6; 4,3; 4,3; 4,5%; общий 16+: 4,2; 4,1; 4,1; 4,2; 4,1% (данные октября 2025 не собирались из-за шатдауна) — [BLS Table A-10](https://www.bls.gov/news.release/empsit.t10.htm)

### Inferences
- Первый раунд: «разработчики около +10%, программисты −7%, поддержка −5%» — подтверждается, но точно +10,2 / −7,3 / −5,3. «Против +17,9% в проекции 2023–33» не проверял.
- Проекции — модельные, не измерения; профессиональный разрез ИИ-эффекта BLS даёт только текстом.

### Gaps
- Безработица «недавних выпускников» — BLS не публикует; брать NY Fed (не открыт). Дата выхода проекций точно не установлена (страница изменена 27.08.2026, заявлено «сентябрь» в задании).
- ai-exposure-categories.htm не прочитан.

---
## ДОПОЛНЕНИЕ B: Goldman Sachs Research

### Takeaway
Конфликт «6–7% против более 9%» объясняется разными мерами: 6–7% — базовое «displaced» (диапазон 3–14%, горизонт ~10 лет), около 9% (≈15 млн) — «reallocated» в расшифровке подкаста Goldman Sachs Exchanges, не прочитанной в оригинале. «−16 тыс. рабочих мест в месяц» — нетто-оценка апреля 2026; к 29.05.2026 трекер Goldman снизил её до ≈11 тыс. из-за стройки дата-центров. Числа на 2027 у Goldman нет.

### Cited Findings
- Прогноз [П], Goldman Sachs Research, 18.03.2026, Joseph Briggs: базовый срок широкого внедрения около 10 лет, «6-7% of workers will be displaced during that transition period»; при растяжении на десятилетие безработица +0,6 п.п.; «no significant AI-led changes in the employment mix across the whole US economy have shown up in labor data»; ИИ может автоматизировать задачи на 25% рабочих часов США; в мире 300 млн рабочих мест экспонированы; безработица США оценена в 4,5% по итогам 2026 (с 4,3% в январе); «The big story in 2026 in labor will be AI»; молодые на входе в знание-/контентные профессии пострадают больше, «this is not a foregone conclusion» — [Goldman, How Will AI Affect the US Labor Market?](https://www.goldmansachs.com/insights/articles/how-will-ai-affect-the-us-labor-market)
- Прогноз [П], Goldman Sachs Research, 13.08.2025 (Briggs, Dong): 6–7% вытеснения при широком внедрении, диапазон 3–14%; ИИ поднимет уровень производительности на ~15% при полном внедрении → безработица на 0,5 п.п. выше тренда в переходный период; 0,3 п.п. безработицы на каждый 1 п.п. технологического прироста производительности, эффект обычно исчезает через два года; при текущих кейсах под риском 2,5% занятости США; профессии повышенного риска — программисты, бухгалтеры и аудиторы, юр. и админ. помощники, клиентская поддержка; «no significant statistical correlation between AI exposure and ... job growth, unemployment rates ...»; безработица 20–30-летних в технологически-экспонированных профессиях +почти 3 п.п. с начала 2025; 9,3% компаний используют GenAI в производстве — [Goldman, How Will AI Affect the Global Workforce?](https://www.goldmansachs.com/insights/articles/how-will-ai-affect-the-global-workforce)
- Измерение/модельная оценка [Ч], Fortune 01.06.2026 о AI Adoption Tracker Goldman (вышел 29.05.2026, Dong, Briggs): два месяца назад Goldman оценивал нетто-потери ИИ в ≈16 000 рабочих мест в месяц, теперь ≈11 000; разница из-за стройки дата-центров (+212 000 рабочих мест с 2022, ≈9 000 в месяц); объявленные корпорациями увольнения, прямо отнесённые к ИИ: 21 900 в апреле 2026 (максимум с начала подсчёта в 2023), 136 000 за три года; 24% компаний Russell 3000 упомянули ИИ и труд на звонках Q1 2026; слабая положительная корреляция внедрения ИИ и безработицы до 30 лет по отраслям, но безработица молодых техработников вернулась к общему уровню по технологическому сектору; 19,5% американских заведений используют ИИ (Census), ожидается 22,7% через шесть месяцев — [Fortune, 01.06.2026](https://fortune.com/2026/06/01/how-many-jobs-is-ai-destroying-goldman-sachs-11000-per-month-gen-z-economy/)
- Оценка [В], апрель 2026 (заметка Elsie Peng от 24.04.2026 по пересказам): AI снизил ежемесячный прирост занятости на ≈16 000 (подстановка около −25 000, дополнение около +9 000), безработица +0,1 п.п.; распределяется на молодых и менее опытных — [Fortune, 06.04.2026](https://www.fortune.com/2026/04/06/ai-tech-displacement-effect-gen-z-16000-jobs-per-month) (не открыт), [Allwork](https://allwork.space/2026/04/ai-eliminating-16000-u-s-jobs-every-month-goldman-sachs-reports/) (не открыт). Источник в первом раунде (goldmansachs.com/pdfs/.../an-ai-job-apocalypse/report.pdf): WebFetch — HTTP 403; из браузера файл скачивается (200, 1,3 МБ), но парсить PDF нечем (CSP блокирует pdf.js) — текст не прочитан.
- Заявление/подкаст [В], Goldman Sachs Exchanges «How Will AI Impact the Labor Market?» (расшифровка): Acemoglu — «around nine percent of all workers in the US will be reallocated»; Briggs — «15 million workers» — по сводке поиска; расшифровка (PDF) 403 — [Goldman Exchanges transcript](https://www.goldmansachs.com/pdfs/insights/goldman-sachs-exchanges/how-will-ai-impact-the-labor-market/transcript.pdf) (не прочитана).

### Inferences
- Разрешение конфликта: 6–7% = вытесненные при базовом сценарии, написанном Goldman Research (Briggs, Dong); «9%» (≈15 млн) — слова в подкасте, термин «reallocated», сценарий с +15% производительности; в первом раунде «>9% в версии на июнь 2026» не подтверждается: статей Goldman с таким числом на сайте в 2026 не найдено. Считать 9% непроверенным для Research-публикаций.
- −16 тыс. и −11 тыс. — нетто-оценки текущего эффекта (подстановка минус дополнение минус/плюс стройка), а не прогноз; с 2027 они не связаны.
- Goldman — банк, публикует для клиентов; прогнозная часть — оценка заинтересованной стороны.

### Gaps
- Прямого числа Goldman про 2027 нет; свежий (август–октябрь 2026) AI Adoption Tracker не искал.
- Оригиналы report.pdf (16 тыс.) и расшифровки (9%) не прочитаны.

---
## ДОПОЛНЕНИЕ C: Stanford Canaries и Yale Budget Lab [П]

### Takeaway
Stanford (ADP): разрыв занятости 22–25-летних в самых ИИ-экспонированных профессиях 19% (июнь 2026), было 15% (июль 2025), «не широкое вытеснение»; дашборд обновлён 21.10.2026. Yale Budget Lab (14.10.2026): профессиональная структура не меняется явно в связке с ИИ, использование ИИ не связано с занятостью/безработицей.

### Cited Findings
- Измеренные данные (описательные) [П], Stanford DEL, 12.08.2026, ревизия «Canaries in the Coal Mine? Six Facts…» (Brynjolfsson, Chandar, Chen; данные ADP): «We do not see widespread, economy-wide job displacement associated with AI»; занятость 22–25 в высоко-экспонированных профессиях «about 19% below» контрфактического уровня; 15% на векторе июля 2025, 19% на июнь 2026; канал — меньше найма, а не больше увольнений; падение сосредоточено там, где ИИ автоматизирует, а не дополняет; базовая зарплата пока не затронута; новое: различие кодифицированного и неявного знания (падение у молодых в кодифицированных профессиях, рост у опытных в «tacit»); женщины в среднем сильнее экспонированы; «These are descriptive patterns, not causal estimates»; разрыв уменьшается при учёте образования, часть различий видна до массового GenAI, оценки в ADP больше, чем в национальных опросах; поправки в конвейере данных делают оценки при контроле найма фирм более чувствительными к спецификации; ссылка на Tucker 2026 (Census Bureau): административные данные «broadly consistent»; PDF: [Canaries_August2026.pdf](https://digitaleconomy.stanford.edu/app/uploads/2026/08/Canaries_August2026.pdf) (сам PDF не читал) — [Stanford DEL, 12.08.2026](https://digitaleconomy.stanford.edu/news/canariesaug26/)
- Измеренные данные [П], Canaries Dashboard, «Last updated October 21, 2026», обновляется ежемесячно (данные релиза июля 2026: 22–25 лет = 7,4% занятости в выборке в ноябре 2022; самые экспонированные 20% профессий = 38,3% выборки): ранние карьеры в двух самых экспонированных группах — заметное снижение; разработчики ПО и клиентская поддержка (обе в верхней группе экспозиции) — падение у 22–25 и, в меньшей мере, у следующей возрастной группы, рост у старших; домашний персонал по уходу (home health aides) — рост у 22–25. Конкретных чисел по сентябрю 2026 в тексте нет (они в графиках) — [Stanford Canaries Dashboard](https://digitaleconomy.stanford.edu/project/indicators/canaries-dashboard/)
- Выпуск 2025 (13%) в этом раунде не открывался; прежний раунд называет 13% во вторичных пересказах — оставить как [В].
- Измеренные данные [П], Yale Budget Lab, «Tracking the Impact of AI on the Labor Market», 14.10.2026 (ключевые выводы; основной текст страницы не отрисовался, только Key Takeaways): профессиональная структура «not yet changing in ways that clearly align with the introduction of AI»; «Measures of AI usage show no connection to changes in employment or unemployment»; синтетический diff-in-diff по экспозиции «does not yet clearly indicate an AI-related labor market footprint» — [Yale Budget Lab](https://budgetlab.yale.edu/research/tracking-impact-ai-labor-market)
- Измеренные данные [П], Yale Budget Lab, 01.10.2025 (Gimbel, Kinder, Kendall, Lee): за 33 месяца после ChatGPT профессиональная смесь изменилась лишь примерно на 1 п.п. быстрее, чем в эпоху интернета (≈7% работников к 2002 против 1996), сдвиги начались до 2022; «measures of exposure, automation, and augmentation show no sign of being related to changes in employment or unemployment» — [Yale Budget Lab, Current State of Affairs](https://budgetlab.yale.edu/research/evaluating-impact-ai-labor-market-current-state-affairs)
- Другие страницы Budget Lab (не открыты): «AI Is Probably Not (Yet) the Reason for Labor Market Weakening» (https://budgetlab.yale.edu/research/ai-probably-not-yet-reason-labor-market-weakening), «Labor Market AI Exposure: What Do We Know?», «What We Do and Don't Know…».

### Inferences
- Что поддерживает «кризис джунов»: Stanford 19% (ADP, канал найма, тенденция растёт), Goldman (модельная оценка нагрузки на молодых), ILO (предварительные данные).
- Что ослабляет: Yale (на уровне экономики следа нет), собственные оговорки Stanford (описательно, зависит от образования и спецификации, ADP-выборка завышает относительно опросов).
- Оба подхода измеряют разное: Stanford — молодые в экспонированных профессиях по payroll; Yale — всю смесь профессий и безработицу по опросам CPS.

### Gaps
- PDF Stanford не прочитан (точные таблицы, оценки Eloundou, коэффициенты); число по версии 2025 года (13%) не перепроверено.
- Основной текст последнего обновления Yale (14.10.2026) не получен.

---
## ДОПОЛНЕНИЕ D: NY Fed [П]

### Takeaway
NY Fed (1.06.2026): удалённая работа объясняет 64% роста безработицы молодых выпускников, «not generative AI». Недавние выпускники 22–27 лет: безработица 5,2% в сентябре 2026 (3-мес. скользящее), недозанятость 42,5%. Пост про вакансии (14.05.2026): отдельного ИИ-спада спроса по Lightcast не видно.

### Cited Findings
- Измерение/анализ (CPS, back-of-envelope) [П], Emanuel, Harrington, Pallais, Liberty Street Economics, 1.06.2026: «remote work can explain 64 percent of the recent increase in unemployment among young college graduates»; «remote work—not generative AI—explains the bulk of the rise»; безработица до 29 лет у выпускников 3,1% в 2017–19 → 3,7% в 2022–25, у опытных 1,9% → 1,8%; в «remotable» профессиях рост ≈1 п.п. у молодых 2017–19→2022–24; разрыв сохраняется при контроле экспозиции к ИИ; оговорка: «generative AI and other factors may play a more primary role ... going forward»; на данных Fortune 500 компании — меньше обратной связи при удалёнке, фирма нанимала более опытных в распределённых командах — [NY Fed LSE](https://libertystreeteconomics.newyorkfed.org/2026/06/remote-work-leaves-younger-workers-sidelined/). Уточнение к первому раунду: «около двух третей» = 64% (подтверждено).
- Измеренные данные [П], NY Fed, «The Labor Market for Recent College Graduates», последнее обновление 2.11.2026 с данными 2026 Q3; данные CSV страницы (сезонно скорр., 3-мес. скользящее среднее, 22–27 лет с бакалавром): безработица недавних выпускников — март 2019 3,60%; ноябрь 2022 4,04%; июнь 2025 4,86%; сентябрь 2025 5,82%; декабрь 2025 5,57%; март 2026 5,61%; июнь 2026 5,64%; август 2026 5,43%; сентябрь 2026 5,23%; все выпускники (22–65) 2,77%; молодые без диплома 7,42%; все работники 3,97% (сентябрь 2026); недозанятость недавних выпускников — 42,455% (сентябрь 2026), 42,138% (август), 41,999% (июль); выпускники всех возрастов 33,68% — [NY Fed, College Labor Market](https://www.newyorkfed.org/research/college-labor-market), CSV: college-labor-unemployment-data.csv и college-labor-underemployment-data.csv. Заметка: октябрь 2025 оценён из-за пропуска данных (шатдаун).
- Измерение [П], NY Fed LSE, 14.05.2026, Audoly, Guerin, Topa (Lightcast + индекс экспозиции Anthropic): «while overall hiring has slowed ... the evidence from job postings provides little indication of a distinct AI-driven decline in labor demand»; менее 10% работников и вакансий в профессиях с экспозицией не ниже 0,4; 40% работников — нулевая экспозиция; падение вакансий в экспонированных профессиях началось до выхода ChatGPT (событийный анализ); во Втором округе больше фирм переобучают работников в экспонированных профессиях, чем сокращают найм — [NY Fed LSE, Job Postings](https://libertystreeteconomics.newyorkfed.org/2026/05/do-job-postings-show-early-labor-market-effects-of-ai/)

### Inferences
- NY Fed поддерживает «циклические/структурные» объяснения, но не исключает ИИ в будущем. Уровень безработицы выпускников (5,2–5,6%) выше довоенного 3,6%, но в 2026 не растёт: с сентября 2025 (5,8%) идёт слабое снижение.
- Важно для отчёта: разрыв «выпускник моложе 29 против опытных» не ИИ-специфичен по NY Fed, а по Stanford — ИИ-специфичен в разрезе экспозиции; методы и срезы разные.

### Gaps
- Не читался St. Louis Fed, Dallas Fed, Fed Board, NY Fed «Gen AI in workplace» (апрель 2026).

---
## ДОПОЛНЕНИЕ E: Anthropic Economic Index 2026 [Ч] (браузер заблокировал anthropic.com; страницы прочитаны через WebFetch-сводку; тип: измерения использования + опрос; издатель — заинтересованная сторона, продаёт модели)

- Измерение [Ч], Massenkoff, McCrory, «Labor market impacts of AI: A new measure», 5.03.2026: «We find no systematic increase in unemployment for highly exposed workers since late 2022»; разрыв diff-in-diff «small and insignificant»; безработица 22–25 в экспонированных профессиях плоская; различимый эффект порядка 1 п.п.; «suggestive evidence that hiring of younger workers has slowed in exposed occupations»: месячная вероятность найма в самые экспонированные профессии у молодых упала примерно на 0,5 п.п. (при ≈2% в месяц у менее экспонированных), средняя после ChatGPT на ≈14% ниже уровня 2022, «just barely statistically significant»; у старше 25 нет; 97% наблюдаемых задач Claude относятся к теоретически осуществимым для LLM; Computer Programmers покрытие 75%, Data Entry Keyers 67%; 30% работников нулевое покрытие; с ростом покрытия на 10 пунктов прогноз BLS 2024–34 ниже примерно на 0,6 п.п. — [Anthropic](https://www.anthropic.com/research/labor-market-impacts)
- Измерение [Ч], Economic Index «Learning curves», 24.03.2026: 49% профессий — не менее четверти задач выполняются с Claude (почти не изменилось); топ-10 задач 19% Claude.ai (24% в ноябре 2025) — [Anthropic](https://www.anthropic.com/research/economic-index-march-2026-report)
- Опрос ожиданий [Ч], Economic Index «Cadences», 26.06.2026: около 9 700 респондентов; 10% считают потерю своей работы вероятной или очень вероятной в ближайший год («slightly below the annual US involuntary separation rate»); более трети дают шанс потери работы младшим коллегам выше 60%; около 6 из 10 ждут более высокую долю задач ИИ на следующий год, более трети ждут «most or nearly all» задач; ранняя карьера сильнее всего тревожится; у стажа от 15 лет оценка доли задач ИИ примерно на 10 п.п. ниже — [Anthropic](https://www.anthropic.com/research/economic-index-june-2026-report)
- Январь 2026 «Economic primitives» (по сводке поиска [В]): с поправкой на успешность прирост производительности ≈1,0 п.п. в год вместо 1,8 — не открыт.
- Вывод: цифры Anthropic согласуются со Stanford (найм молодых), но сами авторы называют результаты предварительными; не прогноз 2027.
- Gaps: «Scenarios for our Economic Future» (anthropic.com/institute/econ-scenarios) найдено в поиске, не открыто.

---
## ДОПОЛНЕНИЕ F: Challenger, Gray & Christmas, октябрь 2026 [П] (выпуск 5.11.2026)

### Takeaway
Объявленные сокращения в США за 10 месяцев 2026: 617 189 (−44% к 2025); ИИ назван причиной в 121 401 (около 20%), но с осени «Market/Economic Conditions» (130 531) обогнали ИИ как главную причину 2026 года; в октябре ИИ — 1 265 (минимум года). Тип: подсчёт заявлений работодателей (публичные объявления; атрибуция ИИ — слова компаний, возможен «AI-washing»).

### Cited Findings
- Измеренные данные (объявления) [П]: «U.S.-based employers announced 43,994 job cuts in October»; с начала года 617 189 против 1 099 500 (−44%); технологии 171 501 за 10 месяцев (+21%, 28% всех); «AI has been cited in 121,401 job cut announcements so far in 2026, approximately 20% of all cuts. Since 2023 ... 193,226»; в октябре 1 265 — минимум года; «Market/Economic Conditions has overtaken Artificial Intelligence (AI) as the leading reason for job cuts in 2026»; планы найма в октябре 444 692 (+57%), сезонный найм 470 400 (+26%); цитата Challenger: «AI dominated layoff announcements through the spring and summer, but this fall companies are pointing to demand and economic conditions»; Microsoft предложил добровольный уход 60 000 сотрудникам (в итог не включено) — [Challenger, Gray & Christmas, Nov 5 2026](https://www.challengergray.com/blog/october-layoffs-at-three-year-low-seasonal-hiring-plans-up-26/)
- Расхождение: Goldman через Fortune (01.06.2026) называл «136 000 за три года» к апрелю 2026 — это собственный подсчёт Goldman на тех же объявлениях; Challenger на октябрь даёт 193 226 с 2023 — разные базы и даты, не противоречие, но числа нельзя смешивать.

### Inferences
- Для «джуниорской» истории: AI-атрибуция увольнений была пиком весной–летом 2026, к осени снизилась. Это ослабляет вывод «ускорения ИИ-увольнений к 2027», но не меряет найм.

### Gaps
- Данные по возрасту/должности у Challenger не публикуются; ноябрьский выпуск ещё не вышел (ожидается начало декабря).

---
## ДОПОЛНЕНИЕ G: Indeed Hiring Lab и PwC AI Jobs Barometer [П]

### Takeaway
Indeed (12.11.2026): вакансии в США +3,1% за год (впервые положительная динамика почти за четыре года), все технологические категории выросли, во главе разработка ПО; зарплаты разработчиков +2,9% (сентябрь). PwC (15.06.2026): средняя премия к зарплате за навыки ИИ 62% (57% годом ранее), вакансии с навыками ИИ +69% против +9% по рынку. Типы: измеренные данные по объявлениям; PwC — отчёт консалтинговой компании, продающей ИИ-услуги (заинтересованная сторона), по объявлениям, а не по зарплатам сделок.

### Cited Findings
- Измеренные данные [П], Indeed Hiring Lab «2026 Q3 US Tech Labor Market Update», Culbertson, 12.11.2026: «job postings up 3.1% in the year to October 23», «the year-over-year trend turned positive for the first time in nearly four years»; «Somewhat unexpectedly, considering the concern over AI replacement, tech job categories are contributing»; все технологические категории выше уровня год назад, но заметно ниже уровней начала 2020; рост зарплат в разработке ПО 2,9% в сентябре против 1,5% годом ранее; квиты (professional & business services) 2,1% в сентябре 2026 — [Indeed Hiring Lab](https://hiringlab.indeed.com/2026/11/12/2026-q3-us-tech-labor-market-update/) (это ослабляет тезис «технический найм умирает»; основание — объявления Indeed).
- Список свежих страниц Hiring Lab (не читались): «October 2026 Jobs Report: Some Tarnish Beneath the Headline Shine» (06.11.2026), «September 2026 JOLTS Report: Eerily Quiet» (03.11.2026), US Labor Market Snapshot October 2026 (22.10.2026) — https://hiringlab.indeed.com/
- Измеренные данные по объявлениям [П], PwC 2026 Global AI Jobs Barometer, 15.06.2026 (пресс-релиз и страница): «average wage premium for workers with AI skills ... hitting 62%, up from 57% last year» (релиз 2025 года называл 56% — расхождение в базе прошлого года не объяснено); по отраслям от 16% (госсектор) до 118% (потребительские рынки); вакансии с навыками ИИ растут на 69% против 9% всего рынка, число ИИ-вакансий почти вдвое выше, чем в 2024; выборка более 1 млрд объявлений в 27 странах и территориях; рост производительности на 40% выше у наиболее экспонированных компаний; навыки в экспонированных профессиях меняются вдвое быстрее; ранние позиции «seniorised»: ранние карьерные объявления в высоко экспонированных секторах «flatlined», «seniorised» входные роли +35% с 2019 — [PwC press release](https://www.pwc.com/gx/en/news-room/press-releases/2026/pwc-2026-ai-jobs-barometer.html); [PwC AI Jobs Barometer](https://www.pwc.com/gx/en/1/services/ai/ai-jobs-barometer.html). Полный PDF (403 для WebFetch) не прочитан.

### Inferences
- Премия 62% — корреляционная оценка по объявлениям (с контролем профессии в методологии PwC, не проверено); не измеряет, сколько получит конкретный работник, и не горизонт 2027.

### Gaps
- Нет ни Lightcast-, ни LinkedIn-отчётов в первоисточнике (не искал отдельно в этом раунде).

---
## ДОПОЛНЕНИЕ H: OECD Employment Outlook 2026 и IMF (источник 40%/60%) [П]

### Cited Findings
- Измеренные данные/оценка [П], OECD Employment Outlook 2026 «Geographic Disparities in Jobs and Incomes», 7.07.2026, страница «Key findings»: «The average OECD unemployment rate remained relatively stable at 4.9% in May 2026, with around two thirds of OECD countries seeing a slight increase»; занятость 72,1% и участие 76,7% в Q1 2026 (около рекордных); «Young university graduates are also at an increasingly high risk of unemployment compared to other workers, a rising trend that began well before the spread of generative AI models, suggesting more complex root causes»; реальные зарплаты +2,2% в Q1 2026 против 2,7% в Q1 2025; около 30% работников связаны запретами на конкуренцию (15 стран); региональные разрывы занятости более 20 п.п. в половине стран; ИИ упоминается как один из технологических шоков локальных рынков — [OECD Employment Outlook 2026](https://www.oecd.org/en/publications/oecd-employment-outlook-2026_7e710f54-en.html). Уточнение к первому раунду: утверждение «ожидается около 4,9% до 2027» на странице НЕ найдено (там только факт на май 2026) — считать непроверенным; PDF >10 МБ, не прочитан (https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/07/oecd-employment-outlook-2026_a41e8b9f/7e710f54-en.pdf).
- Оценка экспозиции [П], IMF, блог Georgieva «AI Will Transform the Global Economy...», 14.01.2024: «almost 40 percent of global employment is exposed to AI»; в развитых экономиках «about 60 percent of jobs may be impacted», примерно половина из них выиграет, у другой половины ключевые задачи может выполнять ИИ → ниже спрос, зарплаты, найм, «in the most extreme cases some of these jobs may disappear»; развивающиеся рынки 40%, страны с низким доходом 26% (в первом раунде стояло около 23% — НЕ ПОДТВЕРЖДЕНО, в первоисточнике 26%); индекс готовности к ИИ для 125 стран (Сингапур, США, Дания выше всех) — [IMF blog](https://www.imf.org/en/Blogs/Articles/2024/01/14/ai-will-transform-the-global-economy-lets-make-sure-it-benefits-humanity). Это экспозиция (анализ SDN 2024), не прогноз потерь, горизонт не задан.

### Gaps
- OECD: проекции безработицы 2027 (Economic Outlook июнь 2026 / ноябрь–декабрь 2026) и разделы про ИИ в полном докладе не прочитаны. IMF 2026 — обновлений экспозиции не искал в этом раунде.

---
## ДОПОЛНЕНИЕ I: McKinsey Global Institute и World Bank

- Оценка технического потенциала (сценарий) [П], MGI «Agents, robots, and us: Skill partnerships in the age of AI» (на странице «AI: Work partnerships between people, agents, and robots»), 25.11.2025: «currently demonstrated technologies could, in theory, automate activities accounting for about 57 percent of US work hours today ... not a forecast of job losses»; «adoption may take decades»; более 70% навыков применимы и в автоматизируемой, и в неавтоматизируемой работе; «In our midpoint scenario of automation adoption by 2030, AI-powered agents and robots could generate about $2.9 trillion in US economic value per year» (если организации перестроят процессы); нефизическая работа — около двух третей рабочих часов США; более автоматизируемые виды деятельности — около 40% фонда оплаты труда; почти все профессии имеют хотя бы один сильно меняющийся навык, в трети профессий более 10% навыков сильно изменятся к 2030; Skill Change Index по примерно 6 800 навыкам; наибольшее нарушение — узкоспециализированные автоматизируемые навыки (бухгалтерия, программирование) — [McKinsey MGI](https://www.mckinsey.com/mgi/our-research/agents-robots-and-us-skill-partnerships-in-the-age-of-ai). Горизонт 2030, 2027 меток нет. Обновление 2026 не искал.
- Экспозиция [В], World Bank, World Development Report 2026 «The Promise of Artificial Intelligence», 4.08.2026 (пересказ поиска, первичная страница не открыта; WebFetch на пресс-релиз дал 404): около 4,5% рабочих мест в странах низкого и среднего дохода под риском автоматизации GenAI против 14,2% в странах высокого дохода; существенный рост производительности возможен в 16,2% рабочих мест развивающихся стран и 18,7% в богатых; тезис Банка — усиление, а не замена — [Down To Earth](https://www.downtoearth.org.in/economy/ai-could-help-developing-countries-reduce-inequality-but-only-if-basics-are-in-place-world-bank-says) (вторично). Метка [В].

---
## ДОПОЛНЕНИЕ J: St. Louis Fed и Dallas Fed [П]

- Измерение (регрессии CPS+JOLTS+Lightcast) [П], St. Louis Fed On the Economy, Rodgers, Kassens, 30.06.2026: спад общего спроса (JOLTS job openings) объясняет наибольшую долю ухудшения у молодых; спрос на ИИ-вакансии объясняет «meaningful share», особенно у новичков-выпускников, но меньше общего спада; с апреля 2023 по декабрь 2025 у 18–24: доля занятых −2,24 п.п., безработица +3,51 п.п., участие −0,35 п.п. (у 25–64: +0,15; +0,63; +0,68); вывод: «AI is not eliminating jobs across the wider U.S. economy; rather, it appears to be raising the bar more narrowly for younger workers»; режим «low-hire, low-fire» — [St. Louis Fed](https://www.stlouisfed.org/on-the-economy/2026/jun/how-shifts-labor-supply-demand-shape-outcomes-young-workers). Уточнение: формулировка поисковой сводки «почти половина роста безработицы объясняется ИИ» в сыром тексте НЕ подтверждена; «треть» из первого раунда тоже не подтверждена.
- Измерение (административные данные Техаса) [П], Dallas Fed, Dodini, Smith, 22.09.2026: выпускники более экспонированных специальностей (метрика Anthropic + Lightcast) после ChatGPT имеют на 1,7 п.п. ниже вероятность найти работу в Техасе в течение года и на 5% ниже зарплату относительно менее экспонированных; наиболее экспонированы информатика, компьютерная инженерия, языки; наименее — медсёстры, образование, психология; вывод: «the AI transition has negatively affected many recent college graduates» — [Dallas Fed](https://www.dallasfed.org/research/economics/2026/0922)
- [В] Dallas Fed 06.01.2026 (по сводке поиска): падение занятости 22–25 на 13% (по Stanford 2025) при полном переходе в безработицу дало бы лишь +0,1 п.п. агрегатной безработицы с ноября 2022 — https://www.dallasfed.org/research/economics/2026/0106 (не открыт); Dallas Fed 24.02.2026 (Atkinson): снижение — из-за низкой вероятности найти работу, не из-за увольнений — https://www.dallasfed.org/research/economics/2026/0224 (не открыт).

---
## Что подтверждает и что ослабляет «кризис джунов» (итог по первоисточникам)
Подтверждает: Stanford/ADP 19% (22–25, июнь 2026, канал найма); Dallas Fed по Техасу (−1,7 п.п. вероятности найма, −5% зарплаты); Anthropic (найм молодых в экспонированных профессиях ≈−14% к уровню 2022, «just barely statistically significant»); St. Louis Fed (вклад ИИ-спроса «meaningful»); ILO (предварительные данные по США); BLS: безработица 20–24 лет 7,5% (октябрь 2026); NY Fed: недавние выпускники 5,2% (сентябрь 2026) против 3,6% в марте 2019.
Ослабляет: NY Fed (64% — удалённая работа; по вакансиям нет отдельного ИИ-спада); Yale Budget Lab (14.10.2026: следа ИИ в экономике не видно); OECD (рост риска у выпускников начался до GenAI); Anthropic (безработица в экспонированных профессиях не выросла); Indeed (вакансии в IT растут, 12.11.2026); Challenger (причина «экономика» обогнала ИИ осенью 2026); Goldman (молодые техработники вернулись к общему уровню, нетто-эффект −16→−11 тыс.); общая безработица США 4,1%.
Почему расходятся: разные срезы (Stanford — payroll ADP, молодые в экспонированных профессиях; Yale — вся смесь профессий; NY Fed — выпускники по CPS и фактор удалёнки), разные определения экспозиции (Eloundou и др. против метрики Anthropic), причинность не установлена ни в одном описательном исследовании.

---
## Горизонты (2027 против 2030+)
- До/на 2027 (измерения, сценарии): ILO базовый 4,8% безработицы в 2027 и нефтяной сценарий +0,5 п.п.; BLS: безработица США 4,1% (октябрь 2026); Goldman — нетто-эффект ИИ около −11…−16 тыс. рабочих мест в месяц (2026), прогноз марта 4,5% безработицы США на 2026; «кризис джунов» — уже измеряемое явление (Stanford, Dallas Fed).
- Явных «меток 2027» у WEF, MGI, BLS, Goldman, IMF, PwC не найдено; их горизонты — 2030, 2035, «десять лет». Окно Амодеи «1–5 лет» (с 05.2025) пересекает 2027 — заявление заинтересованной стороны, не проверено по оригиналу.
- 2030+: WEF 170/92/+78 млн (опрос ожиданий); MGI 57% часов и 2,9 трлн USD в год (технический потенциал, не прогноз); Goldman 6–7% вытеснения за ~10 лет; BLS до 2035 (разработчики +10,2%, программисты −7,3%, поддержка клиентов −5,3%).

---
## Исправления к первому раунду
Статусы: ПОДТВЕРЖДЕНО [П]; ИСПРАВЛЕНО; НЕ НАЙДЕНО или НЕ ПРОВЕРЕНО.

ILO
- Безработица 4,9% в 2026 (≈186 млн): ПОДТВЕРЖДЕНО (Таблица 1.1: 185,8 млн). Цифра 2027: ДОБАВЛЕНО — 4,8% и 186,9 млн (в тексте «similar level», +1 млн; изменение −0,02 п.п.).
- Название «Employment and Social Trends 2026», дата 14.01.2026, jobs gap 408 млн: ПОДТВЕРЖДЕНО.
- Молодёжь 12,4% (2025), 12,3% (2026–27): ПОДТВЕРЖДЕНО по Trends 2026 (доклад Youth 2026 не читал).
- Май 2026 (нефть, +0,1/+0,5 п.п., 14/38 млн ставок, −1,1%/−3,0%, Арабские государства −1,3/−3,7/−10,2%, АТР): ПОДТВЕРЖДЕНО [П]; это сценарий, а не прогноз.
- Экспозиция GenAI (1 из 4; 3,3%; 4,7/2,4%; 0,29 против 0,30; 11% против 34%): ПОДТВЕРЖДЕНО. Обновления в 2026 нет; WP166 найден [В].

WEF
- 170/92/+78 млн, 22%, 63% барьер: ПОДТВЕРЖДЕНО. Навыков «около 40%»: ИСПРАВЛЕНО на 39%. «41% сокращения из-за ИИ»: ПОДТВЕРЖДЕНО (глава 4; в резюме 40%).
- Выборка: ИСПРАВЛЕНО — 1 043 ответа, 14,1 млн работников, компании от 500 человек, сбор май–сентябрь 2024.
- «Нет изданий новее»: ИСПРАВЛЕНО — есть Four Futures (07.01.2026, сценарии; PDF не читан). Нового Future of Jobs не найдено.

OECD, IMF, World Bank
- OECD: безработица 4,9% (май 2026), занятость 72,1%, участие 76,7%, реальные зарплаты 2,2% против 2,7%, выпускники до GenAI — ПОДТВЕРЖДЕНО. «Около 4,9% до 2027»: НЕ НАЙДЕНО на странице.
- IMF 40% мир, 60% развитые: ПОДТВЕРЖДЕНО (блог 14.01.2024); страны с низким доходом: ИСПРАВЛЕНО на 26% (было 23%); emerging markets 40%.
- World Bank: ДОБАВЛЕНО [В] (WDR 2026: 4,5% против 14,2%).

MGI, Goldman
- MGI 57% часов, 2,9 трлн USD в год к 2030, 70% навыков: ПОДТВЕРЖДЕНО [П].
- Goldman 6–7% (диапазон 3–14%), +0,5/+0,6 п.п.: ПОДТВЕРЖДЕНО [П]. «Более 9% (≈15 млн)»: НЕ ПОДТВЕРЖДЕНО в публикациях Research; найдено только слово «reallocated» из подкаста [В]. «−16 тыс. в месяц»: подтверждено как апрельская оценка [В]; ИСПРАВЛЕНО — к 29.05.2026 трекер Goldman дал ≈−11 тыс. [Ч]. Число Goldman на 2027: НЕ НАЙДЕНО.

Молодые работники и данные
- Stanford 19% (июнь 2026), 15% (июль 2025): ПОДТВЕРЖДЕНО [П]; «13%» первой версии не проверено; дашборд обновлён 21.10.2026 — ДОБАВЛЕНО.
- Yale: ДОПОЛНЕНО — последнее обновление 14.10.2026 «Tracking the Impact of AI on the Labor Market»; сведение Ohio CPA про +4% не проверено.
- NY Fed: «две трети» ИСПРАВЛЕНО на 64% [П]; 5,6% (март 2026) подтверждено; ДОБАВЛЕНО 5,2% (сентябрь 2026) и недозанятость 42,5%.
- St. Louis Fed: «треть» НЕ ПОДТВЕРЖДЕНО; ИИ-спрос «meaningful», но меньше общего спада.
- Anthropic Economic Index: подтверждено через WebFetch-сводку [Ч] (март 2026, июнь 2026, опрос ≈9 700); январский отчёт не перепроверен.
- BLS: общая +3,5% ПОДТВЕРЖДЕНО; разработчики ПО ИСПРАВЛЕНО на +10,2%; программисты −7,3%; поддержка клиентов −5,3% [П]; «+17,9% по проекции 2023–33» НЕ ПРОВЕРЕНО. Безработица США: ДОБАВЛЕНО 4,1% (октябрь 2026), 20–24 года 7,5%.
- Амодеи (28.05.2025): НЕ ПРОВЕРЕНО по первоисточнику (Axios 403).
- Challenger, Indeed, PwC, Dallas Fed: ДОБАВЛЕНО (в первом раунде отсутствовали).

Новое с 6 ноября до 18 ноября 2026: Indeed Q3 Tech update (12.11), NY Fed college labour market (2.11, Q3), Challenger (5.11). Ноябрьский отчёт BLS выйдет в декабре. Новых релизов Goldman и Stanford после 21.10.2026 не найдено (поиск не исчерпывающий).

Недостижимо или не сделано: OpenAI GDPval, ADP Research (отдельные отчёты), LinkedIn и Lightcast (первоисточник), Federal Reserve Board papers, Dallas Fed январь/февраль (только сводки), ILO WP166 и Technical Note, PDF Four Futures, PDF OECD (>10 МБ), PDF Goldman и PwC (403), первичная страница World Bank, anthropic.com в браузере (блок; только сводки WebFetch), основной текст Yale от 14.10.2026 (не отрисовался).
