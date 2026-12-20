(function(){
"use strict";
/* ---------- i18n ---------- */
var LANGS=["ru","en","ky"];
var li=0;
try{var sv=localStorage.getItem("muras-lang");if(sv&&LANGS.indexOf(sv)>-1)li=LANGS.indexOf(sv);else{var nl=(navigator.language||"ru").slice(0,2);li=nl==="ru"?0:nl==="ky"?2:1;}}catch(e){}
function P(a){return a[li]!==undefined?a[li]:a[0];}

var UI={
nav_regions:["Регионы","Regions","Аймактар"],
nav_guides:["Гиды","Guides","Гиддер"],
nav_city:["Помощник по городу","City helper","Шаардагы жардамчы"],
nav_sos:["Выход из ситуации","When things go wrong","Кыйынчылыктан чыгуу"],
hero_k:["Кыргызстан для путешественников","Kyrgyzstan for travellers","Саякатчылар үчүн Кыргызстан"],
hero_h:["Найдите свой путь по горам, озёрам и городам","Find your own way through mountains, lakes and cities","Тоолорду, көлдөрдү жана шаарларды өз жолуңуз менен ачыңыз"],
hero_p:["Мурас соединяет туристов с местными гидами, помогает освоиться в городе и подсказывает, что делать, если в дороге что-то пошло не так.","Muras connects travellers with local guides, helps you settle into a city and tells you what to do when something goes wrong on the road.","Мурас туристтерди жергиликтүү гиддер менен байланыштырат, шаарга көнүүгө жардам берет жана жолдо бир нерсе туура эмес болсо, эмне кылууну айтат."],
cta_guides:["Найти гида","Find a guide","Гид табуу"],
cta_sos:["Мне нужна помощь","I need help","Жардам керек"],
reg_h:["Регионы Кыргызстана","Regions of Kyrgyzstan","Кыргызстандын аймактары"],
reg_p:["Семь областей. Выберите регион, чтобы увидеть, что там посмотреть и когда ехать.","Seven regions. Pick one to see what to visit and when to go.","Жети облус. Эмнени көрүүнү жана качан барууну билүү үчүн аймакты тандаңыз."],
season:["Лучшее время","Best time","Эң жакшы убакыт"],
hl:["Что посмотреть","What to see","Эмнени көрүү керек"],
find_guide:["Гиды региона","Guides in this region","Аймактын гиддери"],
guides_h:["Гиды","Guides","Гиддер"],
guides_p:["Местные проводники по регионам. Выберите регион и язык, затем отправьте заявку.","Local guides across the regions. Choose a region and language, then send a request.","Аймактар боюнча жергиликтүү гиддер. Аймакты жана тилди тандап, өтүнмө жөнөтүңүз."],
f_region:["Регион","Region","Аймак"],
f_lang:["Язык гида","Guide language","Гиддин тили"],
f_all:["Все","All","Баары"],
demo:["Пример профиля","Sample profile","Профилдин мисалы"],
pending:["На проверке","Under review","Текшерүүдө"],
per_day:["в день","per day","күнүнө"],
book:["Отправить заявку","Request a tour","Өтүнмө жөнөтүү"],
none_found:["Гидов по этим фильтрам пока нет.","No guides match these filters yet.","Бул чыпкалар боюнча гиддер азырынча жок."],
demo_note:["Профили с пометкой «Пример» показывают, как выглядит каталог. Заявка на такой профиль приходит команде Мурас.","Profiles marked “Sample” show how the catalogue looks. A request to such a profile goes to the Muras team.","«Мисал» деп белгиленген профилдер каталог кандай болорун көрсөтөт. Мындай профилге өтүнмө Мурас тобуна барат."],
become_h:["Вы гид? Добавьте анкету","Are you a guide? Add your profile","Гидсизби? Анкетаңызды кошуңуз"],
become_p:["Анкета появится в каталоге после проверки командой Мурас. Контакт и описание видны всем посетителям.","Your profile appears in the catalogue after the Muras team reviews it. Your contact and description are visible to every visitor.","Анкета Мурас тобу текшергенден кийин каталогто чыгат. Байланыш жана сыпаттама бардык келүүчүлөргө көрүнөт."],
l_name:["Имя","Name","Аты-жөнү"],
l_contact:["WhatsApp или Telegram","WhatsApp or Telegram","WhatsApp же Telegram"],
l_region:["Основной регион","Main region","Негизги аймак"],
l_spec:["Специализация","Specialty","Адистик"],
l_langs:["Языки","Languages","Тилдер"],
l_price:["Цена за день, $","Price per day, $","Күнүнө баасы, $"],
l_bio:["О себе","About you","Өзүңүз тууралуу"],
submit_guide:["Отправить анкету","Submit profile","Анкетаны жөнөтүү"],
update_guide:["Обновить анкету","Update profile","Анкетаны жаңыртуу"],
saved:["Анкета сохранена.","Profile saved.","Анкета сакталды."],
deleted:["Анкета удалена.","Profile deleted.","Анкета өчүрүлдү."],
my_profile:["Ваша анкета","Your profile","Сиздин анкета"],
st_pending:["Ждёт проверки","Waiting for review","Текшерүүнү күтүүдө"],
st_ok:["Опубликована","Published","Жарыяланды"],
del:["Удалить","Delete","Өчүрүү"],
no_write:["Сейчас запись недоступна: откройте страницу в аккаунте с правом записи. Анкету можно заполнить, но отправить не получится.","Saving is not available now: open the page in an account with write access. You can fill in the form, but it cannot be sent.","Азыр сактоо мүмкүн эмес: баракты жазуу укугу бар аккаунтта ачыңыз. Форманы толтурууга болот, бирок жөнөтүү мүмкүн эмес."],
err_fields:["Заполните имя, контакт и выберите хотя бы один язык.","Fill in your name and contact and choose at least one language.","Атыңызды, байланышыңызды толтуруп, жок дегенде бир тил тандаңыз."],
err_save:["Не удалось сохранить. Попробуйте ещё раз.","Could not save. Please try again.","Сактоо мүмкүн болгон жок. Кайра аракет кылыңыз."],
bk_h:["Заявка на тур","Tour request","Турга өтүнмө"],
l_date:["Дата начала","Start date","Башталган күнү"],
l_people:["Человек","People","Адам саны"],
l_yname:["Ваше имя","Your name","Сиздин атыңыз"],
l_ycontact:["Ваш WhatsApp или Telegram","Your WhatsApp or Telegram","Сиздин WhatsApp же Telegram"],
l_note:["Пожелания","Wishes","Каалоолор"],
send:["Отправить","Send","Жөнөтүү"],
close:["Закрыть","Close","Жабуу"],
sent_h:["Заявка сохранена","Request saved","Өтүнмө сакталды"],
sent_p:["Команда Мурас увидит заявку. Чтобы ускорить ответ, напишите гиду сами:","The Muras team will see your request. To get a faster answer, message the guide yourself:","Мурас тобу өтүнмөнү көрөт. Тезирээк жооп алуу үчүн гидге өзүңүз жазыңыз:"],
sent_p_nocontact:["Команда Мурас увидит заявку и свяжется с вами по указанному контакту.","The Muras team will see your request and reach out through the contact you gave.","Мурас тобу өтүнмөнү көрүп, көрсөткөн байланышыңыз аркылуу сиз менен байланышат."],
offline_h:["Скопируйте заявку","Copy your request","Өтүнмөнү көчүрүңүз"],
offline_p:["Отправка недоступна в этой версии страницы. Скопируйте текст и отправьте гиду в мессенджере:","Sending is not available in this version of the page. Copy the text and send it to the guide in a messenger:","Бул барак версиясында жөнөтүү мүмкүн эмес. Текстти көчүрүп, гидге мессенджерде жөнөтүңүз:"],
copy:["Копировать","Copy","Көчүрүү"],
copied:["Скопировано","Copied","Көчүрүлдү"],
err_bk:["Укажите дату, ваше имя и контакт.","Enter a date, your name and your contact.","Күндү, атыңызды жана байланышыңызды жазыңыз."],
my_req:["Мои заявки","My requests","Менин өтүнмөлөрүм"],
admin_h:["Панель команды Мурас","Muras team panel","Мурас тобунун панели"],
pend_list:["Анкеты гидов","Guide profiles","Гиддердин анкеталары"],
bk_list:["Все заявки","All requests","Бардык өтүнмөлөр"],
approve:["Одобрить","Approve","Бекитүү"],
unpublish:["Снять с публикации","Unpublish","Жарыялоодон алуу"],
none:["Пока пусто.","Nothing yet.","Азырынча бош."],
people_n:["чел.","pax","киши"],
city_h:["Помощник по городу","City helper","Шаардагы жардамчы"],
city_p:["Короткие советы на первые дни: транспорт, деньги, связь, еда и приложения.","Short tips for your first days: transport, money, connectivity, food and apps.","Алгачкы күндөргө кыскача кеңештер: транспорт, акча, байланыш, тамак жана тиркемелер."],
sos_h:["Выход из ситуации","Getting out of a tight spot","Кыйынчылыктан чыгуу"],
sos_p:["Шаги для частых бытовых проблем в дороге. Если есть угроза жизни, сразу звоните по номерам ниже.","Steps for common problems on the road. If a life is at risk, call the numbers below right away.","Жолдогу көп кездешкен көйгөйлөр үчүн кадамдар. Өмүргө коркунуч болсо, төмөнкү номерлерге дароо чалыңыз."],
foot_1:["Информация справочная. Правила въезда и регистрации, цены, расписания и номера служб могут меняться: проверяйте их перед поездкой на сайте МИД Кыргызстана и у посольства своей страны.","The information is for reference. Entry and registration rules, prices, timetables and service numbers can change: check them before you travel with Kyrgyzstan's foreign ministry and your own embassy.","Маалымат маалымдама мүнөздө. Кирүү жана каттоо эрежелери, баалар, расписаниелер жана кызмат номерлери өзгөрүшү мүмкүн: сапардан мурун Кыргызстандын тышкы иштер министрлигинен жана өз өлкөңүздүн элчилигинен тактаңыз."],
foot_2:["Мурас по-кыргызски значит «наследие».","In Kyrgyz, “muras” means heritage.","«Мурас» деген сөз мурас, эстеликти билдирет."],
nav_home:["Главная","Home","Башкы"],
nav_hotels:["Отели","Hotels","Мейманканалар"],
nav_trip:["Комплект услуг","Trip package","Кызмат топтому"],
profile_btn:["Профиль","Profile","Профиль"],
home_h:["Что можно сделать в Мурас","What you can do with Muras","Мурас менен эмне кылса болот"],
hot_h:["Отели Бишкека","Hotels in Bishkek","Бишкектеги мейманканалар"],
hot_p:["Выберите отель на схеме или в списке: оценка, отзывы туристов Мурас и переход на 2ГИС.","Pick a hotel on the diagram or in the list: score, Muras traveller reviews and a link to 2GIS.","Схемадан же тизмеден мейманкананы тандаңыз: баасы, Мурас саякатчыларынын пикирлери жана 2GIS шилтемеси."],
map_note:["Схема расстояний до центра (площадь Ала-Тоо). Направление условное, точное положение смотрите в 2ГИС.","Distance diagram from the centre (Ala-Too Square). The direction is schematic; see the exact location in 2GIS.","Борбордон (Ала-Тоо аянты) аралыкты көрсөткөн схема. Багыты шарттуу, так жайгашкан жерин 2GIS'тен караңыз."],
center_lbl:["Ала-Тоо","Ala-Too","Ала-Тоо"],
km:["км","km","км"],
src_rating:["101hotels","101hotels","101hotels"],
reviews_n:["оценок","ratings","баа"],
tourist_rating:["Туристы Мурас","Muras travellers","Мурас саякатчылары"],
gis_rating:["2ГИС","2GIS","2GIS"],
open_gis:["Открыть в 2ГИС","Open in 2GIS","2GIS'те ачуу"],
leave_review:["Оставить отзыв","Write a review","Пикир калтыруу"],
no_reviews:["Отзывов туристов пока нет. Станьте первым.","No traveller reviews yet. Be the first.","Саякатчылардын пикири азырынча жок. Биринчи болуңуз."],
rv_list:["Отзывы туристов","Traveller reviews","Саякатчылардын пикирлери"],
rv_h:["Ваш отзыв","Your review","Сиздин пикириңиз"],
rv_rating:["Оценка","Rating","Баа"],
rv_text:["Что понравилось, что нет","What you liked and what you did not","Эмне жакты, эмне жакпады"],
rv_send:["Опубликовать","Publish","Жарыялоо"],
rv_err:["Поставьте оценку и напишите пару слов.","Give a rating and write a few words.","Баа коюп, бир нече сөз жазыңыз."],
rv_saved:["Спасибо, отзыв опубликован.","Thank you, your review is published.","Рахмат, пикир жарыяланды."],
hotel_src_note:["Оценки по 10-балльной шкале и адреса взяты с 101hotels.com на дату создания страницы, звёздность указана только там, где её называет этот источник. Оценку из 2ГИС можно добавить вручную в панели команды.","Scores on a 10-point scale and addresses come from 101hotels.com at the time the page was built; stars are shown only where that source states them. A 2GIS rating can be added by hand in the team panel.","10 баллдык шкаладагы баалар жана даректер баракты түзүү учурундагы 101hotels.com сайтынан алынды, жылдыздар ошол булакта айтылган учурда гана көрсөтүлөт. 2GIS баасын топтун панелинде кол менен кошууга болот."],
nodata:["нет оценки","no score","баа жок"],
adm_hotels:["Отели: оценка и ссылка 2ГИС","Hotels: 2GIS rating and link","Мейманканалар: 2GIS баасы жана шилтеме"],
adm_reviews:["Отзывы туристов","Traveller reviews","Саякатчылардын пикирлери"],
adm_save:["Сохранить","Save","Сактоо"],
adm_ok:["Сохранено","Saved","Сакталды"],
pf_h:["Профиль туриста","Traveller profile","Саякатчынын профили"],
pf_why:["Чтобы заказать услугу или оставить отзыв, создайте профиль. Это займёт минуту, данные подставятся в следующие заявки.","To order a service or leave a review, create a profile. It takes a minute and fills in your later requests.","Кызматка заказ берүү же пикир калтыруу үчүн профиль түзүңүз. Бир мүнөт талап кылынат, маалымат кийинки өтүнмөлөргө өзү толот."],
pf_country:["Страна","Country","Өлкө"],
pf_contact:["WhatsApp, Telegram или телефон","WhatsApp, Telegram or phone","WhatsApp, Telegram же телефон"],
pf_lang:["Язык общения","Preferred language","Байланыш тили"],
pf_save:["Сохранить профиль","Save profile","Профилди сактоо"],
pf_continue:["Сохранить и продолжить","Save and continue","Сактап, улантуу"],
pf_saved:["Профиль сохранён.","Profile saved.","Профиль сакталды."],
pf_err:["Укажите имя и контакт.","Enter your name and contact.","Атыңызды жана байланышыңызды жазыңыз."],
pf_local:["Профиль сохранён только в этом браузере: запись на сервер сейчас недоступна.","The profile is saved in this browser only: saving to the server is not available right now.","Профиль ушул браузерде гана сакталды: серверге жазуу азыр жеткиликсиз."],
trip_h:["Комплект услуг: от аэропорта до дома","Trip package: from the airport to home","Кызмат топтому: аэропорттон үйгө чейин"],
trip_p:["Соберите поездку из нужных услуг: Мурас встретит, поселит, накормит, повезёт и проводит домой. Цены ориентировочные, итог подтверждает команда.","Assemble your trip from the services you need: Muras meets you, houses you, feeds you, drives you and sees you off. Prices are indicative; the team confirms the final total.","Керектүү кызматтардан сапарыңызды түзүңүз: Мурас тосуп алат, жайгаштырат, тамактандырат, алып жүрөт жана үйүңүзгө узатат. Баалар болжолдуу, акыркы суммасын топ тактайт."],
t_arrival:["Дата прилёта","Arrival date","Келүү күнү"],
t_nights:["Ночей","Nights","Түн саны"],
t_people:["Человек","Travellers","Саякатчылар"],
t_note:["Пожелания","Wishes","Каалоолор"],
t_sum:["Маршрут поездки","Your trip route","Сапар маршруту"],
t_total:["Итого, $","Total, $","Жыйынтыгы, $"],
t_est:["Ориентировочная сумма в долларах США.","Indicative amount in US dollars.","АКШ долларындагы болжолдуу сумма."],
t_order:["Заказать комплект","Order package","Топтомго заказ берүү"],
t_err:["Укажите дату прилёта и отметьте хотя бы одну услугу.","Enter an arrival date and tick at least one service.","Келүү күнүн жазып, жок дегенде бир кызматты белгилеңиз."],
t_empty:["Отметьте услуги слева, и здесь появится маршрут поездки.","Tick services on the left and your trip route appears here.","Сол жактан кызматтарды белгилеңиз, сапар маршруту ушул жерде чыгат."],
t_start:["Прилёт","Arrival","Келүү"],
t_end:["Дорога домой","Journey home","Үйгө жол"],
nav_checklist:["Памятка","Checklist","Эскертме"],
nav_orders:["Мои заказы","My orders","Менин заказдарым"],
nav_more:["Ещё","More","Дагы"],
nav_become:["Стать гидом","Become a guide","Гид болуу"],
nav_team:["Команда","Team","Топ"],
back_lbl:["Назад","Back","Артка"],
sos_strip:["Экстренные номера","Emergency numbers","Шашылыш номерлер"],
more_h:["Все разделы","All sections","Бардык бөлүмдөр"],
team_lock:["Раздел только для команды Мурас: владельца и редакторов страницы.","This section is for the Muras team: the page owner and editors.","Бул бөлүм Мурас тобу үчүн: баракчанын ээси жана редакторлор."],
sel_exact:["Точное положение","Exact position","Так жайгашкан жери"],
sel_schema:["Схема","Schematic","Схема"],
presets_h:["Готовые комплекты","Ready packages","Даяр топтомдор"],
pre_econ:["Эконом","Budget","Үнөмдүү"],
pre_comfort:["Комфорт","Comfort","Комфорт"],
pre_premium:["Премиум","Premium","Премиум"],
pay_h:["Оплата","Payment","Төлөм"],
pay_cash:["Наличными при встрече","Cash on meeting","Жолугушууда накталай"],
pay_transfer:["Переводом: команда пришлёт реквизиты","Bank transfer: the team sends details","Которуу менен: топ реквизиттерди жиберет"],
pay_note:["Онлайн-оплаты на сайте нет. Сумму и способ оплаты подтверждает команда.","There is no online payment on the site. The team confirms the amount and payment method.","Сайтта онлайн төлөм жок. Сумманы жана төлөм ыкмасын топ тастыктайт."],
bar_total:["Итого","Total","Жыйынтыгы"],
bar_order:["Заказать","Order","Заказ берүү"],
t_date_err:["Укажите дату прилёта.","Enter the arrival date.","Келүү күнүн жазыңыз."],
orders_h:["Мои заказы","My orders","Менин заказдарым"],
orders_p:["Заявки на гидов и комплекты услуг. Статусы обновляет команда Мурас.","Requests for guides and trip packages. The Muras team updates the statuses.","Гиддерге жана кызмат топтомдоруна өтүнмөлөр. Статустарды Мурас тобу жаңыртат."],
ord_empty:["Заказов пока нет. Соберите поездку или выберите гида.","No orders yet. Build a trip or pick a guide.","Азырынча заказ жок. Сапар түзүңүз же гид тандаңыз."],
st_new:["Получена","Received","Алынды"],
st_confirmed:["Подтверждена","Confirmed","Тастыкталды"],
st_paid:["Оплачена","Paid","Төлөндү"],
st_done:["Завершена","Completed","Аяктады"],
st_cancelled:["Отменена","Cancelled","Жокко чыгарылды"],
st_unsent:["Не отправлена","Not sent","Жөнөтүлгөн жок"],
ord_cancel:["Отменить заявку","Cancel request","Өтүнмөнү жокко чыгаруу"],
ord_copy:["Скопировать текст","Copy text","Текстти көчүрүү"],
ord_pkg:["Комплект услуг","Trip package","Кызмат топтому"],
ord_guide:["Гид","Guide","Гид"],
ord_note:["Сообщение команды","Team message","Топтун билдирүүсү"],
ord_unsent_h:["Не отправлено на сервер. Скопируйте текст и отправьте команде в мессенджере.","Not sent to the server. Copy the text and send it to the team in a messenger.","Серверге жөнөтүлгөн жок. Текстти көчүрүп, топко мессенджерде жөнөтүңүз."],
pay_label:["Оплата","Payment","Төлөм"],
prof_edit:["Изменить профиль","Edit profile","Профилди өзгөртүү"],
prof_none:["Профиль не создан. Он понадобится при первом заказе.","No profile yet. You will need one for your first order.","Профиль түзүлгөн жок. Биринчи заказда керек болот."],
prof_create:["Создать профиль","Create profile","Профиль түзүү"],
chk_h:["Памятка туриста","Traveller checklist","Саякатчынын эскертмеси"],
chk_p:["Что проверить перед поездкой и в дороге. Отметки сохраняются.","What to check before and during the trip. Your ticks are saved.","Сапардан мурун жана жолдо эмнени текшерүү керек. Белгилер сакталат."],
chk_done:["Готово","Done","Даяр"],
chk_season:["Сезон поездки","Travel season","Сапар сезону"],
chk_download:["Скачать памятку","Download the memo","Эскертмени жүктөө"],
chk_dl_ok:["Файл отправлен на сохранение.","The file was sent to be saved.","Файл сактоого жөнөтүлдү."],
chk_dl_na:["Скачивание недоступно в этом окне. Сделайте снимок экрана с номерами и списком.","Downloading is not available in this window. Take a screenshot of the numbers and the list.","Бул терезеде жүктөө жеткиликсиз. Номерлер менен тизмеден скриншот алыңыз."],
memo_title:["Памятка туриста: Мурас","Traveller memo: Muras","Саякатчынын эскертмеси: Мурас"],
memo_sos:["Экстренные номера","Emergency numbers","Шашылыш номерлер"],
memo_steps:["Что делать","What to do","Эмне кылуу керек"],
memo_list:["Список перед поездкой","Pre-trip list","Сапардан мурунку тизме"],
adm_orders:["Заказы","Orders","Заказдар"],
adm_status:["Статус","Status","Статус"],
adm_coords:["Координаты из 2ГИС: широта, долгота","2GIS coordinates: lat, lon","2GIS координаттары: кеңдик, узундук"],
adm_bad_coords:["Формат: 42.876, 74.603 (в пределах Бишкека)","Format: 42.876, 74.603 (inside Bishkek)","Форматы: 42.876, 74.603 (Бишкектин ичинде)"],
nav_trip_s:["Поездка","My trip","Сапар"],
som:["сом","som","сом"],
hero_k:["Кыргызстан — в одном плане поездки","Kyrgyzstan in one trip plan","Кыргызстан — бир сапар планында"],
l_price:["Цена за день, сом","Price per day, som","Күнүнө баасы, сом"],
t_total:["Итого","Total","Жыйынтыгы"],
t_est:["Ориентировочная сумма в сомах. Итог подтверждает поставщик.","Indicative amount in som. The supplier confirms the final total.","Болжолдуу сумма сом менен. Акыркы суммасын берүүчү тастыктайт."],
trip_p:["Соберите поездку из нужных услуг: встреча, жильё, питание, транспорт, снаряжение, гид и проводы. Цены в сомах ориентировочные, заявку подтверждают вручную.","Assemble your trip from the services you need: meeting, stay, meals, transport, gear, guide and send-off. Prices are indicative, in som; requests are confirmed by hand.","Керектүү кызматтардан сапар түзүңүз: тосуп алуу, жашоо, тамак, транспорт, жабдуу, гид жана узатуу. Баалар сом менен болжолдуу, өтүнмөлөр кол менен тастыкталат."],
nav_rent:["Прокат","Rentals","Ижара"],
nav_faq:["Вопросы и ответы","FAQ","Суроолор жана жооптор"],
nav_about:["О проекте","About","Долбоор жөнүндө"],
menu_lbl:["Меню","Menu","Меню"],
dg_plan:["Планирование поездки","Plan your trip","Сапарды пландоо"],
dg_help:["Помощь","Help","Жардам"],
dg_me:["Мой Мурас","My Muras","Менин Мурасым"],
how_h:["Как это работает","How it works","Кантип иштейт"],
how1_t:["Выберите направление и даты","Choose a destination and dates","Багытты жана күндөрдү тандаңыз"],
how1_d:["Регион, даты и число людей.","Region, dates and group size.","Аймак, күндөр жана адам саны."],
how2_t:["Добавьте нужные услуги","Add the services you need","Керектүү кызматтарды кошуңуз"],
how2_d:["Жильё, транспорт, снаряжение, гид.","Stay, transport, gear, guide.","Жашоо, транспорт, жабдуу, гид."],
how3_t:["Получите подтверждения поставщиков","Get supplier confirmations","Берүүчүлөрдүн тастыктоосун алыңыз"],
how3_d:["Заявки по датам, подтверждение вручную.","Requests by date, confirmed by hand.","Күндөр боюнча өтүнмөлөр, кол менен тастыкталат."],
rent_h:["Прокат и активности","Rentals and activities","Ижара жана активдүүлүктөр"],
rent_p:["Авто без водителя (каршеринг), снаряжение для хайкинга, зимний и водный отдых, конные и другие туры. Выберите позицию и даты, заявку подтверждает поставщик вручную.","Self-drive cars (car sharing), hiking gear, winter and water fun, horse rides and other tours. Pick an item and dates; the supplier confirms the request by hand.","Айдоочусуз унаа (каршеринг), хайкинг жабдуулары, кышкы жана суудагы эс алуу, ат туру жана башка турлар. Позицияны жана күндөрдү тандаңыз, өтүнмөнү берүүчү кол менен тастыктайт."],
rent_note:["Цены в сомах и ориентировочные. Для авто нужны паспорт и водительские права, залог и возраст водителя определяет поставщик. Онлайн-оплаты нет.","Prices are in som and indicative. Cars need a passport and a driving licence; the deposit and driver age are set by the supplier. There is no online payment.","Баалар сом менен жана болжолдуу. Унаа үчүн паспорт жана айдоочулук күбөлүк керек, күрөө менен айдоочунун жашын берүүчү аныктайт. Онлайн төлөм жок."],
rc_car:["Авто (каршеринг)","Cars (car sharing)","Унаа (каршеринг)"],
rc_gear:["Снаряжение для хайкинга","Hiking gear","Хайкинг жабдуулары"],
rc_winter:["Зима и вода","Winter and water","Кыш жана суу"],
rc_active:["Активности и туры","Activities and tours","Активдүүлүктөр жана турлар"],
ru_day:["за сутки","per day","суткасына"],
ru_pn:["за человека в ночь","per person per night","бир адамга түнүнө"],
ru_p:["за человека","per person","бир адамга"],
rent_from:["от","from","баштап"],
rent_book:["Забронировать","Book","Брондоо"],
rent_qty:["Количество","Quantity","Саны"],
l_date_to:["Дата возврата","Return date","Кайтаруу күнү"],
bk_est:["Ориентировочно","Estimated","Болжолдуу"],
err_range:["Укажите дату возврата не раньше даты начала.","Enter a return date no earlier than the start date.","Кайтаруу күнүн башталыш күндөн эрте эмес жазыңыз."],
ord_rent:["Прокат","Rental","Ижара"],
faq_h:["Вопросы и ответы","Questions and answers","Суроолор жана жооптор"],
faq_p:["Коротко о том, как работает Мурас, оплате, отмене и безопасности.","A short guide to how Muras works, payment, cancellation and safety.","Мурас кантип иштейт, төлөм, жокко чыгаруу жана коопсуздук жөнүндө кыскача."],
about_h:["Одна поездка. Один план.","One trip. One plan.","Бир сапар. Бир план."],
about_p:["Мурас объединяет местные услуги в одном маршруте: жильё, транспорт, снаряжение и гида. Кыргызстан — в одном плане поездки.","Muras brings local services into one route: stay, transport, gear and a guide. Kyrgyzstan in one trip plan.","Мурас жергиликтүү кызматтарды бир маршрутка бириктирет: жашоо, транспорт, жабдуу жана гид. Кыргызстан — бир сапар планында."],
ab_prob_h:["Проблема туриста","The traveller's problem","Туристтин көйгөйү"],
ab_prob_t:["Разрозненный поиск","Scattered searching","Чачырап калган издөө"],
ab_prob_p:["Жильё, авто, прокат и гидов приходится искать по разным каналам и согласовывать на одни даты.","Stays, cars, rentals and guides have to be found through different channels and matched to the same dates.","Жашоо жайды, унааны, ижараны жана гиддерди ар башка жолдор менен издеп, бир күндөргө дал келтирүү керек."],
ab_biz_h:["Местный бизнес","Local business","Жергиликтүү бизнес"],
ab_biz_t:["Туристам — удобство. Местному бизнесу — новые клиенты.","Convenience for travellers. New customers for local business.","Туристтерге — ыңгайлуулук. Жергиликтүү бизнеске — жаңы кардарлар."],
ab_biz_p:["Гостевые дома, гиды, прокаты и перевозчики получают заказы, которых не было бы без платформы.","Guesthouses, guides, rental shops and carriers get orders they would not have had without the platform.","Конок үйлөр, гиддер, ижара жана ташуучулар платформасыз болбой турган заказдарды алышат."],
ab_ex_h:["Пример расчёта команды","The team's worked example","Команданын эсеби"],
ab_ex_p:["Пример выполненного заказа на 2 000 сом: поставщику 1 800 сом до затрат, комиссия Мурас 200 сом. Комиссия 10% — стартовая гипотеза, это модель команды, а не фактическая выручка.","A completed 2,000 som order: 1,800 som to the supplier before costs, 200 som Muras commission. The 10% commission is a starting hypothesis; this is the team's model, not actual revenue.","2 000 сомдук аткарылган заказ: берүүчүгө чыгымга чейин 1 800 сом, Мурас комиссиясы 200 сом. 10% комиссия — баштапкы гипотеза, бул команданын модели, чыныгы киреше эмес."],
ab_ex_l1:["поставщику","to supplier","берүүчүгө"],
ab_ex_l2:["комиссия","commission","комиссия"],
ab_mkt_h:["Рынок Кыргызстана","The Kyrgyz market","Кыргызстандын рыногу"],
ab_mkt_u:["млн отдохнувших в 2024 году","million visitors in 2024","2024-жылы эс алгандар, млн"],
ab_mkt_src:["Источник: Нацстатком КР, 2020–2024. Рост рынка сам по себе не доказывает проблему поиска: интервью ещё не проведены.","Source: Kyrgyz National Statistical Committee, 2020–2024. Market growth alone does not prove the search problem: interviews are not done yet.","Булак: КР Улуттук статистикалык комитети, 2020–2024. Рыноктун өсүшү өзү издөө көйгөйүн далилдебейт: маектер али өткөн жок."],
ab_plan_h:["План пилота, 2027","Pilot plan, 2027","Пилот планы, 2027"],
ab_m1:["Январь","January","Январь"],
ab_m1t:["интервью: 15 туристов и 10 поставщиков","interviews: 15 travellers and 10 suppliers","маектер: 15 турист жана 10 берүүчү"],
ab_m2:["Февраль","February","Февраль"],
ab_m2t:["пилот с 5 поставщиками","pilot with 5 suppliers","5 берүүчү менен пилот"],
ab_m3:["Март","March","Март"],
ab_m3t:["цель: 20 оплаченных броней, если всё готово","goal: 20 paid bookings, if ready","максат: 20 төлөнгөн брон, даяр болсо"],
ab_plan_note:["Это цели на январь–март 2027, а не достигнутые результаты.","These are goals for January–March 2027, not achieved results.","Бул 2027-жылдын январь–март максаттары, жетишилген жыйынтык эмес."],
ab_diff_h:["Чем Мурас отличается","How Muras differs","Мурас эмнеси менен айырмаланат"],
ab_diff_p:["Booking.com — жильё, Localrent — авто, Destination Karakol — местные туры и услуги. Мурас — общий план и заявки на одни даты.","Booking.com is for stays, Localrent for cars, Destination Karakol for local tours and services. Muras is one plan and requests for the same dates.","Booking.com — жашоо, Localrent — унаа, Destination Karakol — жергиликтүү турлар. Мурас — жалпы план жана бир күндөргө өтүнмөлөр."],
ab_status:["Статус: концепция и прототип. Онлайн-оплата и серверное бронирование не подтверждены, заявки подтверждаются вручную. Проект студенческой команды Enactus MUIT.","Status: concept and prototype. Online payment and server-side booking are not confirmed; requests are confirmed by hand. A project of the Enactus MUIT student team.","Статусу: концепция жана прототип. Онлайн төлөм жана серверде брондоо тастыкталган эмес, өтүнмөлөр кол менен тастыкталат. Enactus MUIT студенттик командасынын долбоору."],
rent_days_u:["сут.","days","күн"],
bk_rent:["Заявка на прокат","Rental request","Ижара өтүнмөсү"],
nav_contact:["Связь с менеджером","Contact the manager","Менеджер менен байланыш"],
nav_privacy:["Конфиденциальность","Privacy","Купуялуулук"],
nav_plan:["Спланировать поездку","Plan my trip","Сапарды пландоо"],
ct_h:["Связь с менеджером","Contact the manager","Менеджер менен байланыш"],
ct_p:["Канат, менеджер Мурас. На связи 24/7: поможет с заявкой, ценами и подбором поездки.","Kanat, Muras manager. Online 24/7: helps with a request, prices and planning your trip.","Канат, Мурас менеджери. 24/7 байланышта: өтүнмө, баа жана сапар тандоого жардам берет."],
ct_role:["Менеджер","Manager","Менеджер"],
ct_hours:["На связи 24/7","Online 24/7","24/7 байланышта"],
ct_wa:["Написать в WhatsApp","Message on WhatsApp","WhatsApp аркылуу жазуу"],
ct_tg:["Написать в Telegram","Message on Telegram","Telegram аркылуу жазуу"],
ct_call:["Позвонить","Call","Чалуу"],
ct_copy:["Скопировать номер","Copy the number","Номерди көчүрүү"],
ct_hint:["Напишите даты, число людей и что хотите увидеть. Или отправьте заявку на сайте и перешлите её текст менеджеру.","Write your dates, group size and what you want to see. Or send a request on the site and forward its text to the manager.","Күндөрдү, адам санын жана эмнени көргүңүз келгенин жазыңыз. Же сайтта өтүнмө жөнөтүп, анын текстин менеджерге жөнөтүңүз."],
ct_wa_pre:["Здравствуйте! Пишу с сайта Мурас.","Hello! I am writing from the Muras site.","Саламатсызбы! Мурас сайтынан жазып жатам."],
ct_strip:["Нужна помощь с поездкой? Менеджер Канат на связи 24/7.","Need help with your trip? Manager Kanat is online 24/7.","Сапарга жардам керекпи? Менеджер Канат 24/7 байланышта."],
wa_send:["Отправить менеджеру в WhatsApp","Send to the manager on WhatsApp","Менеджерге WhatsApp аркылуу жөнөтүү"],
tg_send:["Открыть Telegram (текст скопируется)","Open Telegram (text is copied)","Telegram ачуу (текст көчүрүлөт)"],
pl_h:["Спланировать поездку","Plan my trip","Сапарды пландоо"],
pl_p:["Ответьте на пять вопросов, и мы покажем ориентировочный расчёт. Дальше его можно менять.","Answer five questions and we will show an indicative estimate. You can change it afterwards.","Беш суроого жооп бериңиз, биз болжолдуу эсептөөнү көрсөтөбүз. Андан ары аны өзгөртсө болот."],
pl_region:["Куда хотите поехать","Where do you want to go","Каякка баргыңыз келет"],
pl_region_s:["Регион","Region","Аймак"],
pl_any:["Пока не знаю","Not sure yet","Азырынча билбейм"],
pl_date:["Дата прилёта","Arrival date","Келүү күнү"],
pl_nights:["Сколько ночей","How many nights","Канча түн"],
pl_people:["Сколько человек","How many people","Канча адам"],
pl_from:["Откуда летите","Where are you flying from","Кайдан учасыз"],
pl_ticket:["У меня уже есть билет","I already have a ticket","Менде билет бар"],
pl_go:["Показать расчёт","Show the estimate","Эсептөөнү көрсөтүү"],
vf_pill:["Проверен командой","Verified by the team","Топ тарабынан текшерилген"],
vf_mark:["Отметить проверенным","Mark as verified","Текшерилген деп белгилөө"],
vf_unmark:["Снять отметку","Remove the mark","Белгини алуу"],
vf_how:["Как мы проверяем гидов: личная встреча, документы и проверка знаний по туризму. Метку «Проверен командой» получают только те, кто прошёл все три шага.","How we verify guides: a personal meeting, documents and a tourism knowledge check. Only guides who pass all three steps get the “Verified by the team” label.","Гиддерди кантип текшеребиз: жеке жолугушуу, документтер жана туризм боюнча билимди текшерүү. «Топ тарабынан текшерилген» белгисин үч кадамдан өткөндөр гана алат."],
lv_on:["Живой фон: вкл","Live background: on","Жандуу фон: күйүк"],
lv_off:["Живой фон: выкл","Live background: off","Жандуу фон: өчүк"],
pf_consent:["Сохраняя профиль, вы соглашаетесь с политикой конфиденциальности.","By saving your profile you agree to the privacy policy.","Профилди сактоо менен сиз купуялуулук саясаты менен макулсуз."],
pv_link:["Политика конфиденциальности","Privacy policy","Купуялуулук саясаты"],
pv_h:["Политика конфиденциальности","Privacy policy","Купуялуулук саясаты"],
pv_p:["Коротко и по делу: какие данные мы собираем, зачем и как их удалить.","Short and plain: what data we collect, why, and how to have it deleted.","Кыскача жана так: кандай маалымат чогултабыз, эмне үчүн жана аны кантип өчүрүү керек."],
pv1_h:["Кто мы","Who we are","Биз кимбиз"],
pv1_p:["Мурас — проект студенческой команды Enactus MUIT. Оператор данных: команда Enactus MUIT. Связь по вопросам данных: kanoomurzakov9@gmail.com.","Muras is a project of the Enactus MUIT student team. Data operator: the Enactus MUIT team. For data questions: kanoomurzakov9@gmail.com.","Мурас — Enactus MUIT студенттик командасынын долбоору. Маалымат оператору: Enactus MUIT командасы. Маалымат боюнча байланыш: kanoomurzakov9@gmail.com."],
pv2_h:["Какие данные","What data","Кандай маалымат"],
pv2_p:["Профиль: имя, страна, контакт и язык. Заявки: даты, число людей, выбранные услуги и комментарий. Отзывы об отелях. Отметки в памятке. Обезличенная статистика: просмотры страниц и действия под случайным номером устройства, без имени и контакта.","Profile: name, country, contact and language. Requests: dates, group size, chosen services and a note. Hotel reviews. Ticks in the checklist. Anonymous statistics: page views and actions under a random device number, with no name or contact.","Профиль: аты, өлкөсү, байланышы жана тили. Өтүнмөлөр: күндөр, адам саны, тандалган кызматтар жана комментарий. Мейманкана пикирлери. Эскертмедеги белгилер. Аты-жөнсүз статистика: барактарды көрүү жана аракеттер туш келди түзмөк номери менен, аты жана байланышсыз."],
pv3_h:["Зачем","Why","Эмне үчүн"],
pv3_p:["Чтобы подтвердить заявку, связаться с вами, показывать статусы заказов и улучшать сайт. Мы не продаём данные и не показываем рекламу.","To confirm your request, contact you, show order statuses and improve the site. We do not sell data and show no advertising.","Өтүнмөнү тастыктоо, сиз менен байланышуу, заказ статустарын көрсөтүү жана сайтты жакшыртуу үчүн. Маалыматты сатпайбыз жана жарнак көрсөтпөйбүз."],
pv4_h:["Кто видит","Who sees it","Ким көрөт"],
pv4_p:["Команда Мурас (владелец и редакторы страницы). Гид видит заявку, отправленную ему. Отзыв показывается другим туристам с именем из вашего профиля. Контакт нигде не публикуется. Обезличенные счётчики статистики (без имени и контакта) технически доступны любому вошедшему посетителю страницы.","The Muras team (the page owner and editors). A guide sees a request sent to them. A review is shown to other tourists with the name from your profile. Your contact is never published. Anonymous statistics counters (no name or contact) are technically readable by any signed-in visitor of the page.","Мурас командасы (баракчанын ээси жана редакторлор). Гид ага жөнөтүлгөн өтүнмөнү көрөт. Пикир башка туристтерге профилиңиздеги ат менен көрсөтүлөт. Байланыш эч жерде жарыяланбайт. Аты-жөнсүз статистика эсептегичтерин (аты жана байланышсыз) баракчага кирген каалаган келген адам техникалык жактан көрө алат."],
pv5_h:["Где хранится","Where it is stored","Кайда сакталат"],
pv5_p:["В базе данных этой страницы на платформе Claude (Anthropic) и в памяти вашего браузера: профиль, памятка и неотправленные заявки. Ссылки на WhatsApp, Telegram и 2ГИС открывают сторонние сервисы со своими правилами.","In this page's database on the Claude platform (Anthropic) and in your browser's memory: profile, checklist and unsent requests. Links to WhatsApp, Telegram and 2GIS open third-party services with their own rules.","Бул баракчанын Claude (Anthropic) платформасындагы базасында жана браузериңиздин эсинде: профиль, эскертме жана жөнөтүлбөгөн өтүнмөлөр. WhatsApp, Telegram жана 2ГИС шилтемелери өз эрежелери бар үчүнчү тараптарды ачат."],
pv6_h:["Срок и удаление","Retention and deletion","Мөөнөтү жана өчүрүү"],
pv6_p:["Данные хранятся, пока нужны для заказа и отчёта по пилоту. Чтобы удалить их, напишите на kanoomurzakov9@gmail.com и укажите имя и контакт из профиля.","Data is kept while it is needed for an order and the pilot report. To delete it, write to kanoomurzakov9@gmail.com with the name and contact from your profile.","Маалымат заказ жана пилот отчету үчүн керек болгонго чейин сакталат. Өчүрүү үчүн kanoomurzakov9@gmail.com дарегине профилдеги аты менен байланышты жазыңыз."],
pv7_h:["Возраст","Age","Жаш курагы"],
pv7_p:["Возрастных ограничений для пользования сайтом нет.","There is no age limit for using the site.","Сайтты колдонууга жаш чек жок."],
pv_draft:["Это черновик студенческой команды, юридическую проверку он пока не проходил. Обновлено 18 декабря 2026.","This is a student team's draft and has not yet had a legal review. Updated 18 December 2026.","Бул студенттик команданын долбоору, юридикалык текшерүүдөн али өткөн эмес. 18-декабрь 2026-жылы жаңыртылды."],
pv_stats:["Мы считаем обезличенную статистику: просмотры страниц и действия, без имён и контактов.","We keep anonymous statistics: page views and actions, with no names or contacts.","Аты-жөнсүз статистика жүргүзөбүз: барактарды көрүү жана аракеттер, аты жана байланышсыз."],
st_h:["Статистика пилота","Pilot statistics","Пилот статистикасы"],
st_note:["Обезличенные счётчики. Просмотры команды в них не входят.","Anonymous counters. The team's own views are not included.","Аты-жөнсүз эсептегичтер. Команданын өз көрүүлөрү кирбейт."],
st_visitors:["Посетители (устройства)","Visitors (devices)","Келгендер (түзмөктөр)"],
st_sessions:["Визиты","Visits","Визиттер"],
st_views:["Просмотры страниц","Page views","Барактарды көрүү"],
st_orders:["Заявки","Requests","Өтүнмөлөр"],
st_pages:["Что смотрят","Pages viewed","Эмнени көрүшөт"],
st_events:["Действия","Actions","Аракеттер"],
st_days:["Заявки по дням, 14 дней","Requests per day, 14 days","Күнүнө өтүнмөлөр, 14 күн"],
st_types:["Типы заявок","Request types","Өтүнмө түрлөрү"],
st_countries:["Страны туристов","Tourists' countries","Туристтердин өлкөлөрү"],
st_trip_conv:["Заявок на комплект и посетителей «Поездки»","Package requests and visitors of Trip","Топтомго өтүнмөлөр жана «Сапар» келгендери"],
st_empty:["Данных пока нет.","No data yet.","Азырынча маалымат жок."],
ev_wa:["Нажатий WhatsApp","WhatsApp taps","WhatsApp басуулар"],
ev_tg:["Нажатий Telegram","Telegram taps","Telegram басуулар"],
ev_call:["Нажатий «Позвонить»","Call taps","«Чалуу» басуулар"],
ev_memo:["Скачано памяток","Memos downloaded","Жүктөлгөн эскертмелер"],
ev_book:["Открыто форм заявки","Request forms opened","Ачылган өтүнмө формалары"],
ev_plan:["Расчётов в планировщике","Planner estimates","Планировщиктеги эсептөөлөр"],
type_guide:["Гид","Guide","Гид"],
type_package:["Комплект","Package","Топтом"],
type_rental:["Прокат","Rental","Ижара"],
done_h:["Заявка принята","Request received","Өтүнмө кабыл алынды"],
done_h_off:["Заявка пока не отправлена","Request not sent yet","Өтүнмө азырынча жөнөтүлгөн жок"],
done_p:["Команда Мурас подтвердит её вручную. Статус появится в разделе «Мои заказы».","The Muras team will confirm it by hand. The status will appear in My orders.","Мурас командасы аны кол менен тастыктайт. Статусу «Менин заказдарым» бөлүмүндө көрүнөт."],
done_p_off:["Сервер сейчас недоступен. Скопируйте текст и отправьте его менеджеру в WhatsApp или Telegram.","The server is unavailable right now. Copy the text and send it to the manager on WhatsApp or Telegram.","Сервер азыр жеткиликсиз. Текстти көчүрүп, менеджерге WhatsApp же Telegram аркылуу жөнөтүңүз."],
ds_what:["Что заказано","Ordered","Эмне заказ кылынды"],
ds_dates:["Даты","Dates","Күндөр"],
ds_people:["Человек","People","Адам"],
ds_region:["Регион","Region","Аймак"],
ds_total:["Ориентировочно","Estimated","Болжолдуу"],
ds_pay:["Оплата","Payment","Төлөм"],
ds_note:["Комментарий","Note","Комментарий"],
ds_incl:["Что входит","Included","Эмнелер кирет"],
done_guide_p:["Чтобы ускорить ответ, можно написать гиду самому:","To speed things up you can message the guide yourself:","Тезирээк жооп алуу үчүн гидге өзүңүз жазсаңыз болот:"],
done_text:["Показать текст заявки","Show the request text","Өтүнмө текстин көрсөтүү"]
};
function t(k){return UI[k]?P(UI[k]):k;}

/* ---------- content ---------- */
var REG=[
{id:"chuy",n:["Чуйская область","Chuy Region","Чүй облусу"],
 d:["Вокруг Бишкека: ущелье Ала-Арча, башня Бурана и тёплые долины у подножия хребта.","Around Bishkek: the Ala-Archa gorge, the Burana Tower and warm valleys at the foot of the range.","Бишкектин тегереги: Ала-Арча капчыгайы, Бурана мунарасы жана тоо этегиндеги жылуу өрөөндөр."],
 s:["май–октябрь","May–October","май–октябрь"],
 h:[["Ущелье Ала-Арча","Башня Бурана","Ущелье Аламедин"],["Ala-Archa gorge","Burana Tower","Alamedin gorge"],["Ала-Арча капчыгайы","Бурана мунарасы","Аламедин капчыгайы"]]},
{id:"issykkul",n:["Иссык-Кульская область","Issyk-Kul Region","Ысык-Көл облусу"],
 d:["Крупное высокогорное озеро, пляжи, горячие источники, ущелья Джеты-Огуз и Алтын-Арашан, каньон Сказка и город Каракол.","A large high-altitude lake, beaches, hot springs, the Jeti-Oguz and Altyn Arashan valleys, Skazka canyon and the town of Karakol.","Бийик тоолуу чоң көл, жээктер, ысык булактар, Жети-Өгүз жана Алтын-Арашан капчыгайлары, Жомок капчыгайы жана Каракол шаары."],
 s:["июнь–сентябрь","June–September","июнь–сентябрь"],
 h:[["Озеро Иссык-Куль","Джеты-Огуз","Каньон Сказка","Алтын-Арашан"],["Lake Issyk-Kul","Jeti-Oguz","Skazka canyon","Altyn Arashan"],["Ысык-Көл","Жети-Өгүз","Жомок капчыгайы","Алтын-Арашан"]]},
{id:"naryn",n:["Нарынская область","Naryn Region","Нарын облусу"],
 d:["Сон-Куль, Таш-Рабат и Кочкор: высокогорные пастбища, юрты и конные маршруты. Сон-Куль лежит выше 3000 м, берите тёплую одежду.","Song-Kol, Tash Rabat and Kochkor: high pastures, yurts and horse routes. Song-Kol lies above 3,000 m, so bring warm clothes.","Сон-Көл, Таш-Рабат жана Кочкор: бийик жайлоолор, боз үйлөр жана атчан маршруттар. Сон-Көл деңиз деңгээлинен 3000 метрден бийик, жылуу кийим алыңыз."],
 s:["июнь–сентябрь","June–September","июнь–сентябрь"],
 h:[["Озеро Сон-Куль","Караван-сарай Таш-Рабат","Кочкор"],["Song-Kol lake","Tash Rabat caravanserai","Kochkor"],["Сон-Көл","Таш-Рабат","Кочкор"]]},
{id:"osh",n:["Ошская область","Osh Region","Ош облусу"],
 d:["Древний город Ош, гора Сулайман-Тоо, Ошский базар и Алайская долина.","The ancient city of Osh, Sulaiman-Too mountain, the Osh bazaar and the Alay valley.","Байыркы Ош шаары, Сулайман-Тоо тоосу, Ош базары жана Алай өрөөнү."],
 s:["апрель–октябрь","April–October","апрель–октябрь"],
 h:[["Гора Сулайман-Тоо","Ошский базар","Алайская долина"],["Sulaiman-Too mountain","Osh bazaar","Alay valley"],["Сулайман-Тоо тоосу","Ош базары","Алай өрөөнү"]]},
{id:"jalalabad",n:["Джалал-Абадская область","Jalal-Abad Region","Жалал-Абад облусу"],
 d:["Ореховые леса Арсланбоба, водопады и озеро Сары-Челек в заповеднике.","The walnut forests of Arslanbob, waterfalls and Sary-Chelek lake in its nature reserve.","Арстанбаптын жаңгак токойлору, шаркыратмалар жана коругундагы Сары-Челек көлү."],
 s:["апрель–октябрь","April–October","апрель–октябрь"],
 h:[["Арсланбоб","Сары-Челек"],["Arslanbob","Sary-Chelek"],["Арстанбап","Сары-Челек"]]},
{id:"talas",n:["Таласская область","Talas Region","Талас облусу"],
 d:["Город Талас, комплекс Манас Ордо и ущелье Кара-Буура на северо-западе страны.","The town of Talas, the Manas Ordo complex and the Kara-Buura gorge in the north-west.","Талас шаары, Манас Ордо комплекси жана өлкөнүн түндүк-батышындагы Кара-Буура капчыгайы."],
 s:["май–сентябрь","May–September","май–сентябрь"],
 h:[["Комплекс Манас Ордо","Ущелье Кара-Буура","Город Талас"],["Manas Ordo complex","Kara-Buura gorge","Talas town"],["Манас Ордо комплекси","Кара-Буура капчыгайы","Талас шаары"]]},
{id:"batken",n:["Баткенская область","Batken Region","Баткен облусу"],
 d:["Юго-запад страны: горные ущелья и кыргызская часть Ферганской долины. В приграничных зонах заранее согласуйте маршрут с гидом.","The south-west: mountain gorges and the Kyrgyz part of the Fergana valley. In border areas, agree your route with a guide in advance.","Өлкөнүн түштүк-батышы: тоо капчыгайлары жана Фергана өрөөнүнүн кыргыз бөлүгү. Чек ара аймактарында маршрутту гид менен алдын ала макулдашыңыз."],
 s:["апрель–октябрь","April–October","апрель–октябрь"],
 h:[["Исфана","Горные ущелья"],["Isfana","Mountain gorges"],["Исфана","Тоо капчыгайлары"]]}
];
function regById(id){for(var i=0;i<REG.length;i++)if(REG[i].id===id)return REG[i];return null;}

var SPECS=[
{id:"trek",n:["Треккинг","Trekking","Треккинг"]},
{id:"horse",n:["Конные туры","Horse tours","Атчан турлар"]},
{id:"culture",n:["Культура и история","Culture and history","Маданият жана тарых"]},
{id:"food",n:["Кухня и рынки","Food and markets","Ашкана жана базарлар"]},
{id:"yurt",n:["Юрты и кочевая жизнь","Yurts and nomad life","Боз үй жана көчмөн жашоо"]},
{id:"city",n:["Прогулки по городу","City walks","Шаар аралоо"]},
{id:"winter",n:["Зимние виды","Winter sports","Кышкы түрлөр"]}
];
function specById(id){for(var i=0;i<SPECS.length;i++)if(SPECS[i].id===id)return SPECS[i];return null;}
var LANGNAMES=[["ru","Русский"],["en","English"],["ky","Кыргызча"],["zh","中文"],["tr","Türkçe"],["de","Deutsch"]];

var DEMO=[
{id:"demo1",name:["Азамат К.","Azamat K.","Азамат К."],region:"issykkul",langs:["ru","en"],spec:"trek",price:2500,
 bio:["Многодневные треки вокруг Каракола, Алтын-Арашана и Джеты-Огуза.","Multi-day treks around Karakol, Altyn Arashan and Jeti-Oguz.","Каракол, Алтын-Арашан жана Жети-Өгүз тегерегинде көп күндүк треккингдер."]},
{id:"demo2",name:["Айгуль Т.","Aigul T.","Айгүл Т."],region:"osh",langs:["ru","en","ky"],spec:"culture",price:2000,
 bio:["Прогулки по Ошу: Сулайман-Тоо, базар и местная кухня.","Walks through Osh: Sulaiman-Too, the bazaar and local food.","Ош боюнча сейилдөө: Сулайман-Тоо, базар жана жергиликтүү тамактар."]},
{id:"demo3",name:["Бакыт Ж.","Bakyt J.","Бакыт Ж."],region:"naryn",langs:["ru","ky"],spec:"horse",price:2500,
 bio:["Конные маршруты к Сон-Кулю и ночёвки в юртах.","Horse routes to Song-Kol with nights in yurts.","Сон-Көлгө атчан маршруттар жана боз үйлөрдө түнөө."]}
];

var CITIES=[
{id:"bishkek",n:["Бишкек","Bishkek","Бишкек"],
 d:["Столица на севере. Улицы идут сеткой, ориентируйтесь по проспектам Чуй и Манаса. Отсюда удобно ездить в Ала-Арчу и на Иссык-Куль. В городе два основных автовокзала, Западный и Восточный: на Иссык-Куль маршрутки обычно идут с Восточного.","The capital in the north. Streets follow a grid; navigate by Chui and Manas avenues. It is a handy base for Ala-Archa and Issyk-Kul. There are two main bus stations, West and East: minibuses to Issyk-Kul usually leave from the East one.","Түндүктөгү борбор шаар. Көчөлөр тор түрүндө, Чүй жана Манас проспекттери боюнча багыт алыңыз. Ала-Арчага жана Ысык-Көлгө барууга ыңгайлуу. Негизги эки автовокзал бар, Батыш жана Чыгыш: Ысык-Көлгө маршруткалар көбүнчө Чыгыштан чыгат."]},
{id:"osh",n:["Ош","Osh","Ош"],
 d:["Главный город юга и один из древнейших в регионе. Сулайман-Тоо и Ошский базар находятся в центре. Отсюда выезжают в Алайскую долину и Арсланбоб.","The main city of the south and one of the oldest in the region. Sulaiman-Too and the Osh bazaar are in the centre. Trips leave from here to the Alay valley and Arslanbob.","Түштүктүн башкы шаары жана аймактагы эң байыркылардын бири. Сулайман-Тоо жана Ош базары борбордо. Бул жерден Алай өрөөнүнө жана Арстанбапка чыгышат."]},
{id:"karakol",n:["Каракол","Karakol","Каракол"],
 d:["Город у восточного края Иссык-Куля и база для походов в Алтын-Арашан и Джеты-Огуз. Известен деревянным православным собором и дунганской мечетью.","A town at the eastern end of Issyk-Kul and the base for hikes to Altyn Arashan and Jeti-Oguz. Known for its wooden Orthodox cathedral and the Dungan mosque.","Ысык-Көлдүн чыгыш четиндеги шаар жана Алтын-Арашанга, Жети-Өгүзгө жүрүүчү жерлердин базасы. Жыгач православ соборуна жана дунган мечитине атактуу."]}
];
var TOPICS=[
{t:["Транспорт","Getting around","Транспорт"],
 d:["Яндекс Go и inDrive обычно работают в крупных городах, цену видно до поездки. Автобусы и маршрутки дёшевы, номер маршрута написан на лобовом стекле. Между городами ходят маршрутки и общие такси от автовокзалов.","Yandex Go and inDrive usually work in the larger cities and show the price before the ride. Buses and minibuses are cheap, with the route number on the windscreen. Shared minibuses and taxis run between cities from the bus stations.","Яндекс Go жана inDrive көбүнчө чоң шаарларда иштейт, баасы жүрүштөн мурун көрүнөт. Автобустар менен маршруткалар арзан, маршрут номери алдыңкы айнекте жазылат. Шаарлар ортосунда автовокзалдардан маршруткалар жана жалпы такси жүрөт."]},
{t:["Деньги","Money","Акча"],
 d:["Валюта: сом (KGS). Обменные пункты есть в центрах городов, курсы сравнивайте в двух-трёх местах. Банкоматы принимают международные карты, но в сёлах и горах берите наличные.","The currency is the som (KGS). Exchange offices are in city centres; compare rates at two or three. ATMs take international cards, but carry cash for villages and the mountains.","Валюта: сом (KGS). Алмашуу пункттары шаар борборунда, курстарды эки-үч жерден салыштырыңыз. Банкоматтар эл аралык карталарды кабыл алат, бирок айылдарда жана тоолордо накталай акча алыңыз."]},
{t:["Связь","Connectivity","Байланыш"],
 d:["Местные операторы: Beeline, O! и MegaCom. SIM-карту продают в салонах по паспорту. В горах связь пропадает, поэтому скачайте офлайн-карты заранее.","Local carriers are Beeline, O! and MegaCom. SIM cards are sold in shops against your passport. Signal drops in the mountains, so download offline maps beforehand.","Жергиликтүү операторлор: Beeline, O! жана MegaCom. SIM-картаны салондордо паспорт менен сатышат. Тоолордо байланыш үзүлөт, ошондуктан оффлайн карталарды алдын ала жүктөңүз."]},
{t:["Еда и вода","Food and water","Тамак жана суу"],
 d:["Попробуйте бешбармак, лагман, манты и плов. Воду из-под крана лучше не пить, покупайте бутилированную. В горах спросите у хозяев, где берут воду для питья.","Try beshbarmak, lagman, manty and plov. It is better not to drink tap water; buy bottled. In the mountains, ask your hosts where drinking water comes from.","Бешбармак, лагман, манты жана палоону татып көрүңүз. Кранындагы сууну ичпей, бөтөлкөдөгүсүн алыңыз. Тоолордо ичүүчү сууну кайдан алышарын үй ээсинен сураңыз."]},
{t:["Приложения","Useful apps","Пайдалуу тиркемелер"],
 d:["2GIS: карты и организации в городах. Yandex Go или inDrive: такси. Organic Maps или Maps.me: офлайн-карты и тропы. Переводчик с загруженными языками.","2GIS: maps and businesses in cities. Yandex Go or inDrive: taxis. Organic Maps or Maps.me: offline maps and trails. A translator app with languages downloaded.","2GIS: шаарлардагы карталар жана уюмдар. Yandex Go же inDrive: такси. Organic Maps же Maps.me: оффлайн карталар жана жолдор. Тилдери жүктөлгөн котормочу."]},
{t:["Аптека и здоровье","Pharmacy and health","Дарыкана жана ден соолук"],
 d:["Аптеки есть в каждом городе. Называйте не бренд, а действующее вещество. Если вы принимаете лекарства постоянно, возьмите запас и рецепт с названием вещества. На высоте выше 3000 м пейте больше воды и не спешите с подъёмом.","Pharmacies are in every town. Name the active ingredient rather than the brand. If you take regular medication, bring a supply and a prescription naming the ingredient. Above 3,000 m, drink more water and do not rush the climb.","Дарыканалар ар бир шаарда бар. Бренддин ордуна активдүү затты айтыңыз. Дайыма дары ичсеңиз, запас жана заттын аты жазылган рецепт алыңыз. 3000 метрден бийикте көбүрөөк суу ичип, көтөрүлүүгө шашпаңыз."]}
];

var EM=[["112",["Единая служба спасения","Unified rescue service","Бирдиктүү куткаруу кызматы"]],["103",["Скорая помощь","Ambulance","Тез жардам"]],["102",["Милиция (полиция)","Police","Милиция"]],["101",["Пожарная служба","Fire service","Өрт өчүрүү кызматы"]]];

var SIT=[
{t:["Потерял паспорт или документы","Lost passport or documents","Паспорт же документтер жоголду"],
 s:[["Заявите в ближайший отдел милиции (полиции) по номеру 102 или лично и возьмите копию заявления.","Позвоните в посольство или консульство своей страны: там объяснят, как получить временный документ.","Откройте фото документов в облаке или почте: копии ускорят восстановление."],
    ["Report it at the nearest police station (102) and keep a copy of the report.","Call your country's embassy or consulate; they explain how to get a temporary travel document.","Open any photos or scans of your documents saved in the cloud or email; copies speed up the replacement."],
    ["Эң жакын милиция бөлүмүнө (102) кайрылып, арызыңыздын көчүрмөсүн алыңыз.","Өз өлкөңүздүн элчилигине же консулдугуна чалыңыз: убактылуу документти кантип алууну айтып беришет.","Булутта же почтада документтериңиздин сүрөттөрү болсо, ачыңыз: көчүрмөлөр калыбына келтирүүнү тездетет."]]},
{t:["Заболел или получил травму","Fell ill or got injured","Ооруп калдым же жаракат алдым"],
 s:[["При тяжёлом состоянии сразу звоните 103 или 112.","Если есть страховка, позвоните в сервисную службу по номеру из полиса до визита в клинику.","Сохраняйте чеки и справки врача: они нужны для возмещения расходов."],
    ["In a serious case call 103 or 112 right away.","If you have travel insurance, call the assistance number on your policy before going to a clinic.","Keep receipts and medical notes; you need them to claim the costs back."],
    ["Оор абалда дароо 103 же 112 номерине чалыңыз.","Камсыздандыруу болсо, клиникага барардан мурун полистеги номерге чалыңыз.","Чектерди жана врачтын справкаларын сактаңыз: чыгымдарды кайтарууга керек болот."]]},
{t:["Заблудился или застала непогода в горах","Lost or caught in bad weather in the mountains","Тоодо адашып калдым же бузулган аба ырайына кабылдым"],
 s:[["Если есть связь, звоните 112 и отправьте гиду свою геопозицию.","Не спускайтесь по незнакомому склону в темноте. Найдите укрытие, наденьте всё тёплое, берегите заряд телефона.","При головной боли и тошноте на высоте спуститесь ниже и не продолжайте подъём."],
    ["If you have signal, call 112 and send your location to your guide.","Do not descend an unfamiliar slope in the dark. Find shelter, put on all warm layers and save phone battery.","If you get a headache and nausea at altitude, go down and do not keep climbing."],
    ["Байланыш болсо, 112 номерине чалып, гидиңизге жайгашкан жериңизди жөнөтүңүз.","Караңгыда тааныш эмес капталдан түшпөңүз. Башпаана табыңыз, жылуу кийимдин баарын кийиңиз, телефондун батареясын сактаңыз.","Бийикте башыңыз ооруп, жүрөгүңүз айланса, ылдый түшүп, көтөрүлүүнү улантпаңыз."]]},
{t:["Потерял карту или деньги","Lost a card or money","Карта же акча жоголду"],
 s:[["Сразу заблокируйте карту в приложении банка или по горячей линии.","Если это кража, обратитесь в милицию (102) и возьмите справку.","Попросите близких сделать срочный перевод. Номер горячей линии банка лучше записать до поездки."],
    ["Block the card at once in your bank app or through its hotline.","If it was theft, report it to the police (102) and ask for a certificate.","Ask family to send an urgent transfer. Write down your bank's hotline number before the trip."],
    ["Картаны банктын тиркемесинде же ысык линия аркылуу дароо бөгөттөңүз.","Уурдалган болсо, милицияга (102) кайрылып, справка алыңыз.","Жакындарыңыздан шашылыш акча которууну сураныңыз. Банктын ысык линиясынын номерин сапардан мурун жазып алыңыз."]]},
{t:["Спор о цене: такси, жильё, магазин","Price dispute: taxi, lodging, shop","Баа боюнча талаш: такси, жашоо жай, дүкөн"],
 s:[["Договаривайтесь о цене заранее или заказывайте поездку через приложение.","Сфотографируйте номер машины, договор или чек и ничего не подписывайте, не прочитав.","Если вас обманули, обратитесь в милицию (102) и в посольство."],
    ["Agree on the price in advance or book the ride through an app.","Photograph the car plate, contract or receipt, and sign nothing you have not read.","If you were cheated, contact the police (102) and your embassy."],
    ["Баасын алдын ала макулдашыңыз же жүрүштү тиркеме аркылуу заказ кылыңыз.","Машинанын номерин, келишимди же чекти сүрөткө тартып алыңыз, окубай туруп эч нерсеге кол койбоңуз.","Алданган болсоңуз, милицияга (102) жана элчиликке кайрылыңыз."]]},
{t:["Потерял телефон или пропала связь","Lost phone or no signal","Телефон жоголду же байланыш жок"],
 s:[["Позвоните оператору с другого телефона и заблокируйте SIM.","Включите режим пропажи в Find My или Find Hub и смените пароли от почты и банка.","Купите новую SIM по паспорту (Beeline, O!, MegaCom) и заранее скачайте офлайн-карты."],
    ["Call your carrier from another phone and block the SIM.","Turn on lost mode in Find My or Find Hub and change your email and bank passwords.","Buy a new SIM with your passport (Beeline, O!, MegaCom) and download offline maps in advance."],
    ["Башка телефондон операторго чалып, SIM-картаны бөгөттөтүңүз.","Find My же Find Hub'да жоголгон режимин күйгүзүп, почтаңыздын жана банктын сырсөздөрүн алмаштырыңыз.","Паспорт менен жаңы SIM сатып алыңыз (Beeline, O!, MegaCom) жана оффлайн карталарды алдын ала жүктөңүз."]]}
];

/* ---------- helpers ---------- */
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function el(tag,props){
  var e=document.createElement(tag);
  if(props)for(var k in props){var v=props[k];
    if(k==="class")e.className=v;
    else if(k==="text")e.textContent=v;
    else if(k.slice(0,2)==="on")e.addEventListener(k.slice(2),v);
    else if(v===true)e.setAttribute(k,"");
    else if(v!==false&&v!=null)e.setAttribute(k,v);}
  for(var i=2;i<arguments.length;i++){var c=arguments[i];
    if(c==null||c===false)continue;
    if(Array.isArray(c)){c.forEach(function(x){if(x!=null&&x!==false)e.append(x.nodeType?x:document.createTextNode(x));});}
    else e.append(c.nodeType?c:document.createTextNode(c));}
  return e;
}
function clear(n){while(n.firstChild)n.removeChild(n.firstChild);}
function langName(c){for(var i=0;i<LANGNAMES.length;i++)if(LANGNAMES[i][0]===c)return LANGNAMES[i][1];return c;}
function initial(s){return (s||"?").trim().charAt(0).toUpperCase()||"?";}

/* ---------- state ---------- */
var state={region:"issykkul",fRegion:"all",fLang:"all",city:"bishkek"};
var live={db:null,uid:null,isAdmin:false,canWrite:true,guides:[],approved:{},mine:null,myBookings:[],allBookings:[],ready:false};

/* ---------- renderers ---------- */
function applyStatic(){
  document.documentElement.lang=LANGS[li];
  $$("[data-i]").forEach(function(n){n.textContent=t(n.getAttribute("data-i"));});
  $$("#langseg button").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-lang")===LANGS[li]));});
  $("#bk-title").textContent=t("bk_title")==="bk_title"?t("bk_h"):t("bk_h");
  $("#bk-copy-btn").textContent=t("copy");
}
function renderRegions(){
  var g=$("#regionGrid");clear(g);
  REG.forEach(function(r){
    g.append(el("button",{class:"reg",type:"button","aria-pressed":String(state.region===r.id),onclick:function(){state.region=r.id;renderRegions();}},
      el("b",{text:P(r.n)}),el("span",{text:P(r.h)[0]})));
  });
  var r=regById(state.region),d=$("#regionDetail");clear(d);
  var count=allGuides().filter(function(x){return x.region===r.id;}).length;
  d.append(
    el("div",null,el("h3",{text:P(r.n)}),el("p",{text:P(r.d)}),
      el("div",{class:"meta"},el("span",{class:"pill sun",text:t("season")+": "+P(r.s)}),
        el("a",{class:"btn small",href:"#guides",onclick:function(){state.fRegion=r.id;renderFilters();renderGuides();}},t("find_guide")+" ("+count+")"))),
    el("div",null,el("div",{class:"eyebrow",text:t("hl")}),el("ul",null,P(r.h).map(function(x){return el("li",{text:x});})))
  );
}
function renderFilters(){
  var fr=$("#f-region"),fl=$("#f-lang");
  clear(fr);fr.append(el("option",{value:"all",text:t("f_all")}));
  REG.forEach(function(r){fr.append(el("option",{value:r.id,text:P(r.n)}));});
  fr.value=state.fRegion;
  clear(fl);fl.append(el("option",{value:"all",text:t("f_all")}));
  LANGNAMES.forEach(function(l){fl.append(el("option",{value:l[0],text:l[1]}));});
  fl.value=state.fLang;
  var gr=$("#gf-region"),gs=$("#gf-spec"),pr=gr.value,ps=gs.value;
  clear(gr);REG.forEach(function(r){gr.append(el("option",{value:r.id,text:P(r.n)}));});gr.value=pr||"issykkul";
  clear(gs);SPECS.forEach(function(s){gs.append(el("option",{value:s.id,text:P(s.n)}));});gs.value=ps||"trek";
}
function allGuides(){
  var out=DEMO.map(function(d){return {id:d.id,demo:true,name:P(d.name),region:d.region,langs:d.langs,spec:d.spec,price:d.price,bio:P(d.bio),contact:""};});
  live.guides.forEach(function(g){
    var ok=!!live.approved[g.id];
    if(ok||g.id===live.uid)out.push({id:g.id,demo:false,pending:!ok,verified:ok&&live.approved[g.id].verified===true,name:g.name,region:g.region,langs:g.langs||[],spec:g.spec,price:g.price,bio:g.bio||"",contact:g.contact||""});
  });
  return out;
}
function renderGuides(){
  var g=$("#guideGrid");clear(g);
  var list=allGuides().filter(function(x){
    return (state.fRegion==="all"||x.region===state.fRegion)&&(state.fLang==="all"||x.langs.indexOf(state.fLang)>-1);
  });
  if(!list.length){g.append(el("div",{class:"empty",text:t("none_found")}));return;}
  list.forEach(function(x){
    var r=regById(x.region),sp=specById(x.spec);
    g.append(el("article",{class:"card"},
      el("div",{class:"gh"},el("div",{class:"av",text:initial(x.name)}),
        el("div",null,el("h3",{text:x.name}),el("div",{class:"sub",text:(r?P(r.n):"")+(sp?" · "+P(sp.n):"")}))),
      el("div",{class:"chips"},
        x.demo?el("span",{class:"pill sun",text:t("demo")}):null,
        x.pending?el("span",{class:"pill warn",text:t("pending")}):null,
        x.verified?el("span",{class:"pill good",text:t("vf_pill")}):null,
        x.langs.map(function(c){return el("span",{class:"pill",text:langName(c)});})),
      x.bio?el("p",{class:"bio",text:x.bio}):null,
      el("div",{class:"gf"},
        el("div",{class:"price"},x.price?(som(x.price)+" "):"",x.price?el("small",{text:t("per_day")}):null),
        el("button",{class:"btn small",type:"button",onclick:function(){openBooking(x);}},t("book")))
    ));
  });
}
function renderCity(){
  var tabs=$("#cityTabs");clear(tabs);
  CITIES.forEach(function(c){tabs.append(el("button",{class:"tab",type:"button","aria-pressed":String(state.city===c.id),onclick:function(){state.city=c.id;renderCity();}},P(c.n)));});
  var c=CITIES.filter(function(x){return x.id===state.city;})[0];
  var h=$("#cityHead");clear(h);h.append(el("h3",{text:P(c.n)}),el("p",{text:P(c.d)}));
  var tg=$("#topicGrid");clear(tg);
  TOPICS.forEach(function(tp){tg.append(el("div",{class:"card topic"},el("h3",{text:P(tp.t)}),el("p",{text:P(tp.d)})));});
}
function renderSos(){
  var em=$("#emGrid");clear(em);
  EM.forEach(function(e){em.append(el("div",null,el("strong",{text:e[0]}),el("span",{text:P(e[1])})));});
  var l=$("#sitList");clear(l);
  SIT.forEach(function(s,i){
    l.append(el("details",{class:"sit",open:i===0},el("summary",{text:P(s.t)}),el("ol",null,P(s.s).map(function(x){return el("li",{text:x});}))));
  });
}

/* ---------- guide form ---------- */
function buildLangChecks(){
  var box=$("#gf-langs");clear(box);
  LANGNAMES.forEach(function(l){box.append(el("label",null,el("input",{type:"checkbox",value:l[0],id:"gl-"+l[0]}),langName(l[0])));});
}
function fillGuideForm(g){
  $("#gf-name").value=g.name||"";$("#gf-contact").value=g.contact||"";
  $("#gf-region").value=g.region||"issykkul";$("#gf-spec").value=g.spec||"trek";
  $("#gf-price").value=g.price||"";$("#gf-bio").value=g.bio||"";
  $$("#gf-langs input").forEach(function(c){c.checked=(g.langs||[]).indexOf(c.value)>-1;});
}
function setMsg(id,text,err){var m=$(id);m.textContent=text||"";m.className="msg"+(err?" err":"");}
function renderMine(){
  var box=$("#mine");clear(box);
  var g=live.mine;
  $("#gf-submit").textContent=g?t("update_guide"):t("submit_guide");
  if(!live.db||!live.canWrite){box.append(el("p",{class:"note",style:"margin-top:0",text:t("no_write")}));$("#gf-submit").disabled=true;}
  else $("#gf-submit").disabled=false;
  if(g){
    var ok=!!live.approved[live.uid];
    box.append(el("div",{class:"card"},
      el("div",{class:"eyebrow",text:t("my_profile")}),
      el("div",{class:"gh"},el("div",{class:"av",text:initial(g.name)}),el("div",null,el("h3",{text:g.name}),el("div",{class:"sub",text:g.contact}))),
      el("div",{class:"actions"},el("span",{class:"pill "+(ok?"":"warn"),text:ok?t("st_ok"):t("st_pending")}),
        el("button",{class:"btn small ghost",type:"button",onclick:deleteMine},t("del")))));
  }
}
function deleteMine(){
  if(!live.db||!live.uid)return;
  live.db.doc("guides/"+live.uid).delete().then(function(){setMsg("#gf-msg",t("deleted"));}).catch(function(){setMsg("#gf-msg",t("err_save"),true);});
}
function onGuideSubmit(ev){
  ev.preventDefault();
  var name=$("#gf-name").value.trim(),contact=$("#gf-contact").value.trim();
  var langs=$$("#gf-langs input").filter(function(c){return c.checked;}).map(function(c){return c.value;});
  if(name.length<2||contact.length<3||!langs.length){setMsg("#gf-msg",t("err_fields"),true);return;}
  if(!live.db||!live.uid){setMsg("#gf-msg",t("no_write"),true);return;}
  var price=parseInt($("#gf-price").value,10);
  var data={name:name,contact:contact,region:$("#gf-region").value,spec:$("#gf-spec").value,langs:langs,price:isNaN(price)?0:Math.max(0,Math.min(50000,price)),bio:$("#gf-bio").value.trim(),ts:Date.now()};
  $("#gf-submit").disabled=true;
  live.db.doc("guides/"+live.uid).set(data).then(function(){setMsg("#gf-msg",t("saved"));$("#gf-submit").disabled=false;})
   .catch(function(e){live.canWrite=false;setMsg("#gf-msg",t("err_save"),true);$("#gf-submit").disabled=false;renderMine();});
}

/* ---------- extra state ---------- */
live.profile=null;live.reviews=[];live.hotelinfo={};live.status={};
state.hotel="orion";state.done={};
var reduced=false;try{reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
var PAGES=["home","regions","guides","become","rent","hotels","trip","city","sos","faq","about","plan","contact","privacy","checklist","orders","more","team"];
var NAVKEY={home:"nav_home",regions:"nav_regions",guides:"nav_guides",become:"nav_become",hotels:"nav_hotels",trip:"nav_trip",city:"nav_city",sos:"nav_sos",checklist:"nav_checklist",rent:"nav_rent",faq:"nav_faq",about:"nav_about",plan:"nav_plan",contact:"nav_contact",privacy:"nav_privacy",orders:"nav_orders",more:"nav_more",team:"nav_team"};
var DNAV=["regions","guides","rent","hotels","trip","city","sos"];
var TABS=["home","guides","hotels","trip","more"];
function tabFor(n){if(n==="become")return "guides";return TABS.indexOf(n)>-1?n:"more";}
var NS="http://www.w3.org/2000/svg";
function svg(tag,attrs){var e=document.createElementNS(NS,tag);for(var k in attrs)e.setAttribute(k,attrs[k]);for(var i=2;i<arguments.length;i++)if(arguments[i])e.append(arguments[i]);return e;}
function starsTxt(n){n=Math.max(0,Math.min(5,Math.round(n)));return "★★★★★".slice(0,n)+"☆☆☆☆☆".slice(0,5-n);}
function dec(x){return String(x).replace(".",li===1?".":",");}
var ICONS={
home:"M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
regions:"M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z M9.5 10a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0",
guides:"M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M4 21c0-4 3.6-6 8-6s8 2 8 6",
hotels:"M3 19V6 M3 14h18v5 M21 14v-2a3 3 0 0 0-3-3h-7v5 M6 11.5a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0",
trip:"M4 7h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2 M3 13h18",
city:"M5 21V4h10v17 M15 21V10h5v11 M3 21h18 M8 8h4 M8 12h4 M8 16h4",
sos:"M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0 M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M5.6 5.6l3.6 3.6 M14.8 14.8l3.6 3.6 M18.4 5.6l-3.6 3.6 M9.2 14.8l-3.6 3.6",
checklist:"M10 6h10 M10 12h10 M10 18h10 M3.5 6l1.5 1.5L7.5 5 M3.5 12l1.5 1.5L7.5 11 M3.5 18l1.5 1.5L7.5 17",
orders:"M6 3h12v18l-3-2-3 2-3-2-3 2z M9 8h6 M9 12h6",
more:"M5 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0 M11 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0 M17 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0",
back:"M15 5l-7 7 7 7",
rent:"M5 16v-5l2-5h10l2 5v5 M3 16h18 M7 19v-3 M17 19v-3 M7 12.5h.01 M17 12.5h.01",
faq:"M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0 M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7 M12 17h.01",
about:"M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0 M12 11v6 M12 7.5h.01",
menu:"M4 7h16 M4 12h16 M4 17h16",
plan:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14",
contact:"M4 5h16v11H9l-5 4z",
privacy:"M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3",
close:"M6 6l12 12 M18 6L6 18",
become:"M3 19c0-3.5 3-5.5 6-5.5s6 2 6 5.5 M5.5 7.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0 M19 8v6 M16 11h6",
team:"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4"
};
function icon(n){return svg("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},svg("path",{d:ICONS[n]}));}

/* ---------- extra data ---------- */
var TILES=[
{v:"regions",d:["Семь областей: что посмотреть и когда ехать.","Seven regions: what to see and when to go.","Жети облус: эмнени көрүү жана качан баруу."]},
{v:"guides",d:["Местные гиды по регионам и языкам.","Local guides by region and language.","Аймактар жана тилдер боюнча гиддер."]},
{v:"rent",d:["Каршеринг, снаряжение, конные и другие туры.","Car sharing, gear, horse and other tours.","Каршеринг, жабдуу, ат жана башка турлар."]},
{v:"hotels",d:["Отели Бишкека, оценки и отзывы.","Bishkek hotels, scores and reviews.","Бишкектеги мейманканалар, баалар."]},
{v:"trip",d:["Комплект от аэропорта до дома.","A package from airport to home.","Аэропорттон үйгө чейинки топтом."]},
{v:"city",d:["Транспорт, деньги, связь, еда.","Transport, money, SIM, food.","Транспорт, акча, байланыш, тамак."]},
{v:"sos",d:["Что делать, если что-то пошло не так.","What to do when things go wrong.","Бир нерсе туура эмес болсо эмне кылуу."],alert:true},
{v:"checklist",d:["Список перед поездкой, можно скачать.","Pre-trip list you can download.","Сапардан мурунку тизме, жүктөсө болот."]},
{v:"faq",d:["Оплата, отмена, права, безопасность.","Payment, cancellation, licence, safety.","Төлөм, жокко чыгаруу, күбөлүк, коопсуздук."]},
{v:"orders",d:["Ваши заявки и их статусы.","Your requests and their status.","Өтүнмөлөр жана алардын статусу."]},
{v:"contact",d:["Канат, менеджер: WhatsApp, Telegram, звонок.","Kanat, manager: WhatsApp, Telegram, call.","Канат, менеджер: WhatsApp, Telegram, чалуу."]},
{v:"privacy",d:["Какие данные мы храним и как их удалить.","What data we keep and how to delete it.","Кандай маалымат сактайбыз жана кантип өчүрүү."]},
{v:"plan",d:["Пять вопросов, и готов расчёт поездки.","Five questions and your trip estimate is ready.","Беш суроо жана сапардын эсеби даяр."]},
{v:"about",d:["Идея, рынок, пример расчёта и план пилота.","The idea, the market, a worked example and the pilot plan.","Идея, рынок, эсептөө мисалы жана пилот планы."]}
];
var HOTELS=[
{id:"goldendragon",name:"Golden Dragon",q:"Golden Dragon",score:9.3,n:110,dist:4.4,stars:5,addr:["ул. Элебаева, 60","Elebaev St, 60"]},
{id:"hyatt",name:"Hyatt Regency Bishkek",q:"Hyatt Regency",score:8.1,n:30,dist:3.5,stars:0,addr:["ул. Абдрахманова, 191","Abdrakhmanov St, 191"]},
{id:"jannat",name:"Jannat Regency",q:"Жаннат Ридженси",score:8.5,n:48,dist:7.1,stars:5,addr:["ул. Аалы Токомбаева, 21/2","Aaly Tokombaev St, 21/2"]},
{id:"orion",name:"Orion Bishkek",q:"Orion Hotel Bishkek",score:9.8,n:102,dist:3.1,stars:5,addr:["бульвар Эркиндик, 21","Erkindik Blvd, 21"]},
{id:"sheraton",name:"Sheraton Bishkek",q:"Sheraton Bishkek",score:8.5,n:29,dist:1.7,stars:5,addr:["ул. Киевская, 148Б","Kievskaya St, 148B"]},
{id:"damas",name:"Damas International",q:"Damas International",score:8.7,n:232,dist:3.9,stars:0,addr:["ул. Жумабека, 107","Zhumabek St, 107"]},
{id:"goldentulip",name:"Golden Tulip Bishkek",q:"Golden Tulip",score:8.7,n:84,dist:1.8,stars:0,addr:["ул. Исанова, 37","Isanov St, 37"]},
{id:"plaza",name:"Plaza Bishkek",q:"Plaza Hotel",score:9.4,n:347,dist:2.2,stars:0,addr:["ул. Тоголок Молдо, 52","Togolok Moldo St, 52"]},
{id:"rich",name:"Rich",q:"Rich отель",score:9.3,n:77,dist:1.2,stars:0,addr:["ул. Тимирязева, 111","Timiryazev St, 111"]},
{id:"hotelbishkek",name:"Hotel Bishkek",q:"Отель Бишкек Орозбекова",score:9.3,n:70,dist:2.9,stars:0,addr:["ул. Орозбекова, 87","Orozbekov St, 87"]},
{id:"garden",name:"Garden Hotel & SPA",q:"Garden Hotel SPA",score:9.1,n:403,dist:5.0,stars:0,addr:["Южная магистраль, пересечение с ул. Баха","South Magistral, at Bach St"]},
{id:"resident",name:"Hotel Resident Bishkek",q:"Hotel Resident Bishkek",score:null,n:0,dist:5.4,stars:0,addr:["пр. Юнусалиева, 102/4","Yunusaliev Ave, 102/4"]}
].sort(function(a,b){return a.dist-b.dist;});

var SVC=[
{id:"flight",n:["Авиабилеты туда и обратно","Return flights","Авиабилеттер (барып-келүү)"],
 d:["Эконом-класс, перелёт в Кыргызстан и обратно, цена за человека. Ориентир по рынку: летом и в праздничные даты обычно дороже, цену билета команда уточняет под ваши даты до оплаты.","Economy, to Kyrgyzstan and back, price per person. A market guide: usually dearer in summer and on holidays; the team checks the fare for your dates before payment.","Эконом класс, Кыргызстанга жана кайра, бир адамга баасы. Рынок боюнча багыт: жайында жана майрамдарда адатта кымбатыраак, билеттин баасын команда төлөөгө чейин күндөрүңүзгө тактайт."],
 opts:[{id:"cis",p:32000,n:["Из России и СНГ (Москва и др.)","From Russia and the CIS (Moscow etc.)","Россия жана КМШ (Москва ж.б.)"]},
       {id:"tr",p:38000,n:["Из Турции (Стамбул)","From Turkey (Istanbul)","Түркиядан (Стамбул)"]},
       {id:"in",p:55000,n:["Из Индии (Дели)","From India (Delhi)","Индиядан (Дели)"]},
       {id:"eu",p:55000,n:["Из Европы (Лондон и др.)","From Europe (London etc.)","Европадан (Лондон ж.б.)"]},
       {id:"ea",p:70000,n:["Из Восточной Азии (Сеул)","From East Asia (Seoul)","Чыгыш Азиядан (Сеул)"]},
       {id:"us",p:95000,n:["Из США","From the USA","АКШдан"]}]},
{id:"meet",n:["Встреча в аэропорту","Airport meeting","Аэропортто тосуп алуу"],
 d:["Водитель с табличкой в аэропорту Манас и трансфер до жилья. 2 200 сом за машину, до 4 человек.","A driver with a name sign at Manas airport and a transfer to your stay. 2,200 som per car, up to 4 people.","Манас аэропортунда тактайчалуу айдоочу жана жашаган жерге трансфер. Машинага 2 200 сом, 4 кишиге чейин."]},
{id:"stay",n:["Жильё","Accommodation","Жашоо жай"],
 d:["Цена за номер на двоих за ночь.","Price per room for two, per night.","Эки кишилик бөлмөнүн бир түндөгү баасы."],
 opts:[{id:"econ",p:2500,n:["Эконом: гостевой дом или хостел","Budget: guesthouse or hostel","Үнөмдүү: конок үй же хостел"]},
       {id:"comfort",p:5500,n:["Комфорт: отель 3–4 звезды","Comfort: 3–4 star hotel","Комфорт: 3–4 жылдыздуу мейманкана"]},
       {id:"premium",p:12000,n:["Премиум: отель 5 звёзд","Premium: 5-star hotel","Премиум: 5 жылдыздуу мейманкана"]}]},
{id:"food",n:["Питание","Meals","Тамактануу"],
 d:["Цена за человека в день, дней на одну больше, чем ночей.","Price per person per day; one more day than nights.","Бир адамга күнүнө баасы, күндөр түндөрдөн бирөөгө көп."],
 opts:[{id:"breakfast",p:700,n:["Завтраки","Breakfasts","Эртең мененки тамак"]},
       {id:"half",p:1700,n:["Завтрак и ужин","Breakfast and dinner","Эртең мененки жана кечки тамак"]},
       {id:"full",p:2800,n:["Три раза в день","Three meals a day","Күнүнө үч маал"]}]},
{id:"move",n:["Транспорт","Transport","Транспорт"],
 d:["Авто с водителем или без (каршеринг), цена за машину в день.","A car with a driver or self-drive (car sharing), price per vehicle per day.","Айдоочу менен же айдоочусуз унаа (каршеринг), бир унаанын күнүнө баасы."],
 opts:[{id:"car",p:6000,cap:4,n:["Авто с водителем, до 4 человек","Car with driver, up to 4 people","Айдоочусу бар унаа, 4 кишиге чейин"]},
       {id:"van",p:9500,cap:8,n:["Минивэн с водителем, до 8 человек","Minivan with driver, up to 8 people","Айдоочусу бар миниван, 8 кишиге чейин"]},
       {id:"self",p:3500,cap:4,n:["Авто без водителя (каршеринг), до 4 человек","Self-drive car (car sharing), up to 4 people","Айдоочусуз унаа (каршеринг), 4 кишиге чейин"]}]},
{id:"gear",n:["Снаряжение","Gear rental","Жабдуу ижарасы"],
 d:["Прокат на человека в сутки. Отдельные вещи есть в разделе «Прокат».","Rental per person per day. Individual items are in Rentals.","Бир адамга суткасына ижара. Өзүнчө буюмдар «Ижара» бөлүмүндө."],
 opts:[{id:"basic",p:300,n:["Базовое: рюкзак и треккинговые палки","Basic: backpack and trekking poles","Негизги: рюкзак жана треккинг таякчалары"]},
       {id:"camp",p:700,n:["Для ночёвок: палатка, спальник, коврик","Camping: tent, sleeping bag, mat","Түнөк үчүн: чатыр, уктоочу баштык, килемче"]},
       {id:"winter",p:1500,n:["Зимнее: лыжи или сноуборд","Winter: skis or snowboard","Кышкы: лыжа же сноуборд"]}]},
{id:"guide",n:["Гид-сопровождающий","Escort guide","Коштоочу гид"],
 d:["Гид или переводчик с вами весь день, 4 500 сом в день на группу. Конкретного гида можно выбрать в каталоге после заказа.","A guide or interpreter with you all day, 4,500 som per day for the group. You can pick a specific guide from the catalogue after ordering.","Гид же котормочу күн бою сиз менен, топко күнүнө 4 500 сом. Заказдан кийин каталогдон өзүңүз каалаган гидди тандаса болот."]},
{id:"sim",n:["SIM-карта с интернетом","SIM card with data","Интернети бар SIM-карта"],
 d:["Местная SIM с мобильным интернетом, 900 сом на человека.","A local SIM with mobile data, 900 som per person.","Мобилдик интернети бар жергиликтүү SIM, бир адамга 900 сом."]},
{id:"home",n:["Проводы домой","Send-off home","Үйгө узатуу"],
 d:["Трансфер в аэропорт и помощь на регистрации на рейс. 2 200 сом за машину, до 4 человек.","A transfer to the airport and help with flight check-in. 2,200 som per car, up to 4 people.","Аэропортко трансфер жана рейске катталууга жардам. Машинага 2 200 сом, 4 кишиге чейин."]}
];
function svcById(id){for(var i=0;i<SVC.length;i++)if(SVC[i].id===id)return SVC[i];return null;}
var PRESETS={
econ:{on:{flight:1,meet:1,stay:1,food:1,move:0,gear:0,guide:0,sim:1,home:1},opt:{stay:"econ",food:"breakfast",move:"car",gear:"basic"}},
comfort:{on:{flight:1,meet:1,stay:1,food:1,move:1,gear:0,guide:0,sim:1,home:1},opt:{stay:"comfort",food:"half",move:"car",gear:"basic"}},
premium:{on:{flight:1,meet:1,stay:1,food:1,move:1,gear:1,guide:1,sim:1,home:1},opt:{stay:"premium",food:"full",move:"car",gear:"camp"}}
};
var tripState={nights:3,people:2,date:"",pay:"cash",on:{flight:true,meet:true,stay:true,food:false,move:true,gear:false,guide:false,sim:false,home:true},opt:{flight:"cis",stay:"comfort",food:"half",move:"car",gear:"basic"}};
function optOf(id){var s=svcById(id);for(var i=0;i<s.opts.length;i++)if(s.opts[i].id===tripState.opt[id])return s.opts[i];return s.opts[0];}
function calcTrip(){
  var s=tripState,n=Math.max(1,s.nights),p=Math.max(1,s.people),days=n+1,out=[],total=0;
  function add(id,detail,amount){out.push({id:id,label:P(svcById(id).n),detail:detail,amount:amount});total+=amount;}
  var g4=Math.ceil(p/4),rooms=Math.ceil(p/2),o;
  if(s.on.flight){o=optOf("flight");add("flight",P(o.n)+" · "+p+" × "+fmt(o.p),o.p*p);}
  if(s.on.meet)add("meet",g4+" × "+fmt(2200),2200*g4);
  if(s.on.stay){o=optOf("stay");add("stay",P(o.n)+" · "+rooms+" × "+n+" × "+fmt(o.p),o.p*rooms*n);}
  if(s.on.food){o=optOf("food");add("food",P(o.n)+" · "+p+" × "+days+" × "+fmt(o.p),o.p*p*days);}
  if(s.on.move){o=optOf("move");var veh=Math.ceil(p/o.cap);add("move",P(o.n)+" · "+veh+" × "+n+" × "+fmt(o.p),o.p*veh*n);}
  if(s.on.gear){o=optOf("gear");add("gear",P(o.n)+" · "+p+" × "+n+" × "+fmt(o.p),o.p*p*n);}
  if(s.on.guide)add("guide",n+" × "+fmt(4500),4500*n);
  if(s.on.sim)add("sim",p+" × "+fmt(900),900*p);
  if(s.on.home)add("home",g4+" × "+fmt(2200),2200*g4);
  return {lines:out,total:total};
}

var SEAS=[
{id:"spring",n:["Весна (март–май)","Spring (Mar–May)","Жаз (март–май)"],t:["Погода меняется быстро: берите многослойную одежду и непромокаемую куртку. В горах ещё может лежать снег, перевалы и тропы лучше уточнить у гида.","Weather changes fast: bring layers and a waterproof jacket. Snow can remain in the mountains, so check passes and trails with a guide.","Аба ырайы тез өзгөрөт: көп катмарлуу кийим жана суу өткөрбөгөн куртка алыңыз. Тоолордо кар калышы мүмкүн, ашуулар менен жолдорду гиддан тактаңыз."]},
{id:"summer",n:["Лето (июнь–август)","Summer (Jun–Aug)","Жай (июнь–август)"],t:["Днём жарко, на высоте ночью заметно холоднее: нужны тёплая кофта и шапка. Сильное солнце: крем, очки, головной убор.","Days are hot, but nights at altitude are much colder: bring a warm layer and a hat. Strong sun: sunscreen, sunglasses, a cap.","Күндүз ысык, бийикте түнкүсүн алда канча суук: жылуу кофта жана шапке керек. Күн күчтүү: крем, көз айнек, баш кийим."]},
{id:"autumn",n:["Осень (сентябрь–ноябрь)","Autumn (Sep–Nov)","Күз (сентябрь–ноябрь)"],t:["Хорошее время для городов и низких гор. В горах уже холодно и рано темнеет: тёплая куртка, перчатки, фонарик.","A good time for cities and lower mountains. It is already cold in the high mountains and gets dark early: warm jacket, gloves, a torch.","Шаарларга жана бийик эмес тоолорго жакшы убакыт. Бийик тоолордо суук, эрте караңгы болот: жылуу куртка, мээлей, фонарь."]},
{id:"winter",n:["Зима (декабрь–февраль)","Winter (Dec–Feb)","Кыш (декабрь–февраль)"],t:["Холодно, в горах снег. Нужны тёплая куртка, термобельё, шапка, перчатки и непромокаемая обувь. Многие горные маршруты зимой закрыты или требуют подготовки, спросите гида.","It is cold, with snow in the mountains. Bring a warm jacket, thermals, hat, gloves and waterproof shoes. Many mountain routes are closed or need preparation in winter; ask a guide.","Суук, тоолордо кар. Жылуу куртка, термобельё, шапке, мээлей жана суу өткөрбөгөн бут кийим керек. Кышында көп тоо маршруттары жабык же даярдыкты талап кылат, гиддан сураңыз."]}
];
function seasonNow(){var m=new Date().getMonth();return m>=2&&m<=4?"spring":m>=5&&m<=7?"summer":m>=8&&m<=10?"autumn":"winter";}
state.season=seasonNow();
var CHECK=[
{g:["Документы","Documents","Документтер"],items:[
 {id:"d1",t:["Паспорт: проверьте срок действия и требования страны въезда","Passport: check validity and entry requirements","Паспорт: жарактуулук мөөнөтүн жана кирүү талаптарын текшериңиз"]},
 {id:"d2",t:["Визовый режим для вашего гражданства: проверьте на сайте МИД Кыргызстана","Visa rules for your citizenship: check on Kyrgyzstan's foreign ministry site","Жарандыгыңыз боюнча виза эрежелери: Кыргызстандын тышкы иштер министрлигинин сайтынан текшериңиз"]},
 {id:"d3",t:["Регистрация по месту пребывания: уточните, нужна ли она, у отеля или Мурас","Registration at your place of stay: ask your hotel or Muras whether it is needed","Жашаган жерде каттоо: керекпи, мейманканадан же Мурастан сураңыз"]},
 {id:"d4",t:["Копии документов на бумаге и в облаке","Copies of documents on paper and in the cloud","Документтердин кагаздагы жана булуттагы көчүрмөлөрү"]},
 {id:"d5",t:["Страховка с покрытием походов в горы и эвакуации","Insurance covering mountain trips and evacuation","Тоого чыгууну жана эвакуацияны камтыган камсыздандыруу"]}]},
{g:["Деньги и связь","Money and connectivity","Акча жана байланыш"],items:[
 {id:"m1",t:["Немного наличных сомов на первые дни и для сёл","Some cash in som for the first days and for villages","Алгачкы күндөргө жана айылдар үчүн бир аз накталай сом"]},
 {id:"m2",t:["Основная и запасная банковские карты","A main and a backup bank card","Негизги жана запастагы банк карталары"]},
 {id:"m3",t:["SIM или eSIM: Beeline, O! или MegaCom, либо пакет Мурас","SIM or eSIM: Beeline, O! or MegaCom, or the Muras package","SIM же eSIM: Beeline, O! же MegaCom, же Мурас топтому"]},
 {id:"m4",t:["Офлайн-карты и приложения: 2GIS, Organic Maps, такси","Offline maps and apps: 2GIS, Organic Maps, taxi","Оффлайн карталар жана тиркемелер: 2GIS, Organic Maps, такси"]},
 {id:"m5",t:["Номера 112, 103, 102, 101 и контакт гида сохранены в телефоне","112, 103, 102, 101 and your guide's contact saved in your phone","112, 103, 102, 101 жана гидиңиздин байланышы телефонго сакталган"]}]},
{g:["Здоровье","Health","Ден соолук"],items:[
 {id:"h1",t:["Личные лекарства и аптечка, рецепт с названием действующего вещества","Personal medication and a first-aid kit, with a prescription naming the active ingredient","Жеке дарылар жана аптечка, активдүү заттын аты жазылган рецепт"]},
 {id:"h2",t:["Прививки и рекомендации врача перед поездкой","Vaccinations and your doctor's advice before travelling","Сапардан мурун эмдөөлөр жана врачтын кеңеши"]},
 {id:"h3",t:["План акклиматизации: на высоте выше 3000 м не спешите с подъёмом","Acclimatisation plan: above 3,000 m do not rush the climb","Көнүү планы: 3000 метрден бийикте көтөрүлүүгө шашпаңыз"]}]},
{g:["Вещи","Packing","Буюмдар"],items:[
 {id:"p1",t:["Одежда по сезону (см. подсказку выше)","Clothes for the season (see the tip above)","Сезонго жараша кийим (жогорудагы кеңешти караңыз)"]},
 {id:"p2",t:["Удобная обувь, для гор треккинговая","Comfortable shoes, hiking boots for the mountains","Ыңгайлуу бут кийим, тоолор үчүн треккинг бут кийими"]},
 {id:"p3",t:["Повербанк и переходник: розетки типа C и F, 220 В","Power bank and adapter: type C and F sockets, 220 V","Повербанк жана адаптер: C жана F типтеги розеткалар, 220 В"]},
 {id:"p4",t:["Солнцезащитный крем и очки, вода","Sunscreen, sunglasses and water","Күндөн коргоочу крем, көз айнек жана суу"]}]},
{g:["Перед выездом","Before you leave","Чыгардан мурун"],items:[
 {id:"b1",t:["Заказан трансфер из аэропорта","Airport transfer booked","Аэропорттон трансфер заказ кылынды"]},
 {id:"b2",t:["Гиду и близким отправлены даты и маршрут","Dates and route sent to your guide and family","Гидге жана жакындарга күндөр менен маршрут жөнөтүлдү"]},
 {id:"b3",t:["Памятка Мурас скачана или сохранена в телефоне","The Muras memo is downloaded or saved on your phone","Мурас эскертмеси жүктөлдү же телефонго сакталды"]}]}
];
var CK_TOTAL=0;CHECK.forEach(function(g){CK_TOTAL+=g.items.length;});

/* ---------- local storage helpers ---------- */
function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var localProfile=lsGet("muras-profile",null);
var localOrders=lsGet("muras-unsent",[]);
(function(){var d=lsGet("muras-ck",[]);d.forEach(function(k){state.done[k]=1;});})();
var pendingAfter=null;

/* ---------- profile ---------- */
function profile(){return live.profile||localProfile;}
function updateProfBtn(){var p=profile();$("#profAv").textContent=p?initial(p.name):"+";$("#profLbl").textContent=p?p.name:t("profile_btn");$("#profBtn").setAttribute("aria-label",p?t("nav_orders"):t("pf_h"));}
function openOverlay(id){$(id).hidden=false;}
function closeOverlays(){$$(".ov").forEach(function(o){o.hidden=true;});}
function openProfile(after){
  pendingAfter=after||null;
  var p=profile()||{};
  $("#pf-name").value=p.name||"";$("#pf-country").value=p.country||"";$("#pf-contact").value=p.contact||"";$("#pf-lang").value=p.lang||LANGS[li];
  $("#pf-why").hidden=!pendingAfter;
  $("#pf-submit").textContent=(pendingAfter&&!profile())?t("pf_continue"):t("pf_save");
  setMsg("#pf-msg","");
  openOverlay("#profOv");
  setTimeout(function(){try{$("#pf-name").focus();}catch(e){}},0);
}
function ensureProfile(fn){if(profile())fn();else openProfile(fn);}
function onProfileSubmit(ev){
  ev.preventDefault();
  var p={name:$("#pf-name").value.trim(),country:$("#pf-country").value.trim(),contact:$("#pf-contact").value.trim(),lang:$("#pf-lang").value,ts:Date.now()};
  if(p.name.length<2||p.contact.length<3){setMsg("#pf-msg",t("pf_err"),true);return;}
  function finish(serverOk){
    localProfile=p;lsSet("muras-profile",p);
    if(serverOk)live.profile=p;
    updateProfBtn();renderOrders();
    var fn=pendingAfter;pendingAfter=null;
    if(!serverOk&&!fn){setMsg("#pf-msg",t("pf_local"));return;}
    closeOverlays();
    if(fn)setTimeout(fn,0);
  }
  if(live.db&&live.uid&&live.canWrite){
    $("#pf-submit").disabled=true;
    live.db.doc("data/users/"+live.uid+"/profile").set(p).then(function(){$("#pf-submit").disabled=false;finish(true);}).catch(function(){$("#pf-submit").disabled=false;finish(false);});
  }else finish(false);
}

/* ---------- bookings and orders ---------- */
var bkGuide=null;
function payLabel(k){return t(k==="transfer"?"pay_transfer":"pay_cash");}
function bookingText(b){
  var L=["Мурас / Muras",(b.kind==="package"?"Package":b.kind==="rental"?"Rental":"Guide")+": "+(b.guideName||""),"Date: "+b.date+(b.date2?" – "+b.date2:""),"People / qty: "+b.people];
  if(b.total)L.push("Total: "+b.total+" som");
  if(b.pay)L.push("Payment: "+b.pay);
  if(b.summary)L.push(b.summary);
  L.push("Name: "+b.name,"Contact: "+b.contact);
  if(b.note)L.push("Note: "+b.note);
  return L.join("\n");
}
function openBooking(g){ensureProfile(function(){doOpenBooking(g);});}
function doOpenBooking(g){
  bkGuide=g;track("book");
  $("#bkForm").hidden=false;$("#bkDone").hidden=true;setMsg("#bk-msg","");
  $("#bk-guide").textContent=g.name;setBkMode(g);
  var p=profile()||{};
  if(!$("#bk-name").value)$("#bk-name").value=p.name||"";
  if(!$("#bk-contact").value)$("#bk-contact").value=p.contact||"";
  var d=new Date();$("#bk-date").min=isoDate(d);
  openOverlay("#bookOv");
  setTimeout(function(){try{$("#bk-date").focus();}catch(e){}},0);
}
function isoDate(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function ordTitle(b){return b.kind==="package"?t("ord_pkg"):(b.kind==="rental"?t("ord_rent")+": ":t("ord_guide")+": ")+(b.guideName||"");}
function showDone(b,saved,g){
  openOverlay("#bookOv");
  $("#bkForm").hidden=true;$("#bkDone").hidden=false;
  var ic=$("#done-ic"),k=ic.querySelector(".k");
  ic.classList.toggle("warn",!saved);
  k.setAttribute("d",saved?"M15 27l8 8 14-16":"M26 14v16 M26 38h.01");
  k.style.animation="none";void k.getBoundingClientRect();k.style.animation="";
  $("#done-h").textContent=t(saved?"done_h":"done_h_off");
  $("#bk-done-p").textContent=t(saved?"done_p":"done_p_off");
  var sum=$("#done-sum");clear(sum);
  function row(l,v,cls){if(v===""||v==null)return;sum.append(el("div",{class:"r"+(cls?" "+cls:"")},el("span",{text:l}),el("b",{text:String(v)})));}
  row(t("ds_what"),ordTitle(b));
  row(t("ds_dates"),b.date+(b.date2?" – "+b.date2:""));
  row(t("ds_people"),b.people);
  var items=[],rp="";
  (b.summary||"").split("; ").forEach(function(x){
    if(!x)return;
    var m=x.match(/^(Регион|Region|Аймак):\s*(.+)$/);
    if(m)row(t("ds_region"),m[2]);else items.push(x);
  });
  if(items.length){var ul=el("ul",null,items.map(function(x){return el("li",{text:x});}));sum.append(el("div",{class:"incl"},el("small",{text:t("ds_incl")}),ul));}
  if(b.note)row(t("ds_note"),b.note);
  if(b.pay)row(t("ds_pay"),payLabel(b.pay));
  if(b.total)row(t("ds_total"),som(b.total),"tot");
  var st=$("#done-steps");clear(st);st.hidden=!saved;
  if(saved)[["st_new","on"],["st_confirmed","next"],["st_paid",""]].forEach(function(s){st.append(el("li",{class:s[1]},el("i"),el("span",{text:t(s[0])})));});
  var gd=$("#done-guide");clear(gd);
  if(saved&&g&&g.contact){gd.hidden=false;gd.append(el("span",{text:t("done_guide_p")+" "}),el("b",{text:g.contact}));}else gd.hidden=true;
  lastBk=bookingText(b);
  $("#bk-copy-text").textContent=lastBk;$("#bk-copy-btn").textContent=t("copy");
  $("#done-txt").open=!saved;
  $("#bk-wa").href=waLink(lastBk);
}
function saveBooking(b,g,done){
  var pp=profile();if(!b.country)b.country=(pp&&pp.country)||"";
  function fail(){
    b.unsent=true;localOrders=localOrders.concat([b]).slice(-30);lsSet("muras-unsent",localOrders);renderOrders();done(false);
  }
  if(!live.db||!live.uid||!live.canWrite){fail();return;}
  var ref=live.db.doc("bookings/"+live.uid);
  ref.get().then(function(s){
    var items=(s.exists&&s.data().items)||[];
    items=items.concat([b]).slice(-50);
    return ref.set({items:items});
  }).then(function(){done(true);}).catch(function(){live.canWrite=false;renderMine();fail();});
}
function newId(){return "b"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
function onBookingSubmit(ev){
  ev.preventDefault();
  var it=bkGuide.rent;
  var b={id:newId(),guideId:bkGuide.id,guideName:bkGuide.name,date:$("#bk-date").value,people:Math.max(1,parseInt($("#bk-people").value,10)||1),name:$("#bk-name").value.trim(),contact:$("#bk-contact").value.trim(),note:$("#bk-note").value.trim(),ts:Date.now(),kind:it?"rental":"guide"};
  if(!b.date||b.name.length<2||b.contact.length<3){setMsg("#bk-msg",t("err_bk"),true);return;}
  if(it){
    var d2=$("#bk-date2").value;
    if(it.u!=="person"){if(!d2||d2<=b.date){setMsg("#bk-msg",t("err_range"),true);return;}b.date2=d2;}
    var c=rentCalc(it,b.date,d2,b.people);b.total=c.total;
    b.summary=P(it.n)+" × "+b.people+(it.u!=="person"?" · "+c.days+" "+t("rent_days_u"):"")+" · "+unitLbl(it.u);
  }
  var g=bkGuide;
  saveBooking(b,g,function(ok){showDone(b,ok,g);});
}
function copyFrom(text,btn){
  function done(){if(btn){var o=btn.textContent;btn.textContent=t("copied");setTimeout(function(){btn.textContent=o;},1500);}}
  function fallback(){try{var ta=el("textarea",{style:"position:fixed;opacity:0;top:0"});ta.value=text;document.body.append(ta);ta.select();document.execCommand("copy");ta.remove();done();}catch(e){}}
  try{navigator.clipboard.writeText(text).then(done,fallback);}catch(e){fallback();}
}
function statusOf(b){
  if(b.unsent)return "unsent";
  if(b.cancelled)return "cancelled";
  var s=live.status[b.id];return (s&&s.s)||"new";
}
var STEPS=["new","confirmed","paid","done"];
function renderOrders(){
  var pc=$("#profCard");clear(pc);
  var p=profile();
  if(p){
    pc.append(el("div",{class:"gh"},el("div",{class:"av",text:initial(p.name)}),el("div",null,el("h3",{text:p.name}),el("div",{class:"sub",text:[p.country,p.contact].filter(Boolean).join(" · ")}))),
      el("div",{class:"actions"},el("button",{class:"btn small ghost",type:"button",onclick:function(){openProfile(null);}},t("prof_edit"))));
  }else{
    pc.append(el("p",{class:"bio",text:t("prof_none")}),el("div",{class:"actions"},el("button",{class:"btn small",type:"button",onclick:function(){openProfile(null);}},t("prof_create"))));
  }
  var box=$("#orderList");clear(box);
  var all=live.myBookings.concat(localOrders.filter(function(o){return !live.myBookings.some(function(x){return x.id===o.id;});}));
  all.sort(function(a,b){return (b.ts||0)-(a.ts||0);});
  if(!all.length){box.append(el("div",{class:"empty",text:t("ord_empty")}));return;}
  all.forEach(function(b){
    var st=statusOf(b),sd=live.status[b.id]||{};
    var idx=STEPS.indexOf(st);
    var card=el("div",{class:"card ord"},
      el("div",{class:"top2"},
        el("div",null,el("h3",{text:ordTitle(b)}),
          el("div",{class:"meta2",text:b.date+(b.date2?" – "+b.date2:"")+" · "+b.people+" "+t("people_n")+(b.total?" · "+som(b.total):"")+(b.pay?" · "+payLabel(b.pay):"")})),
        el("span",{class:"pill st-"+st,text:t("st_"+st)})));
    if(idx>-1){
      card.append(el("div",{class:"steps"},STEPS.map(function(s,i){return el("i",{class:i<=idx?"on":""});})),
        el("div",{class:"stl"},STEPS.map(function(s){return el("span",{text:t("st_"+s)});})));
    }
    if(b.summary)card.append(el("div",{class:"sumline",text:b.summary}));
    if(sd.note)card.append(el("div",{class:"sumline"},el("b",{text:t("ord_note")+": "}),sd.note));
    if(b.unsent)card.append(el("p",{class:"note",style:"margin:0",text:t("ord_unsent_h")}));
    var acts=el("div",{class:"actions"});
    acts.append(el("a",{class:"btn small sun",href:waLink(bookingText(b)),target:"_blank",rel:"noopener",onclick:function(){track("wa");}},t("ct_wa")));
    acts.append(el("button",{class:"btn small ghost",type:"button",onclick:function(ev){copyFrom(bookingText(b),ev.currentTarget);}},t("ord_copy")));
    if(!b.unsent&&!b.cancelled&&(st==="new"||st==="confirmed"))acts.append(el("button",{class:"btn small ghost",type:"button",onclick:function(){cancelOrder(b.id);}},t("ord_cancel")));
    if(b.unsent)acts.append(el("button",{class:"btn small ghost",type:"button",onclick:function(){localOrders=localOrders.filter(function(o){return o.id!==b.id;});lsSet("muras-unsent",localOrders);renderOrders();}},t("del")));
    card.append(acts);
    box.append(card);
  });
}
function cancelOrder(id){
  if(!live.db||!live.uid)return;
  var ref=live.db.doc("bookings/"+live.uid);
  ref.get().then(function(s){
    var items=((s.exists&&s.data().items)||[]).map(function(x){if(x.id===id){x.cancelled=true;x.cts=Date.now();}return x;});
    return ref.set({items:items});
  }).catch(function(){});
}

/* ---------- chrome: header, tab bar, tiles ---------- */
function renderChrome(){
  var dn=$("#dnav");clear(dn);
  DNAV.forEach(function(v){dn.append(el("a",{href:"#"+v,"data-view":v,"aria-current":curView===v?"page":"false"},t(NAVKEY[v])));});
  var tb=$("#tabbar");clear(tb);
  TABS.forEach(function(v){tb.append(el("a",{href:"#"+v,"data-tab":v,"aria-current":(curView&&tabFor(curView)===v)?"page":"false"},icon(v),el("span",{text:t(v==="trip"?"nav_trip_s":NAVKEY[v])})));});
  var bb=$("#backBtn");clear(bb);bb.append(icon("back"));bb.setAttribute("aria-label",t("back_lbl"));
  $("#langCycle").textContent=LANGS[li].toUpperCase();
  updateCrumb();
}
function updateCrumb(){$("#crumb").textContent=curView&&curView!=="home"?t(NAVKEY[curView]):"";}
function renderHome(){
  var g=$("#homeTiles");clear(g);
  TILES.filter(function(c){return ["orders","contact","privacy","plan"].indexOf(c.v)<0;}).forEach(function(c){g.append(el("a",{class:"tile"+(c.alert?" alert":""),href:"#"+c.v},el("span",{class:"ti"},icon(c.v)),el("b",{text:t(NAVKEY[c.v])}),el("span",{class:"d",text:P(c.d)})));});
  var s=$("#homeSos");clear(s);EM.forEach(function(e){s.append(el("div",null,el("strong",{text:e[0]}),el("span",{text:P(e[1])})));});
  var m=$("#moreTiles");clear(m);
  ["regions","rent","city","sos","faq","checklist","orders","about","contact","privacy","become"].concat(live.isAdmin?["team"]:[]).forEach(function(v){
    var meta=TILES.filter(function(x){return x.v===v;})[0];
    var d=meta?P(meta.d):(v==="become"?t("become_p").split(".")[0]+".":t("admin_h"));
    m.append(el("a",{class:"tile"+(v==="sos"?" alert":""),href:"#"+v},el("span",{class:"ti"},icon(v)),el("b",{text:t(NAVKEY[v])}),el("span",{class:"d",text:d})));
  });
}

/* ---------- router with directional page transitions ---------- */
var curView=null,navStack=[],scrollPos={},busy=false,pendingName=null;
function pageEl(n){return $("#v-"+n);}
function go(name){if(location.hash==="#"+name)route();else location.hash="#"+name;}
function goBack(){if(navStack.length>1)history.back();else go("home");}
function showView(name,dir){
  if(PAGES.indexOf(name)<0)name="home";
  if(curView===name)return;
  if(busy){pendingName=name;return;}
  var first=curView===null,prev=first?null:pageEl(curView),next=pageEl(name);
  if(prev)scrollPos[curView]=window.scrollY||0;
  closeOverlays();closeDrawer();
  function enter(){
    PAGES.forEach(function(v){pageEl(v).hidden=(v!==name);});
    curView=name;trackView(name);
    document.body.classList.toggle("is-sub",name!=="home");
    document.body.classList.toggle("has-tripbar",name==="trip");
    $("#tripbar").hidden=(name!=="trip");
    $$("#dnav a").forEach(function(a){a.setAttribute("aria-current",a.getAttribute("data-view")===name?"page":"false");});
    $$("#tabbar a").forEach(function(a){a.setAttribute("aria-current",a.getAttribute("data-tab")===tabFor(name)?"page":"false");});
    updateCrumb();
    if(name==="hotels")renderHotels();
    if(name==="checklist")renderChecklist();
    if(name==="orders")renderOrders();
    next.classList.remove("out");
    if(!first&&!reduced){
      var c=dir==="back"?"in-back":"in-fwd";next.classList.add(c);
      setTimeout(function(){next.classList.remove(c);},600);
    }
    var y=dir==="back"?(scrollPos[name]||0):0;
    try{window.scrollTo(0,y);}catch(e){}
    document.title="Мурас";
    busy=false;
    if(pendingName&&pendingName!==curView){var pn=pendingName;pendingName=null;showView(pn,"fwd");}
  }
  if(prev&&!reduced){busy=true;prev.classList.add("out");setTimeout(function(){prev.classList.remove("out");enter();},160);}
  else enter();
}
function route(){
  var h=(location.hash||"").replace(/^#/,"");
  if(PAGES.indexOf(h)<0)h="home";
  var dir="fwd";
  if(navStack.length>=2&&navStack[navStack.length-2]===h){navStack.pop();dir="back";}
  else if(navStack[navStack.length-1]!==h)navStack.push(h);
  if(navStack.length>40)navStack.shift();
  showView(h,dir);
}

/* ---------- hotels ---------- */
function parseCoords(s){
  var m=String(s||"").replace(/;/g,",").match(/(-?\d+(?:[.,]\d+)?)\s*[,\s]\s*(-?\d+(?:[.,]\d+)?)/);
  if(!m)return null;
  var lat=parseFloat(m[1].replace(",",".")),lon=parseFloat(m[2].replace(",","."));
  if(isNaN(lat)||isNaN(lon))return null;
  if(lat<42.6||lat>43.1||lon<74.3||lon>74.9)return null;
  return {lat:lat,lon:lon};
}
function hotelUrl(h){var u=hinfo(h).url;if(u)return u;return "https://2gis.kg/bishkek/search/"+encodeURIComponent(h.q+" Бишкек");}
function hotelReviews(hid){
  var out=[];
  live.reviews.forEach(function(d){var r=d.byHotel&&d.byHotel[hid];if(r&&typeof r.r==="number")out.push({name:d.name||"",r:r.r,text:r.text||"",ts:r.ts||0,uid:d.id});});
  out.sort(function(a,b){return b.ts-a.ts;});return out;
}
var refocusPin=false;
function pickHotel(id,fromKey,scroll){
  state.hotel=id;refocusPin=!!fromKey;renderHotels();
  if(scroll&&window.innerWidth<=860){var d=$("#hotelDetail");try{d.scrollIntoView({behavior:reduced?"auto":"smooth",block:"nearest"});}catch(e){}}
}
function renderHotels(){
  var map=$("#hotelMap");clear(map);
  var rect=map.getBoundingClientRect(),wpx=rect.width||360,u=Math.max(1,560/wpx);
  var cx=280,cy=280,k=36,selPin=null,pins=[],fs=function(px){return "font-size:"+(px*u).toFixed(1)+"px";};
  [2,4,6].forEach(function(km){
    map.append(svg("circle",{cx:cx,cy:cy,r:km*k,fill:"none",stroke:"var(--line)","stroke-width":1.5*u,"stroke-dasharray":(4*u)+" "+(6*u)}));
    map.append(svg("text",{x:cx,y:cy-km*k-5*u,class:"ringlbl","text-anchor":"middle",style:fs(11)},document.createTextNode(km+" "+t("km"))));
  });
  map.append(svg("circle",{cx:cx,cy:cy,r:8*u,fill:"var(--sun)",stroke:"var(--pine)","stroke-width":3*u}));
  map.append(svg("text",{x:cx,y:cy+26*u,class:"centerlbl",style:fs(12)},document.createTextNode(t("center_lbl"))));
  var pr=13*u;
  HOTELS.forEach(function(h,i){
    var info=hinfo(h),x,y,exact=false;
    if(typeof info.lat==="number"&&typeof info.lon==="number"){
      var dx=(info.lon-74.6037)*Math.cos(42.8765*Math.PI/180)*111.32,dy=(42.8765-info.lat)*110.57;
      x=cx+dx*k;y=cy+dy*k;exact=true;
    }else{var a=(i*137.508+20)*Math.PI/180,r=h.dist*k;x=cx+r*Math.cos(a);y=cy+r*Math.sin(a);}
    x=Math.max(pr+2,Math.min(560-pr-2,x));y=Math.max(pr+2,Math.min(560-pr-2,y));
    var sel=state.hotel===h.id;
    var g=svg("g",{class:"pin "+(exact?"exact":"schem")+(sel?" sel":""),transform:"translate("+x.toFixed(1)+","+y.toFixed(1)+")",tabindex:"0",role:"button","aria-label":h.name});
    g.append(svg("circle",{class:"pulse",r:pr}),svg("circle",{class:"pc",r:pr}),svg("text",{y:4.4*u,style:fs(12)},document.createTextNode(String(i+1))));
    if(sel){
      var w=h.name.length*0.58*13*u,off=pr+6*u,lx,anch;
      if(x+off+w<=556){lx=off;anch="start";}else if(x-off-w>=4){lx=-off;anch="end";}else{lx=Math.max(-(x-w/2-4),Math.min(556-w/2-x,0));anch="middle";}
      var ly=anch==="middle"?pr+16*u:5*u;
      g.append(svg("text",{class:"pinlbl",x:lx,y:ly,"text-anchor":anch,style:fs(13)+";stroke-width:"+(5*u)+"px"},document.createTextNode(h.name)));
    }
    g.addEventListener("click",function(){pickHotel(h.id,false,true);});
    g.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();pickHotel(h.id,true,false);}});
    if(sel)selPin=g;else pins.push(g);
  });
  pins.forEach(function(p){map.append(p);});
  if(selPin){map.append(selPin);if(refocusPin){try{selPin.focus();}catch(e){}refocusPin=false;}}

  var l=$("#hotelList");clear(l);
  HOTELS.forEach(function(h,i){
    l.append(el("button",{class:"hitem",type:"button","aria-pressed":String(state.hotel===h.id),onclick:function(){pickHotel(h.id,false,true);}},
      el("span",{class:"hn",text:String(i+1)}),
      el("span",{class:"ht"},el("b",{text:h.name}),el("small",{text:dec(h.dist)+" "+t("km")+" · "+(h.score!=null?dec(h.score.toFixed(1))+"/10":t("nodata"))}))));
  });

  var h=HOTELS.filter(function(x){return x.id===state.hotel;})[0],d=$("#hotelDetail");clear(d);
  var info2=hinfo(h),revs=hotelReviews(h.id),avg=0;
  revs.forEach(function(r){avg+=r.r;});avg=revs.length?avg/revs.length:0;
  var pills=[];
  if(h.stars)pills.push(el("span",{class:"pill sun",text:h.stars+"★"}));
  pills.push(el("span",{class:"pill",text:dec(h.dist)+" "+t("km")+" · "+t("center_lbl")}));
  pills.push(el("span",{class:"pill",text:typeof info2.lat==="number"?t("sel_exact"):t("sel_schema")}));
  pills.push(el("span",{class:"pill",text:t("src_rating")+": "+(h.score!=null?dec(h.score.toFixed(1))+"/10 · "+h.n+" "+t("reviews_n"):t("nodata"))}));
  if(typeof info2.gis==="number")pills.push(el("span",{class:"pill",text:t("gis_rating")+": "+dec(info2.gis.toFixed(1))+"/5"}));
  if(revs.length)pills.push(el("span",{class:"pill",text:t("tourist_rating")+": "+dec(avg.toFixed(1))+"/5 · "+revs.length}));
  d.append(
    el("div",null,el("h3",{text:h.name}),el("p",{text:P(h.addr)}),el("div",{class:"meta"},pills),
      el("div",{class:"meta"},
        el("a",{class:"btn small",href:hotelUrl(h),target:"_blank",rel:"noopener"},t("open_gis")),
        el("button",{class:"btn small ghost",type:"button",onclick:function(){openReview(h);}},t("leave_review")))),
    el("div",null,el("div",{class:"eyebrow",text:t("rv_list")}),
      revs.length?el("div",{class:"rv"},revs.slice(0,8).map(function(r){
        return el("div",{class:"one"},el("div",{class:"who"},el("span",{text:r.name||"—"}),el("span",{class:"starsrow",text:starsTxt(r.r)})),el("p",{text:r.text}));
      })):el("div",{class:"empty",text:t("no_reviews")}))
  );
}

/* ---------- reviews ---------- */
var rvHotel=null,rvRating=0;
function paintStars(){$$("#rv-stars button").forEach(function(b){b.setAttribute("aria-pressed",String(+b.value<=rvRating));});}
function buildStars(){
  var box=$("#rv-stars");clear(box);
  for(var i=1;i<=5;i++){(function(v){box.append(el("button",{type:"button",value:String(v),"aria-label":v+"/5","aria-pressed":"false",onclick:function(){rvRating=v;paintStars();}},"★"));})(i);}
}
function openReview(h){
  ensureProfile(function(){
    rvHotel=h;rvRating=0;$("#rv-text").value="";setMsg("#rv-msg","");
    $("#rv-hotel").textContent=h.name;paintStars();openOverlay("#rvOv");
  });
}
function onReviewSubmit(ev){
  ev.preventDefault();
  var text=$("#rv-text").value.trim();
  if(!rvRating||text.length<3){setMsg("#rv-msg",t("rv_err"),true);return;}
  if(!live.db||!live.uid||!live.canWrite){setMsg("#rv-msg",t("no_write"),true);return;}
  var ref=live.db.doc("reviews/"+live.uid),p=profile();
  ref.get().then(function(s){
    var d=(s.exists&&s.data())||{},by=d.byHotel||{};
    by[rvHotel.id]={r:rvRating,text:text,ts:Date.now()};
    return ref.set({name:p.name,byHotel:by});
  }).then(function(){setMsg("#rv-msg",t("rv_saved"));setTimeout(closeOverlays,900);})
   .catch(function(){live.canWrite=false;setMsg("#rv-msg",t("err_save"),true);});
}

/* ---------- trip builder ---------- */
function renderPresets(){
  var box=$("#presets");clear(box);
  [["econ","pre_econ"],["comfort","pre_comfort"],["premium","pre_premium"]].forEach(function(x){
    box.append(el("button",{class:"tab",type:"button",onclick:function(){
      var pr=PRESETS[x[0]];
      Object.keys(tripState.on).forEach(function(k){tripState.on[k]=!!pr.on[k];});
      tripState.opt.stay=pr.opt.stay;tripState.opt.food=pr.opt.food;tripState.opt.move=pr.opt.move;tripState.opt.gear=pr.opt.gear||"basic";
      renderTrip();
    }},t(x[1])));
  });
}
function renderTrip(){
  renderPresets();
  var box=$("#svcList");clear(box);
  SVC.forEach(function(s){
    var on=!!tripState.on[s.id];
    var card=el("div",{class:"svc"+(on?" on":"")});
    var cb=el("input",{type:"checkbox",id:"sv-"+s.id});cb.checked=on;
    var opts=null;
    if(s.opts){
      opts=el("div",{class:"opts",hidden:!on});
      s.opts.forEach(function(o){
        var rb=el("input",{type:"radio",name:"opt-"+s.id,value:o.id});rb.checked=(tripState.opt[s.id]===o.id);
        rb.addEventListener("change",function(){tripState.opt[s.id]=o.id;renderTripSummary();});
        opts.append(el("label",null,rb,el("span",{text:P(o.n)}),el("em",{text:som(o.p)})));
      });
    }
    cb.addEventListener("change",function(){tripState.on[s.id]=cb.checked;card.classList.toggle("on",cb.checked);if(opts)opts.hidden=!cb.checked;renderTripSummary();});
    card.append(el("label",{for:"sv-"+s.id},cb,el("span",null,el("b",{text:P(s.n)}),el("small",{text:P(s.d)}))));
    if(opts)card.append(opts);
    box.append(card);
  });
  var po=$("#payOpts");clear(po);
  [["cash","pay_cash"],["transfer","pay_transfer"]].forEach(function(x){
    var rb=el("input",{type:"radio",name:"pay",value:x[0]});rb.checked=tripState.pay===x[0];
    rb.addEventListener("change",function(){tripState.pay=x[0];});
    po.append(el("label",null,rb,el("span",{text:t(x[1])})));
  });
  renderTripSummary();
}
function renderTripSummary(){
  var c=calcTrip(),tl=$("#timeline");clear(tl);
  if(!c.lines.length)tl.append(el("p",{class:"note",style:"margin:0 0 12px",text:t("t_empty")}));
  if(tripState.region&&tripState.region!=="any")tl.append(el("p",{class:"note",style:"margin:0 0 10px",text:t("pl_region_s")+": "+P(regById(tripState.region).n)}));
  var ul=el("ul",{class:"tl"});
  c.lines.forEach(function(l,i){
    var edge=(l.id==="meet"||l.id==="home"||l.id==="flight");
    ul.append(el("li",{class:edge?"edge":"",style:"animation-delay:"+(i*45)+"ms"},
      el("div",{class:"tt"},el("b",{text:l.label}),el("small",{text:l.detail})),el("div",{class:"am",text:som(l.amount)})));
  });
  if(c.lines.length)tl.append(ul);
  $("#t-total").textContent=som(c.total);$("#tb-total").textContent=som(c.total);
}
function orderTrip(){
  var c=calcTrip();
  if(!c.lines.length){setMsg("#t-msg",t("t_empty"),true);scrollToEl("#svcList");return;}
  if(!tripState.date){setMsg("#t-msg",t("t_date_err"),true);scrollToEl("#t-date");try{$("#t-date").focus({preventScroll:true});}catch(e){}return;}
  setMsg("#t-msg","");
  ensureProfile(function(){
    var p=profile();
    var b={id:newId(),guideId:"package",guideName:t("ord_pkg"),date:tripState.date,people:tripState.people,name:p.name,contact:p.contact,note:$("#t-note").value.trim(),ts:Date.now(),kind:"package",total:c.total,pay:tripState.pay,
      summary:(tripState.region&&tripState.region!=="any"?t("pl_region_s")+": "+P(regById(tripState.region).n)+"; ":"")+c.lines.map(function(l){return l.label+" ("+l.detail+")";}).join("; ")};
    saveBooking(b,null,function(ok){showDone(b,ok,null);});
  });
}
function scrollToEl(sel){var e=$(sel);if(e)try{e.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});}catch(x){}}

/* ---------- checklist ---------- */
var ckLoaded=false,ckBusy=false,ckDirty=false;
function ckSave(){
  lsSet("muras-ck",Object.keys(state.done));
  if(!live.db||!live.uid||!live.canWrite)return;
  ckDirty=true;if(ckBusy)return;ckBusy=true;
  (function go(){ckDirty=false;live.db.doc("data/users/"+live.uid+"/checklist").set({done:Object.keys(state.done)}).then(function(){if(ckDirty)go();else ckBusy=false;}).catch(function(){ckBusy=false;});})();
}
function ckProgress(){
  var n=0;CHECK.forEach(function(g){g.items.forEach(function(i){if(state.done[i.id])n++;});});
  $("#ck-count").textContent=t("chk_done")+": "+n+" / "+CK_TOTAL;
  var pct=Math.round(n*100/CK_TOTAL);$("#ck-pct").textContent=pct+"%";$("#ck-bar").style.width=pct+"%";
}
function renderChecklist(){
  var sel=$("#ck-season");clear(sel);
  SEAS.forEach(function(s){sel.append(el("option",{value:s.id,text:P(s.n)}));});
  sel.value=state.season;
  var cur=SEAS.filter(function(s){return s.id===state.season;})[0];
  var sb=$("#ckSeason");clear(sb);sb.append(el("p",{text:P(cur.t)}));
  var g=$("#ckGroups");clear(g);
  CHECK.forEach(function(grp){
    var card=el("div",{class:"card"},el("h3",{text:P(grp.g)}));
    grp.items.forEach(function(it){
      var cb=el("input",{type:"checkbox",id:"ck-"+it.id});cb.checked=!!state.done[it.id];
      cb.addEventListener("change",function(){if(cb.checked)state.done[it.id]=1;else delete state.done[it.id];ckSave();ckProgress();});
      card.append(el("label",{class:"ck",for:"ck-"+it.id},cb,el("span",{text:P(it.t)})));
    });
    g.append(card);
  });
  ckProgress();
}
function memoText(){
  var L=[t("memo_title"),"",t("memo_sos")+":"];
  EM.forEach(function(e){L.push("  "+e[0]+" — "+P(e[1]));});
  L.push("","== "+t("memo_steps")+" ==");
  SIT.forEach(function(s){L.push("",P(s.t));P(s.s).forEach(function(x,i){L.push("  "+(i+1)+". "+x);});});
  L.push("","== "+t("memo_list")+" ==");
  CHECK.forEach(function(g){L.push("",P(g.g));g.items.forEach(function(i){L.push("  ["+(state.done[i.id]?"x":" ")+"] "+P(i.t));});});
  return L.join("\n");
}
async function downloadMemo(){
  var d=null;
  try{if(window.claude&&window.claude.use)d=await window.claude.use("downloads");}catch(e){}
  if(!d){setMsg("#ck-msg",t("chk_dl_na"),true);return;}
  try{await d.save({filename:"muras-memo.txt",data:memoText()});track("memo");setMsg("#ck-msg",t("chk_dl_ok"));}
  catch(e){if(!e||e.code!=="declined")setMsg("#ck-msg",t("chk_dl_na"),true);}
}

/* ---------- team (admin) ---------- */
function renderAdmin(){renderStats();
  $("#adminPanel").hidden=!live.isAdmin;$("#teamLock").hidden=!!live.isAdmin;
  if(!live.isAdmin)return;
  var ag=$("#adminGuides");clear(ag);
  if(!live.guides.length)ag.append(el("p",{class:"note",text:t("none")}));
  live.guides.forEach(function(g){
    var ok=!!live.approved[g.id];
    ag.append(el("div",{class:"row"},
      el("div",null,el("div",{class:"t",text:g.name}),el("div",{class:"s",text:g.contact+" · "+(g.langs||[]).join(", ")}),el("span",{class:"pill "+(ok?"":"warn"),text:ok?t("st_ok"):t("st_pending")})),
      el("div",{class:"actions"},
        el("button",{class:"btn small",type:"button",onclick:function(){
          var r=live.db.doc("approvals/"+g.id);(ok?r.delete():r.set({ok:true,ts:Date.now()})).catch(function(){});
        }},ok?t("unpublish"):t("approve")),
        ok?el("button",{class:"btn small ghost",type:"button",onclick:function(){var v=!!(live.approved[g.id]&&live.approved[g.id].verified);live.db.doc("approvals/"+g.id).set({ok:true,verified:!v,ts:Date.now()}).catch(function(){});}},(live.approved[g.id]&&live.approved[g.id].verified)?t("vf_unmark"):t("vf_mark")):null,
        el("button",{class:"btn small ghost",type:"button",onclick:function(){live.db.doc("guides/"+g.id).delete().catch(function(){});}},t("del")))));
  });
  renderAdminOrders();
  var ar=$("#adminReviews");clear(ar);
  var flat=[];
  live.reviews.forEach(function(d){var by=d.byHotel||{};Object.keys(by).forEach(function(hid){flat.push({uid:d.id,hid:hid,name:d.name||"",r:by[hid].r,text:by[hid].text||"",ts:by[hid].ts||0});});});
  if(!flat.length)ar.append(el("p",{class:"note",text:t("none")}));
  flat.sort(function(a,b){return b.ts-a.ts;}).forEach(function(x){
    var h=HOTELS.filter(function(z){return z.id===x.hid;})[0];
    ar.append(el("div",{class:"row"},el("div",null,el("div",{class:"t",text:(h?h.name:x.hid)+" · "+starsTxt(x.r)}),el("div",{class:"s",text:x.name+": "+x.text})),
      el("button",{class:"btn small ghost",type:"button",onclick:function(){deleteReview(x.uid,x.hid);}},t("del"))));
  });
}
function renderAdminOrders(){
  var ab=$("#adminBookings");
  if(ab.contains(document.activeElement)&&document.activeElement.tagName==="SELECT")return;
  clear(ab);
  if(!live.allBookings.length)ab.append(el("p",{class:"note",text:t("none")}));
  live.allBookings.slice().sort(function(a,b){return (b.ts||0)-(a.ts||0);}).forEach(function(b){
    var cur=b.cancelled?"cancelled":((live.status[b.id]&&live.status[b.id].s)||"new");
    var sel=el("select",{class:"sel-st","aria-label":t("adm_status")});
    ["new","confirmed","paid","done","cancelled"].forEach(function(s){sel.append(el("option",{value:s,text:t("st_"+s)}));});
    sel.value=cur;
    var note=el("input",{type:"text",maxlength:"160",placeholder:t("ord_note"),"aria-label":t("ord_note")});note.value=(live.status[b.id]&&live.status[b.id].note)||"";
    var msg=el("span",{class:"note",style:"margin:0"});
    var save=el("button",{class:"btn small",type:"button",onclick:function(){
      live.db.doc("orderstatus/"+b.id).set({s:sel.value,note:note.value.trim(),ts:Date.now()}).then(function(){msg.textContent=t("adm_ok");}).catch(function(){msg.textContent=t("err_save");});
    }},t("adm_save"));
    ab.append(el("div",{class:"row",style:"display:grid;gap:8px"},
      el("div",null,el("div",{class:"t",text:ordTitle(b)+" · "+b.date+(b.date2?" – "+b.date2:"")+" · "+b.people+" "+t("people_n")+(b.total?" · "+som(b.total):"")}),
        el("div",{class:"s",text:b.name+" · "+b.contact+(b.pay?" · "+payLabel(b.pay):"")+(b.summary?" · "+b.summary:"")+(b.note?" · "+b.note:"")})),
      el("div",{class:"actions"},sel,note,save,msg)));
  });
}
function deleteReview(uid,hid){
  var ref=live.db.doc("reviews/"+uid);
  ref.get().then(function(s){var d=s.data()||{},by=d.byHotel||{};delete by[hid];return Object.keys(by).length?ref.set({name:d.name||"",byHotel:by}):ref.delete();}).catch(function(){});
}
function renderAdminHotels(){
  if(!live.isAdmin)return;
  var box=$("#adminHotels");
  if(box.children.length&&box.contains(document.activeElement))return;
  clear(box);
  HOTELS.forEach(function(h){
    var info=hinfo(h);
    var r=el("input",{type:"text",inputmode:"decimal",placeholder:"0–5","aria-label":t("gis_rating")+" "+h.name});r.value=typeof info.gis==="number"?String(info.gis):"";
    var u=el("input",{type:"text",placeholder:"https://2gis.kg/…","aria-label":"2GIS URL "+h.name});u.value=info.url||"";
    var c=el("input",{type:"text",placeholder:"42.876, 74.603","aria-label":t("adm_coords")+" "+h.name});c.value=(typeof info.lat==="number")?info.lat+", "+info.lon:"";
    var m=el("span",{class:"note",style:"margin:0"});
    var b=el("button",{class:"btn small",type:"button",onclick:function(){saveHotelInfo(h,r,u,c,m);}},t("adm_save"));
    box.append(el("div",{class:"ah"},el("span",{text:h.name}),r,u,c,b),el("div",{class:"note",style:"margin:0 0 4px"},m));
  });
}
function saveHotelInfo(h,rEl,uEl,cEl,mEl){
  var rv=rEl.value.trim().replace(",","."),uv=uEl.value.trim(),cv=cEl.value.trim(),data={};
  if(rv!==""){var n=parseFloat(rv);if(isNaN(n)||n<0||n>5){mEl.textContent="0–5";return;}data.gis=n;}
  if(uv!==""){if(uv.indexOf("https://2gis.")!==0){mEl.textContent="https://2gis.…";return;}data.url=uv;}
  if(cv!==""){var cc=parseCoords(cv);if(!cc){mEl.textContent=t("adm_bad_coords");return;}data.lat=cc.lat;data.lon=cc.lon;}
  var ref=live.db.doc("hotelinfo/"+h.id);
  (Object.keys(data).length?ref.set(data):ref.delete()).then(function(){mEl.textContent=t("adm_ok");}).catch(function(){mEl.textContent=t("err_save");});
}

/* ---------- live data ---------- */
function snapDocs(s){return s.docs.map(function(d){var o=d.data()||{};o.id=d.id;return o;});}
function refreshLive(){
  live.mine=null;
  live.guides.forEach(function(g){if(g.id===live.uid)live.mine=g;});
  renderGuides();renderRegions();renderMine();renderAdmin();
}
async function initLive(){
  var c=window.claude;if(!c||!c.use){renderMine();return;}
  try{
    var user=await c.use("user"),db=await c.use("db");
    if(!db){renderMine();return;}
    live.db=db;
    live.uid=user?await user.id():null;
    live.isAdmin=user?await user.canEdit():false;
    var cw=user?await user.can("data.write"):null;
    live.canWrite=cw!==false&&!!live.uid;
    stSoon();
    renderHome();
    db.collection("guides").onSnapshot(function(s){live.guides=snapDocs(s);refreshLive();},function(){});
    db.collection("approvals").onSnapshot(function(s){var m={};s.docs.forEach(function(d){m[d.id]=d.data()||{ok:true};});live.approved=m;refreshLive();},function(){});
    db.collection("reviews").onSnapshot(function(s){live.reviews=snapDocs(s);if(curView==="hotels")renderHotels();renderAdmin();},function(){});
    db.collection("hotelinfo").onSnapshot(function(s){var m={};s.docs.forEach(function(d){m[d.id]=d.data()||{};});live.hotelinfo=m;if(curView==="hotels")renderHotels();renderAdminHotels();},function(){});
    db.collection("orderstatus").onSnapshot(function(s){var m={};s.docs.forEach(function(d){m[d.id]=d.data()||{};});live.status=m;renderOrders();renderAdminOrders();},function(){});
    if(live.uid){
      db.doc("bookings/"+live.uid).onSnapshot(function(s){live.myBookings=(s.exists&&s.data().items)||[];renderOrders();},function(){});
      db.doc("data/users/"+live.uid+"/profile").onSnapshot(function(s){live.profile=s.exists?s.data():null;updateProfBtn();renderOrders();},function(){});
      db.doc("data/users/"+live.uid+"/checklist").onSnapshot(function(s){
        if(ckLoaded)return;ckLoaded=true;
        if(s.exists){((s.data().done)||[]).forEach(function(k){state.done[k]=1;});lsSet("muras-ck",Object.keys(state.done));}
        if(curView==="checklist")renderChecklist();
      },function(){});
    }
    if(live.isAdmin){
      db.collection("stats").onSnapshot(function(s){live.stats=snapDocs(s);renderStats();},function(){});
      db.collection("bookings").onSnapshot(function(s){
        var all=[];s.docs.forEach(function(d){((d.data()||{}).items||[]).forEach(function(b){all.push(b);});});
        live.allBookings=all;renderAdminOrders();renderStats();
      },function(){});
      renderAdminHotels();
    }
    renderMine();
  }catch(e){renderMine();}
}

/* ---------- v4: money, rent, faq, about, burger ---------- */
function fmt(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g," ");}
function som(n){return fmt(n)+" "+t("som");}
var RENT=[
{id:"car-sedan",c:"car",p:3000,u:"day",n:["Седан","Sedan","Седан"],d:["Для города и трассы Бишкек – Иссык-Куль. До 4 человек.","For the city and the Bishkek – Issyk-Kul road. Up to 4 people.","Шаар үчүн жана Бишкек – Ысык-Көл жолу үчүн. 4 кишиге чейин."]},
{id:"car-cross",c:"car",p:4500,u:"day",n:["Кроссовер","Crossover","Кроссовер"],d:["Выше клиренс для грунтовок и горных дорог. До 5 человек.","Higher clearance for dirt and mountain roads. Up to 5 people.","Грунт жана тоо жолдору үчүн бийигирээк клиренс. 5 кишиге чейин."]},
{id:"car-4x4",c:"car",p:7000,u:"day",n:["Внедорожник 4×4","4×4 off-roader","4×4 жолсуз унаа"],d:["Для высокогорья: Сон-Куль, Алтын-Арашан, перевалы.","For the high country: Song-Kol, Altyn-Arashan, passes.","Бийик тоолор үчүн: Соңкөл, Алтын-Арашан, ашуулар."]},
{id:"car-van",c:"car",p:6500,u:"day",n:["Минивэн на 7 мест","7-seat minivan","7 орундуу миниван"],d:["Для семьи или группы с багажом.","For a family or a group with luggage.","Үй-бүлө же жүгү бар топ үчүн."]},
{id:"g-set2",c:"gear",p:1600,u:"day",n:["Комплект «Хайкинг на двоих»","Hiking set for two","«Экөөнө хайкинг» топтому"],d:["Палатка, 2 спальника, 2 коврика, горелка с котелком.","Tent, 2 sleeping bags, 2 mats, stove and pot.","Чатыр, 2 уктоочу баштык, 2 килемче, меш жана казан."]},
{id:"g-tent",c:"gear",p:600,u:"day",n:["Палатка, 2 места","Tent, 2 persons","Чатыр, 2 орундуу"],d:["Трёхсезонная, с тентом.","Three-season, with a fly sheet.","Үч мезгилдик, тентти менен."]},
{id:"g-bag",c:"gear",p:300,u:"day",n:["Спальник до −5 °C","Sleeping bag to −5 °C","−5 °C чейинки уктоочу баштык"],d:["Для летних ночёвок в горах.","For summer nights in the mountains.","Тоодогу жайкы түнөк үчүн."]},
{id:"g-pack",c:"gear",p:350,u:"day",n:["Рюкзак 60 л","60 L backpack","60 л рюкзак"],d:["Для многодневного трека.","For a multi-day trek.","Көп күндүк трек үчүн."]},
{id:"g-poles",c:"gear",p:150,u:"day",n:["Треккинговые палки","Trekking poles","Треккинг таякчалары"],d:["Пара, регулируемые.","A pair, adjustable.","Жубу, жөндөлүүчү."]},
{id:"g-mat",c:"gear",p:150,u:"day",n:["Туристический коврик","Sleeping mat","Туристтик килемче"],d:["Лёгкий, самонадувной.","Light, self-inflating.","Жеңил, өзү көпчүүчү."]},
{id:"g-stove",c:"gear",p:250,u:"day",n:["Горелка и котелок","Stove and pot","Меш жана казан"],d:["Газовая, баллон по запросу.","Gas stove; cartridge on request.","Газ меши, баллон суроо боюнча."]},
{id:"g-lamp",c:"gear",p:100,u:"day",n:["Налобный фонарь","Headlamp","Баш фонары"],d:["С запасными батарейками.","With spare batteries.","Запас батареялары менен."]},
{id:"w-ski",c:"winter",p:1500,u:"day",n:["Горные лыжи или сноуборд","Skis or snowboard","Тоо лыжасы же сноуборд"],d:["Комплект с ботинками, для горнолыжных баз.","A set with boots, for ski resorts.","Бут кийими менен топтом, тоо лыжа базалары үчүн."]},
{id:"w-shoe",c:"winter",p:400,u:"day",n:["Снегоступы","Snowshoes","Кар өтүктөрү"],d:["Для зимних прогулок вне трасс.","For winter walks off the slopes.","Трассадан тышкары кышкы сейилдөө үчүн."]},
{id:"w-sup",c:"winter",p:1200,u:"day",n:["SUP-борд","SUP board","SUP-борд"],d:["С вёслом и жилетом, для озёр.","With a paddle and a vest, for lakes.","Калак жана жилет менен, көлдөр үчүн."]},
{id:"w-bike",c:"winter",p:1200,u:"day",n:["Горный велосипед","Mountain bike","Тоо велосипеди"],d:["Со шлемом и замком.","With a helmet and a lock.","Шлем жана кулпу менен."]},
{id:"a-trek",c:"active",p:2000,u:"person",n:["Однодневный поход с гидом","Day hike with a guide","Гид менен бир күндүк жүрүш"],d:["Маршрут по вашему уровню, обед по договорённости.","A route for your level; lunch by arrangement.","Деңгээлиңизге ылайык маршрут, түшкү тамак келишим боюнча."]},
{id:"a-horse",c:"active",p:2500,u:"person",n:["Конная прогулка с проводником","Horse ride with a handler","Жетекчи менен ат минүү"],d:["Около 4 часов, для новичков и опытных.","About 4 hours, for beginners and experienced riders.","Болжол менен 4 саат, баштоочуларга да, тажрыйбалууларга да."]},
{id:"a-yurt",c:"active",p:2200,u:"pnight",n:["Ночёвка в юрте","A night in a yurt","Боз үйдө түнөө"],d:["С ужином и завтраком, высокогорное джайлоо.","With dinner and breakfast, on a high pasture.","Кечки жана эртең мененки тамак менен, бийик жайлоодо."]},
{id:"a-raft",c:"active",p:2800,u:"person",n:["Сплав по горной реке","Mountain river rafting","Тоо дарыясында сплав"],d:["Полдня, со снаряжением и инструктором.","Half a day, with gear and an instructor.","Жарым күн, жабдуу жана инструктор менен."]},
{id:"a-para",c:"active",p:4500,u:"person",n:["Тандемный полёт на параплане","Tandem paragliding flight","Параплан менен тандем учуу"],d:["Полёт с пилотом, погода решает.","A flight with a pilot; weather decides.","Пилот менен учуу, аба ырайы чечет."]}
];
var RCATS=[["car","rc_car"],["gear","rc_gear"],["winter","rc_winter"],["active","rc_active"]];
state.rentCat="car";
function unitLbl(u){return t(u==="day"?"ru_day":u==="pnight"?"ru_pn":"ru_p");}
function renderRent(){
  var tabs=$("#rentTabs");clear(tabs);
  RCATS.forEach(function(c){tabs.append(el("button",{class:"tab",type:"button","aria-pressed":String(state.rentCat===c[0]),onclick:function(){state.rentCat=c[0];renderRent();}},t(c[1])));});
  var g=$("#rentGrid");clear(g);
  RENT.filter(function(r){return r.c===state.rentCat;}).forEach(function(r){
    g.append(el("div",{class:"ritem"},el("h3",{text:P(r.n)}),el("p",{text:P(r.d)}),
      el("div",{class:"rp"},som(r.p)+" ",el("small",{text:unitLbl(r.u)})),
      el("button",{class:"btn small",type:"button",onclick:function(){openRent(r);}},t("rent_book"))));
  });
}
function openRent(it){ensureProfile(function(){doOpenBooking({id:it.id,name:P(it.n),rent:it});});}
function rentCalc(it,from,to,qty){
  var d=1;
  if(it.u!=="person"&&from&&to){var a=new Date(from),b=new Date(to);d=Math.max(1,Math.round((b-a)/864e5));}
  var q=Math.max(1,qty||1);
  return {days:d,total:it.p*q*(it.u==="person"?1:d)};
}
function updateBkEst(){
  var it=bkGuide&&bkGuide.rent,box=$("#bk-est");
  if(!it){box.hidden=true;return;}
  var c=rentCalc(it,$("#bk-date").value,$("#bk-date2").value,parseInt($("#bk-people").value,10)||1);
  box.hidden=false;box.textContent=t("bk_est")+": "+som(c.total)+(it.u!=="person"?" · "+c.days+" "+t("rent_days_u"):"");
}
function setBkMode(g){
  var it=g.rent;
  $("#bk-title").textContent=t(it?"bk_rent":"bk_h");
  $("#bk-date2-f").hidden=!(it&&it.u!=="person");
  $("#bk-people-l").textContent=t(it&&it.u==="day"?"rent_qty":"l_people");
  $("#bk-date2").value="";
  $("#bk-people").value=(it&&it.u==="day")?1:2;
  updateBkEst();
}

var FAQ=[
{q:["Что такое Мурас?","What is Muras?","Мурас деген эмне?"],a:[["Мурас собирает местные услуги Кыргызстана в один план поездки: жильё, транспорт, прокат снаряжения и гида. Вместо поиска по разным каналам вы отправляете заявки на одни даты в одном месте."],["Muras gathers Kyrgyzstan's local services into one trip plan: stay, transport, gear rental and a guide. Instead of searching through different channels, you send requests for the same dates in one place."],["Мурас Кыргызстандын жергиликтүү кызматтарын бир сапар планына чогултат: жашоо, транспорт, жабдуу ижарасы жана гид. Ар кандай жолдор менен издебей, бир күндөргө өтүнмөлөрдү бир жерден жөнөтөсүз."]]},
{q:["Как оформить заказ?","How do I place an order?","Заказды кантип берем?"],a:[["Выберите направление и даты, добавьте нужные услуги в разделе «Поездка», «Прокат» или «Гиды» и отправьте заявку. Профиль нужен только при первом заказе."],["Choose a destination and dates, add the services you need in Trip, Rentals or Guides, and send the request. You only need a profile for your first order."],["Багытты жана күндөрдү тандап, «Сапар», «Ижара» же «Гиддер» бөлүмүндө керектүү кызматтарды кошуп, өтүнмө жөнөтүңүз. Профиль биринчи заказда гана керек."]]},
{q:["Бронь мгновенная?","Is booking instant?","Брон дароо болобу?"],a:[["Нет. Это заявка на ваши даты: поставщик или команда подтверждает её вручную. Статус виден в разделе «Мои заказы»: получена, подтверждена, оплачена, завершена."],["No. It is a request for your dates: the supplier or the team confirms it by hand. The status is shown in My orders: received, confirmed, paid, completed."],["Жок. Бул сиздин күндөргө өтүнмө: берүүчү же команда аны кол менен тастыктайт. Статусу «Менин заказдарым» бөлүмүндө: алынды, тастыкталды, төлөндү, аяктады."]]},
{q:["Можно ли оплатить на сайте?","Can I pay on the site?","Сайттан төлөсө болобу?"],a:[["Онлайн-оплаты пока нет. После подтверждения платите наличными при встрече или переводом: команда пришлёт реквизиты."],["There is no online payment yet. After confirmation you pay in cash on meeting or by bank transfer; the team sends the details."],["Азырынча онлайн төлөм жок. Тастыктоодон кийин жолугушууда накталай же которуу менен төлөйсүз: команда реквизиттерди жиберет."]]},
{q:["Почему цены ориентировочные и в сомах?","Why are prices indicative and in som?","Эмне үчүн баалар болжолдуу жана сом менен?"],a:[["Цены показаны в сомах и зависят от сезона, дат и поставщика, поэтому итог подтверждает поставщик. В расчёте команды в цену заложена комиссия сервиса около 10%: это стартовая гипотеза, а не окончательный тариф."],["Prices are shown in som and depend on season, dates and supplier, so the supplier confirms the final total. In the team's model the price includes a service commission of about 10%; this is a starting hypothesis, not a final tariff."],["Баалар сом менен көрсөтүлгөн, сезонго, күндөргө жана берүүчүгө жараша болот, ошондуктан акыркы суммасын берүүчү тастыктайт. Команданын эсебинде баага болжол менен 10% кызмат комиссиясы кирет: бул баштапкы гипотеза, акыркы тариф эмес."]]},
{q:["Можно ли отменить заявку?","Can I cancel a request?","Өтүнмөнү жокко чыгарса болобу?"],a:[["Да, пока заявка в статусе «Получена» или «Подтверждена», в «Моих заказах» есть кнопка отмены. Условия возврата зависят от поставщика, команда подскажет их при подтверждении."],["Yes. While a request is Received or Confirmed, My orders has a cancel button. Refund terms depend on the supplier, and the team will tell you at confirmation."],["Ооба, өтүнмө «Алынды» же «Тастыкталды» статусунда турганда «Менин заказдарымда» жокко чыгаруу баскычы бар. Кайтаруу шарттары берүүчүгө байланыштуу, команда тастыктоодо айтат."]]},
{q:["Что нужно для аренды авто (каршеринга)?","What do I need to rent a car?","Унаа ижарасына эмне керек?"],a:[["Паспорт и водительские права. Залог, минимальный возраст и стаж водителя, страховку и лимит пробега определяет поставщик, их подтверждают до выдачи авто. Для гор выбирайте кроссовер или 4×4."],["A passport and a driving licence. The deposit, minimum driver age and experience, insurance and mileage limit are set by the supplier and confirmed before pickup. For the mountains choose a crossover or a 4×4."],["Паспорт жана айдоочулук күбөлүк. Күрөө, айдоочунун минималдуу жашы жана стажы, камсыздандыруу жана жүрүү лимитин берүүчү аныктайт, унаа берилгенге чейин тастыкталат. Тоолор үчүн кроссовер же 4×4 тандаңыз."]]},
{q:["Какое снаряжение можно взять в прокат?","What gear can I rent?","Кандай жабдуу ижарага алса болот?"],a:[["Палатки, спальники, коврики, рюкзаки, треккинговые палки, горелки и фонари, а также лыжи, снегоступы, SUP-борды и велосипеды. Готовый комплект «Хайкинг на двоих» дешевле, чем те же вещи по отдельности."],["Tents, sleeping bags, mats, backpacks, trekking poles, stoves and headlamps, plus skis, snowshoes, SUP boards and bikes. The ready Hiking set for two is cheaper than the same items separately."],["Чатырлар, уктоочу баштыктар, килемчелер, рюкзактар, треккинг таякчалары, мештер жана фонарлар, ошондой эле лыжалар, кар өтүктөрү, SUP-борддор жана велосипеддер. Даяр «Экөөнө хайкинг» топтому өзүнчө алгандан арзаныраак."]]},
{q:["Какие ещё виды туризма есть?","What other kinds of tourism are there?","Дагы кандай туризм түрлөрү бар?"],a:[["В разделе «Прокат» есть конные прогулки, ночёвки в юртах, сплавы, полёты на параплане, однодневные походы с гидом, зимние виды отдыха и велосипеды. Список будет расти вместе с поставщиками."],["Rentals include horse rides, yurt stays, rafting, paragliding, day hikes with a guide, winter activities and bikes. The list will grow with the suppliers."],["«Ижара» бөлүмүндө ат минүү, боз үйдө түнөө, сплав, параплан, гид менен бир күндүк жүрүштөр, кышкы эс алуу жана велосипеддер бар. Тизме берүүчүлөр менен кошо өсөт."]]},
{q:["Безопасно ли идти в горы самостоятельно?","Is it safe to go hiking alone?","Тоого өзүм барса коопсузбу?"],a:[["Лучше с гидом или группой. В любом случае сообщите близким маршрут и даты, проверьте прогноз, возьмите тёплую одежду, воду и заряженный телефон. В приграничных зонах нужен специальный пропуск: гид или поставщик подскажет заранее."],["Better with a guide or a group. Either way, tell someone your route and dates, check the forecast, and carry warm clothes, water and a charged phone. Border zones need a special permit; a guide or supplier can advise in advance."],["Гид же топ менен жакшы. Кандай болсо да, жакындарыңызга маршрут менен күндөрдү айтыңыз, аба ырайын текшериңиз, жылуу кийим, суу жана заряды бар телефон алыңыз. Чек ара аймактарына атайын уруксат керек: гид же берүүчү алдын ала айтат."]]},
{q:["Нужна ли виза и регистрация?","Do I need a visa and registration?","Виза жана каттоо керекпи?"],a:[["Это зависит от гражданства и может меняться. Проверьте правила на сайте МИД Кыргызстана перед поездкой; по регистрации спросите отель или команду Мурас. Список вещей есть в «Памятке»."],["It depends on your citizenship and can change. Check the rules on the Kyrgyz foreign ministry site before you travel; ask your hotel or the Muras team about registration. The checklist is in the Memo."],["Бул жарандыгыңызга жараша жана өзгөрүшү мүмкүн. Сапардан мурун Кыргызстандын тышкы иштер министрлигинин сайтындагы эрежелерди текшериңиз, каттоо боюнча мейманканадан же Мурас командасынан сураңыз. Тизме «Эскертмеде»."]]},
{q:["Входят ли в цену авиабилеты?","Are flights included in the price?","Баага авиабилеттер кирейби?"],a:[["В конструкторе поездки можно включить перелёт туда и обратно (эконом) из вашего региона, и он войдёт в итоговую сумму. Цены на человека взяты как рыночный ориентир по открытым агрегаторам, например из Москвы от 23 000 ₽ туда-обратно, из Стамбула от 337 $, из Лондона от 294 £. Реальный тариф зависит от даты покупки и сезона, поэтому команда подбирает рейс и подтверждает цену до оплаты. Если у вас уже есть билет, просто отключите эту услугу."],["In the trip builder you can include a return flight (economy) from your region, and it goes into the total. Per-person prices are a market guide taken from public fare aggregators, for example Moscow from 23,000 RUB return, Istanbul from $337, London from £294. The real fare depends on the purchase date and season, so the team picks a flight and confirms the price before payment. If you already have a ticket, just switch this service off."],["Сапар конструкторунда сиздин аймактан барып-келүү учуусун (эконом) кошсо болот, ал жалпы сумма кирет. Бир адамга баалар ачык агрегаторлордон рыноктук багыт катары алынган: мисалы, Москвадан барып-келүү 23 000 ₽ баштап, Стамбулдан 337 $ баштап, Лондондон 294 £ баштап. Чыныгы тариф сатып алуу күнүнө жана сезонго көз каранды, ошондуктан команда рейсти тандап, баасын төлөөгө чейин тастыктайт. Эгер билетиңиз бар болсо, бул кызматты өчүрүп коюңуз."]]},
{q:["Как связаться с менеджером?","How do I reach the manager?","Менеджер менен кантип байланышам?"],a:[["Менеджер Канат на связи 24/7: WhatsApp и звонок +996 707 007 556, Telegram @kanzixjo. Раздел «Связь с менеджером» есть в меню, а после заявки можно одним нажатием отправить её текст в WhatsApp."],["Manager Kanat is online 24/7: WhatsApp and calls on +996 707 007 556, Telegram @kanzixjo. The Contact section is in the menu, and after a request you can send its text to WhatsApp in one tap."],["Менеджер Канат 24/7 байланышта: WhatsApp жана чалуу +996 707 007 556, Telegram @kanzixjo. «Менеджер менен байланыш» бөлүмү менюда, ал эми өтүнмөдөн кийин анын текстин бир басуу менен WhatsAppка жөнөтсөңүз болот."]]},
{q:["Как вы проверяете гидов?","How do you verify guides?","Гиддерди кантип текшеребиз?"],a:[["Личная встреча, проверка документов и проверка знаний по туризму. Метку «Проверен командой» получают только те, кто прошёл все три шага. Профили с пометкой «Пример» демонстрационные и проверку не проходили."],["A personal meeting, a document check and a tourism knowledge check. Only guides who pass all three steps get the “Verified by the team” label. Profiles marked “Sample” are demonstrations and have not been verified."],["Жеке жолугушуу, документтерди жана туризм боюнча билимди текшерүү. «Топ тарабынан текшерилген» белгисин үч кадамдан өткөндөр гана алат. «Мисал» деп белгиленген профилдер демонстрациялык, алар текшерүүдөн өткөн эмес."]]},
{q:["Что делать, если что-то пошло не так?","What if something goes wrong?","Бир нерсе туура эмес болсо эмне кылам?"],a:[["Откройте раздел SOS: там экстренные номера (112, 103, 102, 101) и пошаговые инструкции для частых ситуаций. Памятку можно скачать и держать в телефоне."],["Open SOS for emergency numbers (112, 103, 102, 101) and step-by-step instructions for common situations. You can download the memo and keep it on your phone."],["SOS бөлүмүн ачыңыз: шашылыш номерлер (112, 103, 102, 101) жана көп кездешкен кырдаалдар боюнча кадам-кадам нускамалар. Эскертмени жүктөп, телефонуңузда сактасаңыз болот."]]},
{q:["Я гид или владелец гостевого дома. Как присоединиться?","I am a guide or a guesthouse owner. How do I join?","Мен гидмин же конок үй ээсимин. Кантип кошулам?"],a:[["Гиды могут подать заявку в разделе «Стать гидом»: команда проверяет и публикует анкету. Остальным поставщикам пока лучше написать команде: Мурас готовит пилот с местными поставщиками."],["Guides can apply under Become a guide; the team reviews and publishes the profile. Other suppliers should write to the team for now: Muras is preparing a pilot with local suppliers."],["Гиддер «Гид болуу» бөлүмүндө өтүнмө бере алат: команда текшерип, анкетаны жарыялайт. Башка берүүчүлөр азырынча командага жазганы оң: Мурас жергиликтүү берүүчүлөр менен пилот даярдап жатат."]]}
];
function renderFaq(){
  var box=$("#faqList");clear(box);
  FAQ.forEach(function(f){
    box.append(el("details",null,el("summary",{text:P(f.q)}),el("div",{class:"a"},P(f.a).map(function(p){return el("p",{text:p});}))));
  });
}

function renderSteps(){
  ["#homeSteps","#tripSteps","#aboutSteps"].forEach(function(sel){
    var b=$(sel);if(!b)return;clear(b);
    [1,2,3].forEach(function(n){b.append(el("div",{class:"s3"},el("i",{text:"0"+n}),el("div",null,el("b",{text:t("how"+n+"_t")}),el("span",{text:t("how"+n+"_d")}))));});
  });
}

function renderAbout(){
  var bars=$("#aboutBars");clear(bars);
  [["2020",0.46],["2021",1.34],["2022",1.97],["2023",2.86],["2024",3.66]].forEach(function(r){
    bars.append(el("div",null,el("span",{text:dec(r[1].toFixed(2))}),el("i",{style:"height:"+Math.round(r[1]/3.66*100)+"px"}),el("span",{text:r[0]})));
  });
  $("#aboutBig").textContent=dec("3.66");
  var tl=$("#aboutPlan");clear(tl);
  [1,2,3].forEach(function(n){tl.append(el("div",{class:"tl1"},el("b",{text:t("ab_m"+n)}),el("span",{text:t("ab_m"+n+"t")})));});
}

function renderDrawer(){
  var nav=$("#drawerNav");clear(nav);
  nav.append(el("div",{class:"dh"},el("b",{text:t("menu_lbl")}),el("button",{type:"button","aria-label":t("close"),onclick:closeDrawer},icon("close"))));
  function grp(h,list){
    nav.append(el("div",{class:"dg",text:t(h)}));
    list.forEach(function(v){nav.append(el("a",{href:"#"+v,"aria-current":curView===v?"page":"false"},icon(v),el("span",{text:t(NAVKEY[v])})));});
  }
  grp("dg_plan",["home","plan","regions","guides","rent","hotels","trip"]);
  grp("dg_help",["city","sos","faq","checklist","contact"]);
  grp("dg_me",["orders","become","about","privacy"].concat(live.isAdmin?["team"]:[]));
  var dl=el("div",{class:"dl"});
  LANGS.forEach(function(l,i){dl.append(el("button",{type:"button","aria-pressed":String(i===li),onclick:function(){setLang(i);renderDrawer();}},l.toUpperCase()));});
  nav.append(dl);
  nav.append(el("button",{class:"lvtog",type:"button","aria-pressed":String(lvOn),onclick:function(){lvOn=!lvOn;lsSet("muras-live",lvOn);applyLive();renderDrawer();}},t(lvOn?"lv_on":"lv_off")));
}
function openDrawer(){renderDrawer();$("#drawer").hidden=false;document.body.classList.add("lock");$("#menuBtn").setAttribute("aria-expanded","true");try{$("#drawerNav a").focus();}catch(e){}}
function closeDrawer(){var d=$("#drawer");if(d.hidden)return;d.hidden=true;document.body.classList.remove("lock");$("#menuBtn").setAttribute("aria-expanded","false");}

function ordTitle(b){return b.kind==="package"?t("ord_pkg"):b.kind==="rental"?t("ord_rent")+": "+(b.guideName||""):t("ord_guide")+": "+(b.guideName||"");}
var lastBk="";
/* ---------- v5b: contact, planner, geo, verified, stats, toggle ---------- */
var CONTACT={wa:"996707007556",phone:"+996 707 007 556",tg:"kanzixjo",name:"Канат"};
function waLink(text){return "https://wa.me/"+CONTACT.wa+"?text="+encodeURIComponent(P(UI.ct_wa_pre)+(text?"\n\n"+text:""));}
function contactBtns(text,extra){
  return [
    el("a",{class:"btn sun",href:waLink(text),target:"_blank",rel:"noopener",onclick:function(){track("wa");}},t("ct_wa")),
    el("a",{class:"btn ghost",href:"https://t.me/"+CONTACT.tg,target:"_blank",rel:"noopener",onclick:function(){track("tg");if(text)copyFrom(text,null);}},t("ct_tg"))
  ].concat(extra||[]);
}
function renderContact(){
  var c=$("#contactCard");clear(c);
  c.append(el("div",{class:"gh"},el("div",{class:"av",text:"К"}),el("div",null,el("h3",{text:CONTACT.name+" · "+t("ct_role")}),el("div",{class:"sub",text:t("ct_hours")+" · "+CONTACT.phone}))),
    el("p",{class:"bio",text:t("ct_hint")}),
    el("div",{class:"actions"},contactBtns("",[
      el("a",{class:"btn ghost",href:"tel:"+CONTACT.phone.replace(/\s/g,""),onclick:function(){track("call");}},t("ct_call")),
      el("button",{class:"btn ghost",type:"button",onclick:function(e){copyFrom(CONTACT.phone,e.currentTarget);}},t("ct_copy"))])));
  var h=$("#homeContact");clear(h);
  h.append(el("div",{class:"card"},el("p",{class:"bio",style:"margin:0",text:t("ct_strip")}),el("div",{class:"actions"},contactBtns(""))));
}

/* hotels: real coordinates and 2GIS links from the team */
var HGEO={
rich:{lat:42.881550,lon:74.580744,url:"https://2gis.kg/bishkek/geo/70000001019359699/74.580744,42.881550"},
sheraton:{url:"https://2gis.kg/bishkek/geo/70000001039002434"},
ramada:{lat:42.871079,lon:74.591495,url:"https://2gis.kg/bishkek/geo/70000001019812352/74.591495,42.871079"},
hotelbishkek:{lat:42.887397,lon:74.642070,url:"https://2gis.kg/bishkek/geo/70000001116866212/74.642070,42.887397"},
orion:{url:"https://2gis.kg/bishkek/geo/70000001025889123"},
hyatt:{lat:42.879756,lon:74.612697,url:"https://2gis.kg/bishkek/geo/70000001019329511/74.612697,42.879756"},
damas:{lat:42.882697,lon:74.615849,url:"https://2gis.kg/bishkek/geo/70000001020021313/74.615849,42.882697"},
goldendragon:{url:"https://2gis.kg/bishkek/geo/70000001020884778"},
garden:{lat:42.830097,lon:74.559645,url:"https://2gis.kg/bishkek/geo/70000001037884774/74.559645,42.830097"},
resident:{lat:42.845873,lon:74.623202,url:"https://2gis.kg/bishkek/geo/70000001042349941/74.623202,42.845873"},
jannat:{lat:42.820464,lon:74.617387,url:"https://2gis.kg/bishkek/geo/70000001019360746/74.617387,42.820464"}
};
HOTELS.push({id:"ramada",name:"Ramada by Wyndham Bishkek",q:"Ramada by Wyndham Бишкек",score:null,n:0,dist:3,stars:0,addr:["адрес на карточке 2ГИС","see the 2GIS listing"]});
HOTELS.forEach(function(h){
  var g=HGEO[h.id];if(!g)return;
  if(g.url)h.url=g.url;
  if(typeof g.lat==="number"){
    h.lat=g.lat;h.lon=g.lon;
    var dx=(g.lon-74.6037)*Math.cos(42.8765*Math.PI/180)*111.32,dy=(g.lat-42.8765)*110.57;
    h.dist=Math.round(Math.sqrt(dx*dx+dy*dy)*10)/10;
  }
});
HOTELS.sort(function(a,b){return a.dist-b.dist;});
function hinfo(h){
  var i=live.hotelinfo[h.id]||{};
  return {lat:typeof i.lat==="number"?i.lat:h.lat,lon:typeof i.lon==="number"?i.lon:h.lon,url:(typeof i.url==="string"&&i.url.indexOf("https://2gis.")===0)?i.url:h.url,gis:i.gis};
}

/* planner */
function renderPlan(){
  var sr=$("#pl-region");clear(sr);
  sr.append(el("option",{value:"any",text:t("pl_any")}));
  REG.forEach(function(r){sr.append(el("option",{value:r.id,text:P(r.n)}));});
  sr.value=tripState.region||"any";
  var sf=$("#pl-from");clear(sf);
  svcById("flight").opts.forEach(function(o){sf.append(el("option",{value:o.id,text:P(o.n)}));});
  sf.append(el("option",{value:"none",text:t("pl_ticket")}));
  sf.value=tripState.on.flight?tripState.opt.flight:"none";
  var nb=$("#pl-nights");clear(nb);
  [3,5,7,10,14].forEach(function(n){nb.append(el("button",{class:"tab",type:"button","aria-pressed":String(planNights===n),onclick:function(){planNights=n;renderPlan();}},String(n)));});
}
var planNights=5;
function onPlanSubmit(ev){
  ev.preventDefault();
  var d=$("#pl-date").value;
  if(!d){setMsg("#pl-msg",t("t_date_err"),true);return;}
  var people=Math.max(1,Math.min(60,parseInt($("#pl-people").value,10)||2)),from=$("#pl-from").value;
  tripState.region=$("#pl-region").value;tripState.date=d;tripState.nights=planNights;tripState.people=people;
  if(from==="none")tripState.on.flight=false;else{tripState.on.flight=true;tripState.opt.flight=from;}
  $("#t-date").value=d;$("#t-nights").value=String(planNights);$("#t-people").value=String(people);
  setMsg("#pl-msg","");track("plan");renderTrip();go("trip");
}

/* live background toggle */
var lvOn=lsGet("muras-live",true)!==false;
function applyLive(){document.body.classList.toggle("nolive",!lvOn);}

/* statistics */
var ST={v:{},e:{},d:{},s:1},stT=null,stBusy=false,stFirst=true;
function today(){return isoDate(new Date());}
function trackView(n){if(live.isAdmin)return;ST.v[n]=(ST.v[n]||0)+1;var k=today();ST.d[k]=(ST.d[k]||0)+1;stSoon();}
function track(ev){if(live.isAdmin)return;ST.e[ev]=(ST.e[ev]||0)+1;stSoon();}
function stSoon(){if(stT)return;stT=setTimeout(function(){stT=null;stFlush();},20000);}
function stHas(){for(var a in ST.v)return true;for(var b in ST.e)return true;return false;}
function stFlush(){
  if(!live.db||!live.uid||!live.canWrite||live.isAdmin||stBusy||!stHas())return;
  stBusy=true;
  var snap={v:ST.v,e:ST.e,d:ST.d,s:stFirst?1:0};ST={v:{},e:{},d:{},s:0};stFirst=false;
  var ref=live.db.doc("stats/"+live.uid);
  function add(a,b){var o={},k;for(k in (a||{}))o[k]=a[k];for(k in (b||{}))o[k]=(o[k]||0)+b[k];return o;}
  ref.get().then(function(s){
    var o=(s.exists&&s.data())||{};
    return ref.set({v:add(o.v,snap.v),e:add(o.e,snap.e),d:add(o.d,snap.d),s:(o.s||0)+snap.s,lang:LANGS[li]});
  }).then(function(){stBusy=false;}).catch(function(){
    stBusy=false;ST.v=add(ST.v,snap.v);ST.e=add(ST.e,snap.e);ST.d=add(ST.d,snap.d);ST.s+=snap.s;stFirst=stFirst||snap.s>0;
  });
}
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")stFlush();});
window.addEventListener("pagehide",stFlush);

function sortedPairs(o){return Object.keys(o).map(function(k){return [k,o[k]];}).sort(function(a,b){return b[1]-a[1];});}
function statRows(pairs,label,max){
  var box=el("div",{class:"strows"});
  if(!pairs.length)return el("p",{class:"note",style:"margin:0",text:t("st_empty")});
  var top=pairs[0][1]||1;
  pairs.slice(0,max||8).forEach(function(p){
    box.append(el("div",{class:"strow"},el("span",{class:"sl",text:label?label(p[0]):p[0]}),el("span",{class:"sb"},el("i",{style:"width:"+Math.max(4,Math.round(p[1]/top*100))+"%"})),el("b",{text:String(p[1])})));
  });
  return box;
}
function renderStats(){
  var root=$("#statsBox");if(!root)return;
  if(!live.isAdmin){root.hidden=true;return;}
  root.hidden=false;clear(root);
  var docs=live.stats||[],views={},events={},visits=0,tripV=0,tot=0,i,k;
  docs.forEach(function(d){
    visits+=d.s||0;
    for(k in (d.v||{})){views[k]=(views[k]||0)+d.v[k];tot+=d.v[k];}
    for(k in (d.e||{}))events[k]=(events[k]||0)+d.e[k];
    if(d.v&&d.v.trip>0)tripV++;
  });
  var orders=live.allBookings.filter(function(b){return !b.cancelled;}),pk=orders.filter(function(b){return b.kind==="package";}).length;
  var typeC={},countryC={},dayC={},sum=0;
  orders.forEach(function(b){
    var ty=b.kind||"guide";typeC[ty]=(typeC[ty]||0)+1;
    if(b.country)countryC[b.country]=(countryC[b.country]||0)+1;
    var dk=isoDate(new Date(b.ts||0));dayC[dk]=(dayC[dk]||0)+1;
    sum+=b.total||0;
  });
  function card(l,v){return el("div",{class:"stc"},el("b",{text:String(v)}),el("span",{text:l}));}
  root.append(el("div",{class:"eyebrow",text:t("st_h")}),el("p",{class:"note",style:"margin:0 0 10px",text:t("st_note")}),
    el("div",{class:"stgrid"},card(t("st_visitors"),docs.length),card(t("st_sessions"),visits),card(t("st_views"),tot),card(t("st_orders"),orders.length)),
    el("p",{class:"note",text:t("st_trip_conv")+": "+pk+" / "+tripV+(sum?" · "+som(sum):"")}));
  var days=[];
  for(i=13;i>=0;i--){var dd=new Date();dd.setDate(dd.getDate()-i);var key=isoDate(dd);days.push([key.slice(5),dayC[key]||0]);}
  var mx=Math.max.apply(null,days.map(function(x){return x[1];}).concat([1]));
  root.append(el("div",{class:"eyebrow",style:"margin-top:14px",text:t("st_days")}),
    el("div",{class:"minibars"},days.map(function(x){return el("div",null,el("span",{text:x[1]?String(x[1]):""}),el("i",{style:"height:"+Math.round(x[1]/mx*64+(x[1]?4:2))+"px"}),el("small",{text:x[0].slice(3)}));})));
  root.append(el("div",{class:"abgrid",style:"margin-top:14px"},
    el("div",null,el("div",{class:"eyebrow",text:t("st_pages")}),statRows(sortedPairs(views),function(k){return NAVKEY[k]?t(NAVKEY[k]):k;},8)),
    el("div",null,el("div",{class:"eyebrow",text:t("st_events")}),statRows(sortedPairs(events),function(k){return t("ev_"+k);},8)),
    el("div",null,el("div",{class:"eyebrow",text:t("st_types")}),statRows(sortedPairs(typeC),function(k){return t("type_"+k);},4)),
    el("div",null,el("div",{class:"eyebrow",text:t("st_countries")}),statRows(sortedPairs(countryC),null,8))));
}
applyLive();

/* ---------- wiring ---------- */
function setLang(i){
  li=i;lsSet("muras-lang",LANGS[li]);
  renderAll();
}
function renderAll(){
  applyStatic();renderChrome();$("#menuBtn").replaceChildren(icon("menu"));$("#menuBtn").setAttribute("aria-label",t("menu_lbl"));renderRent();renderFaq();renderAbout();renderSteps();renderContact();renderPlan();renderFilters();renderRegions();renderHome();renderGuides();
  if(curView==="hotels")renderHotels();
  renderTrip();renderCity();renderSos();renderMine();renderOrders();renderAdmin();renderAdminHotels();
  if(curView==="checklist")renderChecklist();
  updateProfBtn();
}
$("#langseg").addEventListener("click",function(e){var b=e.target.closest("button[data-lang]");if(b)setLang(LANGS.indexOf(b.getAttribute("data-lang")));});
$("#langCycle").addEventListener("click",function(){setLang((li+1)%LANGS.length);});
$("#backBtn").addEventListener("click",goBack);
$("#planForm").addEventListener("submit",onPlanSubmit);
$("#pl-date").min=isoDate(new Date());
$("#bk-wa").addEventListener("click",function(){track("wa");});
$("#bk-tg").addEventListener("click",function(){track("tg");copyFrom(lastBk,null);});
$("#menuBtn").addEventListener("click",function(){if($("#drawer").hidden)openDrawer();else closeDrawer();});
$("#drawer").addEventListener("click",function(e){if(e.target===$("#drawer")||e.target.closest("a"))closeDrawer();});
$("#bk-date").addEventListener("input",function(){var d=$("#bk-date").value;if(d)$("#bk-date2").min=d;updateBkEst();});
$("#bk-date2").addEventListener("input",updateBkEst);
$("#bk-people").addEventListener("input",updateBkEst);
$("#f-region").addEventListener("change",function(e){state.fRegion=e.target.value;renderGuides();});
$("#f-lang").addEventListener("change",function(e){state.fLang=e.target.value;renderGuides();});
$("#guideForm").addEventListener("submit",onGuideSubmit);
$("#guideForm").addEventListener("input",function(){setMsg("#gf-msg","");});
$("#bookingForm").addEventListener("submit",onBookingSubmit);
$("#profForm").addEventListener("submit",onProfileSubmit);
$("#reviewForm").addEventListener("submit",onReviewSubmit);
$("#profBtn").addEventListener("click",function(){if(profile())go("orders");else openProfile(null);});
$("#bk-cancel").addEventListener("click",closeOverlays);
$("#bk-close").addEventListener("click",closeOverlays);
$("#bk-orders").addEventListener("click",function(){closeOverlays();});
$("#pf-cancel").addEventListener("click",function(){pendingAfter=null;closeOverlays();});
$("#rv-cancel").addEventListener("click",closeOverlays);
$("#bk-copy-btn").addEventListener("click",function(e){copyFrom($("#bk-copy-text").textContent,e.currentTarget);});
$$(".ov").forEach(function(o){o.addEventListener("click",function(e){if(e.target===o){if(o.id==="profOv")pendingAfter=null;closeOverlays();}});});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){pendingAfter=null;closeOverlays();closeDrawer();}});
$("#t-date").addEventListener("input",function(e){tripState.date=e.target.value;setMsg("#t-msg","");});
$("#t-nights").addEventListener("input",function(e){var n=parseInt(e.target.value,10);tripState.nights=isNaN(n)?1:Math.max(1,Math.min(60,n));renderTripSummary();});
$("#t-people").addEventListener("input",function(e){var n=parseInt(e.target.value,10);tripState.people=isNaN(n)?1:Math.max(1,Math.min(60,n));renderTripSummary();});
$("#t-order").addEventListener("click",orderTrip);
$("#tb-order").addEventListener("click",orderTrip);
$("#ck-season").addEventListener("change",function(e){state.season=e.target.value;renderChecklist();});
$("#ck-dl").addEventListener("click",downloadMemo);
window.addEventListener("hashchange",route);
var rzT=null;window.addEventListener("resize",function(){clearTimeout(rzT);rzT=setTimeout(function(){if(curView==="hotels")renderHotels();},150);});

