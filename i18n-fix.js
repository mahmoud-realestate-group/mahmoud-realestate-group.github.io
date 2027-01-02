/* Complete EN/TR translation layer. Arabic source content is left unchanged and restored when Arabic is selected. */
(function () {
  'use strict';
  var ROWS = [
    ['خدماتنا','Our services','Hizmetlerimiz'],['تقييم الزبائن','Customer rating','Müşteri değerlendirmesi'],['ماذا يقول زبائننا على جوجل؟','What do our customers say on Google?','Müşterilerimiz Google\'da ne diyor?'],['بناءً على 3 تقييمات على جوجل','Based on 3 reviews on Google','Google üzerinde 3 değerlendirmeye göre'],['رأيك يهمنا، ويساعدنا على تطوير خدمتنا.','Your opinion matters to us and helps us improve our service.','Görüşünüz bizim için önemli ve hizmetimizi geliştirmemize yardımcı olur.'],['قيّم خدمتنا على جوجل','Rate our service on Google','Hizmetimizi Google üzerinde değerlendirin'],['اقرأ تقييمات الزبائن','Read customer reviews','Müşteri değerlendirmelerini okuyun'],
    
    ['أسئلة شائعة','Frequently asked questions','Sık sorulan sorular'],
    ['استشارة','Consultation','Danışmanlık'],
    ['عربي','Arabic','Arapça'],
    ['English','English','İngilizce'],
    ['Türkçe','Turkish','Türkçe'],
    ['اللغة / Language / Dil','Language','Dil'],
    ['اللغة','Language','Dil'],
    ['القائمة','Menu','Menü'],
    ['Skip','Skip to content','İçeriğe geç'],
    ['محمود للعقارات','Mahmoud Real Estate','Mahmoud Gayrimenkul'],
    ['شعار محمود للعقارات','Mahmoud Real Estate logo','Mahmoud Gayrimenkul logosu'],
    ['واتساب','WhatsApp','WhatsApp'],
    ['اتصال مباشر','Call now','Hemen ara'],

    ['نعمل بأربعة مجالات أساسية: البناء، وإعادة البناء والترميم، والإكساء، والبيع والشراء والتأجير. هي التفاصيل باختصار، وإذا طلبك مو مذكور اسألنا ونجيبك بصراحة.','We work in four main areas: construction, rebuilding and restoration, finishing, and buying, selling and renting. Here are the details in brief; if your request is not listed, ask us and we will answer honestly.','Dört temel alanda çalışıyoruz: inşaat, yeniden inşa ve restorasyon, ince işler ile alım, satım ve kiralama. Ayrıntılar kısaca burada; talebiniz listede yoksa bize sorun, dürüstçe cevaplayalım.'],
    ['التعهد والبناء','Contracting and construction','Müteahhitlik ve inşaat'],
    ['ننفّذ مباني سكنية وتجارية من الأساسات حتى التسليم، ونتابع العمل مرحلةً بعد مرحلة.','We build residential and commercial buildings from the foundations to handover, following the work stage by stage.','Konut ve ticari binaları temellerden teslime kadar inşa eder, işi aşama aşama takip ederiz.'],
    ['هياكل خرسانية','Concrete structures','Betonarme yapılar'],
    ['واجهات حجر طبيعي','Natural stone façades','Doğal taş cepheler'],
    ['تنفيذ على مراحل متفق عليها','Execution in agreed stages','Anlaşılan aşamalarla uygulama'],
    ['مبنى قيد التنفيذ','Building under construction','İnşaatı süren bina'],
    ['الإكساء والتشطيبات','Finishing and fit-out','İnce işler ve dekorasyon'],
    ['إكساء كامل أو جزئي للشقق والمحلات، حسب حالة العقار والميزانية المتاحة.','Full or partial finishing for apartments and shops, according to the property condition and available budget.','Gayrimenkulün durumuna ve mevcut bütçeye göre daire ve dükkânlar için tam veya kısmi ince işler.'],
    ['دهانات وأرضيات','Painting and flooring','Boya ve zemin kaplamaları'],
    ['مطابخ وحمامات','Kitchens and bathrooms','Mutfak ve banyolar'],
    ['تمديدات كهرباء ومياه','Electrical and plumbing installations','Elektrik ve su tesisatı'],
    ['شقة قيد الإكساء','Apartment being finished','İnce işleri yapılan daire'],
    ['بيع وشراء وتأجير','Buying, selling and renting','Alım, satım ve kiralama'],
    ['نساعدك في العثور على شقة أو محل أو مزرعة، أو تعرض عقارك للبيع أو التأجير.','We help you find an apartment, shop or farm, or offer your property for sale or rent.','Bir daire, dükkân veya çiftlik bulmanıza ya da gayrimenkulünüzü satışa veya kiraya çıkarmanıza yardımcı oluruz.'],
    ['شقق ومحلات تجارية','Apartments and commercial shops','Daireler ve ticari dükkânlar'],
    ['مزارع وأراضٍ','Farms and land','Çiftlikler ve arsalar'],
    ['متابعة حتى إتمام الاتفاق','Follow-up until the agreement is completed','Anlaşma tamamlanana kadar takip'],
    ['مبنى سكني','Residential building','Konut binası'],
    ['إعادة البناء والترميم','Rebuilding and restoration','Yeniden inşa ve restorasyon'],
    ['إذا تضرر مبناك، نبدأ بتقييم هادئ وواضح لحالته، ونرسم معك خطة عملية لإعادته آمناً وصالحاً للسكن أو العمل.','If your building is damaged, we start with a calm, clear assessment of its condition and draw up a practical plan with you to make it safe and fit for living or work again.','Binanız zarar gördüyse, durumunu sakin ve açık bir şekilde değerlendirerek başlar, onu yeniden güvenli ve yaşamaya ya da çalışmaya uygun hâle getirmek için sizinle pratik bir plan hazırlarız.'],
    ['تقييم السلامة الإنشائية','Structural safety assessment','Yapısal güvenlik değerlendirmesi'],
    ['تدعيم وإعادة بناء الأجزاء المتضررة','Strengthening and rebuilding damaged parts','Hasarlı kısımların güçlendirilmesi ve yeniden inşası'],
    ['ترميم وإكساء حتى التسليم','Restoration and finishing through to handover','Teslime kadar restorasyon ve ince işler'],
    ['دراسة فكرة مشروع','Project idea review','Proje fikri incelemesi'],
    ['هل لديك أرض وترغب بالبناء عليها؟ نراجع الفكرة معك قبل أي التزام.','Do you have land and want to build on it? We review the idea with you before any commitment.','Arsanız var ve üzerine inşa etmek mi istiyorsunuz? Herhangi bir taahhütten önce fikri sizinle inceleriz.'],
    ['مراجعة وضع الأرض','Review of the land status','Arsa durumunun incelenmesi'],
    ['تقدير أولي للتكلفة','Preliminary cost estimate','Ön maliyet tahmini'],
    ['خيارات الدفع على مراحل','Staged payment options','Aşamalı ödeme seçenekleri'],

    ['عقارات ومشاريع','Properties and projects','Gayrimenkuller ve projeler'],
    ['لا ننشر قوائم جاهزة بالأسعار، لأن المتاح يتغيّر بسرعة. أخبرنا بما تبحث عنه، وسنعلمك بما هو متاح فعلياً.','We do not publish ready-made price lists, because availability changes quickly. Tell us what you are looking for and we will let you know what is actually available.','Hazır fiyat listeleri yayımlamıyoruz, çünkü müsaitlik hızla değişiyor. Ne aradığınızı söyleyin, gerçekten mevcut olanı size bildirelim.'],
    ['شقق سكنية','Residential apartments','Konut daireleri'],
    ['للبيع أو التأجير، جاهزة للسكن أو قيد التنفيذ ضمن مشاريعنا.','For sale or rent, ready to live in or under construction within our projects.','Satılık veya kiralık, oturmaya hazır ya da projelerimiz kapsamında inşaatı sürüyor.'],
    ['محلات تجارية','Commercial shops','Ticari dükkânlar'],['كتيّب البناء السكني والتجاري','Residential and commercial building booklet','Konut ve ticari bina kitapçığı'],
    ['محلات على شوارع رئيسية وداخل الأحياء، للبيع أو التأجير.','Shops on main streets and inside neighbourhoods, for sale or rent.','Ana caddelerde ve mahalle içlerinde satılık veya kiralık dükkânlar.'],
    ['للشراء أو الاستثمار، مع مراجعة وضع الأرض قبل أي خطوة.','For purchase or investment, with a review of the land status before any step.','Satın alma veya yatırım için, herhangi bir adımdan önce arsa durumu incelenerek.'],
    ['اسأل عن المتاح','Ask about availability','Müsaitliği sorun'],
    ['مناطق نعمل فيها','Areas we work in','Çalıştığımız bölgeler'],
    ['داريا','Daraya','Daraya'],
    ['المعضمية','Muadamiyat al-Sham','Muadamiye'],
    ['صحنايا','Sahnaya','Sahnaya'],
    ['جديدة عرطوز','Jdeidet Artouz','Cedidet Artuz'],
['اسمك','Your name','Adınız'],
['مثال: أرغب في شقة بغرفتين في داريا، أو لديّ محل للإيجار','Example: I am looking for a two-room apartment in Daraya, or I have a shop to rent','Örnek: Daraya’da iki odalı bir daire arıyorum veya kiralık bir dükkânım var'],
    ['المزة','Mezzeh','Mezze'],
    ['كفرسوسة','Kafr Sousa','Kafr Suse'],
    ['جرمانا','Jaramana','Ceramana'],
    ['دمشق','Damascus','Şam'],
    ['ريف دمشق','Rif Dimashq','Şam Kırsalı'],
    ['يعفور','Yaafour','Yafur'],
    ['الأشرفية','Ashrafieh','Eşrefiye'],
    ['قدسيا','Qudsaya','Kudsaya'],
    ['الهامة','Al-Hameh','Hame'],
    ['دوما','Douma','Duma'],
    ['حرستا','Harasta','Harasta'],
    ['باقي المحافظات حسب الطلب','Other governorates on request','Talebe göre diğer iller'],
    ['منطقة أخرى','Another area','Başka bölge'],
    ['نعمل من داريا، على الكورنيش القديم، ونتابع عملنا في دمشق وريفها. وإن كان عقارك في منطقة أخرى، فاسألنا — فقد نستطيع المساعدة أو دلّك على الطريق الصحيح.','We work from Daraya, on the old corniche, and follow our work in Damascus and its countryside. If your property is in another area, ask us — we may be able to help or point you in the right direction.','Daraya\'da, eski kordon boyundan çalışıyor, Şam ve kırsalındaki işlerimizi takip ediyoruz. Gayrimenkulünüz başka bir bölgedeyse bize sorun — yardımcı olabilir ya da sizi doğru yöne yönlendirebiliriz.'],
    ['بناء سكني وتجاري في داريا قيد التنفيذ','Residential and commercial building under construction in Daraya','Daraya\'da inşaatı süren konut ve ticari bina'],
    ['مخطط بناء سكني وتجاري في داريا','Plan of the residential and commercial building in Daraya','Daraya\'daki konut ve ticari binanın planı'],
    ['صورة البناء السكني والتجاري','Photo of the residential and commercial building','Konut ve ticari bina fotoğrafı'],
    ['مخطط البناء السكني والتجاري','Residential and commercial building plan','Konut ve ticari bina planı'],

    ['لماذا تختارنا؟','Why choose us?','Neden bizi seçmelisiniz?'],
    ['لا وعود مبالغًا فيها؛ هذه طريقتنا في العمل ببساطة.','No exaggerated promises; this is simply how we work.','Abartılı vaatler yok; çalışma şeklimiz kısaca budur.'],
    ['معرفة بالسوق المحلي','Knowledge of the local market','Yerel pazar bilgisi'],
    ['نعمل في داريا ودمشق وريفها منذ زمن طويل، ونعرف المناطق وأسعارها وطبيعة العمل فيها.','We have worked in Daraya, Damascus and its countryside for a long time, and we know the areas, their prices and the nature of work there.','Daraya, Şam ve kırsalında uzun süredir çalışıyoruz; bölgeleri, fiyatlarını ve oradaki işin niteliğini biliyoruz.'],
    ['كل شيء في مكان واحد','Everything in one place','Her şey tek yerde'],
    ['بناء وإعادة بناء وترميم وإكساء وبيع وشراء وتأجير. لا تحتاج إلى البحث عن جهة أخرى لكل خطوة.','Construction, rebuilding, restoration, finishing, buying, selling and renting. You do not need to look for a different party for every step.','İnşaat, yeniden inşa, restorasyon, ince işler, alım, satım ve kiralama. Her adım için başka bir taraf aramanıza gerek yok.'],
    ['تواصل مباشر','Direct communication','Doğrudan iletişim'],
    ['تتحدث معنا مباشرة بالهاتف أو واتساب، وتحصل على جواب واضح دون وسطاء.','You speak with us directly by phone or WhatsApp and get a clear answer without intermediaries.','Telefon veya WhatsApp ile doğrudan bizimle konuşur, aracısız net bir cevap alırsınız.'],

    ['أخبرنا بما تحتاجه','Tell us what you need','Neye ihtiyacınız olduğunu söyleyin'],
    ['املأ بعض المعلومات، وسنعود إليك بجواب واضح. الاستشارة مجانية وبدون أي التزام.','Fill in a few details and we will get back to you with a clear answer. The consultation is free and without any obligation.','Birkaç bilgi doldurun, size net bir cevapla dönelim. Danışmanlık ücretsizdir ve herhangi bir taahhüt gerektirmez.'],
    ['الاسم (اختياري)','Name (optional)','Ad (isteğe bağlı)'],
    ['رقم الهاتف أو واتساب','Phone or WhatsApp number','Telefon veya WhatsApp numarası'],
    ['ما الذي تحتاجه؟','What do you need?','Neye ihtiyacınız var?'],
    ['شراء شقة أو محل','Buying an apartment or shop','Daire veya dükkân satın alma'],
    ['بيع عقار','Selling a property','Gayrimenkul satma'],
    ['تأجير','Renting','Kiralama'],
    ['إكساء أو تشطيبات','Finishing or fit-out','İnce işler veya dekorasyon'],
    ['بناء أو تعهد','Construction or contracting','İnşaat veya müteahhitlik'],
    ['إعادة بناء أو ترميم مبنى متضرر','Rebuilding or restoring a damaged building','Hasarlı bir binayı yeniden inşa etme veya restore etme'],
    ['لديّ أرض وأرغب بالبناء عليها','I have land and want to build on it','Arsam var ve üzerine inşa etmek istiyorum'],
    ['استشارة عامة','General consultation','Genel danışmanlık'],
    ['المنطقة','Area','Bölge'],
    ['نوع العقار','Property type','Gayrimenkul türü'],
    ['شقة','Apartment','Daire'],
    ['محل تجاري','Commercial shop','Ticari dükkân'],
    ['مزرعة','Farm','Çiftlik'],
    ['أرض','Land','Arsa'],
    ['مبنى كامل','Entire building','Tüm bina'],
    ['غير ذلك','Other','Diğer'],
    ['تفاصيل إضافية','Additional details','Ek ayrıntılar'],
    ['إرسال واتساب','Send via WhatsApp','WhatsApp ile gönder'],
    ['إرسال بالإيميل','Send by email','E-posta ile gönder'],
    ['لا تُحفظ بيانات الاستمارة لدينا؛ فهي تُعدّ الرسالة وتفتح واتساب أو البريد لديك، وأنت من يقرر إرسالها.','Your form details are not stored with us; the form prepares the message and opens WhatsApp or your email, and you decide whether to send it.','Form bilgileriniz bizde saklanmaz; form mesajı hazırlar ve WhatsApp\'ı veya e-postanızı açar, gönderip göndermemeye siz karar verirsiniz.'],

    ['الأسئلة الشائعة','Frequently asked questions','Sık sorulan sorular'],
    ['هذه أكثر الأسئلة التي تصلنا. وإن لم تجد سؤالك هنا، فاسألنا مباشرة.','These are the questions we receive most often. If you do not find your question here, ask us directly.','Bunlar bize en sık gelen sorulardır. Sorunuzu burada bulamazsanız doğrudan bize sorun.'],
    ['لديّ أرض، هل يمكنني البناء عليها معكم؟','I have land; can I build on it with you?','Arsam var, sizinle üzerine inşa edebilir miyim?'],
    ['نراجع وضع الأرض والفكرة معك أولاً، ونعلمك بصراحة إن كان المشروع مناسبًا وكيف يمكن تنفيذه على مراحل.','We first review the land status and the idea with you, and tell you honestly whether the project is suitable and how it can be carried out in stages.','Önce arsa durumunu ve fikri sizinle inceler, projenin uygun olup olmadığını ve aşamalar hâlinde nasıl uygulanabileceğini dürüstçe söyleriz.'],
    ['ما الخدمات التي تقدمونها؟','What services do you offer?','Hangi hizmetleri sunuyorsunuz?'],
    ['بناء وتعهد، إكساء وتشطيبات، وبيع وشراء وتأجير شقق ومحلات ومزارع وأراضٍ. وإذا طلبك خارج هالمجالات، منقلك بصراحة ومنساعدك باللي منقدر عليه.','Construction and contracting, finishing and fit-out, and buying, selling and renting apartments, shops, farms and land. If your request is outside these areas, we will tell you honestly and help with what we can.','İnşaat ve müteahhitlik, ince işler ve dekorasyon ile daire, dükkân, çiftlik ve arsa alım, satım ve kiralama. Talebiniz bu alanların dışındaysa dürüstçe söyler ve yapabildiğimiz kadar yardımcı oluruz.'],
    ['هل لديكم مزارع؟ وهل تؤجّرون؟','Do you have farms? And do you rent properties out?','Çiftlikleriniz var mı? Ve kiralama yapıyor musunuz?'],
    ['نعم، نساعد بشراء وبيع وتأجير المزارع والأراضي متل الشقق والمحلات. قلّنا المنطقة والمساحة التقريبية، ومنقلك شو المتاح فعلياً.','Yes, we help with buying, selling and renting farms and land, just like apartments and shops. Tell us the area and approximate size, and we will tell you what is actually available.','Evet, daire ve dükkânlarda olduğu gibi çiftlik ve arsaların alım, satım ve kiralanmasına yardımcı oluruz. Bölgeyi ve yaklaşık alanı söyleyin, gerçekten mevcut olanı size bildirelim.'],
    ['هل يمكنني الحجز قبل اكتمال البناء والدفع على دفعات؟','Can I reserve before construction is complete and pay in instalments?','İnşaat tamamlanmadan rezervasyon yapıp taksitlerle ödeyebilir miyim?'],
    ['ببعض المشاريع نعم، الحجز ممكن قبل اكتمال التنفيذ، والدفع على مراحل مرتبطة بتقدّم العمل. التفاصيل كلها بتكون مكتوبة ومتفق عليها قبل أي التزام.','In some projects, yes: reservation is possible before execution is complete, with payment in stages linked to the progress of the work. All details are written down and agreed before any commitment.','Bazı projelerde evet: uygulama tamamlanmadan rezervasyon mümkündür ve ödeme, işin ilerlemesine bağlı aşamalarla yapılır. Tüm ayrıntılar herhangi bir taahhütten önce yazılı olarak kararlaştırılır.'],
    ['الاستشارة مجانية؟','Is the consultation free?','Danışmanlık ücretsiz mi?'],
    ['نعم، الاستشارة مجانية ودون أي ضغط. اسأل عن أي أمر قبل اتخاذ القرار، وإن لم يناسبك العرض فلا التزام عليك.','Yes, the consultation is free and without any pressure. Ask about anything before making a decision; if the offer does not suit you, you are under no obligation.','Evet, danışmanlık ücretsizdir ve hiçbir baskı yoktur. Karar vermeden önce her şeyi sorun; teklif size uymazsa hiçbir yükümlülüğünüz olmaz.'],
    ['في أي مناطق تعملون؟','Which areas do you work in?','Hangi bölgelerde çalışıyorsunuz?'],
    ['أساساً داريا ودمشق وريف دمشق، ومناطق متل المعضمية وصحنايا وجديدة عرطوز والمزة وكفرسوسة وجرمانا. ومناطق تانية حسب الطلب، اسألنا ومنجاوبك.','Mainly Daraya, Damascus and Rif Dimashq, and areas such as Muadamiyat al-Sham, Sahnaya, Jdeidet Artouz, Mezzeh, Kafr Sousa and Jaramana. Other areas are possible on request; ask us and we will answer.','Esas olarak Daraya, Şam ve Şam Kırsalı ile Muadamiye, Sahnaya, Cedidet Artuz, Mezze, Kafr Suse ve Ceramana gibi bölgeler. Talebe göre başka bölgeler de mümkündür; bize sorun, cevaplayalım.'],
    ['كيف أتواصل معكم بسرعة؟','How can I contact you quickly?','Sizinle hızlıca nasıl iletişime geçebilirim?'],
    ['اتصال أو واتساب على','Call or WhatsApp on','Şu numaradan arayın veya WhatsApp kullanın:'],
    ['، أو عبّي الاستمارة فوق ومنجهّزلك الرسالة جاهزة للإرسال.',', or fill in the form above and we will prepare the message ready to send.',', ya da yukarıdaki formu doldurun, mesajı göndermeye hazır hâle getirelim.'],

    ['ملاحظات قبل اتخاذ القرار','Notes before making a decision','Karar vermeden önce notlar'],
    ['بعض النقاط التي نطلع عليها عملاءنا عادةً قبل الشراء أو البناء.','Some points we usually share with our clients before buying or building.','Satın alma veya inşaattan önce müşterilerimizle genellikle paylaştığımız bazı noktalar.'],
    ['قبل شراء شقة على المخطط','Before buying an off-plan apartment','Plan üzerinden daire satın almadan önce'],
    ['اسأل عن مرحلة التنفيذ الحالية، وموعد التسليم المتوقع، وما يشمله الإكساء بالضبط. واحرص على توثيق كل مرحلة دفع كتابياً قبل ما تدفع.','Ask about the current stage of execution, the expected handover date and exactly what the finishing includes. Make sure every payment stage is documented in writing before you pay.','Mevcut uygulama aşamasını, beklenen teslim tarihini ve ince işlerin tam olarak neleri kapsadığını sorun. Ödeme yapmadan önce her ödeme aşamasının yazılı olarak belgelendiğinden emin olun.'],
    ['إكساء جزئي أم كامل؟','Partial or full finishing?','Kısmi mi tam ince iş mi?'],
    ['إذا الشقة على العظم، الإكساء الكامل دفعةً واحدة أكثر توفيرًا عادةً من العمل المتقطع. أما إذا كنت مقيم فيها، فالإكساء الجزئي على مراحل أريح. منراجع حالتك ومنقلك الأنسب.','If the apartment is a bare shell, full finishing in one go is usually more economical than intermittent work. If you are living in it, partial finishing in stages is more comfortable. We review your situation and tell you what suits you best.','Daire kaba inşaat hâlindeyse, ince işlerin tek seferde tamamlanması genellikle aralıklı çalışmadan daha ekonomiktir. İçinde oturuyorsanız, aşamalı kısmi ince iş daha rahattır. Durumunuzu inceler ve size en uygun olanı söyleriz.'],
    ['هل لديك أرض وتتردد في البناء عليها؟','Do you have land and hesitate to build on it?','Arsanız var ve üzerine inşa etmekte tereddüt mü ediyorsunuz?'],
    ['ابدأ بمراجعة وضع الأرض وإمكانية البناء عليها، وبعدها تقدير أولي للتكلفة. بهذا الشكل بتقرر على أساس أرقام واضحة، مو تخمين.','Start by reviewing the land status and whether building on it is possible, then a preliminary cost estimate. That way you decide on the basis of clear figures, not guesswork.','Arsa durumunu ve üzerine inşa imkânını inceleyerek başlayın, ardından ön maliyet tahmini yapın. Böylece tahminle değil, net rakamlara dayanarak karar verirsiniz.']
  ];
  ROWS.push( ['إذا تضرر مبناك، نبدأ بتقييم هادئ وواضح لحالته، ونرسم معك خطة عملية لإعادته آمناً وصالحاً للسكن أو العمل، مرحلة بعد مرحلة وبدون استعجال.','If your building is damaged, we start with a calm, clear assessment of its condition and draw up a practical plan with you to make it safe and fit for living or work again, stage by stage and without rushing.','Binanız zarar gördüyse, durumunu sakin ve açık bir şekilde değerlendirerek başlar, onu yeniden güvenli ve yaşamaya ya da çalışmaya uygun hâle getirmek için sizinle aşama aşama ve acele etmeden pratik bir plan hazırlarız.'], ['لا ننشر قوائم جاهزة بالأسعار، لأن المتاح يتغيّر بسرعة. أخبرنا بما تبحث عنه، وسنعلمك بما هو متاح فعليًا عندها.','We do not publish ready-made price lists, because availability changes quickly. Tell us what you are looking for and we will let you know what is actually available at the time.','Hazır fiyat listeleri yayımlamıyoruz, çünkü müsaitlik hızla değişiyor. Ne aradığınızı söyleyin, o sırada gerçekten mevcut olanı size bildirelim.'], ['نعمل من داريا، على الكورنيش القديم، ونتابع عملنا في دمشق وريفها. وإن كان عقارك في منطقة أخرى، فاسألنا وسنعلمك إذا نستطيع نتابعو.','We work from Daraya, on the old corniche, and follow our work in Damascus and its countryside. If your property is in another area, ask us and we will let you know whether we can follow it up.','Daraya\'da, eski kordon boyundan çalışıyor, Şam ve kırsalındaki işlerimizi takip ediyoruz. Gayrimenkulünüz başka bir bölgedeyse bize sorun, takip edip edemeyeceğimizi size bildirelim.'], ['نراجع وضع الأرض والفكرة معك أولاً، ونعلمك بصراحة إن كان المشروع مناسبًا وكيف يمكن تنفيذه على مراحل. لا حاجة للالتزام بأي شيء قبل اتضاح الصورة.','We first review the land status and the idea with you, and tell you honestly whether the project is suitable and how it can be carried out in stages. There is no need to commit to anything before the picture is clear.','Önce arsa durumunu ve fikri sizinle inceler, projenin uygun olup olmadığını ve aşamalar hâlinde nasıl uygulanabileceğini dürüstçe söyleriz. Tablo netleşmeden herhangi bir şeye taahhütte bulunmanıza gerek yok.'], ['بناء وتعهد، إكساء وتشطيبات، وبيع وشراء وتأجير شقق ومحلات ومزارع وأراضٍ. وإذا طلبك خارج هالمجالات، منقلك من الأول.','Construction and contracting, finishing and fit-out, and buying, selling and renting apartments, shops, farms and land. If your request is outside these areas, we will tell you from the start.','İnşaat ve müteahhitlik, ince işler ve dekorasyon ile daire, dükkân, çiftlik ve arsa alım, satım ve kiralama. Talebiniz bu alanların dışındaysa size en baştan söyleriz.'], ['نعم، نساعد بشراء وبيع وتأجير المزارع والأراضي متل الشقق والمحلات. قلّنا المنطقة والمساحة التقريبية، ومنخبرك بالمتاح فعلياً.','Yes, we help with buying, selling and renting farms and land, just like apartments and shops. Tell us the area and approximate size, and we will tell you what is actually available.','Evet, daire ve dükkânlarda olduğu gibi çiftlik ve arsaların alım, satım ve kiralanmasına yardımcı oluruz. Bölgeyi ve yaklaşık alanı söyleyin, gerçekten mevcut olanı size bildirelim.'], ['ببعض المشاريع نعم، الحجز ممكن قبل اكتمال التنفيذ، والدفع على مراحل مرتبطة بتقدّم العمل. التفاصيل كلها بتتثبت باتفاق مكتوب قبل أي دفعة.','In some projects, yes: reservation is possible before execution is complete, with payment in stages linked to the progress of the work. All details are set down in a written agreement before any payment.','Bazı projelerde evet: uygulama tamamlanmadan rezervasyon mümkündür ve ödeme, işin ilerlemesine bağlı aşamalarla yapılır. Tüm ayrıntılar herhangi bir ödemeden önce yazılı anlaşmayla belirlenir.'], ['أساساً داريا ودمشق وريف دمشق، ومناطق متل المعضمية وصحنايا وجديدة عرطوز والمزة وكفرسوسة وجرمانا. ومناطق أخرى حسب الطلب.','Mainly Daraya, Damascus and Rif Dimashq, and areas such as Muadamiyat al-Sham, Sahnaya, Jdeidet Artouz, Mezzeh, Kafr Sousa and Jaramana. Other areas are possible on request.','Esas olarak Daraya, Şam ve Şam Kırsalı ile Muadamiye, Sahnaya, Cedidet Artuz, Mezze, Kafr Suse ve Ceramana gibi bölgeler. Talebe göre başka bölgeler de mümkündür.'], ['اسأل عن مرحلة التنفيذ الحالية، وموعد التسليم المتوقع، وما يشمله الإكساء بالضبط. واحرص على توثيق كل ما يُتفق عليه كتابةً، ولا سيما مراحل الدفع ومواعيدها.','Ask about the current stage of execution, the expected handover date and exactly what the finishing includes. Make sure everything agreed is documented in writing, especially the payment stages and their dates.','Mevcut uygulama aşamasını, beklenen teslim tarihini ve ince işlerin tam olarak neleri kapsadığını sorun. Özellikle ödeme aşamaları ve tarihleri olmak üzere anlaşılan her şeyin yazılı olarak belgelendiğinden emin olun.'], ['إذا الشقة على العظم، الإكساء الكامل دفعةً واحدة أكثر توفيرًا عادةً من العمل المتقطع. أما إذا كنت مقيمًا فيها وترغب بالتجديد، فالعمل الجزئي غرفةً بعد غرفة أكثر راحة لك.','If the apartment is a bare shell, full finishing in one go is usually more economical than intermittent work. If you are living in it and want to renovate, partial work room by room is more comfortable for you.','Daire kaba inşaat hâlindeyse, ince işlerin tek seferde tamamlanması genellikle aralıklı çalışmadan daha ekonomiktir. İçinde oturuyor ve yenilemek istiyorsanız, oda oda kısmi çalışma sizin için daha rahattır.'] ); var bySource = {}, reverse = {};
  ROWS.forEach(function (r) { bySource[r[0]] = r; });
  ROWS.forEach(function (r) {
    [r[1], r[2]].forEach(function (v) {
      if (reverse[v] && reverse[v] !== r[0]) reverse[v] = null;
      else reverse[v] = r[0];
    });
  });
  var sorted = ROWS.slice().sort(function (a, b) { return b[0].length - a[0].length; });
  function lang() {
    var l = (document.documentElement.lang || 'ar').slice(0, 2).toLowerCase();
    return (l === 'en' || l === 'tr') ? l : 'ar';
  }
  function translate(original, target) {
    var trimmed = original.trim();
    var source = bySource[trimmed] ? trimmed : reverse[trimmed];
    if (target === 'ar') return source ? original.replace(trimmed, source) : original;
    var idx = target === 'en' ? 1 : 2;
    if (source && bySource[source]) return original.replace(trimmed, bySource[source][idx]);
    var out = original;
    sorted.forEach(function (r) {
      if (out.indexOf(r[0]) !== -1) out = out.split(r[0]).join(r[idx]);
    });
    return out;
  }
  var originalText = new WeakMap(), originalAttrs = new WeakMap();
  function apply() {
    var target = lang();
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentElement;
        if (!p || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (p.closest('script,style,noscript,textarea,[contenteditable="true"]')) return NodeFilter.FILTER_REJECT;
        if (p.closest('[data-i],[data-i18n]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      var next = translate(originalText.get(node), target);
      if (node.nodeValue !== next) node.nodeValue = next;
    });
    document.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(function (el) {
      var store = originalAttrs.get(el) || {};
      ['placeholder','aria-label','title','alt'].forEach(function (attr) {
        if (!el.hasAttribute(attr)) return;
        if (!(attr in store)) store[attr] = el.getAttribute(attr);
        var next = translate(store[attr], target);
        if (el.getAttribute(attr) !== next) el.setAttribute(attr, next);
      });
      originalAttrs.set(el, store);
    });
    document.querySelectorAll('a[href*="text="],a[href^="mailto:"]').forEach(function (a) {
      var store = originalAttrs.get(a) || {};
      if (!('href' in store)) store.href = a.getAttribute('href');
      originalAttrs.set(a, store);
      if (target === 'ar') { a.setAttribute('href', store.href); return; }
      try {
        var url = new URL(store.href, location.href);
        ['text','subject','body'].forEach(function (key) {
          var value = url.searchParams.get(key);
          if (!value) return;
          var next = translate(value, target);
          if (/[\u0600-\u06FF]/.test(next)) {
            next = target === 'en'
              ? 'Hello Mahmoud Real Estate, I would like to ask about your services.'
              : 'Merhaba Mahmoud Gayrimenkul, hizmetleriniz hakkında bilgi almak istiyorum.';
          }
          url.searchParams.set(key, next);
        });
        a.setAttribute('href', url.toString());
      } catch (e) {}
    });
  }
  var style = document.createElement('style');
  style.textContent = 'html,body{overflow-x:hidden}img{max-width:100%}a,button{overflow-wrap:anywhere;white-space:normal}input,select,textarea{max-width:100%}';
  document.head.appendChild(style);

  function field(id) { var el = document.getElementById(id); return el ? (el.value || '').trim() : ''; }
  function selectedText(id) {
    var el = document.getElementById(id);
    if (!el) return '';
    return el.options && el.selectedIndex >= 0 ? el.options[el.selectedIndex].text.trim() : (el.value || '').trim();
  }
  var MSG = {
    en: {phone:'Please enter your phone or WhatsApp number.', consult:'Consultation request — Mahmoud Real Estate', request:'Property request — Mahmoud Real Estate', name:'Name', tel:'Phone', need:'I need', area:'Area', type:'Property type', details:'Additional details', goal:'I want', rooms:'Rooms', size:'Approximate area', alert:'Alert me when available', yes:'Yes', no:'No'},
    tr: {phone:'Lütfen telefon veya WhatsApp numaranızı girin.', consult:'Danışmanlık talebi — Mahmoud Gayrimenkul', request:'Gayrimenkul talebi — Mahmoud Gayrimenkul', name:'Ad', tel:'Telefon', need:'İhtiyacım', area:'Bölge', type:'Gayrimenkul türü', details:'Ek ayrıntılar', goal:'İstiyorum', rooms:'Oda sayısı', size:'Yaklaşık alan', alert:'Müsait olunca haber verin', yes:'Evet', no:'Hayır'}
  };
  document.addEventListener('click', function (event) {
    var button = event.target.closest ? event.target.closest('button') : null;
    if (!button) return;
    var target = lang();
    var label = button.textContent.trim();
    var isBooklet = /booklet|brochure|kitapçığ/i.test(label);
    if (isBooklet && target !== 'ar') {
      event.preventDefault(); event.stopPropagation();
      var en = target === 'en';
      var html = '<!doctype html><html lang="' + target + '"><head><meta charset="utf-8"><title>' +
        (en ? 'Residential and Commercial Building Booklet — Mahmoud Real Estate' : 'Konut ve Ticari Bina Kitapçığı — Mahmoud Gayrimenkul') +
        '</title><style>body{font-family:Arial,sans-serif;margin:0;background:#f7f3ea;color:#0b2239}main{max-width:760px;margin:40px auto;background:#fff;padding:40px;border-top:8px solid #c9a24b}h1{color:#0b2239}h2{color:#9a7b2d}</style></head><body><main><h1>' +
        (en ? 'Mahmoud Real Estate' : 'Mahmoud Gayrimenkul') + '</h1><h2>' +
        (en ? 'Residential and commercial building in Daraya' : 'Daraya\'da konut ve ticari bina') + '</h2><p>' +
        (en ? 'A residential and commercial building under construction near the Daraya civil registry. Building area 600 m² over 4 floors, with 6 residential apartments on each floor, a 600 m² basement and commercial shops, natural stone façades, a water well and a lift. Reservation is open, with payment in stages under a written agreement linked to construction progress.'
            : 'Daraya nüfus müdürlüğü yakınında inşaatı süren konut ve ticari bina. Bina alanı 600 m²; 4 katlıdır ve her katta 6 konut dairesi vardır; 600 m² bodrum ve ticari dükkânlar bulunur; doğal taş cepheler, su kuyusu ve asansör vardır. Rezervasyon açık, ödeme inşaat ilerlemesine bağlı yazılı anlaşmayla aşamalar hâlinde yapılır.') +
        '</p><h2>' + (en ? 'Our services' : 'Hizmetlerimiz') + '</h2><p>' +
        (en ? 'Contracting and construction, rebuilding and restoration, finishing, and buying, selling and renting.'
            : 'Müteahhitlik ve inşaat, yeniden inşa ve restorasyon, ince işler ile alım, satım ve kiralama.') +
        '</p><h2>' + (en ? 'Contact' : 'İletişim') + '</h2><p>+963 991 564 980<br>mahmoud.realestate.group@gmail.com<br>' +
        (en ? 'Daraya — old corniche, Rif Dimashq, Syria' : 'Daraya — eski kordon, Şam Kırsalı, Suriye') +
        '</p></main></body></html>';
      var blob = new Blob([html], {type:'text/html;charset=utf-8'});
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = en ? 'mahmoud-real-estate-daraya-booklet.html' : 'mahmoud-gayrimenkul-daraya-kitapcigi.html';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      return;
    }
    var isConsult = button.id === 'cwa' || button.id === 'cmail';
    var isRequest = /sendRequest/.test(button.getAttribute('onclick') || '') ||
      /Talebi WhatsApp|E-posta ile gönder|Send the request|Send by email/i.test(label) && !!document.getElementById('rq-phone');
    if (!isConsult && !isRequest) return;
    var phoneId = isConsult ? 'cphone' : 'rq-phone';
    var phone = field(phoneId);
    if (!phone) {
      event.preventDefault(); event.stopPropagation();
      alert(target === 'ar' ? 'يرجى إدخال رقم الهاتف أو واتساب' : MSG[target].phone);
      var phoneEl = document.getElementById(phoneId);
      if (phoneEl) phoneEl.focus();
      return;
    }
    if (target === 'ar') return;
    event.preventDefault(); event.stopPropagation();
    var m = MSG[target], lines;
    if (isConsult) {
      lines = [m.consult, m.name + ': ' + field('cname'), m.tel + ': ' + phone,
        m.need + ': ' + selectedText('cneed'), m.area + ': ' + selectedText('carea'),
        m.type + ': ' + selectedText('ctype'), m.details + ': ' + field('cdet')];
    } else {
      var alertEl = document.getElementById('rq-alert');
      lines = [m.request, m.name + ': ' + field('rq-name'), m.tel + ': ' + phone,
        m.goal + ': ' + selectedText('rq-purpose'), m.type + ': ' + selectedText('rq-type'),
        m.area + ': ' + selectedText('rq-area'), m.rooms + ': ' + selectedText('rq-rooms'),
        m.size + ': ' + field('rq-size') + ' m²',
        m.alert + ': ' + (alertEl && alertEl.checked ? m.yes : m.no),
        m.details + ': ' + field('rq-notes')];
    }
    var message = lines.join('\n');
    var byEmail = button.id === 'cmail' || /email|e-posta/i.test(label);
    if (byEmail) {
      location.href = 'mailto:mahmoud.realestate.group@gmail.com?subject=' +
        encodeURIComponent(lines[0]) + '&body=' + encodeURIComponent(message);
    } else {
      window.open('https://wa.me/963991564980?text=' + encodeURIComponent(message), '_blank');
    }
  }, true);

  document.addEventListener('change', function (event) {
    if (event.target && event.target.classList && event.target.classList.contains('lang-select')) {
      setTimeout(apply, 0); setTimeout(apply, 80); setTimeout(apply, 350);
    }
  });
  new MutationObserver(function () { setTimeout(apply, 0); }).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  var last = lang();
  setInterval(function () { var now = lang(); if (now !== last) { last = now; apply(); } }, 700);
  apply(); setTimeout(apply, 300); setTimeout(apply, 1200);
})();


/* Form placeholders and examples in English/Turkish; Arabic placeholders stay as in the HTML. */
(function () {
  'use strict';
  var PH = {
    'rq-name': ['Your name', 'Adınız'],
    'rq-phone': ['+XX XXX XXX XXXX', '+XX XXX XXX XXXX'],
    'rq-size': ['120', '120'],
    'rq-notes': ['Example: a two-room apartment in Daraya, near the main road', 'Örnek: Daraya’da ana caddeye yakın iki odalı bir daire'],
    'cname': ['Your name', 'Adınız'],
    'cphone': ['+XX XXX XXX XXXX', '+XX XXX XXX XXXX'],
    'cdet': ['Example: I am looking for a two-room apartment in Daraya, or I have a shop to rent', 'Örnek: Daraya’da iki odalı bir daire arıyorum veya kiralık bir dükkânım var']
  };
  var ORIGINAL = {};
  Object.keys(PH).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) ORIGINAL[id] = el.getAttribute('placeholder');
  });
  function applyPlaceholders() {
    var sel = document.querySelector('.lang-select');
    var lang = sel ? sel.value : 'ar';
    var idx = lang === 'en' ? 0 : lang === 'tr' ? 1 : -1;
    Object.keys(PH).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      if (idx === -1) {
        if (ORIGINAL[id] === null || ORIGINAL[id] === undefined) el.removeAttribute('placeholder');
        else el.setAttribute('placeholder', ORIGINAL[id]);
      } else {
        el.setAttribute('placeholder', PH[id][idx]);
      }
    });
  }
  document.addEventListener('change', function (event) {
    if (event.target && event.target.classList && event.target.classList.contains('lang-select')) {
      setTimeout(applyPlaceholders, 0);
      setTimeout(applyPlaceholders, 400);
    }
  });
  applyPlaceholders();
  setTimeout(applyPlaceholders, 300);
  setTimeout(applyPlaceholders, 1200);
})();


