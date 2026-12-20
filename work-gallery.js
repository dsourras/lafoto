(() => {
  "use strict";

  const gallery = document.querySelector("[data-work-gallery]");
  if (!gallery) return;
  const portfolio = {"wedding":[["nat-3676",2400,1600,null,"Το ζευγάρι αγκαλιασμένο στο λιμάνι το βράδυ, με τα φώτα να καθρεφτίζονται στο νερό",[640,1280]],["mantz-4355",2000,1333,"mantz-4355.jpg"],["DSC09368",6000,4000,"DSC09368.jpg"],["volik-5004",2400,1600,null,"Το ζευγάρι κρατιέται από τα χέρια δίπλα στη θάλασσα, με το νυφικό να ανεμίζει",[640,1280]],["xar-4946",2400,1600,null,"Οι σιλουέτες του ζευγαριού κρατιούνται από το χέρι δίπλα στη θάλασσα στο ηλιοβασίλεμα",[640,1280]],["nat-3615",2400,1600,null,"Το ζευγάρι αγκαλιασμένο μπροστά σε γαλάζιο και λευκό τοίχο",[640,1280]],["volik-1140",2400,1600,null,"Ο γαμπρός χαμογελά καθώς οι φίλοι του τον βοηθούν με τη γραβάτα",[640,1280]],["il-4939",1333,2000,"il-4939.jpg"],["volik-5095",2400,1600,null,"Το ζευγάρι αγκαλιασμένο μπροστά σε μπλε πόρτα με κρεμαστά ροζ λουλούδια",[640,1280]],["vol-3942",6000,4000,"vol-3942.jpg"],["xar-4038",1600,2400,null,"Το ζευγάρι ακουμπά τα κεφάλια του δίπλα σε παλιό βαγόνι",[427,853]],["DSC09142",4000,6000,"DSC09142.jpg"],["volik-1120",1600,2400,null,"Ο γαμπρός δένει τη γραβάτα του στο φως του παραθύρου",[427,853]],["volik-4658",2400,1349,null,"Εναέρια λήψη του ζευγαριού ξαπλωμένου στη βοτσαλωτή ακτή δίπλα στα κύματα",[640,1280]],["volik-4725",1600,2400,null,"Η νύφη και ο γαμπρός περπατούν χέρι χέρι σε δρόμο ανάμεσα σε δέντρα",[427,853]],["volik-4837",2400,1600,null,"Το ζευγάρι στέκεται πλάτη με πλάτη μπροστά σε γκρι τοίχο",[640,1280]],["volik-4959",2400,1600,null,"Ο γαμπρός φιλά τη νύφη στο μέτωπο ανάμεσα σε πράσινα φύλλα",[640,1280]],["volik-5041",2400,1600,null,"Ο γαμπρός φτιάχνει το μανίκι του με τη νύφη στο φόντο",[640,1280]],["volik-5278",1600,2400,null,"Το ζευγάρι χαμογελά μπροστά σε τοίχο με γαλάζιες και λευκές ρίγες",[427,853]],["volik-5383",2400,1600,null,"Το ζευγάρι αντικριστά δίπλα στη θάλασσα στο σούρουπο",[640,1280]],["nat-2312",1600,2400,null,"Το ζευγάρι την ώρα του μυστηρίου, μέσα από τη γαλάζια καμάρα της εκκλησίας",[427,853]],["nat-3706",1536,1024,null,"Το ζευγάρι περπατά χέρι χέρι στην προκυμαία",[640,1280]],["volik-1327",1600,2400,null,"Λεπτομέρεια του γαμπρού που κουμπώνει το σακάκι του",[427,853]],["xar-4314",2400,1600,null,"Ο γαμπρός φιλά τη νύφη στο μάγουλο δίπλα σε κόκκινη πόρτα",[640,1280]],["il-5559",2000,1333,"il-5559.jpg"],["xar-1415",1600,2400,null,"Ο γαμπρός χαμογελά με γυαλιά ηλίου μπροστά σε κίτρινο τοίχο",[427,853]],["xar-1540",1600,2400,null,"Η νύφη χαμογελά με τη λευκή ρόμπα της πριν από τον γάμο",[427,853]],["xar-3624",2400,1600,null,"Η νύφη γελά στην πίστα με μωβ φωτισμό",[640,1280]],["xar-3515",2400,1600,null,"Καλεσμένοι χορεύουν κάτω από πολύχρωμα φώτα",[640,1280]],["xar-3860",2400,1350,null,"Το ζευγάρι κρατιέται από το χέρι σε λήψη από ψηλά, με την ουρά του νυφικού απλωμένη",[640,1280]],["xar-4063",2400,1350,null,"Το ζευγάρι ξαπλωμένο στην πετρώδη ακτή, φωτογραφημένο από ψηλά",[640,1280]],["xar-4092",2400,1600,null,"Η νύφη και ο γαμπρός περπατούν χέρι χέρι δίπλα σε παλιό βαγόνι",[640,1280]],["xar-4119",2400,1600,null,"Ο γαμπρός φτιάχνει τη γραβάτα του με τη νύφη στο φόντο",[640,1280]],["xar-4190",1600,2400,null,"Το ζευγάρι αγκαλιασμένο μπροστά σε πράσινο τοίχο",[427,853]],["xar-4389",2400,1600,null,"Το ζευγάρι περπατά χέρι χέρι μπροστά σε πέτρινα κτίρια",[640,1280]],["xar-4416",2400,1600,null,"Το ζευγάρι μπροστά σε παλιές ξύλινες πόρτες",[640,1280]],["xar-4928",2400,1600,null,"Η νύφη και ο γαμπρός περπατούν σε ελαιώνα με το φως του ήλιου",[640,1280]],["mantz-3964",1333,2000,"mantz-3964.jpg"],["vol-3296",6000,4000,"vol-3296.jpg"],["DSC09459",4000,6000,"DSC09459.jpg"],["nat-1282",1600,2400,null,"Ο γαμπρός χαμογελά με γυαλιά ηλίου μπροστά σε λευκό τοίχο",[427,853]],["nat-1318",1600,2400,null,"Ο γαμπρός κρατά τα πέτα του σακακιού του σε κοντινό πλάνο",[427,853]],["nat-1343",2400,1600,null,"Κοντινό πορτρέτο του γαμπρού με γυαλιά ηλίου",[640,1280]],["nat-2302",2400,1600,null,"Το ζευγάρι στην εκκλησία, με τη γαλάζια πόρτα εκτός εστίασης",[640,1280]],["nat-2321",2400,1600,null,"Η νύφη χαμογελά κοιτώντας προς το παιδί στην εκκλησία",[640,1280]],["nat-3744",1536,1024,null,"Το ζευγάρι αγκαλιασμένο κάτω από τα ζεστά φώτα",[640,1280]],["nat-3764",1536,1024,null,"Οι νεόνυμφοι αγκαλιά δίπλα στα ψαροκάικα",[640,1280]],["avr-1116",4000,2667,"avr-1116.jpg"],["avr-1475",4000,2667,"avr-1475.jpg"],["avr-4605",4000,6000,"avr-4605.jpg"],["avr-4609",4000,6000,"avr-4609.jpg"],["avr-4617",6000,4000,"avr-4617.jpg"],["avr-4622",6000,4000,"avr-4622.jpg"],["avr-4634",4000,6000,"avr-4634.jpg"],["avr-4637",4000,6000,"avr-4637.jpg"],["avr-4650",4000,6000,"avr-4650.jpg"],["avr-4662",4000,6000,"avr-4662.jpg"],["avr-4668",4000,6000,"avr-4668.jpg"],["avr-4670",4000,6000,"avr-4670.jpg"],["avr-4674",4000,6000,"avr-4674.jpg"],["avr-4691",4000,6000,"avr-4691.jpg"],["avr-4700",6000,4000,"avr-4700.jpg"],["avr-4754",6000,4000,"avr-4754.jpg"],["avr-4757",6000,4000,"avr-4757.jpg"],["avr-4764",4000,6000,"avr-4764.jpg"],["avr-4778",6000,4000,"avr-4778.jpg"],["avr-4785",4000,6000,"avr-4785.jpg"],["avr-4800",6000,4000,"avr-4800.jpg"],["avr-4827",4000,6000,"avr-4827.jpg"],["avr-4834",4000,6000,"avr-4834.jpg"],["avr-4852",4000,6000,"avr-4852.jpg"],["avr-4865",6000,4000,"avr-4865.jpg"],["avr-4887",6000,4000,"avr-4887.jpg"],["avr-4897",6000,4000,"avr-4897.jpg"],["avr-4928",6000,4000,"avr-4928.jpg"],["avr-4940",6000,4000,"avr-4940.jpg"],["avr-4990",6000,4000,"avr-4990.jpg"],["avr-5013",6000,4000,"avr-5013.jpg"],["avr-5021",4000,6000,"avr-5021.jpg"],["avr-5026",4000,6000,"avr-5026.jpg"],["avr-5034",6000,4000,"avr-5034.jpg"],["avr-5041",6000,4000,"avr-5041.jpg"],["avr-5091",6000,4000,"avr-5091.jpg"],["avr-5106",4000,6000,"avr-5106.jpg"],["avr-5118",6000,4000,"avr-5118.jpg"],["avr-5128",6000,4000,"avr-5128.jpg"],["avr-5139",6000,4000,"avr-5139.jpg"],["avr-5148",6000,4000,"avr-5148.jpg"],["avr-5153",6000,4000,"avr-5153.jpg"],["avr-5158",6000,4000,"avr-5158.jpg"],["avr-5163",6000,4000,"avr-5163.jpg"],["avr-5172",6000,4000,"avr-5172.jpg"],["avr-5175",6000,4000,"avr-5175.jpg"],["DSC00587",6000,4000,"DSC00587.jpg"],["DSC00616",4000,6000,"DSC00616.jpg"],["DSC00620",4000,6000,"DSC00620.jpg"],["DSC00626",6000,4000,"DSC00626.jpg"],["DSC00629",6000,4000,"DSC00629.jpg"],["DSC00631",6000,4000,"DSC00631.jpg"],["DSC03565",3722,2499,"DSC03565.jpg"],["DSC09149",4000,6000,"DSC09149.jpg"],["DSC09242",6000,4000,"DSC09242.jpg"],["DSC09266",4000,6000,"DSC09266.jpg"],["DSC09286",6000,4000,"DSC09286.jpg"],["DSC09306",6000,4000,"DSC09306.jpg"],["DSC09310",6000,4000,"DSC09310.jpg"],["DSC09319",6000,4000,"DSC09319.jpg"],["DSC09352",6000,4000,"DSC09352.jpg"],["DSC09365",6000,4000,"DSC09365.jpg"],["DSC09402",6000,4000,"DSC09402.jpg"],["DSC09407",6000,4000,"DSC09407.jpg"],["DSC09412",6000,4000,"DSC09412.jpg"],["DSC09421",6000,4000,"DSC09421.jpg"],["DSC09426",6000,4000,"DSC09426.jpg"],["DSC09437",4000,6000,"DSC09437.jpg"],["DSC09453",4000,6000,"DSC09453.jpg"],["gone-1452",3888,2592,"gone-1452.jpg"],["gone-1806",2592,3888,"gone-1806.jpg"],["il-1105",1333,2000,"il-1105.jpg"],["il-1204",1333,2000,"il-1204.jpg"],["il-1207",2000,1333,"il-1207.jpg"],["il-1250",1333,2000,"il-1250.jpg"],["il-1268",1333,2000,"il-1268.jpg"],["il-1279",2000,1333,"il-1279.jpg"],["il-1532",1333,2000,"il-1532.jpg"],["il-2540",2000,1333,"il-2540.jpg"],["il-2810",1333,2000,"il-2810.jpg"],["il-2872",1333,2000,"il-2872.jpg"],["il-4281",2000,1333,"il-4281.jpg"],["il-4660",2000,1333,"il-4660.jpg"],["il-4661",1333,2000,"il-4661.jpg"],["il-4688",1333,2000,"il-4688.jpg"],["il-4713",1333,2000,"il-4713.jpg"],["il-4749",2000,1333,"il-4749.jpg"],["il-4794",1333,2000,"il-4794.jpg"],["il-4799",2000,1333,"il-4799.jpg"],["il-4802",2000,1333,"il-4802.jpg"],["il-4807",2000,1333,"il-4807.jpg"],["il-4818",2000,1333,"il-4818.jpg"],["il-4947",1333,2000,"il-4947.jpg"],["il-4956",1333,2000,"il-4956.jpg"],["il-4961",1333,2000,"il-4961.jpg"],["il-4972",1333,2000,"il-4972.jpg"],["il-4993",2000,1333,"il-4993.jpg"],["il-5002",1333,2000,"il-5002.jpg"],["il-5021",2000,1333,"il-5021.jpg"],["il-5044",1333,2000,"il-5044.jpg"],["il-5086",1334,2000,"il-5086.jpg"],["il-5291",2000,1333,"il-5291.jpg"],["il-5333",2000,1333,"il-5333.jpg"],["il-5355",2000,1333,"il-5355.jpg"],["il-5378",1333,2000,"il-5378.jpg"],["il-5397",2000,1333,"il-5397.jpg"],["il-5441",2000,1333,"il-5441.jpg"],["il-5453",2000,1333,"il-5453.jpg"],["il-5478",2000,1333,"il-5478.jpg"],["il-5497",2000,1333,"il-5497.jpg"],["il-5522",1333,2000,"il-5522.jpg"],["il-5567",2000,1333,"il-5567.jpg"],["il-5590",2000,1333,"il-5590.jpg"],["il-5631_pp",2000,1333,"il-5631_pp.jpg"],["IMG_0163",2110,1406,"IMG_0163.jpg"],["IMG_0180",4216,2802,"IMG_0180.jpg"],["mantz-3097",2000,1333,"mantz-3097.jpg"],["mantz-3140",2000,1333,"mantz-3140.jpg"],["mantz-3660",2000,1333,"mantz-3660.jpg"],["mantz-3672",2000,1333,"mantz-3672.jpg"],["mantz-3686",1333,2000,"mantz-3686.jpg"],["mantz-3702",1333,2000,"mantz-3702.jpg"],["mantz-3719",2000,1333,"mantz-3719.jpg"],["mantz-3724",1333,2000,"mantz-3724.jpg"],["mantz-3740",1333,2000,"mantz-3740.jpg"],["mantz-3744",2000,1333,"mantz-3744.jpg"],["mantz-3756",1333,2000,"mantz-3756.jpg"],["mantz-3772",2000,1333,"mantz-3772.jpg"],["mantz-3779",2000,1333,"mantz-3779.jpg"],["mantz-3797",1333,2000,"mantz-3797.jpg"],["mantz-3814",1333,2000,"mantz-3814.jpg"],["mantz-3820",2000,1333,"mantz-3820.jpg"],["mantz-3828",1333,2000,"mantz-3828.jpg"],["mantz-3839",2000,1333,"mantz-3839.jpg"],["mantz-3850",2000,1333,"mantz-3850.jpg"],["mantz-3855",2000,1333,"mantz-3855.jpg"],["mantz-3861",2000,1333,"mantz-3861.jpg"],["mantz-3872",1333,2000,"mantz-3872.jpg"],["mantz-3895",1333,2000,"mantz-3895.jpg"],["mantz-3921",1333,2000,"mantz-3921.jpg"],["mantz-3932",2000,1333,"mantz-3932.jpg"],["mantz-3939",2000,1333,"mantz-3939.jpg"],["mantz-3979",2000,1333,"mantz-3979.jpg"],["mantz-3986",1333,2000,"mantz-3986.jpg"],["mantz-4015",1333,2000,"mantz-4015.jpg"],["mantz-4024",2000,1333,"mantz-4024.jpg"],["mantz-4054",2000,1333,"mantz-4054.jpg"],["mantz-4192",2000,1333,"mantz-4192.jpg"],["mantz-4195",1333,2000,"mantz-4195.jpg"],["mantz-4305",2000,1333,"mantz-4305.jpg"],["mantz-4308",2000,1333,"mantz-4308.jpg"],["mantz-4417",2000,1333,"mantz-4417.jpg"],["mantz-4450",2000,1333,"mantz-4450.jpg"],["mantz-4494",2000,1333,"mantz-4494.jpg"],["mantz-4503",2000,1333,"mantz-4503.jpg"],["mantz-4521",2000,1333,"mantz-4521.jpg"],["ChatGPT Image 22 Σεπ 2026, 11_51_43 μ.μ.",1448,1086,"ChatGPT Image 22 Σεπ 2026, 11_51_43 μ.μ..png"],["ChatGPT Image 25 Αυγ 2026, 11_15_33 μ.μ.",1448,1086,"ChatGPT Image 25 Αυγ 2026, 11_15_33 μ.μ..png"],["ChatGPT Image 28 Αυγ 2026, 09_04_09 μ.μ.",1448,1086,"ChatGPT Image 28 Αυγ 2026, 09_04_09 μ.μ..png"],["DJI_0106",2250,4000,"DJI_0106.jpg"],["DJI_0168",4000,2250,"DJI_0168.jpg"],["DSC01614 (2)_LIGHT_FACE-LOCKED",2222,1481,"DSC01614 (2)_LIGHT_FACE-LOCKED.png"],["DSC02284 copy",6000,4000,"DSC02284 copy.jpg"],["err",1254,1254,"err.png"],["fds",1524,1012,"fds.png"],["gfd_dramatic_light_lamp_on",1536,1024,"gfd_dramatic_light_lamp_on.png"],["Εικόνα ChatGPT 1 Νοε 2026, 09_49_24 μ.μ",1536,1024,"Εικόνα ChatGPT 1 Νοε 2026, 09_49_24 μ.μ.png"],["Still0806_00001",1024,683,"Still0806_00001.png"],["Still0806_00003",3171,2114,"Still0806_00003.png"],["vol-3181",6000,4000,"vol-3181.jpg"],["vol-3389",6000,4000,"vol-3389.jpg"],["vol-3548",4000,6000,"vol-3548.jpg"],["vol-4094",6000,4000,"vol-4094.jpg"],["dal-3275-dark-gray-background-1536x1024",1536,1024,"dal-3275-dark-gray-background-1536x1024.png"]],"christening":[["DSC01453",2000,1333,"DSC01453.jpg","Χαμογελαστό παιδί με λευκά βαπτιστικά ρούχα καθισμένο στο γρασίδι δίπλα στο λευκό καπέλο του",[640,1280]],["agor_2290",4752,3168,"agor_2290.JPG"],["sak-1317",6000,4000,"sak-1317.jpg","Οι γονείς κρατούν το παιδί στην αγκαλιά τους ανάμεσα στα δέντρα",[640,1280]],["nat-1610",1600,2400,null,"Ζευγάρι κρατά στην αγκαλιά του το μωρό με τα λευκά βαπτιστικά",[427,853]],["pap-2520",2400,1600,null,"Δύο χαμογελαστά παιδάκια δίπλα στον κορμό ενός δέντρου",[640,1280]],["DSC01395",2000,1333,"DSC01395.jpg"],["sak-1356",4000,6000,"sak-1356.jpg"],["nat-1949",1600,2400,null,"Λευκά βαπτιστικά παπουτσάκια με φιόγκους ανάμεσα στα φύλλα",[427,853]],["nat-5937",2400,1600,null,"Χαμογελαστό παιδί με βαπτιστικό φόρεμα μπροστά σε ξύλινο τοίχο",[640,1280]],["siam-1164",2400,1600,null,"Χαμογελαστός πατέρας κρατά το παιδί στην αγκαλιά του",[640,1280]],["DSC03436",6000,4000,"DSC03436.jpg"],["xris-2428",6000,4000,"xris-2428.jpg"],["kos-1163",1600,2400,null,"Κοντινό πορτρέτο μωρού με σκούρα μπλε ρούχα",[427,853]],["il-5735",6000,4000,"il-5735.jpg"],["xris-1168",1600,2400,null,"Χαμογελαστό μωρό με γαλάζια σαλοπέτα στην αγκαλιά",[427,853]],["sak-1747",4000,6000,"sak-1747.jpg"],["pap-1235",1600,2400,null,"Χαμογελαστό παιδί με λευκά ρούχα μπροστά στο πράσινο",[427,853]],["DSC03776",5901,3934,"DSC03776.jpg"],["nat-1658",1600,2400,null,"Τρεις ενήλικες ποζάρουν μαζί με το μωρό στη βάπτιση",[427,853]],["nat-1942",1600,2400,null,"Λευκό βαπτιστικό φόρεμα κρεμασμένο ανάμεσα στα φύλλα",[427,853]],["nat-1951",1600,2400,null,"Ο σταυρός της βάπτισης πάνω σε πράσινο φύλλο",[427,853]],["nat-5486",2400,1600,null,"Δύο παιδιά καθισμένα στο γρασίδι κοιτούν την κάμερα",[640,1280]],["nat-5515",2400,1600,null,"Το μεγαλύτερο παιδί κοιτάζει το κοριτσάκι που κάθεται δίπλα του",[640,1280]],["nat-5637",2400,1600,null,"Χαμογελαστό κοριτσάκι με λευκό φόρεμα στο πλακόστρωτο",[640,1280]],["nat-5727",2400,1600,null,"Πορτρέτο παιδιού με λευκή κορδέλα μπροστά σε κίτρινο τοίχο",[640,1280]],["nat-5797",2400,1600,null,"Κοντινό πορτρέτο του κοριτσιού με λευκό φιόγκο",[640,1280]],["pap-1265",1600,2400,null,"Χαμογελαστό παιδί στην αγκαλιά, με λευκά ρούχα",[427,853]],["siam-1280",2400,1600,null,"Δύο παιδιά καθισμένα σε φωτεινή σκηνή δίπλα σε ψάθινο καλάθι",[640,1280]],["kos-1162",1600,2400,null,"Οικογενειακή στιγμή με το μωρό δίπλα στο παράθυρο της εκκλησίας",[427,853]],["xris-1496",2400,1600,null,"Τα παπουτσάκια της βάφτισης σε κοντινό πλάνο",[640,1280]],["pap-1379",2400,1600,null,"Δύο παιδιά καθισμένα δίπλα στο πέτρινο τοιχάκι",[640,1280]],["siam-1427",2400,1600,null,"Το παιδί κοιτάζει προς την κάμερα από την αγκαλιά της μητέρας του στην εκκλησία",[640,1280]],["kos-1418",2400,1600,null,"Οικογένεια με το μωρό στην αγκαλιά μπροστά στους καλεσμένους",[640,1280]],["xris-1536",2400,1600,null,"Χεράκι μωρού δίπλα σε ανοιχτό βιβλίο της τελετής",[640,1280]],["pap-2318",2400,1600,null,"Παιδί καθισμένο στο γρασίδι που χαμογελά κοιτώντας πίσω",[640,1280]],["siam-1705",2400,1600,null,"Το χέρι ενός μωρού μέσα στην παλάμη ενός ενήλικα",[640,1280]],["kos-1773",2400,1600,null,"Μωρό ξαπλωμένο στο γρασίδι, φωτογραφημένο από ψηλά",[640,1280]],["xris-1616",1600,2400,null,"Ενήλικας κρατά το παιδί δίπλα σε φωτεινό παράθυρο της εκκλησίας",[427,853]],["pap-2351",2400,1600,null,"Παιδί που χαμογελά και σηκώνει το χέρι στο κεφάλι",[640,1280]],["siam-2114",1600,2400,null,"Χαμογελαστό παιδί με λευκά ρούχα σε φωτισμένο πορτρέτο",[427,853]],["kos-1870",2400,1600,null,"Μωρό που ένας ενήλικας κρατά ψηλά, με πράσινο φόντο",[640,1280]],["xris-2073",1600,2400,null,"Οικογένεια με το παιδί στην αγκαλιά κάτω από την αψίδα της πόρτας",[427,853]],["pap-2436",2400,1600,null,"Παιδί με λευκά ρούχα καθισμένο στο πέτρινο δάπεδο",[640,1280]],["pap-2651",2400,1600,null,"Παιδί που χαμογελά στο φωτισμένο γρασίδι με σηκωμένο χέρι",[640,1280]],["pap-2673",2400,1600,null,"Χαμογελαστό παιδί καθισμένο στο γρασίδι ανάμεσα στα λουλούδια",[640,1280]],["nat-5424",2400,1600,null,"Χαμογελαστό κοριτσάκι με βαπτιστικό φόρεμα στο γρασίδι",[640,1280]],["DSC01512",2000,1333,"DSC01512.jpg"],["DSC01625",2000,1333,"DSC01625.jpg"],["DSC01673",2000,1333,"DSC01673.jpg"],["DSC01780",2000,1333,"DSC01780.jpg"],["DSC01803",2000,1333,"DSC01803.jpg"],["DSC03380",5478,3652,"DSC03380.jpg"],["DSC03539",5123,3415,"DSC03539.jpg"],["DSC03570",5126,3416,"DSC03570.jpg"],["DSC03666",4739,3159,"DSC03666.jpg"],["DSC03768",5567,3712,"DSC03768.jpg"],["sak-1236",4000,6000,"sak-1236.jpg"],["xris-2250",6000,4000,"xris-2250.jpg"],["xris-2283",6000,4000,"xris-2283.jpg"],["xris-2460",6000,4000,"xris-2460.jpg"],["xris-2535",6000,4000,"xris-2535.jpg"],["il-5702",6000,4000,"il-5702.jpg"],["il-5737",6000,4000,"il-5737.jpg"],["il-5859",6000,4000,"il-5859.jpg"],["il-5997",6000,4000,"il-5997.jpg"]]};
  const photos = portfolio[gallery.dataset.workGallery];
  const subject = gallery.dataset.workGallery === "wedding" ? "γάμου" : "βάπτισης";
  const grid = gallery.querySelector(".editorial-gallery-grid");
  const more = gallery.querySelector("[data-gallery-more]");
  const dialog = gallery.querySelector("dialog");
  const image = gallery.querySelector("#lightboxImage");
  const stage = gallery.querySelector(".lightbox-stage");
  const message = gallery.querySelector(".lightbox-message");
  const close = gallery.querySelector(".lightbox-close");
  const imageCache = new Map();
  let selected = 0;
  let requestId = 0;
  let trigger = null;
  let touch = null;

  const asset = (photo, size) => "/images/" + encodeURIComponent(photo[0]) + "-" + size + ".webp";

  function addPhotographs() {
    const start = gallery.querySelectorAll("[data-photo]").length;
    const end = Math.min(photos.length, start + 16);
    const items = document.createDocumentFragment();
    for (let i = start; i < end; i += 1) {
      const photo = photos[i];
      const link = document.createElement("a");
      const thumbnail = document.createElement("img");
      link.dataset.photo = String(i);
      link.href = asset(photo, 2400);
      const description = photo[4];
      const [smallWidth, mediumWidth] = photo[5] ?? [640, 1280];
      link.setAttribute("aria-label", description ? "Μεγέθυνση: " + description : "Μεγέθυνση φωτογραφίας " + subject + " " + (i + 1));
      thumbnail.src = asset(photo, 640);
      thumbnail.srcset = asset(photo, 640) + " " + smallWidth + "w, " + asset(photo, 1280) + " " + mediumWidth + "w";
      thumbnail.sizes = "(max-width: 520px) 90vw, 45vw";
      thumbnail.width = photo[1];
      thumbnail.height = photo[2];
      thumbnail.alt = description ?? "Φωτογραφία " + subject + " της Lafoto";
      thumbnail.loading = "lazy";
      thumbnail.decoding = "async";
      link.append(thumbnail);
      items.append(link);
    }
    grid.append(items);
    more.hidden = end >= photos.length;
    grid.querySelector('[data-photo="' + start + '"]')?.focus({ preventScroll: true });
  }

  function loadImage(src) {
    if (imageCache.has(src)) return imageCache.get(src);
    const request = new Promise((resolve, reject) => {
      const image = new Image();
      image.decoding = "async";
      image.onload = () => resolve(src);
      image.onerror = reject;
      image.src = src;
    });
    imageCache.set(src, request);
    request.catch(() => imageCache.delete(src));
    if (imageCache.size > 6) imageCache.delete(imageCache.keys().next().value);
    return request;
  }


  async function showPhotograph(index) {
    const shown = gallery.querySelectorAll("[data-photo]");
    selected = (index + shown.length) % shown.length;
    const photo = photos[selected];
    const currentRequest = ++requestId;
    image.alt = shown[selected].querySelector("img").alt;
    image.src = asset(photo, 640);
    message.textContent = "";
    try {
      const size = window.innerWidth < 700 ? 1280 : 2400;
      const fallback = photo[3] ? "/" + encodeURIComponent(photo[3]) : asset(photo, 640);
      const full = await loadImage(asset(photo, size)).catch(() => loadImage(fallback));
      if (requestId === currentRequest && dialog.open) image.src = full;
    } catch {
      if (requestId === currentRequest && !image.naturalWidth) message.textContent = "Η φωτογραφία δεν φορτώθηκε.";
    }
  }

  more.hidden = gallery.querySelectorAll("[data-photo]").length >= photos.length;
  more.addEventListener("click", addPhotographs);
  if (typeof dialog.showModal !== "function") return;

  gallery.addEventListener("click", event => {
    const link = event.target.closest("[data-photo]");
    if (!link || dialog.open || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    trigger = link;
    dialog.showModal();
    document.body.classList.add("viewer-open");
    close.focus({ preventScroll: true });
    showPhotograph(Number(link.dataset.photo));
  });
  close.addEventListener("click", () => dialog.close());
  gallery.querySelector("[data-previous]").addEventListener("click", () => showPhotograph(selected - 1));
  gallery.querySelector("[data-next]").addEventListener("click", () => showPhotograph(selected + 1));
  dialog.addEventListener("keydown", event => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    showPhotograph(selected + (event.key === "ArrowRight" ? 1 : -1));
  });
  dialog.addEventListener("close", () => {
    requestId += 1;
    document.body.classList.remove("viewer-open");
    image.removeAttribute("src");
    message.textContent = "";
    trigger?.focus({ preventScroll: true });
  });
  stage.addEventListener("click", event => {
    if (event.target === stage) dialog.close();
  });
  stage.addEventListener("pointerdown", event => {
    if (event.pointerType === "touch") touch = [event.clientX, event.clientY];
  });
  stage.addEventListener("pointerup", event => {
    if (!touch) return;
    const dx = event.clientX - touch[0];
    const dy = event.clientY - touch[1];
    touch = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      showPhotograph(selected + (dx < 0 ? 1 : -1));
    }
  });
  stage.addEventListener("pointercancel", () => { touch = null; });
})();