$("#t-date").min=isoDate(new Date());
/* ---------- v5: living wallpaper ---------- */
(function(){
  var root=$("#live");if(!root)return;
  var RM=false;try{RM=window.matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
  var seed=7;function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646;}
  function ridge(el,n,amp,base,snow){
    var W=1440,H=400,pts=[],i,x,y;
    for(i=0;i<=n;i++){x=W*i/n;y=base-amp*(0.35+0.65*rnd())*(i%2?1:0.55);pts.push([x,y]);}
    var d="M0,"+H+" L"+pts.map(function(p){return p[0].toFixed(0)+","+p[1].toFixed(0);}).join(" L")+" L"+W+","+H+" Z";
    var s="";
    if(snow){pts.forEach(function(p,k){if(k%2&&p[1]<base-amp*0.62){var w=34+rnd()*26,h=24+rnd()*14;s+='<path class="s" d="M'+(p[0]-w).toFixed(0)+','+(p[1]+h).toFixed(0)+' L'+p[0].toFixed(0)+','+p[1].toFixed(0)+' L'+(p[0]+w).toFixed(0)+','+(p[1]+h).toFixed(0)+' L'+(p[0]+w*0.4).toFixed(0)+','+(p[1]+h*0.7).toFixed(0)+' L'+p[0].toFixed(0)+','+(p[1]+h*0.9).toFixed(0)+' L'+(p[0]-w*0.4).toFixed(0)+','+(p[1]+h*0.7).toFixed(0)+'Z"/>';}});}
    el.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none"><path class="m" d="'+d+'"/>'+s+'</svg>';
  }
  var far=el("div",{class:"lv-ridge lv-far"}),mid=el("div",{class:"lv-ridge lv-mid"}),near=el("div",{class:"lv-ridge lv-near"});
  ridge(far,14,230,330,true);ridge(mid,11,190,330,true);ridge(near,9,150,320,false);
  var orb=el("div",{class:"lv-orb"}),stars=el("div",{class:"lv-stars"}),dust=el("div",{class:"lv-dust"});
  for(var i=0;i<38;i++){var st=el("i",{style:"left:"+(rnd()*100).toFixed(1)+"%;top:"+(rnd()*60).toFixed(1)+"%;animation-delay:-"+(rnd()*4).toFixed(1)+"s;opacity:.6"});stars.append(st);}
  for(var j=0;j<10;j++){dust.append(el("i",{style:"left:"+(rnd()*100).toFixed(1)+"%;animation-delay:-"+(rnd()*18).toFixed(1)+"s;animation-duration:"+(14+rnd()*12).toFixed(1)+"s"}));}
  function cloud(cls,top){var d=document.createElement("div");d.innerHTML='<svg class="lv-cloud '+cls+'" style="top:'+top+'" viewBox="0 0 200 70"><path d="M20 60c-12 0-18-8-18-16 0-9 8-15 17-14 2-14 14-22 28-20 10-9 28-8 36 3 14-3 28 6 28 18 12-3 26 5 26 15 0 8-6 14-14 14z"/></svg>';return d.firstChild;}
  root.append(el("div",{class:"lv-sky"}),stars,orb,cloud("c1","10%"),cloud("c2","26%"),cloud("c3","48%"),dust,far,mid,near);

  function hex(h){h=h.replace("#","");return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
  function mix(a,b,k){return "rgb("+[0,1,2].map(function(i){return Math.round(a[i]+(b[i]-a[i])*k);}).join(",")+")";}
  var LIGHT=[["#cfe0ee","#fbe0cc"],["#b9d8e3","#e6f1ee"],["#d9d0ea","#f7d8bd"]];
  var DARK=[["#0b1c28","#16343b"],["#0f2b36","#17393f"],["#1a2147","#2e3354"]];
  function isDark(){var th=document.documentElement.getAttribute("data-theme");if(th==="dark")return true;if(th==="light")return false;try{return window.matchMedia("(prefers-color-scheme: dark)").matches;}catch(e){return false;}}
  var scrollY=0,pull=0,pullTarget=0,panT=0,pan=0,dirty=true,dragging=false,startY=0,raf=0,vh=window.innerHeight;
  function pageIdx(){var h=(location.hash||"#home").replace("#","");var i=PAGES.indexOf(h);return i<0?0:i;}
  function setPan(){panT=pageIdx()*-46;dirty=true;kick();}
  function frame(){
    raf=0;
    pull+=(pullTarget-pull)*(dragging?0.35:0.14);
    if(Math.abs(pullTarget-pull)<0.2)pull=pullTarget;
    var d=Math.abs(panT-pan)>0.2;pan+=(panT-pan)*0.08;if(!d)pan=panT;
    var y=scrollY,docH=Math.max(1,document.documentElement.scrollHeight-vh),p=Math.max(0,Math.min(1,y/docH));
    var dark=isDark(),pal=dark?DARK:LIGHT,seg=p<0.5?0:1,k=p<0.5?p*2:(p-0.5)*2;
    var A=pal[seg],B=pal[seg+1];
    root.style.setProperty("--lv-top",mix(hex(A[0]),hex(B[0]),k));
    root.style.setProperty("--lv-bot",mix(hex(A[1]),hex(B[1]),k));
    root.style.setProperty("--lv-stars",dark?"1":"0");
    root.style.setProperty("--lv-cloudc",dark?"#2a4a58":"#ffffff");
    root.style.setProperty("--lv-cloud",dark?".35":".8");
    root.style.setProperty("--lv-orb",dark?"#dfe9ff":"#fff1b8");
    root.style.setProperty("--lv-orb-core",dark?"#f2f6ff":"#ffd966");
    var w=window.innerWidth,ox=w*(0.12+0.76*p),oy=vh*(0.30-0.20*Math.sin(p*Math.PI))+pull*0.9;
    orb.style.transform="translate3d("+(ox-42)+"px,"+(oy-42)+"px,0)";
    if(!RM){
      var cap=vh*0.12;
      [[far,0.03,0.4,0.00018],[mid,0.07,0.7,0.00026],[near,0.12,1,0.00034]].forEach(function(L){
        var ty=-Math.min(y*L[1],cap)+pull*L[1]*2.4,sx=1+Math.min(y*L[3],0.12)+pull/520,sw=Math.sin(y/380)*10*L[2];
        L[0].style.transform="translate3d("+(pan*L[2]+sw).toFixed(1)+"px,"+ty.toFixed(1)+"px,0) scale(1,"+sx.toFixed(3)+")";
      });
    }
    dirty=false;
    if(pull!==pullTarget||pan!==panT||dragging)kick();
  }
  function kick(){if(!raf)raf=requestAnimationFrame(frame);}
  window.addEventListener("scroll",function(){scrollY=window.scrollY||0;dirty=true;kick();},{passive:true});
  window.addEventListener("resize",function(){vh=window.innerHeight;dirty=true;kick();});
  window.addEventListener("hashchange",setPan);
  try{window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",function(){dirty=true;kick();});}catch(e){}
  if(!RM){
    window.addEventListener("touchstart",function(e){if((window.scrollY||0)<=0){startY=e.touches[0].clientY;dragging=true;}else dragging=false;},{passive:true});
    window.addEventListener("touchmove",function(e){
      if(!dragging)return;
      if((window.scrollY||0)>0){pullTarget=0;return;}
      var dy=e.touches[0].clientY-startY;pullTarget=dy>0?Math.min(120,dy*0.5):0;kick();
    },{passive:true});
    function rel(){dragging=false;pullTarget=0;kick();}
    window.addEventListener("touchend",rel,{passive:true});window.addEventListener("touchcancel",rel,{passive:true});
    window.addEventListener("wheel",function(e){if((window.scrollY||0)<=0&&e.deltaY<0){pull=Math.min(60,pull+Math.abs(e.deltaY)*0.15);pullTarget=0;kick();}},{passive:true});
  }
  scrollY=window.scrollY||0;setPan();pan=panT;kick();
})();

buildLangChecks();
buildStars();
renderAll();
route();
$("#gf-name").addEventListener("focus",function(){if(live.mine&&!$("#gf-name").value)fillGuideForm(live.mine);},{once:true});
initLive();
})();
