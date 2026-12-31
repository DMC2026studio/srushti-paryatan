/**
 * Tour finder content. Text is [English, Marathi].
 *
 * To add an itinerary, append to `itineraries` below. It then shows under both
 * the State wise tab and the matching Day wise tab:
 *   { place: "kerala", nights: 4, title: ["Kerala backwaters", "..."],
 *     days: [["Day 1 plan", "..."], ["Day 2 plan", "..."]] }
 */
(function () {
  var W = "https://upload.wikimedia.org/wikipedia/commons/thumb/";
  function wiki(path, file) { return W + path + "/" + file + "/1280px-" + file; }
  function unsplash(id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=1200&q=80"; }

  window.TOURS = {
    itineraries: [],

    durations: [3, 4, 5, 6, 7], // nights

    states: [
      { id: "kerala", name: ["Kerala", "केरळ"], places: [["Munnar", "मुन्नार"], ["Alleppey backwaters", "अलेप्पी बॅकवॉटर्स"], ["Thekkady", "थेक्कडी"], ["Kochi", "कोची"], ["Kovalam", "कोवलम"]],
        img: wiki("e/ee", "House_Boat_DSW.jpg"), alt: ["Houseboat on the Kerala backwaters", "केरळच्या बॅकवॉटर्समधील हाउसबोट"] },
      { id: "south-india", name: ["South India", "दक्षिण भारत"], places: [["Madurai", "मदुराई"], ["Rameswaram", "रामेश्वरम"], ["Kanyakumari", "कन्याकुमारी"], ["Mysuru", "म्हैसूर"], ["Ooty", "उटी"], ["Hampi", "हंपी"]],
        img: wiki("d/dd", "Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg"), alt: ["Virupaksha Temple, Hampi", "विरुपाक्ष मंदिर, हंपी"] },
      { id: "andaman", name: ["Andaman", "अंदमान"], places: [["Port Blair (Sri Vijaya Puram)", "पोर्ट ब्लेअर (श्री विजयपुरम)"], ["Cellular Jail", "सेल्युलर जेल"], ["Havelock (Swaraj Dweep)", "हॅवलॉक (स्वराज द्वीप)"], ["Neil (Shaheed Dweep)", "नील (शहीद द्वीप)"]],
        img: wiki("1/1f", "Radha_Nagar_beach%2C_Havelock_Island%2C_Andamn%2C_India-_Sun_set_view.jpg"), alt: ["Sunset at Radhanagar Beach, Havelock Island", "राधानगर बीचवरील सूर्यास्त, हॅवलॉक"] },
      { id: "himachal", name: ["Himachal Pradesh", "हिमाचल प्रदेश"], places: [["Shimla", "शिमला"], ["Manali", "मनाली"], ["Solang Valley", "सोलंग व्हॅली"], ["Dharamshala", "धर्मशाला"], ["Dalhousie", "डलहौसी"]],
        img: wiki("f/f1", "Solang_Valley_%2CManali%2C_Himachal_Pardes%2C_India.JPG"), alt: ["Solang Valley near Manali", "मनालीजवळील सोलंग व्हॅली"] },
      { id: "ladakh", name: ["Ladakh", "लडाख"], places: [["Leh", "लेह"], ["Nubra Valley", "नुब्रा व्हॅली"], ["Pangong Tso", "पँगाँग त्सो"], ["Thikse Monastery", "थिकसे मठ"]],
        img: wiki("e/e5", "Thikse_Monastery_.jpg"), alt: ["Thikse Monastery, Ladakh", "थिकसे मठ, लडाख"] },
      { id: "jammu-kashmir", name: ["Jammu & Kashmir", "जम्मू आणि काश्मीर"], places: [["Srinagar", "श्रीनगर"], ["Gulmarg", "गुलमर्ग"], ["Pahalgam", "पहलगाम"], ["Sonamarg", "सोनमर्ग"], ["Vaishno Devi", "वैष्णोदेवी"]],
        img: wiki("e/e1", "Dal_Lake_Hazratbal_Srinagar.jpg"), alt: ["Dal Lake, Srinagar", "दल सरोवर, श्रीनगर"] },
      { id: "madhya-pradesh", name: ["Madhya Pradesh", "मध्य प्रदेश"], places: [["Ujjain", "उज्जैन"], ["Omkareshwar", "ओंकारेश्वर"], ["Khajuraho", "खजुराहो"], ["Pachmarhi", "पचमढी"], ["Bhedaghat", "भेडाघाट"]],
        img: wiki("e/e7", "1_Khajuraho.jpg"), alt: ["Temples at Khajuraho", "खजुराहो येथील मंदिरे"] },
      { id: "odisha", name: ["Odisha", "ओडिशा"], places: [["Puri", "पुरी"], ["Konark", "कोणार्क"], ["Bhubaneswar", "भुवनेश्वर"], ["Chilika Lake", "चिल्का सरोवर"]],
        img: wiki("4/47", "Konarka_Temple.jpg"), alt: ["Konark Sun Temple", "कोणार्क सूर्यमंदिर"] },
      { id: "rajasthan", name: ["Rajasthan", "राजस्थान"], places: [["Jaipur", "जयपूर"], ["Udaipur", "उदयपूर"], ["Jodhpur", "जोधपूर"], ["Jaisalmer", "जैसलमेर"], ["Pushkar", "पुष्कर"]],
        img: wiki("4/41", "East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg"), alt: ["Hawa Mahal, Jaipur", "हवा महल, जयपूर"] },
      { id: "up-bihar", name: ["UP, Bihar", "उत्तर प्रदेश, बिहार"], places: [["Varanasi", "वाराणसी"], ["Ayodhya", "अयोध्या"], ["Prayagraj", "प्रयागराज"], ["Bodh Gaya", "बोधगया"], ["Nalanda", "नालंदा"]],
        img: wiki("a/ad", "Dasaswamedh_ghat-varanasi_india-andres_larin.jpg"), alt: ["Dashashwamedh Ghat, Varanasi", "दशाश्वमेध घाट, वाराणसी"] },
      { id: "north-golden-triangle", name: ["Other North & Golden Triangle", "इतर उत्तर भारत आणि गोल्डन ट्रँगल"], places: [["Delhi", "दिल्ली"], ["Agra", "आग्रा"], ["Jaipur", "जयपूर"], ["Mathura & Vrindavan", "मथुरा आणि वृंदावन"], ["Amritsar", "अमृतसर"]],
        img: wiki("1/1d", "Taj_Mahal_%28Edited%29.jpeg"), alt: ["Taj Mahal, Agra", "ताजमहाल, आग्रा"] },
      { id: "uttarakhand", name: ["Uttarakhand", "उत्तराखंड"], places: [["Haridwar", "हरिद्वार"], ["Rishikesh", "ऋषिकेश"], ["Kedarnath", "केदारनाथ"], ["Badrinath", "बद्रीनाथ"], ["Nainital", "नैनिताल"], ["Mussoorie", "मसुरी"]],
        img: wiki("5/56", "Kedarnath_Temple_in_Rainy_season.jpg"), alt: ["Kedarnath Temple", "केदारनाथ मंदिर"] },
      { id: "maharashtra", name: ["Maharashtra", "महाराष्ट्र"], places: [["Shirdi", "शिर्डी"], ["Ashtavinayak", "अष्टविनायक"], ["Pandharpur", "पंढरपूर"], ["Kolhapur", "कोल्हापूर"], ["Konkan", "कोकण"], ["Raigad", "रायगड"], ["Ajanta & Ellora", "अजिंठा आणि वेरूळ"]],
        img: wiki("c/ca", "Pratapgad_The_Fort_of_Valour.jpg"), alt: ["Pratapgad fort in the Sahyadri hills", "सह्याद्रीतील प्रतापगड"] },
      { id: "goa", name: ["Goa", "गोवा"], places: [["Calangute", "कळंगुट"], ["Old Goa churches", "जुन्या गोव्यातील चर्च"], ["Palolem", "पाळोळे"], ["Mangeshi Temple", "मंगेशी मंदिर"], ["Dudhsagar", "दूधसागर"]],
        img: wiki("9/9c", "Palolem_Beach%2C_South_Goa.jpg"), alt: ["Palolem Beach, South Goa", "पाळोळे बीच, दक्षिण गोवा"] }
    ],

    // Country list to be confirmed by the client.
    countries: [
      { id: "uae", name: ["United Arab Emirates", "संयुक्त अरब अमिराती"], places: [["Dubai", "दुबई"], ["Abu Dhabi", "अबू धाबी"]],
        img: unsplash("1512453979798-5ea266f8880c"), alt: ["Dubai skyline", "दुबई शहर"] },
      { id: "thailand", name: ["Thailand", "थायलंड"], places: [["Bangkok", "बँकॉक"], ["Pattaya", "पट्टाया"], ["Phuket", "फुकेत"], ["Krabi", "क्राबी"]],
        img: unsplash("1552465011-b4e21bf6e79a"), alt: ["Long-tail boats on a beach in Thailand", "थायलंडमधील समुद्रकिनाऱ्यावरील बोटी"] },
      { id: "singapore", name: ["Singapore", "सिंगापूर"], places: [["Marina Bay", "मरीना बे"], ["Sentosa", "सेंटोसा"], ["Gardens by the Bay", "गार्डन्स बाय द बे"]],
        img: unsplash("1525625293386-3f8f99389edd"), alt: ["Marina Bay, Singapore", "मरीना बे, सिंगापूर"] },
      { id: "indonesia", name: ["Indonesia", "इंडोनेशिया"], places: [["Bali", "बाली"], ["Ubud", "उबुद"], ["Tanah Lot", "तनाह लोट"]],
        img: unsplash("1537996194471-e657df975ab4"), alt: ["Lakeside temple in Bali", "बालीतील तलावाकाठचे मंदिर"] },
      { id: "maldives", name: ["Maldives", "मालदीव"], places: [["Malé", "माले"], ["Island resorts", "बेटांवरील रिसॉर्ट"]],
        img: unsplash("1514282401047-d79a71a590e8"), alt: ["Overwater villas in the Maldives", "मालदीवमधील पाण्यावरील व्हिला"] },
      { id: "france", name: ["France", "फ्रान्स"], places: [["Paris", "पॅरिस"], ["Eiffel Tower", "आयफेल टॉवर"]],
        img: wiki("a/a8", "Tour_Eiffel_Wikimedia_Commons.jpg"), alt: ["Eiffel Tower, Paris", "आयफेल टॉवर, पॅरिस"] }
    ]
  };
})();