/* Mobile: small language letters on top (عربي EN TR), full language names in the menu */
(function(){function init(){var sel=document.querySelector('header select');if(!sel||document.querySelector('.lang-letters'))return;function setLang(v){if(sel.value!==v){sel.value=v;sel.dispatchEvent(new Event('change',{bubbles:true}));sel.dispatchEvent(new Event('input',{bubbles:true}));}sync();}var box=document.createElement('div');box.className='lang-letters';box.setAttribute('role','group');box.setAttribute('aria-label','Language');[['ar','عربي'],['en','EN'],['tr','TR']].forEach(function(p){var b=document.createElement('button');b.type='button';b.textContent=p[1];b.dataset.lang=p[0];b.addEventListener('click',function(){setLang(p[0]);});box.appendChild(b);});sel.parentNode.insertBefore(box,sel.nextSibling);var nav=document.querySelector('header nav');if(nav){var full=document.createElement('div');full.className='lang-full';[['ar','العربية'],['en','English'],['tr','Türkçe']].forEach(function(p){var b=document.createElement('button');b.type='button';b.textContent=p[1];b.dataset.lang=p[0];b.addEventListener('click',function(){setLang(p[0]);});full.appendChild(b);});nav.appendChild(full);}function sync(){document.querySelectorAll('.lang-letters button,.lang-full button').forEach(function(b){b.classList.toggle('on',b.dataset.lang===sel.value);});}sel.addEventListener('change',sync);sync();}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();
