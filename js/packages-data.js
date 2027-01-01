/**
 * Tour packages, from the client's PDFs. Text is [English, Marathi].
 * Each package shows under its state and under the matching Day wise tab.
 *   place:  id of a state or country in tours-data.js
 *   nights: number of nights
 *   stays:  where the nights are spent
 *   days:   one [heading, plan] pair per day (nights + 1 of them)
 *   terms:  key in `terms` below; leave out if the inclusions are not known
 */
(function () {
  // Days shared by several Andaman packages
  var A = {
    arrive: [["Arrive in Port Blair", "पोर्ट ब्लेअरला आगमन"],
      ["Airport pick-up and hotel check-in. After lunch, visit Corbyn's Cove Beach, then the Cellular Jail and its Sound & Light Show. Night in Port Blair.", "विमानतळावरून पिक-अप आणि हॉटेल चेक-इन. दुपारच्या जेवणानंतर कॉर्बिन्स कोव्ह बीच, त्यानंतर सेल्युलर जेल आणि तेथील साउंड अँड लाईट शो. पोर्ट ब्लेअरमध्ये मुक्काम."]],
    ross: [["Ross Island and North Bay", "रॉस आयलंड आणि नॉर्थ बे"],
      ["After breakfast, visit Ross Island, once the British headquarters, then go by boat to North Bay (Coral Island). Glass-bottom boat, snorkelling, scuba and sea walk are optional and paid directly. Night in Port Blair.", "नाश्त्यानंतर एकेकाळी ब्रिटिशांचे मुख्यालय असलेले रॉस आयलंड, मग बोटीने नॉर्थ बे (कोरल आयलंड). ग्लास बॉटम बोट, स्नॉर्कलिंग, स्कूबा आणि सी वॉक ऐच्छिक असून त्याचे पैसे थेट द्यावे लागतात. पोर्ट ब्लेअरमध्ये मुक्काम."]],
    havelock: [["Port Blair to Havelock Island", "पोर्ट ब्लेअर ते हॅवलॉक"],
      ["Early morning cruise to Havelock (39 km, about 2 hours). Check in, rest, then visit Radhanagar Beach. Night in Havelock.", "पहाटे क्रूझने हॅवलॉककडे (३९ किमी, सुमारे २ तास). चेक-इन आणि विश्रांतीनंतर राधानगर बीच. हॅवलॉकमध्ये मुक्काम."]],
    elephant: [["Elephant Beach", "एलिफंट बीच"],
      ["After breakfast, a 20-minute shared boat ride to Elephant Beach, with about 3 hours there. Snorkelling, sea walk, jet ski and other water sports are optional and paid directly. Night in Havelock.", "नाश्त्यानंतर शेअरिंग बोटीने २० मिनिटांत एलिफंट बीच. तेथे सुमारे ३ तास. स्नॉर्कलिंग, सी वॉक, जेट स्की आणि इतर जलक्रीडा ऐच्छिक असून त्याचे पैसे थेट द्यावे लागतात. हॅवलॉकमध्ये मुक्काम."]],
    neil: [["Havelock to Neil Island", "हॅवलॉक ते नील आयलंड"],
      ["After breakfast, transfer to Neil Island. After lunch, visit Bharatpur Beach, then watch the sunset at Laxmanpur Beach. Night on Neil Island.", "नाश्त्यानंतर नील आयलंडकडे प्रयाण. दुपारच्या जेवणानंतर भरतपूर बीच, मग लक्ष्मणपूर बीचवर सूर्यास्त. नील आयलंडवर मुक्काम."]],
    neilBack: [["Neil Island to Port Blair", "नील आयलंड ते पोर्ट ब्लेअर"],
      ["After breakfast, visit the Natural Bridge, then transfer to Port Blair. Night in Port Blair.", "नाश्त्यानंतर नॅचरल ब्रिज पाहून पोर्ट ब्लेअरकडे प्रयाण. पोर्ट ब्लेअरमध्ये मुक्काम."]],
    baratang: [["Baratang Island and limestone cave", "बाराटांग आणि चुनखडीची गुहा"],
      ["Start at about 4:00 am. Drive 1.5 hours to the check post, then 1.5 hours through the forest in the permitted convoy. A boat through the mangroves and a 20-minute walk lead to the limestone cave. Return the same way. Night in Port Blair.", "पहाटे सुमारे ४ वाजता प्रस्थान. चेक पोस्टपर्यंत दीड तास आणि परवानगी असलेल्या ताफ्यासोबत जंगलातून दीड तास प्रवास. खारफुटीतून बोट आणि २० मिनिटे चालत चुनखडीची गुहा. त्याच मार्गाने परत. पोर्ट ब्लेअरमध्ये मुक्काम."]],
    depart: [["Departure", "परतीचा प्रवास"],
      ["After breakfast, check out and transfer to Veer Savarkar International Airport.", "नाश्त्यानंतर चेक-आउट आणि वीर सावरकर आंतरराष्ट्रीय विमानतळावर ड्रॉप."]]
  };
  // Days shared by the Himachal packages
  var H = {
    dalhousieEve: ["Check in and rest. In the evening, visit Gandhi Chowk market and Panchpula waterfall. Night in Dalhousie.", "चेक-इन आणि विश्रांती. संध्याकाळी गांधी चौक बाजार आणि पंचपुला धबधबा. डलहौसीत मुक्काम."],
    khajjiar: [["Khajjiar and Dalhousie", "खज्जियार आणि डलहौसी"],
      ["After breakfast, a full-day tour of Khajjiar meadow and Kalatop Wildlife Sanctuary, then Dainkund Peak and Bakrota Hills. Night in Dalhousie.", "नाश्त्यानंतर पूर्ण दिवस खज्जियार आणि कालाटोप वन्यजीव अभयारण्य, त्यानंतर डैनकुंड शिखर आणि बकरोटा हिल्स. डलहौसीत मुक्काम."]],
    sarahan: [["Chandigarh to Sarahan (275 km)", "चंदीगड ते सराहन (२७५ किमी)"],
      ["Pick-up from Chandigarh airport or railway station and drive to Sarahan, home of the Bhimakali Temple. Night in Sarahan.", "चंदीगड विमानतळ किंवा रेल्वे स्थानकावरून पिक-अप आणि भीमाकाली मंदिरासाठी प्रसिद्ध सराहनकडे प्रवास. सराहनमध्ये मुक्काम."]],
    sangla: [["Sarahan to Sangla (85 km)", "सराहन ते सांगला (८५ किमी)"],
      ["After breakfast, drive to Sangla in the Baspa valley. Check in, then visit Kamru Fort and the old temples nearby. Night in Sangla.", "नाश्त्यानंतर बास्पा खोऱ्यातील सांगलाकडे प्रवास. चेक-इननंतर कामरू किल्ला आणि जवळची जुनी मंदिरे. सांगलामध्ये मुक्काम."]],
    chitkul: [["Excursion to Chitkul", "चितकुलची सहल"],
      ["After breakfast, spend the day at Chitkul, a village near the Indo-Tibet border. Return to Sangla. Night in Sangla.", "नाश्त्यानंतर भारत-तिबेट सीमेजवळील चितकुल गावात दिवस. सांगलाला परत. सांगलामध्ये मुक्काम."]],
    villages: [["Langza, Hikkim and Komic", "लांगझा, हिक्कीम आणि कोमिक"],
      ["After breakfast, visit the high villages of Langza, Hikkim, known for its post office, and Komic. Return to Kaza. Night in Kaza.", "नाश्त्यानंतर उंचावरील लांगझा, पोस्ट ऑफिससाठी प्रसिद्ध हिक्कीम आणि कोमिक ही गावे. काझाला परत. काझामध्ये मुक्काम."]]
  };
  function n(count, en, mr) { return [en + " " + count + "N", mr + " " + count + " रात्री"]; }
  var PB = ["Port Blair", "पोर्ट ब्लेअर"], HV = ["Havelock", "हॅवलॉक"], NL = ["Neil Island", "नील आयलंड"];
  function at(place, count) { return n(count, place[0], place[1]); }

  window.TOURS.itineraries = [
    { place: "andaman", nights: 4, terms: "andaman", title: ["Andaman with Baratang", "बाराटांगसह अंदमान"], stays: [at(PB, 4)],
      days: [A.arrive, A.ross,
        [["Havelock Island day trip", "हॅवलॉकची एकदिवसीय सहल"], ["Early morning cruise to Havelock (39 km, about 2 hours) to visit Radhanagar Beach, then return to Port Blair. Night in Port Blair.", "पहाटे क्रूझने हॅवलॉककडे (३९ किमी, सुमारे २ तास). राधानगर बीच पाहून पोर्ट ब्लेअरला परत. पोर्ट ब्लेअरमध्ये मुक्काम."]],
        A.baratang, A.depart] },
    { place: "andaman", nights: 4, terms: "andaman", title: ["Andaman with Elephant Beach", "एलिफंट बीचसह अंदमान"], stays: [at(PB, 3), at(HV, 1)],
      days: [A.arrive, A.ross, A.havelock,
        [["Elephant Beach and return to Port Blair", "एलिफंट बीच आणि पोर्ट ब्लेअरला परत"], ["After breakfast, check out and take a 20-minute shared boat to Elephant Beach, with about 3 hours there. Water sports are optional and paid directly. Transfer to Port Blair. Night in Port Blair.", "नाश्त्यानंतर चेक-आउट. शेअरिंग बोटीने २० मिनिटांत एलिफंट बीच, तेथे सुमारे ३ तास. जलक्रीडा ऐच्छिक असून त्याचे पैसे थेट द्यावे लागतात. पोर्ट ब्लेअरकडे प्रयाण. पोर्ट ब्लेअरमध्ये मुक्काम."]],
        A.depart] },
    { place: "andaman", nights: 4, terms: "andaman", title: ["Andaman with Wandoor Beach", "वंडूर बीचसह अंदमान"], stays: [at(PB, 2), at(HV, 2)],
      days: [A.arrive, A.havelock, A.elephant,
        [["Havelock to Port Blair and Wandoor Beach", "हॅवलॉक ते पोर्ट ब्लेअर आणि वंडूर बीच"], ["After breakfast, transfer to Port Blair. After lunch, visit Wandoor Beach, 30 km from the city, for the sunset. Night in Port Blair.", "नाश्त्यानंतर पोर्ट ब्लेअरकडे प्रयाण. दुपारच्या जेवणानंतर शहरापासून ३० किमीवरील वंडूर बीचवर सूर्यास्त. पोर्ट ब्लेअरमध्ये मुक्काम."]],
        A.depart] },
    { place: "andaman", nights: 5, terms: "andaman", title: ["Havelock and Neil with Elephant Beach", "एलिफंट बीचसह हॅवलॉक आणि नील"], stays: [at(PB, 2), at(HV, 2), at(NL, 1)],
      days: [A.arrive, A.havelock, A.elephant, A.neil, A.neilBack, A.depart] },
    { place: "andaman", nights: 5, terms: "andaman", title: ["Havelock and Neil with Ross & North Bay", "रॉस आणि नॉर्थ बेसह हॅवलॉक आणि नील"], stays: [at(PB, 3), at(HV, 1), at(NL, 1)],
      days: [A.arrive, A.ross, A.havelock, A.neil, A.neilBack, A.depart] },
    { place: "andaman", nights: 6, terms: "andaman", title: ["Andaman islands with Baratang", "बाराटांगसह अंदमानची बेटे"], stays: [at(PB, 4), at(HV, 1), at(NL, 1)],
      days: [A.arrive, A.ross, A.havelock, A.neil, A.neilBack, A.baratang, A.depart] },

    { place: "himachal", nights: 4, terms: "himachal", title: ["Devi Darshan from Chandigarh", "चंदीगडहून देवी दर्शन"], stays: [n(1, "Jwalamukhi", "ज्वालामुखी"), n(1, "Kangra", "कांगडा"), n(2, "Palampur", "पालमपूर")],
      days: [
        [["Chandigarh, Chintpurni and Baglamukhi (180 km)", "चंदीगड, चिंतपूर्णी आणि बगलामुखी (१८० किमी)"], ["Pick-up from Chandigarh airport or station. Darshan at Mata Chintpurni and Maa Baglamukhi, then drive to Jwalamukhi. Night in Jwalamukhi.", "चंदीगड विमानतळ किंवा स्थानकावरून पिक-अप. माता चिंतपूर्णी आणि माँ बगलामुखी दर्शन, मग ज्वालामुखीकडे प्रवास. ज्वालामुखीत मुक्काम."]],
        [["Jwalamukhi and Kangra (35 km)", "ज्वालामुखी आणि कांगडा (३५ किमी)"], ["Morning darshan at Maa Jwalamukhi. After breakfast, drive to Kangra for Mata Brajeshwari Devi Temple and the local market. Night in Kangra.", "सकाळी माँ ज्वालामुखी दर्शन. नाश्त्यानंतर कांगडा येथे माता ब्रजेश्वरी देवी मंदिर आणि स्थानिक बाजार. कांगडात मुक्काम."]],
        [["Kangra to Palampur via Chamunda Devi (45 km)", "चामुंडा देवीमार्गे कांगडा ते पालमपूर (४५ किमी)"], ["Darshan at Maa Chamunda Devi and a stop at Gopalpur Zoo (closed on Sunday). In the evening, visit Neugal Cafe, Saurabh Van Vihar and Vindhyavasini Temple. Night in Palampur.", "माँ चामुंडा देवी दर्शन आणि गोपालपूर प्राणीसंग्रहालय (रविवारी बंद). संध्याकाळी न्यूगल कॅफे, सौरभ वन विहार आणि विंध्यवासिनी मंदिर. पालमपूरमध्ये मुक्काम."]],
        [["Palampur, Bir Billing and Baijnath", "पालमपूर, बीर बिलिंग आणि बैजनाथ"], ["Full-day tour: Bir Billing, Baijnath Temple, Tashi Jong Monastery, Sobha Singh Art Gallery, Jakhani Temple, Science City, tea garden and factory. Night in Palampur.", "पूर्ण दिवस सहल: बीर बिलिंग, बैजनाथ मंदिर, ताशी जोंग मठ, शोभा सिंग आर्ट गॅलरी, जाखणी मंदिर, सायन्स सिटी, चहाचा मळा आणि कारखाना. पालमपूरमध्ये मुक्काम."]],
        [["Palampur to Chandigarh (226 km)", "पालमपूर ते चंदीगड (२२६ किमी)"], ["After breakfast, drive to Chandigarh, about 6 hours. Drop at the airport or station.", "नाश्त्यानंतर चंदीगडकडे सुमारे ६ तासांचा प्रवास. विमानतळ किंवा स्थानकावर ड्रॉप."]]
      ] },
    { place: "himachal", nights: 5, terms: "himachal", title: ["Shimla and Manali", "शिमला आणि मनाली"], stays: [n(2, "Shimla", "शिमला"), n(3, "Manali", "मनाली")],
      note: ["Rohtang Pass and Atal Tunnel sightseeing are not included in this package.", "रोहतांग पास आणि अटल टनेल दर्शन या पॅकेजमध्ये समाविष्ट नाही."],
      days: [
        [["Chandigarh to Shimla (105 km)", "चंदीगड ते शिमला (१०५ किमी)"], ["Pick-up from Chandigarh airport or station and drive to Shimla. Check in, evening free. Night in Shimla.", "चंदीगड विमानतळ किंवा स्थानकावरून पिक-अप आणि शिमल्याकडे प्रवास. चेक-इन, संध्याकाळ मोकळी. शिमल्यात मुक्काम."]],
        [["Kufri and Shimla (23 km)", "कुफरी आणि शिमला (२३ किमी)"], ["Morning excursion to Kufri. In the evening, visit Mall Road, Scandal Point, Christ Church and Lakkar Bazaar. Local rules decide where the vehicle can drop you for Mall Road. Night in Shimla.", "सकाळी कुफरीची सहल. संध्याकाळी मॉल रोड, स्कँडल पॉइंट, क्राइस्ट चर्च आणि लक्कड बाजार. मॉल रोडसाठी वाहन कुठे सोडेल हे स्थानिक नियमांनुसार ठरते. शिमल्यात मुक्काम."]],
        [["Shimla to Manali via Kullu (270 km)", "कुल्लूमार्गे शिमला ते मनाली (२७० किमी)"], ["A drive of about 8 hours through the Kullu valley, with stops at the rafting point, a shawl factory and Vaishno Devi Temple. Night in Manali.", "कुल्लू खोऱ्यातून सुमारे ८ तासांचा प्रवास. वाटेत राफ्टिंग पॉइंट, शाल कारखाना आणि वैष्णोदेवी मंदिर. मनालीत मुक्काम."]],
        [["Manali sightseeing", "मनाली दर्शन"], ["Visit Hadimba Devi Temple, the Tibetan Monastery, Vashisht Kund and Club House. Night in Manali.", "हडिंबा देवी मंदिर, तिबेटी मठ, वशिष्ठ कुंड आणि क्लब हाउस. मनालीत मुक्काम."]],
        [["Solang Valley (20 km)", "सोलंग व्हॅली (२० किमी)"], ["After breakfast, a day excursion to Solang Valley. Ropeway and paragliding are optional at extra cost. Night in Manali.", "नाश्त्यानंतर सोलंग व्हॅलीची सहल. रोपवे आणि पॅराग्लायडिंग ऐच्छिक, त्यासाठी वेगळा खर्च. मनालीत मुक्काम."]],
        [["Manali to Chandigarh (290 km)", "मनाली ते चंदीगड (२९० किमी)"], ["After breakfast, drive to Chandigarh, about 8 hours. Drop at the airport or station.", "नाश्त्यानंतर चंदीगडकडे सुमारे ८ तासांचा प्रवास. विमानतळ किंवा स्थानकावर ड्रॉप."]]
      ] },
    { place: "himachal", nights: 5, terms: "himachal", title: ["Palampur, Dharamshala and Dalhousie", "पालमपूर, धर्मशाला आणि डलहौसी"], stays: [n(2, "Palampur", "पालमपूर"), n(1, "Dharamshala", "धर्मशाला"), n(2, "Dalhousie", "डलहौसी")],
      days: [
        [["Chandigarh to Palampur (230 km)", "चंदीगड ते पालमपूर (२३० किमी)"], ["Pick-up from Chandigarh airport or station and drive to Palampur, about 6 hours. Night in Palampur.", "चंदीगड विमानतळ किंवा स्थानकावरून पिक-अप आणि पालमपूरकडे सुमारे ६ तासांचा प्रवास. पालमपूरमध्ये मुक्काम."]],
        [["Palampur sightseeing", "पालमपूर दर्शन"], ["Bir Billing paragliding point, Baijnath Temple, Tashi Jong Monastery, Sobha Singh Art Gallery, Jakhani Temple, Science City, tea garden and factory, Saurabh Van Vihar, Neugal Cafe and Vindhyavasini Temple. Night in Palampur.", "बीर बिलिंग पॅराग्लायडिंग पॉइंट, बैजनाथ मंदिर, ताशी जोंग मठ, शोभा सिंग आर्ट गॅलरी, जाखणी मंदिर, सायन्स सिटी, चहाचा मळा आणि कारखाना, सौरभ वन विहार, न्यूगल कॅफे आणि विंध्यवासिनी मंदिर. पालमपूरमध्ये मुक्काम."]],
        [["Palampur to Dharamshala (40 km)", "पालमपूर ते धर्मशाला (४० किमी)"], ["On the way, Gopalpur Zoo and Maa Chamunda Devi. Then Bhagsunag Temple, McLeod Ganj, Dal Lake, St. John Church, War Memorial and the cricket stadium. Night in Dharamshala.", "वाटेत गोपालपूर प्राणीसंग्रहालय आणि माँ चामुंडा देवी. त्यानंतर भागसूनाग मंदिर, मॅक्लोडगंज, दल सरोवर, सेंट जॉन चर्च, वॉर मेमोरियल आणि क्रिकेट स्टेडियम. धर्मशालेत मुक्काम."]],
        [["Dharamshala to Dalhousie (120 km)", "धर्मशाला ते डलहौसी (१२० किमी)"], H.dalhousieEve],
        H.khajjiar,
        [["Dalhousie to Chandigarh", "डलहौसी ते चंदीगड"], ["After breakfast, drive to Chandigarh. Drop at the airport or station.", "नाश्त्यानंतर चंदीगडकडे प्रवास. विमानतळ किंवा स्थानकावर ड्रॉप."]]
      ] },
    { place: "himachal", nights: 6, terms: "himachal", title: ["Amritsar, Dalhousie and Dharamshala", "अमृतसर, डलहौसी आणि धर्मशाला"], stays: [n(2, "Amritsar", "अमृतसर"), n(2, "Dalhousie", "डलहौसी"), n(2, "Dharamshala", "धर्मशाला")],
      days: [
        [["Arrive in Amritsar", "अमृतसरला आगमन"], ["Pick-up from Amritsar airport or station and hotel check-in. In the evening, visit the Golden Temple. Night in Amritsar.", "अमृतसर विमानतळ किंवा स्थानकावरून पिक-अप आणि हॉटेल चेक-इन. संध्याकाळी सुवर्ण मंदिर. अमृतसरमध्ये मुक्काम."]],
        [["Amritsar and Wagah Border", "अमृतसर आणि वाघा बॉर्डर"], ["After breakfast, visit Jallianwala Bagh, the Partition Museum and Durgiana Temple, then Wagah Border. Night in Amritsar.", "नाश्त्यानंतर जालियनवाला बाग, पार्टिशन म्युझियम आणि दुर्गियाना मंदिर, मग वाघा बॉर्डर. अमृतसरमध्ये मुक्काम."]],
        [["Amritsar to Dalhousie (200 km)", "अमृतसर ते डलहौसी (२०० किमी)"], H.dalhousieEve],
        H.khajjiar,
        [["Dalhousie to Dharamshala (120 km)", "डलहौसी ते धर्मशाला (१२० किमी)"], ["Check in and rest, then visit McLeod Ganj market, St. John Church, Dal Lake, the Buddhist monastery, Bhagsunag Temple and waterfall. Night in Dharamshala.", "चेक-इन आणि विश्रांतीनंतर मॅक्लोडगंज बाजार, सेंट जॉन चर्च, दल सरोवर, बौद्ध मठ, भागसूनाग मंदिर आणि धबधबा. धर्मशालेत मुक्काम."]],
        [["Dharamshala sightseeing", "धर्मशाला दर्शन"], ["Full-day tour: Aghanjar Mahadev Temple, Norbulingka Institute, HPCA cricket stadium, War Memorial, Kunal Pathri Temple and tea garden. Night in Dharamshala.", "पूर्ण दिवस सहल: अघंजर महादेव मंदिर, नॉर्बुलिंगका इन्स्टिट्यूट, एचपीसीए क्रिकेट स्टेडियम, वॉर मेमोरियल, कुणाल पथरी मंदिर आणि चहाचा मळा. धर्मशालेत मुक्काम."]],
        [["Dharamshala to Amritsar (202 km)", "धर्मशाला ते अमृतसर (२०२ किमी)"], ["After breakfast, drive to Amritsar, about 6 hours. Drop at the airport or station.", "नाश्त्यानंतर अमृतसरकडे सुमारे ६ तासांचा प्रवास. विमानतळ किंवा स्थानकावर ड्रॉप."]]
      ] },
    { place: "himachal", nights: 7, terms: "spiti", title: ["Spiti with Kinnaur", "किन्नौरसह स्पिती"], stays: [n(1, "Sarahan", "सराहन"), n(2, "Sangla", "सांगला"), n(2, "Kaza", "काझा"), n(1, "Kalpa", "कल्पा"), n(1, "Shimla", "शिमला")],
      days: [H.sarahan, H.sangla, H.chitkul,
        [["Sangla to Kaza (240 km)", "सांगला ते काझा (२४० किमी)"], ["After breakfast, drive to Kaza. On the way, visit Nako lake and temple, Tabo, and Gue village with its centuries-old mummy. Night in Kaza.", "नाश्त्यानंतर काझाकडे प्रवास. वाटेत नाको सरोवर आणि मंदिर, ताबो आणि शेकडो वर्षे जुन्या ममीसाठी प्रसिद्ध ग्यू गाव. काझामध्ये मुक्काम."]],
        H.villages,
        [["Kaza to Kalpa (203 km)", "काझा ते कल्पा (२०३ किमी)"], ["After breakfast, drive to Kalpa, visiting Dhankar Monastery on the way. Night in Kalpa.", "नाश्त्यानंतर कल्पाकडे प्रवास, वाटेत धनकर मठ. कल्पामध्ये मुक्काम."]],
        [["Kalpa to Shimla (165 km)", "कल्पा ते शिमला (१६५ किमी)"], ["Morning views of Kinner Kailash and a visit to Roghi village and its cliff viewpoint. Drive to Shimla. Night in Shimla.", "सकाळी किन्नर कैलासचे दर्शन, रोघी गाव आणि तेथील कड्यावरील व्ह्यू पॉइंट. शिमल्याकडे प्रवास. शिमल्यात मुक्काम."]],
        [["Shimla to Chandigarh (115 km)", "शिमला ते चंदीगड (११५ किमी)"], ["After breakfast, drive to Chandigarh for your onward journey.", "नाश्त्यानंतर परतीच्या प्रवासासाठी चंदीगडकडे प्रयाण."]]
      ] },
    { place: "himachal", nights: 9, title: ["Spiti with Chandratal and Manali", "चंद्रताल आणि मनालीसह स्पिती"], stays: [n(1, "Sarahan", "सराहन"), n(2, "Sangla", "सांगला"), n(1, "Kalpa", "कल्पा"), n(1, "Tabo", "ताबो"), n(2, "Kaza", "काझा"), n(1, "Chandratal", "चंद्रताल"), n(1, "Manali", "मनाली")],
      days: [H.sarahan, H.sangla, H.chitkul,
        [["Sangla to Kalpa (40 km)", "सांगला ते कल्पा (४० किमी)"], ["After breakfast, drive to Kalpa via Reckong Peo. Visit Roghi village and its cliff viewpoint, with views of Kinner Kailash. Night in Kalpa.", "नाश्त्यानंतर रेकाँग पिओमार्गे कल्पाकडे प्रवास. रोघी गाव आणि कड्यावरील व्ह्यू पॉइंट, किन्नर कैलासचे दर्शन. कल्पामध्ये मुक्काम."]],
        [["Kalpa to Tabo (165 km)", "कल्पा ते ताबो (१६५ किमी)"], ["After breakfast, drive to Tabo. On the way, visit Nako lake and temple, and Gue village with its centuries-old mummy. Night in Tabo.", "नाश्त्यानंतर ताबोकडे प्रवास. वाटेत नाको सरोवर आणि मंदिर, तसेच शेकडो वर्षे जुन्या ममीसाठी प्रसिद्ध ग्यू गाव. ताबोमध्ये मुक्काम."]],
        [["Tabo to Kaza (48 km)", "ताबो ते काझा (४८ किमी)"], ["After breakfast, visit Tabo Monastery, founded in 996 AD, and the Tabo caves. Stop at Dhankar Monastery on the way to Kaza. Night in Kaza.", "नाश्त्यानंतर इ.स. ९९६ मध्ये स्थापन झालेला ताबो मठ आणि ताबो गुहा. काझाच्या वाटेवर धनकर मठ. काझामध्ये मुक्काम."]],
        H.villages,
        [["Kaza to Chandratal (96 km)", "काझा ते चंद्रताल (९६ किमी)"], ["After breakfast, drive over Kunzum Pass to the crescent-shaped Chandratal lake. Night in a hotel or camp at Batal or Chandratal.", "नाश्त्यानंतर कुंझुम पासमार्गे चंद्रकोरीच्या आकाराच्या चंद्रताल सरोवराकडे. बातल किंवा चंद्रताल येथे हॉटेल किंवा कॅम्पमध्ये मुक्काम."]],
        [["Chandratal to Manali (140 km)", "चंद्रताल ते मनाली (१४० किमी)"], ["Morning by the lake, then drive to Manali through the Atal Tunnel. Night in Manali.", "सकाळी सरोवराकाठी, मग अटल टनेलमधून मनालीकडे प्रवास. मनालीत मुक्काम."]],
        [["Manali to Chandigarh (304 km)", "मनाली ते चंदीगड (३०४ किमी)"], ["After breakfast, drive to Chandigarh for your onward journey.", "नाश्त्यानंतर परतीच्या प्रवासासाठी चंदीगडकडे प्रयाण."]]
      ] }
  ];

  window.TOURS.terms = {
    andaman: {
      inc: [["A/C room with breakfast", "नाश्त्यासह ए/सी खोली"], ["Private A/C vehicle, airport to airport, as per the itinerary", "कार्यक्रमानुसार विमानतळ ते विमानतळ खासगी ए/सी वाहन"], ["Sightseeing and entry tickets as per the itinerary", "कार्यक्रमानुसार स्थलदर्शन आणि प्रवेश तिकिटे"], ["Boat tickets, and private ferry to and from Havelock", "बोटीची तिकिटे आणि हॅवलॉकसाठी जाण्या-येण्याची खासगी फेरी"], ["Vehicle for shopping", "खरेदीसाठी वाहन"], ["Parking and driver allowance", "पार्किंग आणि चालक भत्ता"]],
      exc: [["GST 5%", "जीएसटी ५%"], ["Lunch and dinner", "दुपारचे आणि रात्रीचे जेवण"], ["Peak season surcharge (15 December to 15 January)", "गर्दीच्या हंगामातील अधिभार (१५ डिसेंबर ते १५ जानेवारी)"], ["Compulsory gala dinner on 24 and 31 December", "२४ आणि ३१ डिसेंबरचे अनिवार्य गाला डिनर"], ["Water sports and adventure activities", "जलक्रीडा आणि साहसी उपक्रम"], ["Extra vehicle use, laundry, mineral water and tips", "वाहनाचा अतिरिक्त वापर, लॉन्ड्री, मिनरल वॉटर आणि टिप्स"], ["Extra costs from bad weather, flight or ferry cancellation, strikes or unrest", "खराब हवामान, विमान किंवा फेरी रद्द होणे, संप किंवा अशांतता यामुळे होणारा अतिरिक्त खर्च"], ["Anything not listed as included", "समाविष्ट यादीत नसलेली कोणतीही गोष्ट"]]
    },
    himachal: {
      inc: [["Hotel stay with breakfast and dinner", "नाश्ता आणि रात्रीच्या जेवणासह हॉटेल"], ["Transport to suit the group size", "ग्रुपच्या संख्येनुसार वाहन"], ["Sightseeing as per the itinerary", "कार्यक्रमानुसार स्थलदर्शन"], ["Toll, parking, state tax and driver allowance", "टोल, पार्किंग, राज्य कर आणि चालक भत्ता"], ["All taxes", "सर्व कर"]],
      exc: [["Air or train fare", "विमान किंवा रेल्वे भाडे"], ["Entrance fees and activities", "प्रवेश शुल्क आणि उपक्रम"], ["Heater charges", "हीटरचा खर्च"], ["Personal expenses such as tips, calls, laundry and drinks", "टिप्स, फोन, लॉन्ड्री, पेये असे वैयक्तिक खर्च"], ["Anything not listed as included", "समाविष्ट यादीत नसलेली कोणतीही गोष्ट"]]
    },
    spiti: {
      inc: [["Hotel stay on twin or triple sharing", "दोन किंवा तीन जणांच्या शेअरिंगमध्ये हॉटेल"], ["Breakfast and dinner, home style in the upper hill areas", "नाश्ता आणि रात्रीचे जेवण, उंच डोंगराळ भागात घरगुती पद्धतीचे"], ["Transfers and sightseeing by sedan, Innova, tempo traveller or similar", "सेडान, इनोव्हा, टेम्पो ट्रॅव्हलर किंवा तत्सम वाहनाने प्रवास आणि स्थलदर्शन"]],
      exc: [["GST", "जीएसटी"], ["Entrance, camera, guide and heater charges", "प्रवेश, कॅमेरा, गाइड आणि हीटर शुल्क"], ["Extra vehicle use, excursions or activities outside the itinerary", "कार्यक्रमाबाहेरील वाहन वापर, सहली किंवा उपक्रम"], ["Personal expenses, mineral water, porterage and tips", "वैयक्तिक खर्च, मिनरल वॉटर, हमाली आणि टिप्स"], ["Insurance and room upgrades", "विमा आणि खोली अपग्रेड"], ["Extra costs from weather, route or date changes", "हवामान, मार्ग किंवा तारीख बदलामुळे होणारा अतिरिक्त खर्च"], ["Anything not listed as included", "समाविष्ट यादीत नसलेली कोणतीही गोष्ट"]]
    }
  };
})();
