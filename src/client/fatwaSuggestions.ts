export interface FatwaSuggestion {
  labelAr: string;
  labelEn: string;
  textAr: string;
  textEn: string;
}

export const POPULAR_FATWA_SUGGESTIONS: FatwaSuggestion[] = [
  {
    labelAr: 'نسيان التشهد الأول في الصلاة',
    labelEn: 'Forgot first Tashahhud in prayer',
    textAr: 'كنت أصلي الظهر جماعة ونسيت التشهد الأول وقمت للركعة الثالثة مباشرة، ثم تذكرت بعد أن اعتدلت واقفاً. ماذا يجب علي أن أفعل؟',
    textEn: 'I was praying Dhuhr in congregation and forgot the first Tashahhud, standing straight up for the third rakah before remembering. What should I do?',
  },
  {
    labelAr: 'الإفطار في السفر بالطائرة',
    labelEn: 'Breaking fast while traveling by plane',
    textAr: 'كنت مسافراً بالطائرة لمدة 12 ساعة في رمضان وشعرت بإرهاق شديد فأفطرت قبل الغروب. هل عليّ القضاء فقط أم الكفارة؟',
    textEn: 'I was traveling by plane for 12 hours during Ramadan and felt very exhausted, so I broke my fast before sunset. Do I only make up the day or pay expiation?',
  },
  {
    labelAr: 'زكاة الذهب الملبوس للزينة',
    labelEn: 'Zakat on gold jewelry worn regularly',
    textAr: 'أملك ذهباً ألبسه في المناسبات والأفراح فقط ولا أدخره للتجارة. هل تجب فيه الزكاة كل عام؟',
    textEn: 'I own gold jewelry that I wear occasionally for family gatherings and weddings, not for trade. Do I have to pay Zakat on it every year?',
  },
  {
    labelAr: 'الجمع بين الصلوات للمسافر',
    labelEn: 'Combining prayers while traveling',
    textAr: 'أسافر لمدينة أخرى لمدة ثلاثة أيام في رحلة عمل. هل يجوز لي قصر الصلاة والجمع بين الظهر والعصر والمغرب والعشاء؟',
    textEn: 'I am traveling to another city for a three-day work trip. Am I permitted to shorten prayers and combine Dhuhr with Asr and Maghrib with Isha?',
  },
  {
    labelAr: 'المسح على الجوارب في الوضوء',
    labelEn: 'Wiping over socks during Wudu',
    textAr: 'توضأت في المنزل ولبست جوارب قطنية سميكة، فهل يجوز المسح عليها في العمل وكم مدة المسح للمقيم؟',
    textEn: 'I made Wudu at home and put on thick cotton socks. Can I wipe over them at work, and for how long is wiping valid for a resident?',
  },
  {
    labelAr: 'حكم الأكل أو الشرب ناسياً في رمضان',
    labelEn: 'Eating or drinking forgetfully while fasting',
    textAr: 'استيقظت في نهار رمضان وشربت كوب ماء ناسياً أنني صائم، ثم تذكرت فوراً. هل يبطل صيامي وهل عليّ قضاء هذا اليوم؟',
    textEn: 'I woke up during a Ramadan day and drank a glass of water forgetting that I was fasting, then remembered immediately. Is my fast still valid?',
  },
  {
    labelAr: 'إخراج زكاة المال نقداً أو سلعاً',
    labelEn: 'Paying Zakat in cash vs. goods',
    textAr: 'عندي مبلغ من المال حال عليه الحول وبلغ النصاب، فهل يجب إخراج الزكاة نقداً أم يجوز شراء طعام وملابس للفقراء بقيمتها؟',
    textEn: 'I have savings that reached the Nisab and remained for a full lunar year. Must Zakat be paid in cash, or can I buy food and clothes for the poor instead?',
  },
  {
    labelAr: 'قضاء الصلوات الفائتة بسبب النوم',
    labelEn: 'Making up prayers missed due to oversleeping',
    textAr: 'ضبطت المنبه لصلاة الفجر لكنني لم أستيقظ إلا بعد طلوع الشمس بساعة. كيف أقضي الصلاة ومتى أصليها؟',
    textEn: 'I set an alarm for Fajr but overslept and woke up an hour after sunrise. How and when should I make up the missed prayer?',
  },
  {
    labelAr: 'التصوير والاحتفاظ بالصور للذكرى',
    labelEn: 'Taking photos for memories',
    textAr: 'ألتقط صوراً عائلية بالهاتف للذكرى ولا أطبعها أو أعلقها على الجدران. ما حكم الاحتفاظ بهذه الصور الرقمية؟',
    textEn: 'I take family photos on my phone for memories without printing or hanging them on walls. What is the ruling on keeping digital photos?',
  },
  {
    labelAr: 'العمل في شركة تقدم خدمات بنكية',
    labelEn: 'Working in IT at a conventional bank',
    textAr: 'عُرض عليّ عمل كمبرمج في قسم تقنية المعلومات داخل بنك تقليدي يتعامل بالفوائد. هل راتبي من هذا العمل حلال؟',
    textEn: 'I was offered a job as a software developer in the IT department of a conventional interest-based bank. Is earning a salary from this role permissible?',
  },
  {
    labelAr: 'الشراء بالتقسيط بسعر أعلى من الكاش',
    labelEn: 'Buying in installments at a higher price',
    textAr: 'أريد شراء سيارة بالتقسيط من معرض، وسعرها بالتقسيط أعلى من سعرها نقداً، لكن الأقساط ثابتة ومعلومة. هل هذا جائز؟',
    textEn: 'I want to buy a car in installments where the total installment price is higher than the cash price, with fixed agreed payments. Is this permissible?',
  },
  {
    labelAr: 'حكم استخدام معجون الأسنان أثناء الصيام',
    labelEn: 'Using toothpaste while fasting',
    textAr: 'هل يجوز استخدام الفرشاة ومعجون الأسنان في نهار رمضان إذا حرصت على عدم ابتلاع شيء منه؟',
    textEn: 'Is it permissible to brush my teeth with toothpaste during the day in Ramadan if I am careful not to swallow any of it?',
  },
  {
    labelAr: 'تأخير الغسل من الجنابة إلى بعد الفجر',
    labelEn: 'Delaying Ghusl until after Fajr in Ramadan',
    textAr: 'أصبحت جنباً في رمضان ولم أستيقظ للاغتسال إلا بعد أذان الفجر. هل يصح صيامي في ذلك اليوم؟',
    textEn: 'I woke up in a state of major ritual impurity after the Fajr adhan in Ramadan before performing Ghusl. Is my fast valid for that day?',
  },
  {
    labelAr: 'حكم الصلاة بملابس فيها نجاسة يسيرة',
    labelEn: 'Praying with minor impurity on clothes',
    textAr: 'صليت العصر ثم اكتشفت بعد الصلاة وجود بقعة دم صغيرة على ثوبي لم أكن أعلم بها. هل يجب عليّ إعادة الصلاة؟',
    textEn: 'I prayed Asr and noticed afterward a small spot of blood on my shirt that I was unaware of. Do I have to repeat the prayer?',
  },
  {
    labelAr: 'الشك في عدد الركعات أثناء الصلاة',
    labelEn: 'Doubt about the number of rakahs in prayer',
    textAr: 'أثناء صلاة العشاء شككت هل صليت ثلاث ركعات أم أربعاً ولم يترجح عندي شيء. على ماذا أبني وهل أسجد للسهو؟',
    textEn: 'During Isha prayer, I doubted whether I had prayed three or four rakahs and could not be sure. Which number do I go with and do I do Sujud al-Sahw?',
  },
  {
    labelAr: 'إدراك الإمام في الركوع',
    labelEn: 'Catching the Imam while bowing in Ruku',
    textAr: 'دخلت المسجد والإمام راكع، فكبرت للإحرام وركعت معه قبل أن يرفع. هل تُحسب لي هذه الركعة؟',
    textEn: 'I entered the mosque while the Imam was in Ruku, said Takbirat al-Ihram, and bowed before he rose. Does that count as a full rakah?',
  },
  {
    labelAr: 'حكم صلة الرحم مع الأقارب المؤذين',
    labelEn: 'Maintaining family ties with hurtful relatives',
    textAr: 'لي أقارب يسببون لي أذى نفسياً ومشاكل متكررة كلما زرتهم. كيف أصل رحمي معهم دون أن أتعرض للأذى؟',
    textEn: 'Some of my relatives cause me constant emotional harm and conflict whenever I visit them. How can I uphold family ties while protecting myself?',
  },
  {
    labelAr: 'الاستماع للقرآن أثناء العمل أو القيادة',
    labelEn: 'Listening to Quran while working or driving',
    textAr: 'أشغّل تلاوة القرآن الكريم أثناء عملي على الحاسوب أو قيادة السيارة، فأحياناً أنشغل بالتركيز في العمل. هل عليّ إثم؟',
    textEn: 'I play Quran recitation while working on my computer or driving, and sometimes my attention shifts to my task. Is there any sin in this?',
  },
  {
    labelAr: 'زكاة الفطر نقداً أم طعاماً',
    labelEn: 'Paying Zakat al-Fitr in cash or food',
    textAr: 'هل يجوز إخراج زكاة الفطر نقوداً للفقراء في بلدنا لأنهم يحتاجون المال أكثر من الطعام، أم يجب إخراجها طعاماً؟',
    textEn: 'Is it permissible to give Zakat al-Fitr in cash to the poor in our country because they need money more, or must it be given as food?',
  },
  {
    labelAr: 'قضاء أيام رمضان قبل رمضان التالي',
    labelEn: 'Delaying Ramadan makeup fasts until next year',
    textAr: 'كان عليّ قضاء خمسة أيام من رمضان الماضي وتكاسلت حتى دخل رمضان الجديد. ما الواجب عليّ الآن؟',
    textEn: 'I owed five makeup fasts from last Ramadan and delayed them until the next Ramadan arrived. What am I required to do now?',
  },
  {
    labelAr: 'حكم الأضحية عن الميت',
    labelEn: 'Offering Udhiyah on behalf of a deceased person',
    textAr: 'توفي والدي رحمه الله، فهل يجوز أن أذبح أضحية مستقلة عنه في عيد الأضحى، وهل يصل ثوابها إليه؟',
    textEn: 'My father passed away. Is it permissible to offer a separate Udhiyah sacrifice on his behalf during Eid al-Adha, and does the reward reach him?',
  },
  {
    labelAr: 'حكم العقيقة إذا تأخر وقتها',
    labelEn: 'Delaying Aqiqah past the seventh day',
    textAr: 'رزقت بمولود ولم أستطع ذبح العقيقة في اليوم السابع بسبب ضيق الحال، فهل يجوز ذبحها بعد أشهر أو سنوات؟',
    textEn: 'I had a baby and could not afford the Aqiqah on the seventh day. Can I perform it months or years later when I am able?',
  },
  {
    labelAr: 'التطيب بالعطور التي تحتوي على كحول',
    labelEn: 'Using perfumes containing alcohol',
    textAr: 'معظم العطور المتوفرة في الأسواق تحتوي على نسبة من الكحول. هل هي نجسة وهل تجوز الصلاة بها؟',
    textEn: 'Most commercial perfumes contain alcohol. Are they considered impure, and is it valid to pray while wearing them?',
  },
  {
    labelAr: 'حكم قص الشعر والأظافر في العشر من ذي الحجة',
    labelEn: 'Cutting hair and nails in Dhul-Hijjah',
    textAr: 'نويت أن أضحي هذا العام، فهل يحرم عليّ قص شعري وأظافري من بداية شهر ذي الحجة، وماذا لو فعلت ناسياً؟',
    textEn: 'I intend to offer a sacrifice this year. Am I prohibited from cutting my hair and nails from the start of Dhul-Hijjah, and what if I forget?',
  },
  {
    labelAr: 'حكم قراءة القرآن للحائض',
    labelEn: 'Reading Quran during menstruation',
    textAr: 'أحفظ القرآن الكريم وأخشى أن أنسى حفظي أثناء فترة الحيض. هل يجوز لي القراءة من الهاتف أو عن ظهر قلب؟',
    textEn: 'I memorize the Quran and worry about forgetting during menstruation. Can I recite from memory or read from a phone app without touching the Mushaf?',
  },
  {
    labelAr: 'الصدقة الجارية عن الوالدين',
    labelEn: 'Ongoing charity (Sadaqah Jariyah) for parents',
    textAr: 'ما أفضل أنواع الصدقة الجارية التي يمكنني فعلها عن أمي المتوفاة بحيث ينتفع بها الناس ويصلها الأجر؟',
    textEn: 'What are the best forms of ongoing charity (Sadaqah Jariyah) I can establish on behalf of my late mother?',
  },
  {
    labelAr: 'حكم اليمين الغموس أو الحلف الكاذب',
    labelEn: 'Expiation for a false oath or broken vow',
    textAr: 'حلفت بالله على أمر ثم حنثت في يميني ولم ألتزم به. ما هي كفارة اليمين وكيف أخرجها؟',
    textEn: 'I swore an oath by Allah to do something and then broke it. What is the exact expiation (Kaffarah) and how should I fulfill it?',
  },
  {
    labelAr: 'حكم العملات الرقمية والتداول',
    labelEn: 'Ruling on cryptocurrency trading',
    textAr: 'أريد الاستثمار في العملات الرقمية مثل البيتكوين عبر منصات التداول الفوري دون رافعة مالية. ما الحكم الشرعي لذلك؟',
    textEn: 'I want to invest in cryptocurrencies like Bitcoin through spot trading without leverage or margin. What is the Islamic ruling on this?',
  },
  {
    labelAr: 'حكم الدروبشيبينغ والبيع قبل التملك',
    labelEn: 'Dropshipping and selling before possession',
    textAr: 'أعمل في التجارة الإلكترونية بنظام الدروبشيبينغ حيث أعرض منتجات ليست في حوزتي ثم أشتريها عند طلب العميل. هل هذا جائز؟',
    textEn: 'I run an e-commerce store using dropshipping where I list products I do not yet own and buy them only after a customer orders. Is this permissible?',
  },
  {
    labelAr: 'حكم التأمين الطبي والتأمين على السيارة',
    labelEn: 'Health and car insurance ruling',
    textAr: 'أعيش في بلد يلزمنا القانون بالتأمين على السيارة، كما أحتاج للتأمين الصحي لعائلتي. هل يجوز الاشتراك فيه؟',
    textEn: 'I live in a country where car insurance is legally mandatory and I also need health insurance for my family. Is it permissible to subscribe?',
  },
  {
    labelAr: 'حكم أخذ قرض بنكي لشراء بيت السكن',
    labelEn: 'Conventional mortgage for a first home',
    textAr: 'أعيش في بلد غربي والإيجار مرتفع جداً، فهل يجوز لي أخذ قرض عقاري بفائدة من البنك لشراء منزل أسكن فيه مع أسرتي؟',
    textEn: 'I live in a Western country where rent is very high. Is it permissible to take a conventional interest-bearing mortgage to buy a family home?',
  },
  {
    labelAr: 'حكم صلاة الوتر وكيفية أدائها',
    labelEn: 'How to pray Witr prayer',
    textAr: 'ما هي أقل عدد ركعات لصلاة الوتر، وهل يجوز أن أصليها بعد العشاء مباشرة إذا خشيت ألا أستيقظ قبل الفجر؟',
    textEn: 'What is the minimum number of rakahs for Witr prayer, and can I pray it right after Isha if I fear I will not wake up before Fajr?',
  },
  {
    labelAr: 'حكم صلاة التحية والإمام يخطب الجمعة',
    labelEn: 'Praying Tahiyyat al-Masjid during Friday Khutbah',
    textAr: 'دخلت المسجد يوم الجمعة والإمام قد بدأ في الخطبة بالفعل. هل أصلي ركعتين تحية المسجد أم أجلس مباشرة للاستماع؟',
    textEn: 'I entered the mosque on Friday while the Imam had already started the Khutbah. Should I pray two rakahs of Tahiyyat al-Masjid or sit down immediately?',
  },
  {
    labelAr: 'حكم التوبة من ذنب متكرر',
    labelEn: 'Repenting from a recurring sin',
    textAr: 'أتوب إلى الله من ذنب معين ثم أضعف وأعود إليه بعد فترة، وأشعر باليأس من قبول توبتي. ماذا أفعل؟',
    textEn: 'I sincerely repent from a sin, then fall back into it after some time, and now I feel hopeless about whether Allah accepts my repentance. What should I do?',
  },
  {
    labelAr: 'حكم الوصية للوارث',
    labelEn: 'Making a will for an existing heir',
    textAr: 'يريد والدي كتابة شقة باسم ابنه الأصغر قبل وفاته لأنه لم يتزوج بعد. هل يجوز ذلك شرعاً دون موافقة بقية الإخوة؟',
    textEn: 'My father wants to gift or will an apartment specifically to his youngest son because he is not married yet. Is this permissible without the other siblings’ consent?',
  },
  {
    labelAr: 'حكم التعامل بالبطاقات الائتمانية',
    labelEn: 'Using credit cards paid in full monthly',
    textAr: 'أستخدم بطاقة ائتمان بنكية للحصول على نقاط ومزايا، لكنني أسدد المبلغ كاملاً قبل موعد الاستحقاق ولا أدفع أي فوائد. هل يجوز؟',
    textEn: 'I use a credit card for points and convenience, always paying the full balance before the due date so zero interest is charged. Is this permissible?',
  },
  {
    labelAr: 'حكم الغيبة إذا كانت لطلب النصيحة',
    labelEn: 'Speaking about someone when seeking advice',
    textAr: 'تقدم شاب لخطبة أختي وسألني أحد الأقارب عن أخلاقه وأنا أعلم عنه عيوباً خطيرة. هل يُعد ذكري لها من الغيبة المحرمة؟',
    textEn: 'A man proposed to my sister and someone asked me about his character while I know of serious flaws. Is mentioning them considered forbidden backbiting?',
  },
  {
    labelAr: 'حكم لبس الحرير والذهب للرجال',
    labelEn: 'Gold and silk for men (watches/rings)',
    textAr: 'هل يجوز للرجل لبس ساعة يد مطلية بالذهب أو خاتم من الذهب الأبيض؟',
    textEn: 'Is it permissible for a man to wear a gold-plated wristwatch or a white gold wedding ring?',
  },
  {
    labelAr: 'حكم إزالة شعر الحواجب للنساء',
    labelEn: 'Shaping or plucking eyebrows for women',
    textAr: 'ما حكم تنظيف الشعر الزائد حول الحواجب أو بينهما للمرأة المتزوجة؟',
    textEn: 'What is the ruling on a woman removing stray hairs around or between the eyebrows?',
  },
  {
    labelAr: 'حكم الأكل في مطاعم غير المسلمين',
    labelEn: 'Eating meat at non-Muslim restaurants',
    textAr: 'أعيش في بلد غير مسلم، فهل يجوز الأكل في المطاعم العادية التي لا تضع شعار حلال إذا طلبت أسماكاً أو وجبات نباتية فقط؟',
    textEn: 'I live in a non-Muslim country. Can I eat at regular restaurants that are not Halal-certified if I only order seafood or vegetarian dishes?',
  },
  {
    labelAr: 'حكم تربية الكلاب داخل المنزل',
    labelEn: 'Keeping a dog inside the house',
    textAr: 'أريد تربية كلب أليف داخل البيت للصحبة أو الحراسة. ما الحكم الشرعي وهل ينقص ذلك من الأجر؟',
    textEn: 'I want to keep a dog inside my house as a pet or for guarding. What is the Islamic ruling on this?',
  },
  {
    labelAr: 'حكم صيام الست من شوال قبل القضاء',
    labelEn: 'Fasting six days of Shawwal before makeup fasts',
    textAr: 'عليّ أيام قضاء من رمضان، فهل يجوز لي صيام الست من شوال أولاً أم يجب إتمام القضاء قبلها لتحصيل الأجر؟',
    textEn: 'I still owe makeup fasts from Ramadan. Can I fast the six days of Shawwal first, or must I complete my missed Ramadan days before Shawwal?',
  },
  {
    labelAr: 'حكم العمرة عن الوالد المريض أو العاجز',
    labelEn: 'Performing Umrah for an elderly or ill parent',
    textAr: 'والدي كبير في السن ومريض لا يستطيع السفر لأداء العمرة. هل يجوز لي أن أعتمر عنه بنفسي بعد أن أعتمر عن نفسي؟',
    textEn: 'My elderly father is too ill to travel for Umrah. Can I perform Umrah on his behalf after having performed Umrah for myself?',
  },
  {
    labelAr: 'حكم الجمع في الصلاة بسبب المطر أو المرض',
    labelEn: 'Combining prayers due to heavy rain or illness',
    textAr: 'أعاني من مرض يشق معه الوضوء والصلاة لكل وقت على حدة. هل يجوز لي الجمع بين الظهر والعصر في وقت أحدهما؟',
    textEn: 'I have an illness that makes performing Wudu and praying each prayer at its separate time very difficult. May I combine Dhuhr and Asr?',
  },
  {
    labelAr: 'حكم قطرة العين والأذن في الصيام',
    labelEn: 'Eye and ear drops while fasting',
    textAr: 'أستخدم قطرة للعين أو الأذن بانتظام بسبب حساسية، وأجد طعمها أحياناً في حلقي. هل تفطر الصائم؟',
    textEn: 'I use eye or ear drops regularly for allergies, and sometimes taste them in my throat. Do they break my fast?',
  },
  {
    labelAr: 'حكم بخاخ الربو للصائم',
    labelEn: 'Using an asthma inhaler while fasting',
    textAr: 'أصيب بضيق تنفس وأحتاج لاستخدام بخاخ الربو في نهار رمضان. هل يبطل الصيام باستخدام البخاخ؟',
    textEn: 'I have asthma and need to use my inhaler during the day in Ramadan. Does using an asthma inhaler break the fast?',
  },
  {
    labelAr: 'حكم الدعاء للميت في القبر بعد الدفن',
    labelEn: 'Making Dua at the grave after burial',
    textAr: 'ما هي السنن المشروعة عند زيارة القبور وهل يجوز الدعاء الجماعي أم يدعو كل شخص لنفسه؟',
    textEn: 'What is the Sunnah etiquette when visiting graves, and should people make Dua individually or in a group?',
  },
  {
    labelAr: 'حكم بر الوالدين غير المسلمين',
    labelEn: 'Treating non-Muslim parents with kindness',
    textAr: 'أسلمت حديثاً ووالداي غير مسلمين، كيف أبرهما وأتعامل معهما في الأعياد والمناسبات العائلية؟',
    textEn: 'I recently embraced Islam and my parents are not Muslim. How should I honor them and interact during their family gatherings and holidays?',
  },
  {
    labelAr: 'حكم قصر الصلاة لمن يدرس في بلد آخر',
    labelEn: 'Shortening prayers while studying abroad',
    textAr: 'أدرس في جامعة في بلد أجنبي لمدة أربع سنوات وأعود لبلدي في الإجازات. هل أُعتبر مسافراً أقصر الصلاة طوال مدة الدراسة؟',
    textEn: 'I am studying at a university abroad for four years and return home during holidays. Am I considered a traveler who shortens prayers during my studies?',
  },
  {
    labelAr: 'حكم التبرع بالدم أو الأعضاء',
    labelEn: 'Blood and organ donation ruling',
    textAr: 'ما حكم التبرع بالدم أثناء الصيام أو في غير رمضان، وما حكم التبرع بالأعضاء لإنقاذ حياة مريض؟',
    textEn: 'What is the ruling on donating blood during or outside Ramadan, and what is the ruling on organ donation to save a patient’s life?',
  },
];

export function pickRandomSuggestions(count = 3): FatwaSuggestion[] {
  const pool = [...POPULAR_FATWA_SUGGESTIONS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}
