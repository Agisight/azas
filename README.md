# Азас хөл

Игра-прогулка по озеру Азас в Туве. Открывается в браузере, на компьютере и на телефоне, на русском и на тувинском.

**[Играть](https://agisight.github.io/azas/)**

[![Герой в лодке среди белых кувшинок на озере Азас](preview.jpg)](https://agisight.github.io/azas/)

Можно начать сразу с любого места:

- [Два острова](https://agisight.github.io/azas/#ostrova): рыбалка, над водой кружит орлан, на берегу стоит магазин
- [Залив кувшинок](https://agisight.github.io/azas/#kuvshinki): купание, рыбы под листьями и стрекозы
- [Бобровая заводь](https://agisight.github.io/azas/#zavod): тувинский бобр за работой
- [Смотровая гора](https://agisight.github.io/azas/#gora): тропа, бинокль, скопа на гнезде, лебеди и маралы
- [Стойбище](https://agisight.github.io/azas/#stoibishche): чай у костра, рассказы и олени

У одного из этих мест, каждый раз у разного, блестит в траве скифское золото, а на стойбище лежит письмо старателя 1926 года, с которого начинается поиск клада.

А на берегу иногда ставит палатку путник. Его кожаную карту утащила белка, на карте древнетюркские руны, а ведёт она к шкатулке на дне озера. Кто отгадает её загадку, найдёт нефритового дракона. Час суток можно выбрать, теперь есть и ночь с луной и звёздами.

В магазине у «Двух островов» продаются моторы для лодки, лески, одна даже со светодиодами, маска с трубкой, а ещё хойтпак, мороженое и шашлык. Деньги и покупки сохраняются в браузере.

Героя видно со спины, а его лицо, фигуру, причёску и одежду можно выбрать на странице «Герой». Там есть повседневная одежда, от джинсов и шорт до пуховика и резиновых сапог, и тувинский наряд: халат тон с поясом кур, шапка бөрт и сапоги идик. Ещё герой умеет поклониться, помахать и станцевать девиг, танец орла тувинских борцов.

А ещё можно играть со своим лицом: выберите селфи, и герой станет похож на вас. Снимок обрабатывается прямо в браузере и остаётся на вашем устройстве.

![Шесть героев в повседневной одежде](odezhda.jpg)

![Тувинский наряд: четыре героя в халатах разного цвета, лодка на утреннем озере и танец орла на смотровой горе](naryad.jpg)

В этом репозитории лежит готовая сборка игры, её исходный код хранится отдельно.

## Что настоящее, а что условное

Рельеф, берега и острова озера настоящие, как и животные и растения, которые здесь живут. Глубины, граница заповедника на воде, места старта, лес, магазин и цены условные, фонд «Помоги озеру» придуман. История старателя и его клада тоже придумана, как и сами находки и награды за них. Путник, его карта, дракон и письмо в шкатулке придуманы, но младшая Ниньго, о которой оно рассказывает, [была на самом деле](https://depts.washington.edu/silkroad/texts/tangshu/tangshu.html), и древнетюркские буквы настоящие. Штрафы взяты по нижней границе настоящих, а арест за второй штраф есть только в игре. Девиг поставлен по описаниям в статьях о борьбе хуреш, с живых борцов движения не снимали.

Тувинский наряд скроен по описаниям этнографов: [халат](https://kigiran.elpub.ru/jour/article/download/4051/2767), [пояс](https://nit.tuva.asia/nit/article/download/1002/1404), [шапка](https://kigiran.elpub.ru/jour/article/download/3334/2570), [сапоги](https://kigiran.elpub.ru/jour/article/download/4696/2909). Узоры на ткани и коже, места пуговиц и цвета шишки и лент на шапке условные.

## Авторы и лицензии

- **Рельеф:** produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved. Организации, которые по закону или по поручению отвечают за программу Copernicus, не несут ответственности за использование Copernicus WorldDEM-30.
- **Небо, облака и правила рыбалки:** движок [Tidewater](https://github.com/dgreenheck/tidewater), лицензия MIT.
- **Графика:** [three.js](https://threejs.org), лицензия MIT.
- **Герой:** тело, часть одежды и причёски [MakeHuman](https://github.com/makehumancommunity/makehuman), скелет [MPFB](https://github.com/makehumancommunity/mpfb2), движения [Mesh2Motion](https://github.com/scottpetrovic/mesh2motion-app). Авторы отдали их в общественное достояние (CC0). Тувинский наряд и остальная одежда скроены и нарисованы для этой игры.
- **Поиск лица на селфи:** [MediaPipe](https://github.com/google-ai-edge/mediapipe), The MediaPipe Authors, лицензия [Apache 2.0](data/face/LICENSE.txt).
- **Шрифты:** Alegreya и Alegreya Sans, Juan Pablo del Peral, [Huerta Tipográfica](https://github.com/huertatipografica), лицензия [OFL 1.1](fonts/OFL.txt). Руны: [Noto Sans Old Turkic](https://github.com/notofonts/old-turkic), The Noto Project Authors, лицензия [OFL 1.1](fonts/OFL-noto-sans-old-turkic.txt).
- **Кора деревьев:** [ambientCG](https://ambientcg.com), общественное достояние.
- **Звуки** обрезаны, очищены от шума и выровнены по громкости. Часть записей требует назвать автора:
  - плеск у берега: [georgescastagne](https://archive.org/details/aporee_65087_75179), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/);
  - по лицензии [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): северные олени, [YleArkisto](https://freesound.org/people/YleArkisto/sounds/250311/); бобр грызёт дерево, [Mobius_Play109](https://freesound.org/people/Mobius_Play109/sounds/685527/); скопа, [Richard Littauer](https://www.inaturalist.org/observations/222461501); кулик перевозчик, [Christoph Moning](https://www.inaturalist.org/observations/84398679); кукушка, [Ollie Davis](https://www.inaturalist.org/observations/216854214); чечевица, [Слава](https://www.inaturalist.org/observations/221109771); пухляк, [Matt Pilkington](https://www.inaturalist.org/observations/70668210).
  - остальные записи авторы отдали в общественное достояние.

Полные тексты лицензий лежат в [licenses.txt](licenses.txt), все записи с авторами и ссылками в [sounds/authors.txt](sounds/authors.txt).
