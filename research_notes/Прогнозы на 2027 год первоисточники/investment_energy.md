# Инвестиции в ИИ, чипы, выручка и электроэнергия ЦОД: первоисточники для прогнозов на 2027 (по состоянию на 6 ноября 2026)

Метки типа: [КОМП] guidance компании; [ОФ] официальный прогноз; [ОТР] отраслевой прогноз; [SELL] sell-side; [ИЗМ] измеренные данные.
Уровень проверки: [П] прочитан сырой первичный текст; [Ч] первичный источник прочитан частично или через пересказ; [В] только вторичный.
СТАТУС: черновик, записан после первого блока (компании). Остальные блоки (Gartner, Goldman/MS, выручка OpenAI/Anthropic, Nvidia/TSMC/SEMI, IEA, США, AI 2027) ещё не проверены в этом раунде; см. «Gaps» и итоговый раздел.

## 1. Guidance компаний по капексу, Q3 2026 (поздняя октябрьская отчётность)

### Takeaway
По первичным текстам: Amazon ~$220 млрд (cash capex 2026), Alphabet $195–205 млрд, Microsoft ~$170 млрд (календарный 2026, с финансовым лизингом), Meta $135–145 млрд (с финансовым лизингом). Сумма четвёрки $720–740 млрд. Диапазон $803–828 млрд из Business Insider включает пятую компанию, SpaceX, а не Oracle. Ни одна компания не назвала число капекса на 2027; все говорят о росте.

### Cited Findings
- [КОМП][П] Alphabet, 28.10.2026: выручка $127,6 млрд (+25%), Google Cloud $30,7 млрд (+103%). Покупки PP&E в Q3 $51 355 млн; за 9 мес. $131 953 млн (таблица cash flow, Exhibit 99.1). — [SEC 8-K Alphabet, Ex. 99.1](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000080/googexhibit991q32026.htm)
- [КОМП][Ч] Alphabet, слова CFO Ashkenazi (подготовленные замечания, страница IR): «full‑year 2026 CapEx guidance range of $195‑$205 billion remain unchanged» и «We continue to expect our CapEx to increase significantly in 2027». Числа 2027 нет, детали обещаны на звонке Q4. — [Alphabet IR, Q3 2026 call](https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/default.aspx) (цитаты получены через WebFetch; страница в браузере пуста). Утверждение «капекс 2027 выше $300 млрд» с aiweekly.co не подтверждено ни одним первичным источником; другой пересказ прямо называет его спекуляцией прессы. — [aiweekly.co](https://aiweekly.co/alerts/alphabet-posts-1276b-q3-with-google-cloud-up-103-to-307b-as-2027-capex-set-to) (вторичный, не принимать)
- [КОМП][П] Amazon, 29.10.2026, пресс-релиз: «We continue to expect 2026 cash capital expenditures to be approximately $220 billion». Покупки PP&E Q3 $77 259 млн, минус поступления $1 381 млн (cash capex Q3 $75,9 млрд по звонку); FCF за 12 мес. минус $42,4 млрд. Jassy в релизе: AWS projected growth «over 40%» в 2027 и 2028; AWS $46,0 млрд в Q3 (+39%), run rate $184 млрд. — [SEC 8-K Amazon, Ex. 99.1](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000038/amzn-20260930xex991.htm)
- [КОМП][Ч] Amazon, звонок (расшифровка на stockanalysis.com, сырой текст): «expect to spend meaningfully more in 2027 with a clear line of sight to attractive financial returns»; backlog AWS $578 млрд; Q4 net sales $240–247 млрд. — [stockanalysis.com, Amazon Q3 2026](https://stockanalysis.com/stocks/amzn/transcripts/720308-q3-2026/)
- [КОМП][П] Microsoft, звонок FY27 Q1 (28.10.2026), страница IR с полной расшифровкой: «In Q2, we expect CapEx spend will be over $50 billion. Therefore, for the calendar year, spend should be approximately $170 billion due to the 3P capacity delays». Q1 FY27 capex $45,2 млрд, из них финансовый лизинг $7,4 млрд; cash paid for PP&E $39,4 млрд; около трёх четвертей на короткоживущие активы (CPU, GPU). Commercial RPO $677 млрд (+73%), Azure +48%. Ускорение расходов во втором полугодии FY27. Числа или темпа на 2027 нет. — [Microsoft IR, FY27 Q1 call](https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1); cash flow — [SEC 8-K Microsoft, Ex. 99.1](https://www.sec.gov/Archives/edgar/data/789019/000119312526436122/msft-ex99_1.htm)
- [КОМП][П] Meta, 21.10.2026, пресс-релиз: «We anticipate 2026 capital expenditures, including principal payments on finance leases, to be in the range of $135-145 billion, narrowed from our prior outlook of $130-145 billion». Q3 capex $34,91 млрд (с финансовым лизингом; покупки PP&E $33,9 млрд). О 2027: «we are still developing our budget and capacity plans for next year, but we expect to continue investing aggressively». Reality Labs убытки около $15 млрд в 2027. — [SEC 8-K Meta, Ex. 99.1](https://www.sec.gov/Archives/edgar/data/1326801/000162828026066700/meta-09302026xexhibit991.htm); в звонке Susan Li: количественного ориентира на 2027 до звонка Q4 не будет — [stockanalysis.com, Meta Q3 2026](https://stockanalysis.com/stocks/meta/transcripts/718643-q3-2026/)
- [КОМП][П] Oracle: в календарном «Q3» отчёта нет (FY заканчивается 31 мая); последний отчёт FY27 Q1, 10.09.2026 (квартал по 31.08). Капекс Q1 $28 млрд (по cash flow $28 499 млн), net cash capex $18 млрд; guidance FY27: «$90 billion to $95 billion in CapEx for the full year with not more than $70 billion in net cash CapEx»; FY27 и FY28 названы пиковыми годами капекса. RPO $664 млрд; выручка FY27 не менее $90 млрд. — [SEC 8-K Oracle, Ex. 99.1](https://www.sec.gov/Archives/edgar/data/1341439/000119312526387905/orcl-ex99_1.htm) (выручка, RPO, cash flow); капекс-guidance — [Motley Fool, расшифровка](https://www.fool.com/earnings/call-transcripts/2026/09/11/oracle-orcl-q1-2027-earnings-call-transcript/) [Ч]
- [ОТР][П] Диапазон $803–828 млрд: Business Insider (Lloyd Lee), 30.10.2026, в зеркале Hargreaves Lansdown. Состав: Amazon, Alphabet, Meta, Microsoft и SpaceX (не Oracle). Это календарный 2026 «на основе guidance и раскрытых планов на Q4». Капекс за три квартала $556,2 млрд, Q3 около $227 млрд; подразумеваемый Q4 $247–272 млрд; нижняя граница предполагает нижние границы у Meta и Alphabet. SpaceX: $48,1 млрд капекса (накопленно), CFO ожидает роста. — [Hargreaves Lansdown / Business Insider](https://www.hl.co.uk/news/ai-hyperscalers-are-expected-to-finish-the-year-spending-a-whopping-828-billion-on-capex) (страница прочитана в браузере целиком)

### Inferences
- Сложение нижних и верхних границ по четырём компаниям: 220+170+195+135 = $720 млрд и 220+170+205+145 = $740 млрд. Тогда остаток до $803–828 млрд приходится на SpaceX (около $83–88 млрд подразумеваемо). Это моя арифметика, SpaceX-значение в источнике не названо.
- Базы не одинаковы: Amazon — cash capex (до вычета поступлений от продаж), Alphabet — покупки PP&E без финансовых лизингов, Microsoft и Meta — с финансовым лизингом. Прямое суммирование смешивает базы.
- Если исключить SpaceX и добавить Oracle FY27 ($90–95 млрд, фискальный год до мая 2027), получается около $810–835 млрд, но это другой набор и другой период; не смешивать с $803–828 млрд.

### Gaps
- Полные 10-Q Alphabet, Amazon, Microsoft, Meta за Q3 не открывались (достаточно релизов и расшифровок). Расшифровка Alphabet прочитана только в виде цитат со страницы IR через WebFetch. Финальная расшифровка Oracle со страницы IR не открыта.
- Данные SpaceX первоисточником не проверены.

## 2. Goldman Sachs и Morgan Stanley (sell-side), Gartner

### Takeaway
Goldman публично (goldmansachs.com) подтверждает: консенсус капекса ведущих ИИ-компаний $755 млрд (2026) и $920 млрд (2027) на июль 2026; глобальные ИИ-инвестиции ~$1 трлн в 2026 (США $581 млрд). Цифры $1,2 трлн / $1,4 трлн (2027/2028) и $1,58 трлн, +29%, $600 млрд у Morgan Stanley на публичных страницах банков не найдены: только пересказы [В]. Gartner заблокирован Cloudflare (403), цифры Gartner остаются [В].

### Cited Findings
- [SELL][П] Goldman Sachs Research, 21.07.2026: «The biggest AI providers are expected to spend around $755 billion on capex in 2026, and $920 billion in 2027». — [Goldman Sachs Insights, What the Capex Boom Means for Stock Investors](https://www.goldmansachs.com/insights/articles/what-the-capex-boom-means-for-stock-investors)
- [SELL][П] Goldman Sachs Research (Joseph Briggs), 07.08.2026: консенсус капекса гиперскейлеров США ~$800 млрд (в тексте $794 млрд); расширенная оценка ИИ-инвестиций мира ~$1 трлн в 2026, из них США $581 млрд; накопленно с 2022 около $1,8 трлн к концу 2026; доля ИИ-капекса в ВВП США 1,8% (2026), 2,5% (2027), 2,8% (2028), мира 0,9% / 1,3% / 1,4%. Метод: капекс сверх уровня 2022 года считается ИИ-капексом, финансовые лизинги по возможности исключены. Фраза: консенсус по 2027 «likely too conservative». — [Goldman Sachs Insights, Global AI Investment Is Forecast to Exceed $1 Trillion in 2026](https://www.goldmansachs.com/insights/articles/global-investment-is-forecast-to-exceed-1-trillion-in-2026)
- [SELL][В] Goldman: капекс пяти гиперскейлеров 2027 около $1,2 трлн (+54%), 2028 $1,4 трлн, апсайд $1,4 трлн; облигации IG ~$400 млрд (сентябрь 2026). Оригинал на goldmansachs.com не найден; пересказ: [roic.ai, 25.09.2026](https://www.roic.ai/news/goldman-sachs-sees-ai-capex-at-12-trillion-by-2027-fueling-debt-financed-buildout-09-25-2026), [PYMNTS](https://www.pymnts.com/?p=4233514). В одном пересказе (kucoin) $1,14 трлн для Alphabet, Amazon, Meta, Microsoft, Oracle: состав и база неясны.
- [SELL][SELL-В] Morgan Stanley Research, отчёт от 15.10.2026 (по пересказу Crypto Briefing, 18.10.2026): суммарные ИИ-вычисления ~$1,58 трлн в 2027 против базы cash capex ~$1,388 трлн; разница ~$195 млрд = лизинговые обязательства; «cash burn approaching $600 billion» в 2027 для гиперскейлеров и неооблаков, но в другом месте статьи «~$600 billion cumulative shortfall for top four through 2028» (два разных горизонта, не сведены). +29% в этой статье нет. — [Crypto Briefing](https://cryptobriefing.com/morgan-stanley-hyperscaler-cash-burn-2027/) (вторичный; сам отчёт MS не открыт).
- [SELL][В] Morgan Stanley, публичный PDF «Bridging a $1.5tr Data Center Financing Gap»: $2,9 трлн капекса ЦОД до 2028, $1,4 трлн профинансировано денежным потоком гиперскейлеров, остаток $1,5 трлн внешнего финансирования. Браузер ответил загрузкой файла (не открывал), WebFetch по таймауту; цифры из выдачи поиска. — [Morgan Stanley PDF](https://www.morganstanley.com/content/dam/msdotcom/en/assets/pdfs/Research_Bridging-Data-Center-Gap.pdf)
- [SELL][В] MS equity (Nowak): ~$800 млрд (2026) и $1,16 трлн (2027), ранее $1,2 трлн (подкаст Thoughts on the Market). — [Morgan Stanley podcast](https://www.morganstanley.com/insights/podcasts/thoughts-on-the-market/ai-capex-funding-ai-development-lindsay-tyler-michelle-wang) (по пересказу поиска)
- [ОТР][В] Gartner AI spending (7.10.2026): $2,75 трлн (2026), $4,05 трлн (2027), $7,01 трлн (2030); IT spending (21.10.2026): $7,35 трлн в 2027, +15%. Страницы gartner.com закрыты Cloudflare («Just a moment…», 403), CAPTCHA не решал; WebFetch упал с socket hang up. — [Gartner Newsroom, IT spending](https://www.gartner.com/en/newsroom/press-releases/2026-10-21-gartner-forecasts-worldwide-it-spending-to-grow-15-percent-in-2027-totaling-7-point-35-trillion) (закрыто)

### Inferences
- Для сопоставления с AI 2027 ($1 трлн капекса в 2026): Goldman называет ~$1 трлн глобальных ИИ-инвестиций в 2026 — практически совпадение по порядку величины, но по методологии Goldman (инкрементально к 2022, включая небиржевых и неамериканских игроков), а не по капексу гиперскейлеров ($0,8 трлн).
- Консенсус июля ($920 млрд на 2027) против ориентира Goldman equity ($1,2 трлн) и MS ($1,16 трлн/1,58 трлн с лизингом): разница объясняется базой (лизинг, неооблака, число компаний) и временем публикации.

### Gaps
- Оригиналы Goldman ($1,2/1,4 трлн) и MS (1,58 трлн, $600 млрд, +29%) не открыты; Gartner закрыт.

## 3. IEA: данные по ЦОД

### Takeaway
Цифры 485 ТВт·ч (2025) и 950 ТВт·ч (2030) находятся в IEA «Key Questions on Energy and AI» (16.04.2026), а не в HTML Electricity 2026 (там глобальных ТВт·ч ЦОД нет). Явной цифры IEA на 2027 в открытом тексте нет; график «Electricity consumption by data centres, 2020–2035» есть, но числа по годам не выведены.

### Cited Findings
- [ОФ][П] IEA Key Questions on Energy and AI, 16.04.2026, Executive summary: «roughly doubling from 485 TWh in 2025 to 950 TWh in 2030, accounting for around 3% of global electricity demand»; мощность «AI factories» выросла более чем втрое за 18 месяцев; электропотребление ЦОД +17% в 2025, ИИ-ЦОД +50%; капекс крупнейших техкомпаний >$400 млрд в 2025 и +75% в 2026; дефицит HBM «anticipated to persist through at least the end of 2027»; плотность мощности стойки к 2027 г. около 65 домохозяйств; 15–27 ГВт газовой генерации на площадках ЦОД к 2030; ЦОД по IEA ~800 ТВт·ч — это общий прирост спроса в 2025 (сноска «Total = 800 TWh» относится к прибавке всего спроса, не к ЦОД). — [IEA Key Questions on Energy and AI, exec summary](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary)
- [ОФ][П] IEA Electricity 2026 (6.02.2026), Executive summary и Demand: мировой спрос +3,6% в год 2026–2030 (2025: +3%, 2024: +4,4%); США: +2,1% в 2025 и около 2% в год до 2030, больше 420 ТВт·ч прироста за пять лет, около 50% от ЦОД (то есть порядка 200 ТВт·ч на ЦОД США за 2025–2030, моя арифметика); ЦОД не имеют отдельного числа 2027. — [IEA Electricity 2026, Executive summary](https://www.iea.org/reports/electricity-2026/executive-summary), [Demand](https://www.iea.org/reports/electricity-2026/demand)
- [ИЗМ/ОФ][П] IEA страница «Data centres»: график потребления ЦОД 2015–2025 (шкала до 600 ТВт·ч); данные «as of June 2026», источник — Key Questions on Energy and AI. Отмечена новая публикация «Powering Artificial Intelligence» (technology report, 14.10.2026), содержимое не открыто. — [IEA, Data centres](https://www.iea.org/energy-system/buildings/data-centres-and-data-transmission-networks)

### Gaps
- Не открыты: Electricity Mid-Year Update (июль 2026), «Powering Artificial Intelligence» (14.10.2026), WEO 2026, data explorer, числа по годам к 2027.

## 4. США, Goldman 66 ГВт

### Cited Findings
- [SELL][П] Goldman Sachs Research (Wei, Struyven, Dart), 20.05.2026: спрос ЦОД США «31 GW in 2025 to 41 GW in 2026 and 66 GW the year after»; основан на оценке мощности ЦОД США ~95 ГВт к концу 2027 и загрузке 70%; ввод мощности 13,6 ГВт (2026) и 36,3 ГВт (2027) против реализованных 6,4 ГВт (2024) и 8,5 ГВт (2025); исторически только ~72% запланированного на четыре квартала вводится вовремя; прогноз: ~60% на год вперёд и ~50% на два года; доля ЦОД в пиковом летнем спросе США 4,1% (2025), 5,3% (2026), 8,5% (2027). Данные графиков — Aterio. — [Goldman Sachs Insights, US Data Center Power Demand](https://www.goldmansachs.com/insights/articles/us-data-center-power-demand-projected-to-double-by-2027)

### Inferences
- 66 ГВт это спрос (подключённая нагрузка при 70% загрузки), а не установленная мощность (95 ГВт). Первый раунд писал «мощности к концу 2027 ~95 ГВт при загрузке 70%» — корректно, но требует разведения терминов.

### Gaps
- LBNL update, EPRI, NERC LTRA, FERC, Grid Strategies, BNEF, PJM, подтверждение Gartner 40%, отмены ЦОД 2026, Epoch/SemiAnalysis, OpenAI/Anthropic выручка, Nvidia/TSMC/SEMI/SIA: в этом раунде ещё не проверены на момент записи.

## 3б. IEA Electricity Mid-Year Update 2026 (июль 2026) и WEO 2026

- [ОФ][П] IEA Electricity Mid-Year Update 2026, Executive summary: спрос на электричество в мире +3,6% в 2026 и +3,8% в 2027 (2025: +3%); потребление 30 700 ТВт·ч в 2027 против 28 600 ТВт·ч в 2025; США: рост «close to 2%» в 2026, лидируют ЦОД, кондиционирование, промышленность; Китай +5,5% (2026), Индия +7% (2026). Явного числа ТВт·ч для ЦОД на 2027 в HTML-тексте отчёта нет (слово «data centre» встречается только как драйвер). — [IEA Electricity Mid-Year Update 2026](https://www.iea.org/reports/electricity-mid-year-update-2026/executive-summary)
- WEO 2026: на 18.11.2026 в списке IEA последней записью остаётся WEO 2025 (12.11.2025), страница world-energy-outlook-2026 вернула 404; в новостной ленте IEA до 12.11.2026 WEO 2026 не анонсирован. Статус: не найден / не опубликован к моменту проверки. — [IEA, topics/world-energy-outlook](https://www.iea.org/topics/world-energy-outlook), [IEA News](https://www.iea.org/news)

- [ОФ][Ч] IEA «Powering Artificial Intelligence» (14.10.2026, по просьбе G7-председательства Франции; 34 юрисдикции, ~90% мировой мощности ЦОД), Executive summary: гиперскейлеры в 2026 потратят «more than USD 700 billion» капекса; PPA операторов ЦОД 45 ТВт·ч в 1П 2026 (+~20% г/г, около 70% США); аренда ИИ-мощности до $20–30 млрд за ГВт в год; отключение ЦОД более 3 ГВт в США как инцидент устойчивости; около 40% выявленной ИИ-мощности в зонах высокого водного стресса. — [IEA Powering AI, exec summary](https://www.iea.org/reports/powering-artificial-intelligence/executive-summary)

## 4б. PJM и NERC (вторичные пересказы; первоисточники недоступны)

- [ИЗМ/ОФ][В] PJM BRA на 2027/28 (декабрь 2025): цена на потолке $333,44/МВт-сутки (без потолка было бы $529,80), закуплено 134 479 МВт, дефицит 6 623 МВт к требованию надёжности, первый раз для всего RTO; ~$16,4 млрд. BRA на 2028/29 (июль 2026): тоже у потолка, закуплено 138 318 МВт, дефицит 6 831 МВт, цена на 2,5% ниже. Сам PJM (insidelines.pjm.com, pjm.com) недоступен из моего окружения (отказ навигации / EAI_AGAIN); цифры из поисковой сводки со ссылками на [PJM Inside Lines](https://insidelines.pjm.com/pjm-auction-procures-134479-mw-of-generation-resources/), [power-eng](https://www.power-eng.com/business/pjm-capacity-auction-hits-price-cap-again-as-region-falls-short-of-reliability-target/), [PJM press release 14.07.2026](https://www.pjm.com/-/media/DotCom/about-pjm/newsroom/2026-releases/20260714-pjm-capacity-auction-procures-138318-mw-of-generation-resources.pdf). Для 2027 это относится к году поставки 2027/28 (с 1 июня 2027).
- [ОФ][В] NERC Long-Term Reliability Assessment (29.01.2026): 10-летний летний пик +224 ГВт (~24%), зимний +246 ГВт; 13 из 23 зон с повышенным/высоким риском; Grid Strategies критикует прогноз как завышенный (предполагает ~90 ГВт ЦОД к 2030). Названия «LTRA 2025/2026» различаются между изданиями. — [Utility Dive](https://www.utilitydive.com/news/nerc-10-year-peak-demand-forecast-jumps-24-on-new-data-center-loads/810955/), [Microgrid Knowledge](https://microgridknowledge.com/grid/article/55355943/nerc-warns-of-2028-capacity-shortfalls-amid-exploding-ai-and-data-center-loads) (по поисковой сводке)

## 5. Выручка OpenAI/Anthropic, чипы (Nvidia, TSMC), Epoch (только поисковые сводки, первоисточники не открыты)

### Takeaway
Все цифры этого блока имеют уровень [В]: первичные тексты (релизы компаний, TSMC, Nvidia, Epoch) в этом раунде не открывались из-за лимита времени. Ориентиры: run-rate OpenAI около $70 млрд (Axios, 29.09.2026), Anthropic выше $65 млрд к концу июля 2026; TSMC капекс 2026 $60–64 млрд; Nvidia Q3 FY27 ещё не вышел на 18.11.2026.

### Cited Findings
- [В] OpenAI: годовой run-rate «nears $70 billion» (Axios, 29.09.2026; +70% с начала Q3); раньше Bloomberg давал >$40 млрд. — [Axios](https://axios.com/2026/09/29/scoop-openais-annual-recurring-revenue-nears-70b)
- [В] Anthropic: run-rate выше $65 млрд на конец июля 2026 (по пересказам, в т.ч. со ссылкой на Epoch AI). Методики различаются: OpenAI публикует annualized run-rate, Anthropic — по сводке, учтённую квартальную выручку. — [Epoch AI, An update on AI's most important number](https://epoch.ai/gradient-updates/an-update-on-ais-most-important-number), [Channel Insider](https://www.channelinsider.com/news-and-trends/news-anthropic-revenue-run-rate-outpaces-openai/)
- Прогнозов OpenAI/Anthropic на 2027 из надёжных источников не найдено; сравнение с $35 млрд OpenBrain (AI 2027) для 2026 по run-rate: оба реальных лидера уже выше этого порядка (OpenAI около $70 млрд run-rate против $35 млрд), но run-rate не равен выручке за год.
- [В] TSMC Q3 2026 (15.10.2026): выручка ~$46,7 млрд (+41% г/г), HPC 68% продаж, капекс 2026 $60–64 млрд (потрачено $13,8 млрд в Q3), прогноз Q4 $52,3–54,3 млрд, спрос ИИ превышает предложение; по заголовку TheNextWeb осторожный тон по 2027. Число CAGR для ИИ-ускорителей не найдено. — [Futurum](https://futurumgroup.com/insights/tsmc-q3-fy-2026-earnings-beat-and-raise-on-ai-and-hpc-demand/), [TheNextWeb](https://thenextweb.com/news/tsmc-q3-2026-record-profit-prudent-2027)
- [В] Nvidia: Q3 FY27 отчёт не вышел к 18.11.2026; консенсус Visible Alpha по дата-центру $109,3 млрд (S&P Global, 12.11.2026). Roadmap Rubin/Rubin Ultra, SEMI/SIA не проверялись. — [S&P Global preview](https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/11/nvidia-earnings-preview-q3-2027)
- [В] HBM: IEA (первичный, см. блок 3) пишет о дефиците HBM до конца 2027 года как минимум.
- [В] Epoch AI: база ЦОД покрывает ~44–46% мирового ИИ-вычисления, около 13,3 ГВт IT-мощности (по пересказу); пересказ другой публикации называет ~30 ГВт к концу 2025, на странице Epoch не подтверждено. Прямое сравнение с 38 ГВт AI 2027 некорректно без согласования определений (IT-мощность vs. мощность площадок vs. покрытие базы). — [Epoch AI, AI data centers](https://epoch.ai/topics/data-centers)

### Gaps
- Не проверены: LBNL (обновление), EPRI 2026, DOE, FERC, Grid Strategies, BNEF, Gartner 40% power-constrained (свежее подтверждение), отмены/задержки ЦОД 2026 (частично: Goldman 50–60% вводятся вовремя, Microsoft сдвиг 3P-мощностей, Oracle слухи о задержках), SEMI/SIA, SemiAnalysis, Nvidia roadmap.

## Исправления к первому раунду

Условные обозначения: ПОДТВЕРЖДЕНО / ИСПРАВЛЕНО / НЕ НАЙДЕНО (в этом раунде).
- ИСПРАВЛЕНО: заявление первого раунда «IEA Electricity 2026: ЦОД 485 ТВт·ч (2025) → ~950 ТВт·ч (2030)». Числа ПОДТВЕРЖДЕНЫ, но находятся в IEA Key Questions on Energy and AI (16.04.2026), а не в тексте Electricity 2026 (там глобального числа ЦОД нет). Рост ЦОД +17% (2025), ИИ-ЦОД +50% подтверждён тем же документом.
- ИСПРАВЛЕНО: «IEA 2027 числа нет». IEA Electricity Mid-Year Update 2026 даёт прогноз на 2027 для всей электроэнергии: +3,8%, 30 700 ТВт·ч; отдельного числа для ЦОД на 2027 в HTML нет (не найдено).
- ПОДТВЕРЖДЕНО (первичный): Goldman 66 ГВт в 2027 (спрос ЦОД США; 31 ГВт 2025, 41 ГВт 2026, мощность ~95 ГВт при 70% загрузки), 20.05.2026; уточнено, что это спрос, а не мощность.
- ПОДТВЕРЖДЕНО/УТОЧНЕНО: Goldman $1,2 трлн 2027 и $1,4 трлн: на публичных страницах Goldman не найдено, только пересказы; публично найдены $755 млрд (2026) и $920 млрд (2027) консенсус (21.07.2026), глобальные ИИ-инвестиции ~$1 трлн в 2026.
- НЕ НАЙДЕНО в первоисточнике: Morgan Stanley +29%, $1,58 трлн, $600 млрд (есть пересказ Crypto Briefing со ссылкой на отчёт MS от 15.10.2026; +29% в нём отсутствует; $600 млрд в двух разных горизонтах).
- НЕ НАЙДЕНО (закрыто): Gartner $2,75/4,05/7,01 трлн и $7,35 трлн; gartner.com за Cloudflare-проверкой, CAPTCHA не решал.
- НЕ НАЙДЕНО: WEO 2026 (на 18.11.2026 не опубликован по данным сайта IEA).
- ПОДТВЕРЖДЕНО (первичный): IEA 14.10.2026: гиперскейлеры >$700 млрд капекса в 2026; IEA 16.04.2026: HBM дефицит минимум до конца 2027; капекс техкомпаний >$400 млрд в 2025, +75% в 2026.
- НЕ ПРОВЕРЕНО в этом раунде (оставлены значения первого раунда с пометкой [В]): LBNL 176 ТВт·ч/325–580 ТВт·ч 2028, EPRI 9–17% к 2030, Gartner 40% power-constrained к 2027, Gartner ~500 ТВт·ч, IMF/OECD/WB макроцифры и блок про BoE/BIS/ECB (вне этого задания), SEMI/SIA, Nvidia roadmap.
- ПОДТВЕРЖДЕНО (первичные тексты), сводка по компаниям:
- «Alphabet — капекс значительно вырастет в 2027, Amazon ~ $220 млрд в 2026, 2027 значительно больше»: ПОДТВЕРЖДЕНО первичными текстами (Alphabet: 2026 $195–205 млрд; Amazon: «meaningfully more»).
- «Microsoft календарный 2026 около $170 млрд»: ПОДТВЕРЖДЕНО (IR-расшифровка); уточнение: включает финансовые лизинги ($7,4 млрд в Q1).
- «Meta — бюджет 2027 ещё не готов»: ПОДТВЕРЖДЕНО; добавлено: 2026 $135–145 млрд.
- «$803–828 млрд суммарно»: РАЗРЕШЕНО, источник — Business Insider; в сумму входит SpaceX, Oracle не входит.
- Oracle: в первом раунде отсутствовал; добавлен FY27 капекс $90–95 млрд.
