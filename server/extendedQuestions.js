/**
 * Extended Questions Database
 * 
 * This file contains 200 questions per category for production use.
 * Questions are bilingual (English/Arabic) with RTL support.
 * 
 * TODO: Expand each category to 200 questions
 * Current: Sample questions provided
 */

const CATEGORIES = {
  GENERAL: {
    id: 'GENERAL',
    name: 'General Knowledge',
    nameAr: 'معرفة عامة',
    icon: '🧠',
    color: '#8b5cf6',
    timeLimit: 15, // seconds per question
    questions: [
      {
        question: "What is the capital of France?",
        questionAr: "ما هي عاصمة فرنسا؟",
        options: ["London", "Berlin", "Paris", "Madrid"],
        optionsAr: ["لندن", "برلين", "باريس", "مدريد"],
        correctIndex: 2
      },
      {
        question: "Who painted the Mona Lisa?",
        questionAr: "من رسم الموناليزا؟",
        options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"],
        optionsAr: ["مايكل أنجلو", "ليوناردو دا فينشي", "رافائيل", "دوناتيلو"],
        correctIndex: 1
      },
      {
        question: "What is the largest planet in our solar system?",
        questionAr: "ما هو أكبر كوكب في نظامنا الشمسي؟",
        options: ["Mars", "Jupiter", "Saturn", "Neptune"],
        optionsAr: ["المريخ", "المشتري", "زحل", "نبتون"],
        correctIndex: 1
      },
      {
        question: "In which year did World War II end?",
        questionAr: "في أي عام انتهت الحرب العالمية الثانية؟",
        options: ["1943", "1944", "1945", "1946"],
        optionsAr: ["١٩٤٣", "١٩٤٤", "١٩٤٥", "١٩٤٦"],
        correctIndex: 2
      },
      {
        question: "What is the chemical symbol for gold?",
        questionAr: "ما هو الرمز الكيميائي للذهب؟",
        options: ["Go", "Gd", "Au", "Ag"],
        optionsAr: ["Go", "Gd", "Au", "Ag"],
        correctIndex: 2
      },
      {
        question: "Who wrote 'Romeo and Juliet'?",
        questionAr: "من كتب 'روميو وجولييت'؟",
        options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
        optionsAr: ["تشارلز ديكنز", "ويليام شكسبير", "جين أوستن", "مارك توين"],
        correctIndex: 1
      },
      {
        question: "What is the speed of light?",
        questionAr: "ما هي سرعة الضوء؟",
        options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "200,000 km/s"],
        optionsAr: ["٣٠٠٬٠٠٠ كم/ث", "١٥٠٬٠٠٠ كم/ث", "٤٥٠٬٠٠٠ كم/ث", "٢٠٠٬٠٠٠ كم/ث"],
        correctIndex: 0
      },
      {
        question: "How many continents are there?",
        questionAr: "كم عدد القارات؟",
        options: ["5", "6", "7", "8"],
        optionsAr: ["٥", "٦", "٧", "٨"],
        correctIndex: 2
      },
      {
        question: "What is the smallest country in the world?",
        questionAr: "ما هي أصغر دولة في العالم؟",
        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
        optionsAr: ["موناكو", "الفاتيكان", "سان مارينو", "ليختنشتاين"],
        correctIndex: 1
      },
      {
        question: "Who invented the telephone?",
        questionAr: "من اخترع الهاتف؟",
        options: ["Thomas Edison", "Nikola Tesla", "Alexander Graham Bell", "Guglielmo Marconi"],
        optionsAr: ["توماس إديسون", "نيكولا تسلا", "ألكسندر جراهام بيل", "غولييلمو ماركوني"],
        correctIndex: 2
      },
      {
        question: "What is the currency of Japan?",
        questionAr: "ما هي عملة اليابان؟",
        options: ["Yuan", "Won", "Yen", "Ringgit"],
        optionsAr: ["يوان", "وون", "ين", "رينغيت"],
        correctIndex: 2
      },
      {
        question: "Which element has the atomic number 1?",
        questionAr: "أي عنصر له العدد الذري ١؟",
        options: ["Helium", "Hydrogen", "Lithium", "Oxygen"],
        optionsAr: ["هيليوم", "هيدروجين", "ليثيوم", "أكسجين"],
        correctIndex: 1
      },
      {
        question: "What is the tallest mountain in the world?",
        questionAr: "ما هو أعلى جبل في العالم؟",
        options: ["K2", "Kangchenjunga", "Mount Everest", "Lhotse"],
        optionsAr: ["كي٢", "كانغشينجونغا", "جبل إيفرست", "لوتسي"],
        correctIndex: 2
      },
      {
        question: "How many bones are in the human body?",
        questionAr: "كم عدد العظام في جسم الإنسان؟",
        options: ["186", "206", "226", "246"],
        optionsAr: ["١٨٦", "٢٠٦", "٢٢٦", "٢٤٦"],
        correctIndex: 1
      },
      {
        question: "What is the largest organ in the human body?",
        questionAr: "ما هو أكبر عضو في جسم الإنسان؟",
        options: ["Liver", "Brain", "Skin", "Heart"],
        optionsAr: ["الكبد", "الدماغ", "الجلد", "القلب"],
        correctIndex: 2
      },
      {
        question: "What year did the Titanic sink?",
        questionAr: "في أي عام غرقت تيتانيك؟",
        options: ["1910", "1912", "1914", "1916"],
        optionsAr: ["١٩١٠", "١٩١٢", "١٩١٤", "١٩١٦"],
        correctIndex: 1
      },
      {
        question: "What is the hardest natural substance on Earth?",
        questionAr: "ما هي أقسى مادة طبيعية على الأرض؟",
        options: ["Gold", "Iron", "Diamond", "Platinum"],
        optionsAr: ["الذهب", "الحديد", "الماس", "البلاتين"],
        correctIndex: 2
      },
      {
        question: "How many hearts does an octopus have?",
        questionAr: "كم عدد القلوب التي يمتلكها الأخطبوط؟",
        options: ["1", "2", "3", "4"],
        optionsAr: ["١", "٢", "٣", "٤"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Italy?",
        questionAr: "ما هي عاصمة إيطاليا؟",
        options: ["Milan", "Venice", "Rome", "Naples"],
        optionsAr: ["ميلانو", "البندقية", "روما", "نابولي"],
        correctIndex: 2
      },
      {
        question: "What is the symbol for potassium?",
        questionAr: "ما هو الرمز الكيميائي للبوتاسيوم؟",
        options: ["P", "K", "Po", "Pt"],
        optionsAr: ["P", "K", "Po", "Pt"],
        correctIndex: 1
      },
      {
        question: "Who was the first person to walk on the moon?",
        questionAr: "من كان أول شخص يمشي على القمر؟",
        options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "John Glenn"],
        optionsAr: ["باز ألدرين", "نيل أرمسترونج", "يوري غاغارين", "جون غلين"],
        correctIndex: 1
      },
      {
        question: "What is the largest mammal in the world?",
        questionAr: "ما هو أكبر حيوان ثديي في العالم؟",
        options: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
        optionsAr: ["الفيل الأفريقي", "الحوت الأزرق", "الزرافة", "الدب القطبي"],
        correctIndex: 1
      },
      {
        question: "How many colors are in a rainbow?",
        questionAr: "كم عدد ألوان قوس قزح؟",
        options: ["5", "6", "7", "8"],
        optionsAr: ["٥", "٦", "٧", "٨"],
        correctIndex: 2
      },
      {
        question: "What is the boiling point of water?",
        questionAr: "ما هي درجة غليان الماء؟",
        options: ["90°C", "100°C", "110°C", "120°C"],
        optionsAr: ["٩٠°س", "١٠٠°س", "١١٠°س", "١٢٠°س"],
        correctIndex: 1
      },
      {
        question: "Who painted the Sistine Chapel ceiling?",
        questionAr: "من رسم سقف كنيسة سيستين؟",
        options: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Caravaggio"],
        optionsAr: ["ليوناردو دا فينشي", "مايكل أنجلو", "رافائيل", "كارافاجيو"],
        correctIndex: 1
      },
      {
        question: "What is the longest river in Africa?",
        questionAr: "ما هو أطول نهر في أفريقيا؟",
        options: ["Congo", "Niger", "Nile", "Zambezi"],
        optionsAr: ["الكونغو", "النيجر", "النيل", "الزمبيزي"],
        correctIndex: 2
      },
      {
        question: "How many teeth does an adult human have?",
        questionAr: "كم عدد الأسنان لدى الإنسان البالغ؟",
        options: ["28", "30", "32", "34"],
        optionsAr: ["٢٨", "٣٠", "٣٢", "٣٤"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Spain?",
        questionAr: "ما هي عاصمة إسبانيا؟",
        options: ["Barcelona", "Madrid", "Seville", "Valencia"],
        optionsAr: ["برشلونة", "مدريد", "إشبيلية", "فالنسيا"],
        correctIndex: 1
      },
      {
        question: "What gas do plants absorb from the atmosphere?",
        questionAr: "ما الغاز الذي تمتصه النباتات من الغلاف الجوي؟",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        optionsAr: ["الأكسجين", "النيتروجين", "ثاني أكسيد الكربون", "الهيدروجين"],
        correctIndex: 2
      },
      {
        question: "Who wrote 'The Odyssey'?",
        questionAr: "من كتب 'الأوديسة'؟",
        options: ["Virgil", "Homer", "Sophocles", "Plato"],
        optionsAr: ["فيرجيل", "هوميروس", "سوفوكليس", "أفلاطون"],
        correctIndex: 1
      },
      {
        question: "What is the smallest planet in our solar system?",
        questionAr: "ما هو أصغر كوكب في نظامنا الشمسي؟",
        options: ["Mars", "Mercury", "Venus", "Pluto"],
        optionsAr: ["المريخ", "عطارد", "الزهرة", "بلوتو"],
        correctIndex: 1
      },
      {
        question: "How many sides does a hexagon have?",
        questionAr: "كم عدد أضلاع الشكل السداسي؟",
        options: ["5", "6", "7", "8"],
        optionsAr: ["٥", "٦", "٧", "٨"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Germany?",
        questionAr: "ما هي عاصمة ألمانيا؟",
        options: ["Munich", "Hamburg", "Berlin", "Frankfurt"],
        optionsAr: ["ميونخ", "هامبورغ", "برلين", "فرانكفورت"],
        correctIndex: 2
      },
      {
        question: "What is the largest island in the world?",
        questionAr: "ما هي أكبر جزيرة في العالم؟",
        options: ["Madagascar", "Greenland", "New Guinea", "Borneo"],
        optionsAr: ["مدغشقر", "غرينلاند", "غينيا الجديدة", "بورنيو"],
        correctIndex: 1
      },
      {
        question: "Who discovered penicillin?",
        questionAr: "من اكتشف البنسلين؟",
        options: ["Louis Pasteur", "Marie Curie", "Alexander Fleming", "Jonas Salk"],
        optionsAr: ["لويس باستور", "ماري كوري", "ألكسندر فليمنغ", "جوناس سولك"],
        correctIndex: 2
      },
      {
        question: "What is the freezing point of water?",
        questionAr: "ما هي درجة تجمد الماء؟",
        options: ["-10°C", "0°C", "10°C", "32°C"],
        optionsAr: ["-١٠°س", "٠°س", "١٠°س", "٣٢°س"],
        correctIndex: 1
      },
      {
        question: "How many strings does a standard guitar have?",
        questionAr: "كم عدد أوتار الغيتار القياسي؟",
        options: ["4", "5", "6", "7"],
        optionsAr: ["٤", "٥", "٦", "٧"],
        correctIndex: 2
      },
      {
        question: "What is the main language spoken in Brazil?",
        questionAr: "ما هي اللغة الرئيسية المتحدثة في البرازيل؟",
        options: ["Spanish", "Portuguese", "French", "English"],
        optionsAr: ["الإسبانية", "البرتغالية", "الفرنسية", "الإنجليزية"],
        correctIndex: 1
      },
      {
        question: "What is the largest bird in the world?",
        questionAr: "ما هو أكبر طائر في العالم؟",
        options: ["Eagle", "Ostrich", "Penguin", "Albatross"],
        optionsAr: ["النسر", "النعامة", "البطريق", "القطرس"],
        correctIndex: 1
      },
      {
        question: "Who invented the light bulb?",
        questionAr: "من اخترع المصباح الكهربائي؟",
        options: ["Nikola Tesla", "Thomas Edison", "Benjamin Franklin", "Alexander Bell"],
        optionsAr: ["نيكولا تسلا", "توماس إديسون", "بنجامين فرانكلين", "ألكسندر بيل"],
        correctIndex: 1
      },
      {
        question: "What is the currency of the United Kingdom?",
        questionAr: "ما هي عملة المملكة المتحدة؟",
        options: ["Euro", "Dollar", "Pound Sterling", "Franc"],
        optionsAr: ["اليورو", "الدولار", "الجنيه الإسترليني", "الفرنك"],
        correctIndex: 2
      },
      {
        question: "How many legs does a spider have?",
        questionAr: "كم عدد أرجل العنكبوت؟",
        options: ["6", "8", "10", "12"],
        optionsAr: ["٦", "٨", "١٠", "١٢"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Canada?",
        questionAr: "ما هي عاصمة كندا؟",
        options: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
        optionsAr: ["تورونتو", "فانكوفر", "أوتاوا", "مونتريال"],
        correctIndex: 2
      },
      {
        question: "What planet is known as the Red Planet?",
        questionAr: "ما الكوكب المعروف بالكوكب الأحمر؟",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        optionsAr: ["الزهرة", "المريخ", "المشتري", "زحل"],
        correctIndex: 1
      },
      {
        question: "Who wrote 'Hamlet'?",
        questionAr: "من كتب 'هاملت'؟",
        options: ["Charles Dickens", "William Shakespeare", "Oscar Wilde", "Ernest Hemingway"],
        optionsAr: ["تشارلز ديكنز", "ويليام شكسبير", "أوسكار وايلد", "إرنست همنغواي"],
        correctIndex: 1
      },
      {
        question: "What is the largest waterfall in the world?",
        questionAr: "ما هي أكبر شلالات في العالم؟",
        options: ["Niagara Falls", "Victoria Falls", "Angel Falls", "Iguazu Falls"],
        optionsAr: ["شلالات نياجرا", "شلالات فيكتوريا", "شلالات أنجل", "شلالات إجوازو"],
        correctIndex: 2
      },
      {
        question: "How many minutes are in a day?",
        questionAr: "كم عدد الدقائق في اليوم؟",
        options: ["1200", "1440", "1600", "1800"],
        optionsAr: ["١٢٠٠", "١٤٤٠", "١٦٠٠", "١٨٠٠"],
        correctIndex: 1
      },
      {
        question: "What is the national animal of Australia?",
        questionAr: "ما هو الحيوان الوطني لأستراليا؟",
        options: ["Koala", "Kangaroo", "Emu", "Platypus"],
        optionsAr: ["الكوالا", "الكنغر", "الإيمو", "خلد الماء"],
        correctIndex: 1
      },
      {
        question: "What is the chemical formula for water?",
        questionAr: "ما هي الصيغة الكيميائية للماء؟",
        options: ["H2O", "CO2", "O2", "H2O2"],
        optionsAr: ["H2O", "CO2", "O2", "H2O2"],
        correctIndex: 0
      },
      {
        question: "Who was the first president of the United States?",
        questionAr: "من كان أول رئيس للولايات المتحدة؟",
        options: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "John Adams"],
        optionsAr: ["توماس جيفرسون", "جورج واشنطن", "أبراهام لينكولن", "جون آدامز"],
        correctIndex: 1
      },
      {
        question: "What is the fastest land animal?",
        questionAr: "ما هو أسرع حيوان بري؟",
        options: ["Lion", "Cheetah", "Leopard", "Tiger"],
        optionsAr: ["الأسد", "الفهد", "النمر", "النمر البنغالي"],
        correctIndex: 1
      },
      {
        question: "How many days are in a leap year?",
        questionAr: "كم عدد الأيام في السنة الكبيسة؟",
        options: ["364", "365", "366", "367"],
        optionsAr: ["٣٦٤", "٣٦٥", "٣٦٦", "٣٦٧"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Russia?",
        questionAr: "ما هي عاصمة روسيا؟",
        options: ["St. Petersburg", "Moscow", "Kiev", "Minsk"],
        optionsAr: ["سانت بطرسبرغ", "موسكو", "كييف", "مينسك"],
        correctIndex: 1
      },
      {
        question: "What is the largest type of bear?",
        questionAr: "ما هو أكبر نوع من الدببة؟",
        options: ["Grizzly Bear", "Polar Bear", "Black Bear", "Panda Bear"],
        optionsAr: ["الدب الرمادي", "الدب القطبي", "الدب الأسود", "دب الباندا"],
        correctIndex: 1
      },
      {
        question: "Who painted 'Starry Night'?",
        questionAr: "من رسم 'الليلة النجمية'؟",
        options: ["Claude Monet", "Vincent van Gogh", "Pablo Picasso", "Salvador Dalí"],
        optionsAr: ["كلود مونيه", "فينسنت فان جوخ", "بابلو بيكاسو", "سلفادور دالي"],
        correctIndex: 1
      },
      {
        question: "What is the main ingredient in guacamole?",
        questionAr: "ما هو المكون الرئيسي في الجواكامولي؟",
        options: ["Tomato", "Avocado", "Pepper", "Onion"],
        optionsAr: ["الطماطم", "الأفوكادو", "الفلفل", "البصل"],
        correctIndex: 1
      },
      {
        question: "How many states are in the USA?",
        questionAr: "كم عدد الولايات في الولايات المتحدة الأمريكية؟",
        options: ["48", "49", "50", "51"],
        optionsAr: ["٤٨", "٤٩", "٥٠", "٥١"],
        correctIndex: 2
      },
      {
        question: "What is the largest desert in Africa?",
        questionAr: "ما هي أكبر صحراء في أفريقيا؟",
        options: ["Kalahari", "Sahara", "Namib", "Arabian"],
        optionsAr: ["كالاهاري", "الصحراء الكبرى", "ناميب", "الصحراء العربية"],
        correctIndex: 1
      },
      {
        question: "What year did Columbus discover America?",
        questionAr: "في أي عام اكتشف كولومبوس أمريكا؟",
        options: ["1492", "1500", "1485", "1510"],
        optionsAr: ["١٤٩٢", "١٥٠٠", "١٤٨٥", "١٥١٠"],
        correctIndex: 0
      },
      {
        question: "What is the smallest bone in the human body?",
        questionAr: "ما هي أصغر عظمة في جسم الإنسان؟",
        options: ["Stapes", "Femur", "Tibia", "Radius"],
        optionsAr: ["الركابي", "الفخذ", "الظنبوب", "الكعبرة"],
        correctIndex: 0
      },
      {
        question: "Who was the Greek god of war?",
        questionAr: "من كان إله الحرب اليوناني؟",
        options: ["Zeus", "Apollo", "Ares", "Hades"],
        optionsAr: ["زيوس", "أبولو", "آريس", "هاديس"],
        correctIndex: 2
      },
      {
        question: "What is the largest fish in the ocean?",
        questionAr: "ما هي أكبر سمكة في المحيط؟",
        options: ["Great White Shark", "Whale Shark", "Manta Ray", "Tuna"],
        optionsAr: ["القرش الأبيض", "قرش الحوت", "شفنين مانتا", "التونة"],
        correctIndex: 1
      },
      {
        question: "What does DNA stand for?",
        questionAr: "ماذا يعني DNA؟",
        options: ["Deoxyribonucleic Acid", "Diatomic Nucleic Acid", "Dynamic Nuclear Acid", "Double Nitrogen Acid"],
        optionsAr: ["حمض ديوكسي ريبونوكليك", "حمض نووي ثنائي الذرة", "حمض نووي ديناميكي", "حمض نيتروجين مزدوج"],
        correctIndex: 0
      },
      {
        question: "What is the capital of Greece?",
        questionAr: "ما هي عاصمة اليونان؟",
        options: ["Sparta", "Athens", "Thessaloniki", "Corinth"],
        optionsAr: ["سبارتا", "أثينا", "ثيسالونيكي", "كورنثوس"],
        correctIndex: 1
      },
      {
        question: "How many players are on a basketball team?",
        questionAr: "كم عدد اللاعبين في فريق كرة السلة؟",
        options: ["4", "5", "6", "7"],
        optionsAr: ["٤", "٥", "٦", "٧"],
        correctIndex: 1
      },
      {
        question: "What is the longest bone in the human body?",
        questionAr: "ما هي أطول عظمة في جسم الإنسان؟",
        options: ["Humerus", "Tibia", "Femur", "Spine"],
        optionsAr: ["العضد", "الظنبوب", "الفخذ", "العمود الفقري"],
        correctIndex: 2
      },
      {
        question: "Who wrote '1984'?",
        questionAr: "من كتب '١٩٨٤'؟",
        options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "Isaac Asimov"],
        optionsAr: ["ألدوس هكسلي", "جورج أورويل", "راي برادبري", "إسحاق أسيموف"],
        correctIndex: 1
      },
      {
        question: "What is the tallest building in the world?",
        questionAr: "ما هو أطول مبنى في العالم؟",
        options: ["Shanghai Tower", "Burj Khalifa", "Abraj Al-Bait", "Ping An Finance Centre"],
        optionsAr: ["برج شنغهاي", "برج خليفة", "أبراج البيت", "مركز بينغ آن المالي"],
        correctIndex: 1
      },
      {
        question: "What is the national flower of Japan?",
        questionAr: "ما هي الزهرة الوطنية لليابان؟",
        options: ["Rose", "Lotus", "Cherry Blossom", "Chrysanthemum"],
        optionsAr: ["الوردة", "اللوتس", "زهرة الكرز", "الأقحوان"],
        correctIndex: 2
      },
      {
        question: "How many minutes are in an hour?",
        questionAr: "كم عدد الدقائق في الساعة؟",
        options: ["50", "60", "70", "80"],
        optionsAr: ["٥٠", "٦٠", "٧٠", "٨٠"],
        correctIndex: 1
      },
      {
        question: "What is the largest country in South America?",
        questionAr: "ما هي أكبر دولة في أمريكا الجنوبية؟",
        options: ["Argentina", "Brazil", "Colombia", "Peru"],
        optionsAr: ["الأرجنتين", "البرازيل", "كولومبيا", "بيرو"],
        correctIndex: 1
      },
      {
        question: "Who invented the airplane?",
        questionAr: "من اخترع الطائرة؟",
        options: ["Wright Brothers", "Henry Ford", "Thomas Edison", "George Stephenson"],
        optionsAr: ["الأخوان رايت", "هنري فورد", "توماس إديسون", "جورج ستيفنسون"],
        correctIndex: 0
      },
      {
        question: "What is the main component of the Sun?",
        questionAr: "ما هو المكون الرئيسي للشمس؟",
        options: ["Helium", "Hydrogen", "Oxygen", "Carbon"],
        optionsAr: ["الهيليوم", "الهيدروجين", "الأكسجين", "الكربون"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Turkey?",
        questionAr: "ما هي عاصمة تركيا؟",
        options: ["Istanbul", "Ankara", "Izmir", "Bursa"],
        optionsAr: ["إسطنبول", "أنقرة", "إزمير", "بورصة"],
        correctIndex: 1
      },
      {
        question: "How many eyes does a bee have?",
        questionAr: "كم عدد عيون النحلة؟",
        options: ["2", "3", "5", "6"],
        optionsAr: ["٢", "٣", "٥", "٦"],
        correctIndex: 2
      },
      {
        question: "What is the world's most spoken language?",
        questionAr: "ما هي اللغة الأكثر تحدثاً في العالم؟",
        options: ["English", "Mandarin Chinese", "Spanish", "Hindi"],
        optionsAr: ["الإنجليزية", "الصينية الماندرين", "الإسبانية", "الهندية"],
        correctIndex: 1
      },
      {
        question: "What is the rarest blood type?",
        questionAr: "ما هي فصيلة الدم الأندر؟",
        options: ["O negative", "AB negative", "B negative", "A negative"],
        optionsAr: ["O السالب", "AB السالب", "B السالب", "A السالب"],
        correctIndex: 1
      },
      {
        question: "Who discovered gravity?",
        questionAr: "من اكتشف الجاذبية؟",
        options: ["Albert Einstein", "Isaac Newton", "Galileo Galilei", "Stephen Hawking"],
        optionsAr: ["ألبرت أينشتاين", "إسحاق نيوتن", "غاليليو غاليلي", "ستيفن هوكينغ"],
        correctIndex: 1
      },
      {
        question: "What is the smallest country in the world by population?",
        questionAr: "ما هي أصغر دولة في العالم من حيث عدد السكان؟",
        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
        optionsAr: ["موناكو", "الفاتيكان", "سان مارينو", "ليختنشتاين"],
        correctIndex: 1
      },
      {
        question: "What year did the Berlin Wall fall?",
        questionAr: "في أي عام سقط جدار برلين؟",
        options: ["1987", "1988", "1989", "1990"],
        optionsAr: ["١٩٨٧", "١٩٨٨", "١٩٨٩", "١٩٩٠"],
        correctIndex: 2
      },
      {
        question: "What is the largest continent?",
        questionAr: "ما هي أكبر قارة؟",
        options: ["Africa", "Asia", "North America", "Europe"],
        optionsAr: ["أفريقيا", "آسيا", "أمريكا الشمالية", "أوروبا"],
        correctIndex: 1
      },
      {
        question: "What is the currency of China?",
        questionAr: "ما هي عملة الصين؟",
        options: ["Yen", "Yuan", "Won", "Rupee"],
        optionsAr: ["الين", "اليوان", "الوون", "الروبية"],
        correctIndex: 1
      },
      {
        question: "How many chambers does the human heart have?",
        questionAr: "كم عدد غرف القلب البشري؟",
        options: ["2", "3", "4", "5"],
        optionsAr: ["٢", "٣", "٤", "٥"],
        correctIndex: 2
      },
      {
        question: "What is the most abundant gas in Earth's atmosphere?",
        questionAr: "ما هو الغاز الأكثر وفرة في الغلاف الجوي للأرض؟",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
        optionsAr: ["الأكسجين", "ثاني أكسيد الكربون", "النيتروجين", "الهيدروجين"],
        correctIndex: 2
      },
      {
        question: "Who was the first woman to win a Nobel Prize?",
        questionAr: "من كانت أول امرأة تفوز بجائزة نوبل؟",
        options: ["Marie Curie", "Mother Teresa", "Jane Addams", "Malala Yousafzai"],
        optionsAr: ["ماري كوري", "الأم تيريزا", "جين أدامز", "ملالا يوسفزاي"],
        correctIndex: 0
      },
      {
        question: "What is the fastest fish in the ocean?",
        questionAr: "ما هي أسرع سمكة في المحيط؟",
        options: ["Tuna", "Marlin", "Sailfish", "Swordfish"],
        optionsAr: ["التونة", "المارلين", "سمكة الشراع", "سمكة السيف"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Portugal?",
        questionAr: "ما هي عاصمة البرتغال؟",
        options: ["Porto", "Lisbon", "Braga", "Coimbra"],
        optionsAr: ["بورتو", "لشبونة", "براغا", "كويمبرا"],
        correctIndex: 1
      },
      {
        question: "How many stripes are on the American flag?",
        questionAr: "كم عدد الخطوط على العلم الأمريكي؟",
        options: ["11", "13", "15", "17"],
        optionsAr: ["١١", "١٣", "١٥", "١٧"],
        correctIndex: 1
      },
      {
        question: "What is the largest volcano in the world?",
        questionAr: "ما هو أكبر بركان في العالم؟",
        options: ["Mount Vesuvius", "Mount Fuji", "Mauna Loa", "Mount Etna"],
        optionsAr: ["جبل فيزوف", "جبل فوجي", "ماونا لوا", "جبل إتنا"],
        correctIndex: 2
      },
      {
        question: "Who wrote 'Pride and Prejudice'?",
        questionAr: "من كتب 'كبرياء وتحامل'؟",
        options: ["Charlotte Brontë", "Jane Austen", "Emily Brontë", "George Eliot"],
        optionsAr: ["شارلوت برونتي", "جين أوستن", "إميلي برونتي", "جورج إليوت"],
        correctIndex: 1
      },
      {
        question: "What is the deepest ocean trench?",
        questionAr: "ما هو أعمق خندق محيطي؟",
        options: ["Java Trench", "Mariana Trench", "Puerto Rico Trench", "Tonga Trench"],
        optionsAr: ["خندق جاوة", "خندق ماريانا", "خندق بورتوريكو", "خندق تونغا"],
        correctIndex: 1
      },
      {
        question: "How many time zones are there in the world?",
        questionAr: "كم عدد المناطق الزمنية في العالم؟",
        options: ["12", "24", "36", "48"],
        optionsAr: ["١٢", "٢٤", "٣٦", "٤٨"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Sweden?",
        questionAr: "ما هي عاصمة السويد؟",
        options: ["Oslo", "Copenhagen", "Stockholm", "Helsinki"],
        optionsAr: ["أوسلو", "كوبنهاغن", "ستوكهولم", "هلسنكي"],
        correctIndex: 2
      },
      {
        question: "Who was the first Roman emperor?",
        questionAr: "من كان أول إمبراطور روماني؟",
        options: ["Julius Caesar", "Augustus", "Nero", "Caligula"],
        optionsAr: ["يوليوس قيصر", "أغسطس", "نيرون", "كاليجولا"],
        correctIndex: 1
      },
      {
        question: "What is the largest lake in the world?",
        questionAr: "ما هي أكبر بحيرة في العالم؟",
        options: ["Lake Superior", "Caspian Sea", "Lake Victoria", "Lake Baikal"],
        optionsAr: ["بحيرة سوبيريور", "بحر قزوين", "بحيرة فيكتوريا", "بحيرة بايكال"],
        correctIndex: 1
      },
      {
        question: "What is the most widely practiced religion?",
        questionAr: "ما هي الديانة الأكثر ممارسة؟",
        options: ["Islam", "Christianity", "Hinduism", "Buddhism"],
        optionsAr: ["الإسلام", "المسيحية", "الهندوسية", "البوذية"],
        correctIndex: 1
      },
      {
        question: "How many planets are in our solar system?",
        questionAr: "كم عدد الكواكب في نظامنا الشمسي؟",
        options: ["7", "8", "9", "10"],
        optionsAr: ["٧", "٨", "٩", "١٠"],
        correctIndex: 1
      },
      {
        question: "What is the smallest ocean?",
        questionAr: "ما هو أصغر محيط؟",
        options: ["Indian Ocean", "Arctic Ocean", "Atlantic Ocean", "Southern Ocean"],
        optionsAr: ["المحيط الهندي", "المحيط المتجمد الشمالي", "المحيط الأطلسي", "المحيط الجنوبي"],
        correctIndex: 1
      },
      {
        question: "Who painted 'The Last Supper'?",
        questionAr: "من رسم 'العشاء الأخير'؟",
        options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Botticelli"],
        optionsAr: ["مايكل أنجلو", "ليوناردو دا فينشي", "رافائيل", "بوتيتشيلي"],
        correctIndex: 1
      },
      {
        question: "What is the currency of India?",
        questionAr: "ما هي عملة الهند؟",
        options: ["Rupee", "Yen", "Peso", "Dinar"],
        optionsAr: ["الروبية", "الين", "البيزو", "الدينار"],
        correctIndex: 0
      },
      {
        question: "How many wheels does a tricycle have?",
        questionAr: "كم عدد العجلات في الدراجة ثلاثية العجلات؟",
        options: ["2", "3", "4", "5"],
        optionsAr: ["٢", "٣", "٤", "٥"],
        correctIndex: 1
      },
      {
        question: "What is the hottest planet in our solar system?",
        questionAr: "ما هو أسخن كوكب في نظامنا الشمسي؟",
        options: ["Mercury", "Venus", "Mars", "Jupiter"],
        optionsAr: ["عطارد", "الزهرة", "المريخ", "المشتري"],
        correctIndex: 1
      },
      {
        question: "What year did the Berlin Wall fall?",
        questionAr: "في أي عام سقط جدار برلين؟",
        options: ["1987", "1988", "1989", "1990"],
        optionsAr: ["١٩٨٧", "١٩٨٨", "١٩٨٩", "١٩٩٠"],
        correctIndex: 2
      },
      {
        question: "What is the smallest bone in the human body?",
        questionAr: "ما هو أصغر عظم في جسم الإنسان؟",
        options: ["Stapes", "Femur", "Radius", "Tibia"],
        optionsAr: ["الركاب", "عظم الفخذ", "الكعبرة", "قصبة الساق"],
        correctIndex: 0
      },
      {
        question: "Who discovered penicillin?",
        questionAr: "من اكتشف البنسلين؟",
        options: ["Louis Pasteur", "Alexander Fleming", "Marie Curie", "Jonas Salk"],
        optionsAr: ["لويس باستور", "ألكسندر فليمنج", "ماري كوري", "جوناس سولك"],
        correctIndex: 1
      },
      {
        question: "What is the largest desert in the world?",
        questionAr: "ما هي أكبر صحراء في العالم؟",
        options: ["Sahara", "Antarctic", "Arabian", "Gobi"],
        optionsAr: ["الصحراء الكبرى", "القطب الجنوبي", "الربع الخالي", "غوبي"],
        correctIndex: 1
      },
      {
        question: "How many colors are in a rainbow?",
        questionAr: "كم عدد الألوان في قوس قزح؟",
        options: ["5", "6", "7", "8"],
        optionsAr: ["٥", "٦", "٧", "٨"],
        correctIndex: 2
      },
      {
        question: "What is the fastest land animal?",
        questionAr: "ما هو أسرع حيوان بري؟",
        options: ["Lion", "Cheetah", "Leopard", "Tiger"],
        optionsAr: ["الأسد", "الفهد", "النمر", "النمر البنغالي"],
        correctIndex: 1
      },
      {
        question: "Who wrote 'To Kill a Mockingbird'?",
        questionAr: "من كتب 'أن تقتل طائراً محاكياً'؟",
        options: ["Mark Twain", "Harper Lee", "F. Scott Fitzgerald", "Ernest Hemingway"],
        optionsAr: ["مارك توين", "هاربر لي", "ف. سكوت فيتزجيرالد", "إرنست همنغواي"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Australia?",
        questionAr: "ما هي عاصمة أستراليا؟",
        options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        optionsAr: ["سيدني", "ملبورن", "كانبرا", "بريسبان"],
        correctIndex: 2
      },
      {
        question: "How many strings does a standard guitar have?",
        questionAr: "كم عدد الأوتار في الغيتار القياسي؟",
        options: ["4", "5", "6", "7"],
        optionsAr: ["٤", "٥", "٦", "٧"],
        correctIndex: 2
      },
      {
        question: "What is the hardest natural substance on Earth?",
        questionAr: "ما هي أقسى مادة طبيعية على الأرض؟",
        options: ["Gold", "Iron", "Diamond", "Quartz"],
        optionsAr: ["الذهب", "الحديد", "الماس", "الكوارتز"],
        correctIndex: 2
      },
      {
        question: "Who painted the ceiling of the Sistine Chapel?",
        questionAr: "من رسم سقف كنيسة سيستين؟",
        options: ["Leonardo da Vinci", "Raphael", "Michelangelo", "Donatello"],
        optionsAr: ["ليوناردو دا فينشي", "رافائيل", "مايكل أنجلو", "دوناتيلو"],
        correctIndex: 2
      },
      {
        question: "What is the largest mammal in the world?",
        questionAr: "ما هو أكبر حيوان ثديي في العالم؟",
        options: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
        optionsAr: ["الفيل الأفريقي", "الحوت الأزرق", "الزرافة", "الدب القطبي"],
        correctIndex: 1
      },
      {
        question: "In which country were the Olympic Games invented?",
        questionAr: "في أي بلد اخترعت الألعاب الأولمبية؟",
        options: ["Italy", "Greece", "France", "Egypt"],
        optionsAr: ["إيطاليا", "اليونان", "فرنسا", "مصر"],
        correctIndex: 1
      },
      {
        question: "What is the main ingredient in guacamole?",
        questionAr: "ما هو المكون الرئيسي في الغواكامولي؟",
        options: ["Tomato", "Avocado", "Pepper", "Onion"],
        optionsAr: ["الطماطم", "الأفوكادو", "الفلفل", "البصل"],
        correctIndex: 1
      },
      {
        question: "How many continents are there?",
        questionAr: "كم عدد القارات؟",
        options: ["5", "6", "7", "8"],
        optionsAr: ["٥", "٦", "٧", "٨"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Canada?",
        questionAr: "ما هي عاصمة كندا؟",
        options: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
        optionsAr: ["تورنتو", "فانكوفر", "أوتاوا", "مونتريال"],
        correctIndex: 2
      },
      {
        question: "Who invented the telephone?",
        questionAr: "من اخترع الهاتف؟",
        options: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Benjamin Franklin"],
        optionsAr: ["توماس إديسون", "ألكسندر غراهام بيل", "نيكولا تيسلا", "بنجامين فرانكلين"],
        correctIndex: 1
      },
      {
        question: "What is the tallest building in the world?",
        questionAr: "ما هو أطول مبنى في العالم؟",
        options: ["Empire State Building", "Shanghai Tower", "Burj Khalifa", "One World Trade Center"],
        optionsAr: ["مبنى إمباير ستيت", "برج شنغهاي", "برج خليفة", "مركز التجارة العالمي"],
        correctIndex: 2
      },
      {
        question: "How many teeth does an adult human have?",
        questionAr: "كم عدد الأسنان لدى الإنسان البالغ؟",
        options: ["28", "30", "32", "34"],
        optionsAr: ["٢٨", "٣٠", "٣٢", "٣٤"],
        correctIndex: 2
      },
      {
        question: "What is the chemical formula for water?",
        questionAr: "ما هي الصيغة الكيميائية للماء؟",
        options: ["H2O", "CO2", "O2", "H2"],
        optionsAr: ["H2O", "CO2", "O2", "H2"],
        correctIndex: 0
      },
      {
        question: "Who was the first person to walk on the Moon?",
        questionAr: "من كان أول شخص يمشي على القمر؟",
        options: ["Buzz Aldrin", "Neil Armstrong", "Michael Collins", "Yuri Gagarin"],
        optionsAr: ["باز ألدرين", "نيل أرمسترونغ", "مايكل كولينز", "يوري غاغارين"],
        correctIndex: 1
      },
      {
        question: "What is the largest island in the world?",
        questionAr: "ما هي أكبر جزيرة في العالم؟",
        options: ["Madagascar", "Greenland", "New Guinea", "Borneo"],
        optionsAr: ["مدغشقر", "غرينلاند", "غينيا الجديدة", "بورنيو"],
        correctIndex: 1
      },
      {
        question: "What gas do plants absorb from the atmosphere?",
        questionAr: "ما هو الغاز الذي تمتصه النباتات من الغلاف الجوي؟",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        optionsAr: ["الأكسجين", "النيتروجين", "ثاني أكسيد الكربون", "الهيدروجين"],
        correctIndex: 2
      },
      {
        question: "Who wrote '1984'?",
        questionAr: "من كتب '١٩٨٤'؟",
        options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "Isaac Asimov"],
        optionsAr: ["ألدوس هكسلي", "جورج أورويل", "راي برادبري", "إسحاق أسيموف"],
        correctIndex: 1
      },
      {
        question: "What is the speed of light?",
        questionAr: "ما هي سرعة الضوء؟",
        options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "200,000 km/s"],
        optionsAr: ["٣٠٠,٠٠٠ كم/ث", "١٥٠,٠٠٠ كم/ث", "٤٥٠,٠٠٠ كم/ث", "٢٠٠,٠٠٠ كم/ث"],
        correctIndex: 0
      },
      {
        question: "What is the national sport of Japan?",
        questionAr: "ما هي الرياضة الوطنية لليابان؟",
        options: ["Judo", "Karate", "Sumo Wrestling", "Kendo"],
        optionsAr: ["الجودو", "الكاراتيه", "مصارعة السومو", "الكيندو"],
        correctIndex: 2
      },
      {
        question: "How many sides does a hexagon have?",
        questionAr: "كم عدد أضلاع الشكل السداسي؟",
        options: ["5", "6", "7", "8"],
        optionsAr: ["٥", "٦", "٧", "٨"],
        correctIndex: 1
      },
      {
        question: "What is the largest bird in the world?",
        questionAr: "ما هو أكبر طائر في العالم؟",
        options: ["Eagle", "Ostrich", "Albatross", "Condor"],
        optionsAr: ["النسر", "النعامة", "القطرس", "الكندور"],
        correctIndex: 1
      },
      {
        question: "Who discovered America?",
        questionAr: "من اكتشف أمريكا؟",
        options: ["Amerigo Vespucci", "Christopher Columbus", "Leif Erikson", "Ferdinand Magellan"],
        optionsAr: ["أمريكو فسبوتشي", "كريستوفر كولومبوس", "ليف إريكسون", "فرديناند ماجلان"],
        correctIndex: 1
      },
      {
        question: "What is the boiling point of water in Celsius?",
        questionAr: "ما هي درجة غليان الماء بالدرجة المئوية؟",
        options: ["90°C", "95°C", "100°C", "105°C"],
        optionsAr: ["٩٠°م", "٩٥°م", "١٠٠°م", "١٠٥°م"],
        correctIndex: 2
      },
      {
        question: "What instrument has 88 keys?",
        questionAr: "ما هي الآلة التي لديها ٨٨ مفتاحاً؟",
        options: ["Guitar", "Violin", "Piano", "Organ"],
        optionsAr: ["الغيتار", "الكمان", "البيانو", "الأورغن"],
        correctIndex: 2
      },
      {
        question: "What is the currency of the United Kingdom?",
        questionAr: "ما هي عملة المملكة المتحدة؟",
        options: ["Euro", "Dollar", "Pound Sterling", "Franc"],
        optionsAr: ["اليورو", "الدولار", "الجنيه الإسترليني", "الفرنك"],
        correctIndex: 2
      },
      {
        question: "How many bones are in the adult human body?",
        questionAr: "كم عدد العظام في جسم الإنسان البالغ؟",
        options: ["186", "206", "226", "246"],
        optionsAr: ["١٨٦", "٢٠٦", "٢٢٦", "٢٤٦"],
        correctIndex: 1
      },
      {
        question: "What is the largest country by area?",
        questionAr: "ما هي أكبر دولة من حيث المساحة؟",
        options: ["Canada", "China", "USA", "Russia"],
        optionsAr: ["كندا", "الصين", "الولايات المتحدة", "روسيا"],
        correctIndex: 3
      },
      {
        question: "Who invented the light bulb?",
        questionAr: "من اخترع المصباح الكهربائي؟",
        options: ["Nikola Tesla", "Thomas Edison", "Benjamin Franklin", "Alexander Graham Bell"],
        optionsAr: ["نيكولا تيسلا", "توماس إديسون", "بنجامين فرانكلين", "ألكسندر غراهام بيل"],
        correctIndex: 1
      },
      {
        question: "What is the smallest prime number?",
        questionAr: "ما هو أصغر عدد أولي؟",
        options: ["0", "1", "2", "3"],
        optionsAr: ["٠", "١", "٢", "٣"],
        correctIndex: 2
      },
      {
        question: "What planet is known as the Red Planet?",
        questionAr: "ما هو الكوكب المعروف بالكوكب الأحمر؟",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        optionsAr: ["الزهرة", "المريخ", "المشتري", "زحل"],
        correctIndex: 1
      },
      {
        question: "How many degrees are in a right angle?",
        questionAr: "كم عدد الدرجات في الزاوية القائمة؟",
        options: ["45", "60", "90", "180"],
        optionsAr: ["٤٥", "٦٠", "٩٠", "١٨٠"],
        correctIndex: 2
      },
      {
        question: "What is the longest river in Africa?",
        questionAr: "ما هو أطول نهر في أفريقيا؟",
        options: ["Congo", "Niger", "Zambezi", "Nile"],
        optionsAr: ["الكونغو", "النيجر", "الزمبيزي", "النيل"],
        correctIndex: 3
      },
      {
        question: "Who wrote 'Romeo and Juliet'?",
        questionAr: "من كتب 'روميو وجولييت'؟",
        options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Oscar Wilde"],
        optionsAr: ["تشارلز ديكنز", "ويليام شكسبير", "مارك توين", "أوسكار وايلد"],
        correctIndex: 1
      },
      {
        question: "What is the primary language spoken in Brazil?",
        questionAr: "ما هي اللغة الأساسية المستخدمة في البرازيل؟",
        options: ["Spanish", "Portuguese", "English", "French"],
        optionsAr: ["الإسبانية", "البرتغالية", "الإنجليزية", "الفرنسية"],
        correctIndex: 1
      },
      {
        question: "How many players are on a basketball team on the court?",
        questionAr: "كم عدد اللاعبين في فريق كرة السلة على الملعب؟",
        options: ["4", "5", "6", "7"],
        optionsAr: ["٤", "٥", "٦", "٧"],
        correctIndex: 1
      },
      {
        question: "What is the freezing point of water in Celsius?",
        questionAr: "ما هي درجة تجمد الماء بالدرجة المئوية؟",
        options: ["-5°C", "0°C", "5°C", "10°C"],
        optionsAr: ["-٥°م", "٠°م", "٥°م", "١٠°م"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Egypt?",
        questionAr: "ما هي عاصمة مصر؟",
        options: ["Alexandria", "Cairo", "Giza", "Luxor"],
        optionsAr: ["الإسكندرية", "القاهرة", "الجيزة", "الأقصر"],
        correctIndex: 1
      },
      {
        question: "How many days are in a leap year?",
        questionAr: "كم عدد الأيام في السنة الكبيسة؟",
        options: ["364", "365", "366", "367"],
        optionsAr: ["٣٦٤", "٣٦٥", "٣٦٦", "٣٦٧"],
        correctIndex: 2
      },
      {
        question: "What is the smallest country in the world?",
        questionAr: "ما هي أصغر دولة في العالم؟",
        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
        optionsAr: ["موناكو", "الفاتيكان", "سان مارينو", "ليختنشتاين"],
        correctIndex: 1
      },
      {
        question: "Who painted 'Starry Night'?",
        questionAr: "من رسم 'ليلة النجوم'؟",
        options: ["Pablo Picasso", "Vincent van Gogh", "Claude Monet", "Salvador Dali"],
        optionsAr: ["بابلو بيكاسو", "فينسنت فان غوخ", "كلود مونيه", "سلفادور دالي"],
        correctIndex: 1
      },
      {
        question: "What is the largest internal organ in the human body?",
        questionAr: "ما هو أكبر عضو داخلي في جسم الإنسان؟",
        options: ["Heart", "Brain", "Liver", "Lungs"],
        optionsAr: ["القلب", "الدماغ", "الكبد", "الرئتان"],
        correctIndex: 2
      },
      {
        question: "How many seconds are in an hour?",
        questionAr: "كم عدد الثواني في الساعة؟",
        options: ["3000", "3200", "3400", "3600"],
        optionsAr: ["٣٠٠٠", "٣٢٠٠", "٣٤٠٠", "٣٦٠٠"],
        correctIndex: 3
      },
      {
        question: "What is the symbol for potassium?",
        questionAr: "ما هو رمز البوتاسيوم؟",
        options: ["P", "K", "Po", "Pt"],
        optionsAr: ["P", "K", "Po", "Pt"],
        correctIndex: 1
      },
      {
        question: "Who developed the theory of relativity?",
        questionAr: "من طور نظرية النسبية؟",
        options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Stephen Hawking"],
        optionsAr: ["إسحاق نيوتن", "ألبرت أينشتاين", "غاليليو غاليلي", "ستيفن هوكينغ"],
        correctIndex: 1
      },
      {
        question: "What is the largest type of penguin?",
        questionAr: "ما هو أكبر نوع من البطريق؟",
        options: ["King Penguin", "Emperor Penguin", "Gentoo Penguin", "Adelie Penguin"],
        optionsAr: ["البطريق الملك", "البطريق الإمبراطور", "بطريق جينتو", "بطريق أديلي"],
        correctIndex: 1
      },
      {
        question: "How many minutes are in 24 hours?",
        questionAr: "كم عدد الدقائق في ٢٤ ساعة؟",
        options: ["1200", "1320", "1440", "1560"],
        optionsAr: ["١٢٠٠", "١٣٢٠", "١٤٤٠", "١٥٦٠"],
        correctIndex: 2
      },
      {
        question: "What is the national flower of Japan?",
        questionAr: "ما هي الزهرة الوطنية لليابان؟",
        options: ["Rose", "Tulip", "Cherry Blossom", "Lotus"],
        optionsAr: ["الوردة", "التوليب", "زهرة الكرز", "اللوتس"],
        correctIndex: 2
      },
      {
        question: "What does DNA stand for?",
        questionAr: "ماذا يعني DNA؟",
        options: ["Deoxyribonucleic Acid", "Digital Natural Algorithm", "Dual Nuclear Atom", "Dynamic Nucleic Array"],
        optionsAr: ["حمض ديوكسي ريبونوكليك", "خوارزمية طبيعية رقمية", "ذرة نووية مزدوجة", "مصفوفة نووية ديناميكية"],
        correctIndex: 0
      },
      {
        question: "How many legs does a spider have?",
        questionAr: "كم عدد أرجل العنكبوت؟",
        options: ["6", "8", "10", "12"],
        optionsAr: ["٦", "٨", "١٠", "١٢"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Spain?",
        questionAr: "ما هي عاصمة إسبانيا؟",
        options: ["Barcelona", "Madrid", "Seville", "Valencia"],
        optionsAr: ["برشلونة", "مدريد", "إشبيلية", "فالنسيا"],
        correctIndex: 1
      },
      {
        question: "Who was the first President of the United States?",
        questionAr: "من كان أول رئيس للولايات المتحدة؟",
        options: ["Thomas Jefferson", "George Washington", "John Adams", "Benjamin Franklin"],
        optionsAr: ["توماس جيفرسون", "جورج واشنطن", "جون آدامز", "بنجامين فرانكلين"],
        correctIndex: 1
      },
      {
        question: "What is the most widely spoken language in the world?",
        questionAr: "ما هي اللغة الأكثر انتشاراً في العالم؟",
        options: ["English", "Mandarin Chinese", "Spanish", "Hindi"],
        optionsAr: ["الإنجليزية", "الصينية الماندرين", "الإسبانية", "الهندية"],
        correctIndex: 1
      },
      {
        question: "How many hearts does an octopus have?",
        questionAr: "كم عدد القلوب لدى الأخطبوط؟",
        options: ["1", "2", "3", "4"],
        optionsAr: ["١", "٢", "٣", "٤"],
        correctIndex: 2
      },
      {
        question: "What is the rarest blood type?",
        questionAr: "ما هي أندر فصيلة دم؟",
        options: ["O negative", "AB negative", "B negative", "A negative"],
        optionsAr: ["O سالب", "AB سالب", "B سالب", "A سالب"],
        correctIndex: 1
      },
      {
        question: "What year did the Titanic sink?",
        questionAr: "في أي عام غرقت تيتانيك؟",
        options: ["1910", "1911", "1912", "1913"],
        optionsAr: ["١٩١٠", "١٩١١", "١٩١٢", "١٩١٣"],
        correctIndex: 2
      },
      {
        question: "What is the highest mountain in Africa?",
        questionAr: "ما هو أعلى جبل في أفريقيا؟",
        options: ["Mount Kenya", "Mount Kilimanjaro", "Mount Meru", "Mount Elgon"],
        optionsAr: ["جبل كينيا", "جبل كليمنجارو", "جبل ميرو", "جبل إلغون"],
        correctIndex: 1
      },
      {
        question: "How many zodiac signs are there?",
        questionAr: "كم عدد الأبراج الفلكية؟",
        options: ["10", "11", "12", "13"],
        optionsAr: ["١٠", "١١", "١٢", "١٣"],
        correctIndex: 2
      },
      {
        question: "What is the chemical symbol for silver?",
        questionAr: "ما هو الرمز الكيميائي للفضة؟",
        options: ["Si", "Ag", "Au", "S"],
        optionsAr: ["Si", "Ag", "Au", "S"],
        correctIndex: 1
      },
      {
        question: "Who wrote 'The Great Gatsby'?",
        questionAr: "من كتب 'غاتسبي العظيم'؟",
        options: ["Ernest Hemingway", "F. Scott Fitzgerald", "John Steinbeck", "William Faulkner"],
        optionsAr: ["إرنست همنغواي", "ف. سكوت فيتزجيرالد", "جون شتاينبك", "ويليام فوكنر"],
        correctIndex: 1
      },
      {
        question: "What is the largest type of shark?",
        questionAr: "ما هو أكبر نوع من أسماك القرش؟",
        options: ["Great White Shark", "Whale Shark", "Tiger Shark", "Hammerhead Shark"],
        optionsAr: ["القرش الأبيض الكبير", "قرش الحوت", "القرش النمري", "القرش المطرقة"],
        correctIndex: 1
      },
      {
        question: "How many rings are on the Olympic flag?",
        questionAr: "كم عدد الحلقات على علم الأولمبياد؟",
        options: ["3", "4", "5", "6"],
        optionsAr: ["٣", "٤", "٥", "٦"],
        correctIndex: 2
      },
      {
        question: "What is the currency of Japan?",
        questionAr: "ما هي عملة اليابان؟",
        options: ["Yuan", "Won", "Yen", "Rupee"],
        optionsAr: ["اليوان", "الوون", "الين", "الروبية"],
        correctIndex: 2
      },
      {
        question: "What does HTTP stand for?",
        questionAr: "ماذا يعني HTTP؟",
        options: ["HyperText Transfer Protocol", "High Transfer Text Program", "Hyper Transfer Technical Protocol", "Host Transfer Text Protocol"],
        optionsAr: ["بروتوكول نقل النص التشعبي", "برنامج نقل نص عالي", "بروتوكول تقني للنقل الفائق", "بروتوكول نقل نص المضيف"],
        correctIndex: 0
      },
      {
        question: "What is the largest volcano in the solar system?",
        questionAr: "ما هو أكبر بركان في النظام الشمسي؟",
        options: ["Mount Vesuvius", "Mauna Loa", "Olympus Mons", "Mount Etna"],
        optionsAr: ["جبل فيزوف", "ماونا لوا", "جبل أوليمبوس", "جبل إتنا"],
        correctIndex: 2
      },
      {
        question: "How many chambers does the human heart have?",
        questionAr: "كم عدد حجرات القلب البشري؟",
        options: ["2", "3", "4", "5"],
        optionsAr: ["٢", "٣", "٤", "٥"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Italy?",
        questionAr: "ما هي عاصمة إيطاليا؟",
        options: ["Milan", "Venice", "Rome", "Florence"],
        optionsAr: ["ميلانو", "البندقية", "روما", "فلورنسا"],
        correctIndex: 2
      },
      {
        question: "Who invented the World Wide Web?",
        questionAr: "من اخترع الشبكة العنكبوتية العالمية؟",
        options: ["Bill Gates", "Steve Jobs", "Tim Berners-Lee", "Mark Zuckerberg"],
        optionsAr: ["بيل غيتس", "ستيف جوبز", "تيم بيرنرز لي", "مارك زوكربيرغ"],
        correctIndex: 2
      },
      {
        question: "What is the smallest planet in our solar system?",
        questionAr: "ما هو أصغر كوكب في نظامنا الشمسي؟",
        options: ["Mars", "Mercury", "Venus", "Pluto"],
        optionsAr: ["المريخ", "عطارد", "الزهرة", "بلوتو"],
        correctIndex: 1
      },
      {
        question: "How many Great Lakes are there in North America?",
        questionAr: "كم عدد البحيرات العظمى في أمريكا الشمالية؟",
        options: ["3", "4", "5", "6"],
        optionsAr: ["٣", "٤", "٥", "٦"],
        correctIndex: 2
      },
      {
        question: "What is the largest organ on the human body?",
        questionAr: "ما هو أكبر عضو على جسم الإنسان؟",
        options: ["Liver", "Brain", "Skin", "Lungs"],
        optionsAr: ["الكبد", "الدماغ", "الجلد", "الرئتان"],
        correctIndex: 2
      },
      {
        question: "Who painted 'The Scream'?",
        questionAr: "من رسم 'الصرخة'؟",
        options: ["Pablo Picasso", "Edvard Munch", "Salvador Dali", "Henri Matisse"],
        optionsAr: ["بابلو بيكاسو", "إدفارد مونش", "سلفادور دالي", "هنري ماتيس"],
        correctIndex: 1
      },
      {
        question: "What is the speed of sound?",
        questionAr: "ما هي سرعة الصوت؟",
        options: ["243 m/s", "343 m/s", "443 m/s", "543 m/s"],
        optionsAr: ["٢٤٣ م/ث", "٣٤٣ م/ث", "٤٤٣ م/ث", "٥٤٣ م/ث"],
        correctIndex: 1
      },
      {
        question: "How many moons does Mars have?",
        questionAr: "كم عدد أقمار المريخ؟",
        options: ["0", "1", "2", "3"],
        optionsAr: ["٠", "١", "٢", "٣"],
        correctIndex: 2
      },
      {
        question: "What is the largest waterfall in the world by flow rate?",
        questionAr: "ما هي أكبر شلالات في العالم من حيث معدل التدفق؟",
        options: ["Niagara Falls", "Victoria Falls", "Angel Falls", "Iguazu Falls"],
        optionsAr: ["شلالات نياجرا", "شلالات فيكتوريا", "شلالات أنجل", "شلالات إيغوازو"],
        correctIndex: 1
      },
      {
        question: "What is the main gas in Earth's atmosphere?",
        questionAr: "ما هو الغاز الرئيسي في الغلاف الجوي للأرض؟",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
        optionsAr: ["الأكسجين", "ثاني أكسيد الكربون", "النيتروجين", "الهيدروجين"],
        correctIndex: 2
      },
      {
        question: "Who composed 'The Four Seasons'?",
        questionAr: "من ألف 'الفصول الأربعة'؟",
        options: ["Mozart", "Bach", "Vivaldi", "Beethoven"],
        optionsAr: ["موزارت", "باخ", "فيفالدي", "بيتهوفن"],
        correctIndex: 2
      },
      {
        question: "What is the largest cat species?",
        questionAr: "ما هو أكبر نوع من القطط؟",
        options: ["Lion", "Tiger", "Leopard", "Jaguar"],
        optionsAr: ["الأسد", "النمر", "الفهد", "اليغور"],
        correctIndex: 1
      },
      {
        question: "How many sides does a pentagon have?",
        questionAr: "كم عدد أضلاع الشكل الخماسي؟",
        options: ["4", "5", "6", "7"],
        optionsAr: ["٤", "٥", "٦", "٧"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Russia?",
        questionAr: "ما هي عاصمة روسيا؟",
        options: ["St. Petersburg", "Moscow", "Kiev", "Minsk"],
        optionsAr: ["سانت بطرسبرغ", "موسكو", "كييف", "مينسك"],
        correctIndex: 1
      },
      {
        question: "What year did man first land on the Moon?",
        questionAr: "في أي عام هبط الإنسان على القمر لأول مرة؟",
        options: ["1967", "1968", "1969", "1970"],
        optionsAr: ["١٩٦٧", "١٩٦٨", "١٩٦٩", "١٩٧٠"],
        correctIndex: 2
      },
      {
        question: "What is the largest freshwater lake in the world?",
        questionAr: "ما هي أكبر بحيرة للمياه العذبة في العالم؟",
        options: ["Lake Victoria", "Lake Michigan", "Lake Superior", "Lake Baikal"],
        optionsAr: ["بحيرة فيكتوريا", "بحيرة ميشيغان", "بحيرة سوبيريور", "بحيرة بايكال"],
        correctIndex: 2
      },
      {
        question: "Who discovered gravity when an apple fell on his head?",
        questionAr: "من اكتشف الجاذبية عندما سقطت تفاحة على رأسه؟",
        options: ["Albert Einstein", "Isaac Newton", "Galileo Galilei", "Johannes Kepler"],
        optionsAr: ["ألبرت أينشتاين", "إسحاق نيوتن", "غاليليو غاليلي", "يوهانس كبلر"],
        correctIndex: 1
      },
      {
        question: "What is the deepest point in the ocean?",
        questionAr: "ما هي أعمق نقطة في المحيط؟",
        options: ["Puerto Rico Trench", "Java Trench", "Mariana Trench", "Tonga Trench"],
        optionsAr: ["خندق بورتوريكو", "خندق جاوة", "خندق ماريانا", "خندق تونغا"],
        correctIndex: 2
      },
      {
        question: "How many legs does an insect have?",
        questionAr: "كم عدد أرجل الحشرة؟",
        options: ["4", "6", "8", "10"],
        optionsAr: ["٤", "٦", "٨", "١٠"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Germany?",
        questionAr: "ما هي عاصمة ألمانيا؟",
        options: ["Munich", "Hamburg", "Berlin", "Frankfurt"],
        optionsAr: ["ميونخ", "هامبورغ", "برلين", "فرانكفورت"],
        correctIndex: 2
      },
      {
        question: "Who invented the airplane?",
        questionAr: "من اخترع الطائرة؟",
        options: ["Henry Ford", "Wright Brothers", "Thomas Edison", "Leonardo da Vinci"],
        optionsAr: ["هنري فورد", "الأخوان رايت", "توماس إديسون", "ليوناردو دا فينشي"],
        correctIndex: 1
      }
    ]
  },

  GEOGRAPHY: {
    id: 'GEOGRAPHY',
    name: 'Geography',
    nameAr: 'جغرافيا',
    icon: '🌍',
    color: '#10b981',
    timeLimit: 15, // seconds per question
    questions: [
      {
        question: "What is the largest ocean on Earth?",
        questionAr: "ما هو أكبر محيط على الأرض؟",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        optionsAr: ["الأطلسي", "الهندي", "المتجمد الشمالي", "الهادئ"],
        correctIndex: 3
      },
      {
        question: "Which country has the most population?",
        questionAr: "أي دولة لديها أكبر عدد سكان؟",
        options: ["India", "USA", "China", "Indonesia"],
        optionsAr: ["الهند", "الولايات المتحدة", "الصين", "إندونيسيا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Australia?",
        questionAr: "ما هي عاصمة أستراليا؟",
        options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        optionsAr: ["سيدني", "ملبورن", "كانبرا", "بريسبان"],
        correctIndex: 2
      },
      {
        question: "Which river is the longest in the world?",
        questionAr: "أي نهر هو الأطول في العالم؟",
        options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
        optionsAr: ["الأمازون", "النيل", "اليانغتسي", "الميسيسيبي"],
        correctIndex: 1
      },
      {
        question: "What is the largest desert in the world?",
        questionAr: "ما هي أكبر صحراء في العالم؟",
        options: ["Sahara", "Antarctic", "Arabian", "Gobi"],
        optionsAr: ["الصحراء الكبرى", "القطبية الجنوبية", "العربية", "غوبي"],
        correctIndex: 1
      },
      {
        question: "Which country is known as the Land of the Rising Sun?",
        questionAr: "أي دولة تُعرف بأرض الشمس المشرقة؟",
        options: ["China", "Korea", "Japan", "Thailand"],
        optionsAr: ["الصين", "كوريا", "اليابان", "تايلاند"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Egypt?",
        questionAr: "ما هي عاصمة مصر؟",
        options: ["Alexandria", "Cairo", "Luxor", "Giza"],
        optionsAr: ["الإسكندرية", "القاهرة", "الأقصر", "الجيزة"],
        correctIndex: 1
      },
      {
        question: "Which continent is the driest?",
        questionAr: "أي قارة هي الأكثر جفافاً؟",
        options: ["Africa", "Australia", "Antarctica", "Asia"],
        optionsAr: ["أفريقيا", "أستراليا", "القطب الجنوبي", "آسيا"],
        correctIndex: 2
      },
      {
        question: "What is the smallest continent?",
        questionAr: "ما هي أصغر قارة؟",
        options: ["Europe", "Australia", "Antarctica", "South America"],
        optionsAr: ["أوروبا", "أستراليا", "القطب الجنوبي", "أمريكا الجنوبية"],
        correctIndex: 1
      },
      {
        question: "Which country has the most lakes?",
        questionAr: "أي دولة لديها أكثر البحيرات؟",
        options: ["USA", "Canada", "Russia", "Finland"],
        optionsAr: ["الولايات المتحدة", "كندا", "روسيا", "فنلندا"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Saudi Arabia?",
        questionAr: "ما هي عاصمة المملكة العربية السعودية؟",
        options: ["Jeddah", "Mecca", "Riyadh", "Medina"],
        optionsAr: ["جدة", "مكة", "الرياض", "المدينة"],
        correctIndex: 2
      },
      {
        question: "Which ocean is the smallest?",
        questionAr: "أي محيط هو الأصغر؟",
        options: ["Indian", "Arctic", "Atlantic", "Southern"],
        optionsAr: ["الهندي", "المتجمد الشمالي", "الأطلسي", "الجنوبي"],
        correctIndex: 1
      },
      {
        question: "What is the largest country by area?",
        questionAr: "ما هي أكبر دولة من حيث المساحة؟",
        options: ["Canada", "China", "USA", "Russia"],
        optionsAr: ["كندا", "الصين", "الولايات المتحدة", "روسيا"],
        correctIndex: 3
      },
      {
        question: "Which mountain range separates Europe and Asia?",
        questionAr: "أي سلسلة جبال تفصل أوروبا عن آسيا؟",
        options: ["Alps", "Himalayas", "Ural", "Andes"],
        optionsAr: ["الألب", "الهيمالايا", "الأورال", "الأنديز"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Brazil?",
        questionAr: "ما هي عاصمة البرازيل؟",
        options: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"],
        optionsAr: ["ساو باولو", "ريو دي جانيرو", "برازيليا", "سلفادور"],
        correctIndex: 2
      },
      {
        question: "Which river flows through Paris?",
        questionAr: "أي نهر يتدفق عبر باريس؟",
        options: ["Thames", "Seine", "Rhine", "Danube"],
        optionsAr: ["التايمز", "السين", "الراين", "الدانوب"],
        correctIndex: 1
      },
      {
        question: "What is the largest country in Africa?",
        questionAr: "ما هي أكبر دولة في أفريقيا؟",
        options: ["Nigeria", "Egypt", "Algeria", "Sudan"],
        optionsAr: ["نيجيريا", "مصر", "الجزائر", "السودان"],
        correctIndex: 2
      },
      {
        question: "Which mountain range separates France and Spain?",
        questionAr: "أي سلسلة جبال تفصل فرنسا عن إسبانيا؟",
        options: ["Alps", "Pyrenees", "Apennines", "Carpathians"],
        optionsAr: ["الألب", "البرانس", "الأبينيني", "الكاربات"],
        correctIndex: 1
      },
      {
        question: "What is the capital of New Zealand?",
        questionAr: "ما هي عاصمة نيوزيلندا؟",
        options: ["Auckland", "Wellington", "Christchurch", "Hamilton"],
        optionsAr: ["أوكلاند", "ويلينغتون", "كرايستشيرش", "هاميلتون"],
        correctIndex: 1
      },
      {
        question: "Which sea is between Africa and Europe?",
        questionAr: "أي بحر يقع بين أفريقيا وأوروبا؟",
        options: ["Red Sea", "Black Sea", "Mediterranean Sea", "Caspian Sea"],
        optionsAr: ["البحر الأحمر", "البحر الأسود", "البحر الأبيض المتوسط", "بحر قزوين"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Thailand?",
        questionAr: "ما هي عاصمة تايلاند؟",
        options: ["Phuket", "Chiang Mai", "Bangkok", "Pattaya"],
        optionsAr: ["بوكيت", "شيانغ ماي", "بانكوك", "باتايا"],
        correctIndex: 2
      },
      {
        question: "Which river is the longest in Europe?",
        questionAr: "أي نهر هو الأطول في أوروبا؟",
        options: ["Danube", "Rhine", "Volga", "Thames"],
        optionsAr: ["الدانوب", "الراين", "الفولغا", "التايمز"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Argentina?",
        questionAr: "ما هي عاصمة الأرجنتين؟",
        options: ["Buenos Aires", "Córdoba", "Rosario", "Mendoza"],
        optionsAr: ["بوينس آيرس", "قرطبة", "روساريو", "ميندوزا"],
        correctIndex: 0
      },
      {
        question: "Which country is home to the Great Barrier Reef?",
        questionAr: "أي دولة تحتوي على الحاجز المرجاني العظيم؟",
        options: ["Indonesia", "Philippines", "Australia", "Malaysia"],
        optionsAr: ["إندونيسيا", "الفلبين", "أستراليا", "ماليزيا"],
        correctIndex: 2
      },
      {
        question: "What is the highest waterfall in the world?",
        questionAr: "ما هي أعلى شلالات في العالم؟",
        options: ["Niagara Falls", "Victoria Falls", "Angel Falls", "Iguazu Falls"],
        optionsAr: ["شلالات نياجرا", "شلالات فيكتوريا", "شلالات أنجل", "شلالات إجوازو"],
        correctIndex: 2
      },
      {
        question: "What is the capital of South Korea?",
        questionAr: "ما هي عاصمة كوريا الجنوبية؟",
        options: ["Busan", "Seoul", "Incheon", "Daegu"],
        optionsAr: ["بوسان", "سيول", "إنتشون", "دايغو"],
        correctIndex: 1
      },
      {
        question: "Which African country was formerly known as Abyssinia?",
        questionAr: "أي دولة أفريقية كانت تُعرف سابقاً باسم الحبشة؟",
        options: ["Eritrea", "Ethiopia", "Somalia", "Sudan"],
        optionsAr: ["إريتريا", "إثيوبيا", "الصومال", "السودان"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Norway?",
        questionAr: "ما هي عاصمة النرويج؟",
        options: ["Bergen", "Oslo", "Trondheim", "Stavanger"],
        optionsAr: ["بيرغن", "أوسلو", "تروندهايم", "ستافنجر"],
        correctIndex: 1
      },
      {
        question: "Which strait separates Africa from Europe?",
        questionAr: "أي مضيق يفصل أفريقيا عن أوروبا؟",
        options: ["Bosphorus", "Gibraltar", "Hormuz", "Malacca"],
        optionsAr: ["البوسفور", "جبل طارق", "هرمز", "ملقا"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Morocco?",
        questionAr: "ما هي عاصمة المغرب؟",
        options: ["Casablanca", "Marrakech", "Rabat", "Fez"],
        optionsAr: ["الدار البيضاء", "مراكش", "الرباط", "فاس"],
        correctIndex: 2
      },
      {
        question: "Which desert is in northern China?",
        questionAr: "أي صحراء تقع في شمال الصين؟",
        options: ["Sahara", "Gobi", "Kalahari", "Atacama"],
        optionsAr: ["الصحراء الكبرى", "غوبي", "كالاهاري", "أتاكاما"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Vietnam?",
        questionAr: "ما هي عاصمة فيتنام؟",
        options: ["Ho Chi Minh City", "Hanoi", "Da Nang", "Hue"],
        optionsAr: ["مدينة هوشي منه", "هانوي", "دا نانغ", "هيو"],
        correctIndex: 1
      },
      {
        question: "Which country has the most pyramids?",
        questionAr: "أي دولة لديها أكثر الأهرامات؟",
        options: ["Egypt", "Mexico", "Sudan", "Peru"],
        optionsAr: ["مصر", "المكسيك", "السودان", "بيرو"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Peru?",
        questionAr: "ما هي عاصمة بيرو؟",
        options: ["Cuzco", "Lima", "Arequipa", "Trujillo"],
        optionsAr: ["كوزكو", "ليما", "أريكيبا", "تروخيو"],
        correctIndex: 1
      },
      {
        question: "Which sea is the saltiest?",
        questionAr: "أي بحر هو الأكثر ملوحة؟",
        options: ["Mediterranean Sea", "Red Sea", "Dead Sea", "Black Sea"],
        optionsAr: ["البحر الأبيض المتوسط", "البحر الأحمر", "البحر الميت", "البحر الأسود"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Austria?",
        questionAr: "ما هي عاصمة النمسا؟",
        options: ["Salzburg", "Innsbruck", "Vienna", "Graz"],
        optionsAr: ["سالزبورغ", "إنسبروك", "فيينا", "غراتس"],
        correctIndex: 2
      },
      {
        question: "Which country is the Gobi Desert located in?",
        questionAr: "في أي دولة تقع صحراء غوبي؟",
        options: ["India", "China", "Kazakhstan", "Iran"],
        optionsAr: ["الهند", "الصين", "كازاخستان", "إيران"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Chile?",
        questionAr: "ما هي عاصمة تشيلي؟",
        options: ["Valparaíso", "Santiago", "Concepción", "Viña del Mar"],
        optionsAr: ["فالبارايسو", "سانتياغو", "كونسبسيون", "فينيا ديل مار"],
        correctIndex: 1
      },
      {
        question: "Which strait connects the Black Sea and the Mediterranean?",
        questionAr: "أي مضيق يربط البحر الأسود والبحر الأبيض المتوسط؟",
        options: ["Gibraltar", "Hormuz", "Bosphorus", "Dover"],
        optionsAr: ["جبل طارق", "هرمز", "البوسفور", "دوفر"],
        correctIndex: 2
      },
      {
        question: "What is the capital of the Philippines?",
        questionAr: "ما هي عاصمة الفلبين؟",
        options: ["Cebu", "Davao", "Manila", "Quezon City"],
        optionsAr: ["سيبو", "دافاو", "مانيلا", "كويزون سيتي"],
        correctIndex: 2
      },
      {
        question: "Which river flows through Baghdad?",
        questionAr: "أي نهر يتدفق عبر بغداد؟",
        options: ["Nile", "Euphrates", "Tigris", "Jordan"],
        optionsAr: ["النيل", "الفرات", "دجلة", "الأردن"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Denmark?",
        questionAr: "ما هي عاصمة الدنمارك؟",
        options: ["Aarhus", "Copenhagen", "Odense", "Aalborg"],
        optionsAr: ["آرهوس", "كوبنهاغن", "أودنسه", "ألبورغ"],
        correctIndex: 1
      },
      {
        question: "Which lake is the deepest in the world?",
        questionAr: "أي بحيرة هي الأعمق في العالم؟",
        options: ["Lake Superior", "Lake Victoria", "Lake Baikal", "Lake Tanganyika"],
        optionsAr: ["بحيرة سوبيريور", "بحيرة فيكتوريا", "بحيرة بايكال", "بحيرة تنجانيقا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Poland?",
        questionAr: "ما هي عاصمة بولندا؟",
        options: ["Krakow", "Warsaw", "Gdansk", "Wroclaw"],
        optionsAr: ["كراكوف", "وارسو", "غدانسك", "فروتسواف"],
        correctIndex: 1
      },
      {
        question: "Which island is the largest in the Mediterranean?",
        questionAr: "أي جزيرة هي الأكبر في البحر الأبيض المتوسط؟",
        options: ["Cyprus", "Crete", "Sicily", "Sardinia"],
        optionsAr: ["قبرص", "كريت", "صقلية", "سردينيا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Ireland?",
        questionAr: "ما هي عاصمة أيرلندا؟",
        options: ["Cork", "Galway", "Dublin", "Limerick"],
        optionsAr: ["كورك", "غالواي", "دبلن", "ليمريك"],
        correctIndex: 2
      },
      {
        question: "Which country has the longest coastline?",
        questionAr: "أي دولة لديها أطول ساحل؟",
        options: ["USA", "Russia", "Canada", "Indonesia"],
        optionsAr: ["الولايات المتحدة", "روسيا", "كندا", "إندونيسيا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Colombia?",
        questionAr: "ما هي عاصمة كولومبيا؟",
        options: ["Medellín", "Cali", "Bogotá", "Cartagena"],
        optionsAr: ["ميديين", "كالي", "بوغوتا", "قرطاجنة"],
        correctIndex: 2
      },
      {
        question: "Which desert is the driest in the world?",
        questionAr: "أي صحراء هي الأكثر جفافاً في العالم؟",
        options: ["Sahara", "Gobi", "Atacama", "Mojave"],
        optionsAr: ["الصحراء الكبرى", "غوبي", "أتاكاما", "موهافي"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Finland?",
        questionAr: "ما هي عاصمة فنلندا؟",
        options: ["Turku", "Tampere", "Helsinki", "Espoo"],
        optionsAr: ["توركو", "تامبيري", "هلسنكي", "إسبو"],
        correctIndex: 2
      },
      {
        question: "Which volcano destroyed Pompeii?",
        questionAr: "أي بركان دمر بومبي؟",
        options: ["Mount Etna", "Mount Vesuvius", "Stromboli", "Vulcano"],
        optionsAr: ["جبل إتنا", "جبل فيزوف", "سترومبولي", "فولكانو"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Hungary?",
        questionAr: "ما هي عاصمة المجر؟",
        options: ["Debrecen", "Szeged", "Budapest", "Pécs"],
        optionsAr: ["ديبريتسن", "سيجد", "بودابست", "بيتش"],
        correctIndex: 2
      },
      {
        question: "Which country is the smallest by land area?",
        questionAr: "أي دولة هي الأصغر من حيث المساحة؟",
        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
        optionsAr: ["موناكو", "الفاتيكان", "سان مارينو", "ليختنشتاين"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Malaysia?",
        questionAr: "ما هي عاصمة ماليزيا؟",
        options: ["Penang", "Johor Bahru", "Kuala Lumpur", "Malacca"],
        optionsAr: ["بينانغ", "جوهور بارو", "كوالالمبور", "ملقا"],
        correctIndex: 2
      },
      {
        question: "Which mountain is the highest in Africa?",
        questionAr: "أي جبل هو الأعلى في أفريقيا؟",
        options: ["Mount Kenya", "Mount Kilimanjaro", "Mount Stanley", "Ras Dashen"],
        optionsAr: ["جبل كينيا", "جبل كليمنجارو", "جبل ستانلي", "راس داشن"],
        correctIndex: 1
      },
      {
        question: "What is the capital of the Czech Republic?",
        questionAr: "ما هي عاصمة جمهورية التشيك؟",
        options: ["Brno", "Prague", "Ostrava", "Plzeň"],
        optionsAr: ["برنو", "براغ", "أوسترافا", "بلزن"],
        correctIndex: 1
      },
      {
        question: "Which two countries share the longest border?",
        questionAr: "أي دولتين تتشاركان أطول حدود؟",
        options: ["USA and Mexico", "USA and Canada", "Russia and Kazakhstan", "China and Mongolia"],
        optionsAr: ["الولايات المتحدة والمكسيك", "الولايات المتحدة وكندا", "روسيا وكازاخستان", "الصين ومنغوليا"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Kenya?",
        questionAr: "ما هي عاصمة كينيا؟",
        options: ["Mombasa", "Nairobi", "Kisumu", "Nakuru"],
        optionsAr: ["مومباسا", "نيروبي", "كيسومو", "ناكورو"],
        correctIndex: 1
      },
      {
        question: "Which peninsula is Spain located on?",
        questionAr: "في أي شبه جزيرة تقع إسبانيا؟",
        options: ["Balkan", "Italian", "Iberian", "Scandinavian"],
        optionsAr: ["البلقان", "الإيطالية", "الأيبيرية", "الاسكندنافية"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Singapore?",
        questionAr: "ما هي عاصمة سنغافورة؟",
        options: ["Singapore", "Jurong", "Tampines", "Woodlands"],
        optionsAr: ["سنغافورة", "جورونج", "تامبينز", "وودلاندز"],
        correctIndex: 0
      },
      {
        question: "Which ocean lies between Asia and America?",
        questionAr: "أي محيط يقع بين آسيا وأمريكا؟",
        options: ["Atlantic", "Indian", "Pacific", "Arctic"],
        optionsAr: ["الأطلسي", "الهندي", "الهادئ", "المتجمد الشمالي"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Nigeria?",
        questionAr: "ما هي عاصمة نيجيريا؟",
        options: ["Lagos", "Abuja", "Kano", "Ibadan"],
        optionsAr: ["لاغوس", "أبوجا", "كانو", "إبادان"],
        correctIndex: 1
      },
      {
        question: "Which river forms part of the border between Mexico and the USA?",
        questionAr: "أي نهر يشكل جزءاً من الحدود بين المكسيك والولايات المتحدة؟",
        options: ["Colorado", "Mississippi", "Rio Grande", "Columbia"],
        optionsAr: ["كولورادو", "الميسيسيبي", "ريو جراندي", "كولومبيا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Switzerland?",
        questionAr: "ما هي عاصمة سويسرا؟",
        options: ["Zurich", "Geneva", "Bern", "Basel"],
        optionsAr: ["زيورخ", "جنيف", "برن", "بازل"],
        correctIndex: 2
      },
      {
        question: "Which continent has no permanent population?",
        questionAr: "أي قارة ليس لديها سكان دائمون؟",
        options: ["Australia", "South America", "Antarctica", "Arctic"],
        optionsAr: ["أستراليا", "أمريكا الجنوبية", "القطب الجنوبي", "القطب الشمالي"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Indonesia?",
        questionAr: "ما هي عاصمة إندونيسيا؟",
        options: ["Bali", "Surabaya", "Jakarta", "Bandung"],
        optionsAr: ["بالي", "سورابايا", "جاكرتا", "باندونج"],
        correctIndex: 2
      },
      {
        question: "Which mountain range is the longest in the world?",
        questionAr: "أي سلسلة جبال هي الأطول في العالم؟",
        options: ["Himalayas", "Rockies", "Andes", "Alps"],
        optionsAr: ["الهيمالايا", "روكي", "الأنديز", "الألب"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Belgium?",
        questionAr: "ما هي عاصمة بلجيكا؟",
        options: ["Antwerp", "Bruges", "Brussels", "Ghent"],
        optionsAr: ["أنتويرب", "بروج", "بروكسل", "غنت"],
        correctIndex: 2
      },
      {
        question: "Which country is entirely landlocked by South Africa?",
        questionAr: "أي دولة محاطة بالكامل بجنوب أفريقيا؟",
        options: ["Botswana", "Lesotho", "Swaziland", "Zimbabwe"],
        optionsAr: ["بوتسوانا", "ليسوتو", "سوازيلاند", "زيمبابوي"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Venezuela?",
        questionAr: "ما هي عاصمة فنزويلا؟",
        options: ["Maracaibo", "Valencia", "Caracas", "Barquisimeto"],
        optionsAr: ["ماراكايبو", "فالنسيا", "كاراكاس", "باركيسيميتو"],
        correctIndex: 2
      },
      {
        question: "Which body of water separates Saudi Arabia from Africa?",
        questionAr: "أي مسطح مائي يفصل السعودية عن أفريقيا؟",
        options: ["Persian Gulf", "Arabian Sea", "Red Sea", "Mediterranean Sea"],
        optionsAr: ["الخليج الفارسي", "بحر العرب", "البحر الأحمر", "البحر الأبيض المتوسط"],
        correctIndex: 2
      },
      {
        question: "What is the capital of the Netherlands?",
        questionAr: "ما هي عاصمة هولندا؟",
        options: ["Rotterdam", "The Hague", "Amsterdam", "Utrecht"],
        optionsAr: ["روتردام", "لاهاي", "أمستردام", "أوتريخت"],
        correctIndex: 2
      },
      {
        question: "Which is the highest capital city in the world?",
        questionAr: "ما هي أعلى عاصمة في العالم؟",
        options: ["Quito", "La Paz", "Bogotá", "Kathmandu"],
        optionsAr: ["كيتو", "لاباز", "بوغوتا", "كاتماندو"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Pakistan?",
        questionAr: "ما هي عاصمة باكستان؟",
        options: ["Karachi", "Lahore", "Islamabad", "Rawalpindi"],
        optionsAr: ["كراتشي", "لاهور", "إسلام آباد", "راولبندي"],
        correctIndex: 2
      },
      {
        question: "Which gulf lies between Iran and Saudi Arabia?",
        questionAr: "أي خليج يقع بين إيران والسعودية؟",
        options: ["Gulf of Oman", "Persian Gulf", "Gulf of Aden", "Red Sea"],
        optionsAr: ["خليج عمان", "الخليج الفارسي", "خليج عدن", "البحر الأحمر"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Romania?",
        questionAr: "ما هي عاصمة رومانيا؟",
        options: ["Cluj", "Timișoara", "Bucharest", "Brașov"],
        optionsAr: ["كلوج", "تيميشوارا", "بوخارست", "براشوف"],
        correctIndex: 2
      },
      {
        question: "Which African country has the highest population?",
        questionAr: "أي دولة أفريقية لديها أكبر عدد سكان؟",
        options: ["Egypt", "Ethiopia", "Nigeria", "South Africa"],
        optionsAr: ["مصر", "إثيوبيا", "نيجيريا", "جنوب أفريقيا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Bangladesh?",
        questionAr: "ما هي عاصمة بنغلاديش؟",
        options: ["Chittagong", "Dhaka", "Khulna", "Sylhet"],
        optionsAr: ["شيتاغونغ", "دكا", "خولنا", "سيلهيت"],
        correctIndex: 1
      },
      {
        question: "Which sea is the lowest point on Earth's surface?",
        questionAr: "أي بحر هو أدنى نقطة على سطح الأرض؟",
        options: ["Red Sea", "Dead Sea", "Caspian Sea", "Black Sea"],
        optionsAr: ["البحر الأحمر", "البحر الميت", "بحر قزوين", "البحر الأسود"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Ukraine?",
        questionAr: "ما هي عاصمة أوكرانيا؟",
        options: ["Lviv", "Odessa", "Kyiv", "Kharkiv"],
        optionsAr: ["لفيف", "أوديسا", "كييف", "خاركيف"],
        correctIndex: 2
      },
      {
        question: "Which island country is located south of India?",
        questionAr: "أي دولة جزرية تقع جنوب الهند؟",
        options: ["Maldives", "Sri Lanka", "Mauritius", "Seychelles"],
        optionsAr: ["المالديف", "سريلانكا", "موريشيوس", "سيشل"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Afghanistan?",
        questionAr: "ما هي عاصمة أفغانستان؟",
        options: ["Kandahar", "Herat", "Kabul", "Mazar-i-Sharif"],
        optionsAr: ["قندهار", "هيرات", "كابول", "مزار الشريف"],
        correctIndex: 2
      },
      {
        question: "Which country contains the most active volcanoes?",
        questionAr: "أي دولة تحتوي على أكثر البراكين النشطة؟",
        options: ["Japan", "Indonesia", "Iceland", "Philippines"],
        optionsAr: ["اليابان", "إندونيسيا", "آيسلندا", "الفلبين"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Bulgaria?",
        questionAr: "ما هي عاصمة بلغاريا؟",
        options: ["Plovdiv", "Varna", "Sofia", "Burgas"],
        optionsAr: ["بلوفديف", "فارنا", "صوفيا", "بورغاس"],
        correctIndex: 2
      },
      {
        question: "Which river is sacred to Hindus?",
        questionAr: "أي نهر مقدس عند الهندوس؟",
        options: ["Indus", "Brahmaputra", "Ganges", "Yamuna"],
        optionsAr: ["السند", "براهمابوترا", "الغانج", "يامونا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Serbia?",
        questionAr: "ما هي عاصمة صربيا؟",
        options: ["Novi Sad", "Niš", "Belgrade", "Kragujevac"],
        optionsAr: ["نوفي ساد", "نيش", "بلغراد", "كراغوييفاتس"],
        correctIndex: 2
      },
      {
        question: "Which country is home to Machu Picchu?",
        questionAr: "أي دولة تحتوي على ماتشو بيتشو؟",
        options: ["Bolivia", "Ecuador", "Peru", "Colombia"],
        optionsAr: ["بوليفيا", "الإكوادور", "بيرو", "كولومبيا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Cuba?",
        questionAr: "ما هي عاصمة كوبا؟",
        options: ["Santiago", "Camagüey", "Havana", "Holguín"],
        optionsAr: ["سانتياغو", "كاماغواي", "هافانا", "هولغين"],
        correctIndex: 2
      },
      {
        question: "Which European country has the most islands?",
        questionAr: "أي دولة أوروبية لديها أكثر الجزر؟",
        options: ["Greece", "Norway", "Sweden", "Finland"],
        optionsAr: ["اليونان", "النرويج", "السويد", "فنلندا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Iran?",
        questionAr: "ما هي عاصمة إيران؟",
        options: ["Isfahan", "Shiraz", "Tehran", "Tabriz"],
        optionsAr: ["أصفهان", "شيراز", "طهران", "تبريز"],
        correctIndex: 2
      },
      {
        question: "Which African lake is shared by Tanzania, Uganda, and Kenya?",
        questionAr: "أي بحيرة أفريقية تتشاركها تنزانيا وأوغندا وكينيا؟",
        options: ["Lake Tanganyika", "Lake Malawi", "Lake Victoria", "Lake Turkana"],
        optionsAr: ["بحيرة تنجانيقا", "بحيرة مالاوي", "بحيرة فيكتوريا", "بحيرة توركانا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Ecuador?",
        questionAr: "ما هي عاصمة الإكوادور؟",
        options: ["Guayaquil", "Quito", "Cuenca", "Manta"],
        optionsAr: ["غواياكيل", "كيتو", "كوينكا", "مانتا"],
        correctIndex: 1
      },
      {
        question: "Which country is the Taj Mahal located in?",
        questionAr: "في أي دولة يقع تاج محل؟",
        options: ["Pakistan", "India", "Bangladesh", "Nepal"],
        optionsAr: ["باكستان", "الهند", "بنغلاديش", "نيبال"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Iraq?",
        questionAr: "ما هي عاصمة العراق؟",
        options: ["Basra", "Mosul", "Baghdad", "Erbil"],
        optionsAr: ["البصرة", "الموصل", "بغداد", "أربيل"],
        correctIndex: 2
      },
      {
        question: "Which continent has the most countries?",
        questionAr: "أي قارة لديها أكثر الدول؟",
        options: ["Asia", "Europe", "Africa", "South America"],
        optionsAr: ["آسيا", "أوروبا", "أفريقيا", "أمريكا الجنوبية"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Lebanon?",
        questionAr: "ما هي عاصمة لبنان؟",
        options: ["Tripoli", "Sidon", "Beirut", "Tyre"],
        optionsAr: ["طرابلس", "صيدا", "بيروت", "صور"],
        correctIndex: 2
      },
      {
        question: "Which European city is divided by the Bosphorus?",
        questionAr: "أي مدينة أوروبية مقسومة بمضيق البوسفور؟",
        options: ["Athens", "Rome", "Istanbul", "Bucharest"],
        optionsAr: ["أثينا", "روما", "إسطنبول", "بوخارست"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Jordan?",
        questionAr: "ما هي عاصمة الأردن؟",
        options: ["Aqaba", "Irbid", "Amman", "Zarqa"],
        optionsAr: ["العقبة", "إربد", "عمّان", "الزرقاء"],
        correctIndex: 2
      },
      {
        question: "Which ocean is Bermuda located in?",
        questionAr: "في أي محيط تقع برمودا؟",
        options: ["Pacific", "Indian", "Atlantic", "Arctic"],
        optionsAr: ["الهادئ", "الهندي", "الأطلسي", "المتجمد الشمالي"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Syria?",
        questionAr: "ما هي عاصمة سوريا؟",
        options: ["Aleppo", "Homs", "Damascus", "Latakia"],
        optionsAr: ["حلب", "حمص", "دمشق", "اللاذقية"],
        correctIndex: 2
      },
      {
        question: "Which country has the most UNESCO World Heritage Sites?",
        questionAr: "أي دولة لديها أكثر مواقع التراث العالمي لليونسكو؟",
        options: ["China", "France", "Italy", "Spain"],
        optionsAr: ["الصين", "فرنسا", "إيطاليا", "إسبانيا"],
        correctIndex: 2
      },
      {
        question: "What is the longest river in Europe?",
        questionAr: "ما هو أطول نهر في أوروبا؟",
        options: ["Danube", "Rhine", "Volga", "Seine"],
        optionsAr: ["الدانوب", "الراين", "الفولغا", "السين"],
        correctIndex: 2
      },
      {
        question: "Which country is known as the Land of the Midnight Sun?",
        questionAr: "أي دولة تعرف بأرض شمس منتصف الليل؟",
        options: ["Sweden", "Finland", "Norway", "Iceland"],
        optionsAr: ["السويد", "فنلندا", "النرويج", "آيسلندا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of New Zealand?",
        questionAr: "ما هي عاصمة نيوزيلندا؟",
        options: ["Auckland", "Wellington", "Christchurch", "Hamilton"],
        optionsAr: ["أوكلاند", "ويلينغتون", "كرايستشيرش", "هاميلتون"],
        correctIndex: 1
      },
      {
        question: "Which sea is the saltiest in the world?",
        questionAr: "أي بحر هو الأكثر ملوحة في العالم؟",
        options: ["Red Sea", "Dead Sea", "Black Sea", "Caspian Sea"],
        optionsAr: ["البحر الأحمر", "البحر الميت", "البحر الأسود", "بحر قزوين"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Morocco?",
        questionAr: "ما هي عاصمة المغرب؟",
        options: ["Casablanca", "Marrakech", "Rabat", "Fez"],
        optionsAr: ["الدار البيضاء", "مراكش", "الرباط", "فاس"],
        correctIndex: 2
      },
      {
        question: "Which African country has the largest population?",
        questionAr: "أي دولة أفريقية لديها أكبر عدد سكان؟",
        options: ["Egypt", "Ethiopia", "Nigeria", "South Africa"],
        optionsAr: ["مصر", "إثيوبيا", "نيجيريا", "جنوب أفريقيا"],
        correctIndex: 2
      },
      {
        question: "What is the smallest country in South America?",
        questionAr: "ما هي أصغر دولة في أمريكا الجنوبية؟",
        options: ["Uruguay", "Suriname", "Guyana", "Paraguay"],
        optionsAr: ["الأوروغواي", "سورينام", "غيانا", "باراغواي"],
        correctIndex: 1
      },
      {
        question: "Which strait separates Africa from Europe?",
        questionAr: "أي مضيق يفصل أفريقيا عن أوروبا؟",
        options: ["Bosphorus", "Gibraltar", "Hormuz", "Malacca"],
        optionsAr: ["البوسفور", "جبل طارق", "هرمز", "ملقا"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Poland?",
        questionAr: "ما هي عاصمة بولندا؟",
        options: ["Krakow", "Gdansk", "Warsaw", "Wroclaw"],
        optionsAr: ["كراكوف", "غدانسك", "وارسو", "فروتسواف"],
        correctIndex: 2
      },
      {
        question: "Which island is the largest in the Mediterranean Sea?",
        questionAr: "أي جزيرة هي الأكبر في البحر المتوسط؟",
        options: ["Crete", "Cyprus", "Sicily", "Corsica"],
        optionsAr: ["كريت", "قبرص", "صقلية", "كورسيكا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Venezuela?",
        questionAr: "ما هي عاصمة فنزويلا؟",
        options: ["Maracaibo", "Valencia", "Caracas", "Barquisimeto"],
        optionsAr: ["ماراكايبو", "فالنسيا", "كاراكاس", "باركيسيميتو"],
        correctIndex: 2
      },
      {
        question: "Which country has the most active volcanoes?",
        questionAr: "أي دولة لديها أكثر البراكين النشطة؟",
        options: ["Japan", "Indonesia", "USA", "Philippines"],
        optionsAr: ["اليابان", "إندونيسيا", "الولايات المتحدة", "الفلبين"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Finland?",
        questionAr: "ما هي عاصمة فنلندا؟",
        options: ["Stockholm", "Oslo", "Helsinki", "Copenhagen"],
        optionsAr: ["ستوكهولم", "أوسلو", "هلسنكي", "كوبنهاغن"],
        correctIndex: 2
      },
      {
        question: "Which river flows through Baghdad?",
        questionAr: "أي نهر يتدفق عبر بغداد؟",
        options: ["Euphrates", "Tigris", "Jordan", "Nile"],
        optionsAr: ["الفرات", "دجلة", "الأردن", "النيل"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Peru?",
        questionAr: "ما هي عاصمة بيرو؟",
        options: ["Cusco", "Arequipa", "Lima", "Trujillo"],
        optionsAr: ["كوسكو", "أريكيبا", "ليما", "تروخيو"],
        correctIndex: 2
      },
      {
        question: "Which country is made up of 7,000 islands?",
        questionAr: "أي دولة تتكون من ٧٠٠٠ جزيرة؟",
        options: ["Indonesia", "Philippines", "Japan", "Maldives"],
        optionsAr: ["إندونيسيا", "الفلبين", "اليابان", "جزر المالديف"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Chile?",
        questionAr: "ما هي عاصمة تشيلي؟",
        options: ["Valparaiso", "Concepcion", "Santiago", "Antofagasta"],
        optionsAr: ["فالبارايسو", "كونسيبسيون", "سانتياغو", "أنتوفاغاستا"],
        correctIndex: 2
      },
      {
        question: "Which desert covers most of northern Africa?",
        questionAr: "أي صحراء تغطي معظم شمال أفريقيا؟",
        options: ["Kalahari", "Namib", "Sahara", "Gobi"],
        optionsAr: ["كالاهاري", "ناميب", "الصحراء الكبرى", "غوبي"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Vietnam?",
        questionAr: "ما هي عاصمة فيتنام؟",
        options: ["Ho Chi Minh City", "Hanoi", "Da Nang", "Hue"],
        optionsAr: ["مدينة هو تشي منه", "هانوي", "دا نانغ", "هيو"],
        correctIndex: 1
      },
      {
        question: "Which lake is located between Canada and the USA?",
        questionAr: "أي بحيرة تقع بين كندا والولايات المتحدة؟",
        options: ["Lake Baikal", "Lake Victoria", "Lake Superior", "Lake Titicaca"],
        optionsAr: ["بحيرة بايكال", "بحيرة فيكتوريا", "بحيرة سوبيريور", "بحيرة تيتيكاكا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Colombia?",
        questionAr: "ما هي عاصمة كولومبيا؟",
        options: ["Medellin", "Cali", "Bogota", "Cartagena"],
        optionsAr: ["ميديلين", "كالي", "بوغوتا", "كارتاخينا"],
        correctIndex: 2
      },
      {
        question: "Which sea is between Italy and the Balkans?",
        questionAr: "أي بحر يقع بين إيطاليا والبلقان؟",
        options: ["Aegean Sea", "Adriatic Sea", "Ionian Sea", "Black Sea"],
        optionsAr: ["بحر إيجة", "البحر الأدرياتيكي", "البحر الأيوني", "البحر الأسود"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Czech Republic?",
        questionAr: "ما هي عاصمة جمهورية التشيك؟",
        options: ["Brno", "Ostrava", "Prague", "Pilsen"],
        optionsAr: ["برنو", "أوسترافا", "براغ", "بلزن"],
        correctIndex: 2
      },
      {
        question: "Which waterfall is on the border of Zimbabwe and Zambia?",
        questionAr: "أي شلال يقع على حدود زيمبابوي وزامبيا؟",
        options: ["Angel Falls", "Niagara Falls", "Victoria Falls", "Iguazu Falls"],
        optionsAr: ["شلالات أنجل", "شلالات نياجرا", "شلالات فيكتوريا", "شلالات إيغوازو"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Austria?",
        questionAr: "ما هي عاصمة النمسا؟",
        options: ["Salzburg", "Innsbruck", "Vienna", "Graz"],
        optionsAr: ["سالزبورغ", "إنسبروك", "فيينا", "غراتس"],
        correctIndex: 2
      },
      {
        question: "Which peninsula is Spain located on?",
        questionAr: "في أي شبه جزيرة تقع إسبانيا؟",
        options: ["Balkan", "Italian", "Iberian", "Scandinavian"],
        optionsAr: ["البلقان", "الإيطالية", "الأيبيرية", "الإسكندنافية"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Hungary?",
        questionAr: "ما هي عاصمة المجر؟",
        options: ["Debrecen", "Szeged", "Budapest", "Pecs"],
        optionsAr: ["ديبريتسن", "سيغيد", "بودابست", "بيتش"],
        correctIndex: 2
      },
      {
        question: "Which ocean is to the east of Africa?",
        questionAr: "أي محيط يقع شرق أفريقيا؟",
        options: ["Atlantic", "Pacific", "Indian", "Arctic"],
        optionsAr: ["الأطلسي", "الهادئ", "الهندي", "المتجمد الشمالي"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Belgium?",
        questionAr: "ما هي عاصمة بلجيكا؟",
        options: ["Antwerp", "Ghent", "Brussels", "Bruges"],
        optionsAr: ["أنتويرب", "غنت", "بروكسل", "بروج"],
        correctIndex: 2
      },
      {
        question: "Which mountain is the highest in Africa?",
        questionAr: "أي جبل هو الأعلى في أفريقيا؟",
        options: ["Mount Kenya", "Mount Kilimanjaro", "Mount Meru", "Mount Elgon"],
        optionsAr: ["جبل كينيا", "جبل كليمنجارو", "جبل ميرو", "جبل إلغون"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Ireland?",
        questionAr: "ما هي عاصمة أيرلندا؟",
        options: ["Cork", "Galway", "Dublin", "Limerick"],
        optionsAr: ["كورك", "غالواي", "دبلن", "ليمريك"],
        correctIndex: 2
      },
      {
        question: "Which country has the longest coastline in the world?",
        questionAr: "أي دولة لديها أطول ساحل في العالم؟",
        options: ["Australia", "Indonesia", "Canada", "Russia"],
        optionsAr: ["أستراليا", "إندونيسيا", "كندا", "روسيا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Denmark?",
        questionAr: "ما هي عاصمة الدنمارك؟",
        options: ["Aarhus", "Odense", "Copenhagen", "Aalborg"],
        optionsAr: ["آرهوس", "أودنسه", "كوبنهاغن", "آلبورغ"],
        correctIndex: 2
      },
      {
        question: "Which sea is the largest inland body of water?",
        questionAr: "أي بحر هو أكبر مسطح مائي داخلي؟",
        options: ["Dead Sea", "Aral Sea", "Caspian Sea", "Black Sea"],
        optionsAr: ["البحر الميت", "بحر آرال", "بحر قزوين", "البحر الأسود"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Portugal?",
        questionAr: "ما هي عاصمة البرتغال؟",
        options: ["Porto", "Coimbra", "Lisbon", "Braga"],
        optionsAr: ["بورتو", "كويمبرا", "لشبونة", "براغا"],
        correctIndex: 2
      },
      {
        question: "Which country is the Taj Mahal located in?",
        questionAr: "في أي دولة يقع تاج محل؟",
        options: ["Pakistan", "Bangladesh", "India", "Nepal"],
        optionsAr: ["باكستان", "بنغلاديش", "الهند", "نيبال"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Sweden?",
        questionAr: "ما هي عاصمة السويد؟",
        options: ["Gothenburg", "Malmo", "Stockholm", "Uppsala"],
        optionsAr: ["غوتنبرغ", "مالمو", "ستوكهولم", "أوبسالا"],
        correctIndex: 2
      },
      {
        question: "Which river is the longest in Asia?",
        questionAr: "أي نهر هو الأطول في آسيا؟",
        options: ["Mekong", "Ganges", "Yangtze", "Yellow River"],
        optionsAr: ["ميكونغ", "الغانج", "اليانغتسي", "النهر الأصفر"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Romania?",
        questionAr: "ما هي عاصمة رومانيا؟",
        options: ["Cluj-Napoca", "Timisoara", "Bucharest", "Brasov"],
        optionsAr: ["كلوج نابوكا", "تيميشوارا", "بوخارست", "براشوف"],
        correctIndex: 2
      },
      {
        question: "Which continent is the driest inhabited continent?",
        questionAr: "أي قارة هي الأكثر جفافاً من بين القارات المأهولة؟",
        options: ["Africa", "South America", "Australia", "Asia"],
        optionsAr: ["أفريقيا", "أمريكا الجنوبية", "أستراليا", "آسيا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Bulgaria?",
        questionAr: "ما هي عاصمة بلغاريا؟",
        options: ["Plovdiv", "Varna", "Sofia", "Burgas"],
        optionsAr: ["بلوفديف", "فارنا", "صوفيا", "بورغاس"],
        correctIndex: 2
      },
      {
        question: "Which country shares the longest border with China?",
        questionAr: "أي دولة تشترك في أطول حدود مع الصين؟",
        options: ["India", "Russia", "Mongolia", "Kazakhstan"],
        optionsAr: ["الهند", "روسيا", "منغوليا", "كازاخستان"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Croatia?",
        questionAr: "ما هي عاصمة كرواتيا؟",
        options: ["Split", "Rijeka", "Zagreb", "Dubrovnik"],
        optionsAr: ["سبليت", "رييكا", "زغرب", "دوبروفنيك"],
        correctIndex: 2
      },
      {
        question: "Which country has the most pyramids?",
        questionAr: "أي دولة لديها أكثر الأهرامات؟",
        options: ["Egypt", "Sudan", "Mexico", "Peru"],
        optionsAr: ["مصر", "السودان", "المكسيك", "بيرو"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Slovakia?",
        questionAr: "ما هي عاصمة سلوفاكيا؟",
        options: ["Kosice", "Presov", "Bratislava", "Nitra"],
        optionsAr: ["كوشيتسه", "بريشوف", "براتيسلافا", "نيترا"],
        correctIndex: 2
      },
      {
        question: "Which strait connects the Black Sea to the Mediterranean?",
        questionAr: "أي مضيق يربط البحر الأسود بالبحر المتوسط؟",
        options: ["Strait of Hormuz", "Bosphorus and Dardanelles", "Strait of Malacca", "Strait of Gibraltar"],
        optionsAr: ["مضيق هرمز", "البوسفور والدردنيل", "مضيق ملقا", "مضيق جبل طارق"],
        correctIndex: 1
      },
      {
        question: "What is the capital of Serbia?",
        questionAr: "ما هي عاصمة صربيا؟",
        options: ["Novi Sad", "Nis", "Belgrade", "Kragujevac"],
        optionsAr: ["نوفي ساد", "نيش", "بلغراد", "كراغوييفاتس"],
        correctIndex: 2
      },
      {
        question: "Which is the world's most populous city?",
        questionAr: "ما هي المدينة الأكثر سكاناً في العالم؟",
        options: ["Shanghai", "Mumbai", "Tokyo", "São Paulo"],
        optionsAr: ["شنغهاي", "مومباي", "طوكيو", "ساو باولو"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Slovenia?",
        questionAr: "ما هي عاصمة سلوفينيا؟",
        options: ["Maribor", "Celje", "Ljubljana", "Kranj"],
        optionsAr: ["ماريبور", "تسيليه", "ليوبليانا", "كراني"],
        correctIndex: 2
      },
      {
        question: "Which country is the Angkor Wat temple located in?",
        questionAr: "في أي دولة يقع معبد أنغكور وات؟",
        options: ["Thailand", "Vietnam", "Cambodia", "Laos"],
        optionsAr: ["تايلاند", "فيتنام", "كمبوديا", "لاوس"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Estonia?",
        questionAr: "ما هي عاصمة إستونيا؟",
        options: ["Tartu", "Narva", "Tallinn", "Parnu"],
        optionsAr: ["تارتو", "نارفا", "تالين", "بارنو"],
        correctIndex: 2
      },
      {
        question: "Which European city is divided by the Danube River?",
        questionAr: "أي مدينة أوروبية يقسمها نهر الدانوب؟",
        options: ["Vienna", "Belgrade", "Budapest", "Bratislava"],
        optionsAr: ["فيينا", "بلغراد", "بودابست", "براتيسلافا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Latvia?",
        questionAr: "ما هي عاصمة لاتفيا؟",
        options: ["Daugavpils", "Liepaja", "Riga", "Jelgava"],
        optionsAr: ["داوغافبيلس", "ليباجا", "ريغا", "يلغافا"],
        correctIndex: 2
      },
      {
        question: "Which island nation is located south of India?",
        questionAr: "أي دولة جزرية تقع جنوب الهند؟",
        options: ["Maldives", "Mauritius", "Sri Lanka", "Seychelles"],
        optionsAr: ["جزر المالديف", "موريشيوس", "سريلانكا", "سيشيل"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Lithuania?",
        questionAr: "ما هي عاصمة ليتوانيا؟",
        options: ["Kaunas", "Klaipeda", "Vilnius", "Siauliai"],
        optionsAr: ["كاوناس", "كلايبيدا", "فيلنيوس", "شياولياي"],
        correctIndex: 2
      },
      {
        question: "Which Asian country was never colonized by Europeans?",
        questionAr: "أي دولة آسيوية لم تستعمر من قبل الأوروبيين؟",
        options: ["Japan", "China", "Thailand", "Korea"],
        optionsAr: ["اليابان", "الصين", "تايلاند", "كوريا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Albania?",
        questionAr: "ما هي عاصمة ألبانيا؟",
        options: ["Durres", "Vlore", "Tirana", "Shkoder"],
        optionsAr: ["دوريس", "فلورا", "تيرانا", "شكودرا"],
        correctIndex: 2
      },
      {
        question: "Which country has more than half of the world's geysers?",
        questionAr: "أي دولة لديها أكثر من نصف ينابيع الماء الحار في العالم؟",
        options: ["New Zealand", "Iceland", "USA", "Japan"],
        optionsAr: ["نيوزيلندا", "آيسلندا", "الولايات المتحدة", "اليابان"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Bosnia and Herzegovina?",
        questionAr: "ما هي عاصمة البوسنة والهرسك؟",
        options: ["Mostar", "Banja Luka", "Sarajevo", "Tuzla"],
        optionsAr: ["موستار", "بانيا لوكا", "سراييفو", "توزلا"],
        correctIndex: 2
      },
      {
        question: "Which mountain range runs through Morocco, Algeria, and Tunisia?",
        questionAr: "أي سلسلة جبال تمتد عبر المغرب والجزائر وتونس؟",
        options: ["Pyrenees", "Carpathians", "Atlas Mountains", "Caucasus"],
        optionsAr: ["جبال البرانس", "جبال الكاربات", "جبال الأطلس", "القوقاز"],
        correctIndex: 2
      },
      {
        question: "What is the capital of North Macedonia?",
        questionAr: "ما هي عاصمة شمال مقدونيا؟",
        options: ["Bitola", "Prilep", "Skopje", "Ohrid"],
        optionsAr: ["بيتولا", "بريليب", "سكوبيه", "أوهريد"],
        correctIndex: 2
      },
      {
        question: "Which Asian country consists of over 17,000 islands?",
        questionAr: "أي دولة آسيوية تتكون من أكثر من ١٧٠٠٠ جزيرة؟",
        options: ["Philippines", "Malaysia", "Indonesia", "Japan"],
        optionsAr: ["الفلبين", "ماليزيا", "إندونيسيا", "اليابان"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Montenegro?",
        questionAr: "ما هي عاصمة الجبل الأسود؟",
        options: ["Budva", "Niksic", "Podgorica", "Bar"],
        optionsAr: ["بودفا", "نيكشيتش", "بودغوريتسا", "بار"],
        correctIndex: 2
      },
      {
        question: "Which South American country is crossed by the equator?",
        questionAr: "أي دولة في أمريكا الجنوبية يعبرها خط الاستواء؟",
        options: ["Colombia", "Peru", "Ecuador", "Venezuela"],
        optionsAr: ["كولومبيا", "بيرو", "الإكوادور", "فنزويلا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Moldova?",
        questionAr: "ما هي عاصمة مولدوفا؟",
        options: ["Tiraspol", "Balti", "Chisinau", "Cahul"],
        optionsAr: ["تيراسبول", "بالتي", "كيشيناو", "كاهول"],
        correctIndex: 2
      },
      {
        question: "Which desert is located in northern Chile?",
        questionAr: "أي صحراء تقع في شمال تشيلي؟",
        options: ["Patagonian Desert", "Sechura Desert", "Atacama Desert", "Monte Desert"],
        optionsAr: ["صحراء باتاغونيا", "صحراء سيشورا", "صحراء أتاكاما", "صحراء مونتي"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Luxembourg?",
        questionAr: "ما هي عاصمة لوكسمبورغ؟",
        options: ["Esch-sur-Alzette", "Differdange", "Luxembourg City", "Dudelange"],
        optionsAr: ["إش سور ألزيت", "ديفردانج", "مدينة لوكسمبورغ", "دودلانج"],
        optionsAr: ["إش سور ألزيت", "ديفردانج", "مدينة لوكسمبورغ", "دودلانج"],
        correctIndex: 2
      },
      {
        question: "Which is the world's highest capital city?",
        questionAr: "ما هي أعلى عاصمة في العالم؟",
        options: ["Quito", "Bogota", "La Paz", "Kathmandu"],
        optionsAr: ["كيتو", "بوغوتا", "لاباز", "كاتماندو"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Malta?",
        questionAr: "ما هي عاصمة مالطا؟",
        options: ["Mdina", "Sliema", "Valletta", "St. Paul's Bay"],
        optionsAr: ["مدينا", "سليما", "فاليتا", "خليج القديس بولس"],
        correctIndex: 2
      },
      {
        question: "Which African lake is shared by Tanzania, Uganda, and Kenya?",
        questionAr: "أي بحيرة أفريقية تشترك فيها تنزانيا وأوغندا وكينيا؟",
        options: ["Lake Tanganyika", "Lake Malawi", "Lake Victoria", "Lake Turkana"],
        optionsAr: ["بحيرة تنجانيقا", "بحيرة ملاوي", "بحيرة فيكتوريا", "بحيرة توركانا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Iceland?",
        questionAr: "ما هي عاصمة آيسلندا؟",
        options: ["Akureyri", "Keflavik", "Reykjavik", "Hafnarfjordur"],
        optionsAr: ["أكوريري", "كيفلافيك", "ريكيافيك", "هافنارفيوردور"],
        correctIndex: 2
      },
      {
        question: "Which country is home to the ancient city of Petra?",
        questionAr: "أي دولة تحتضن مدينة البتراء القديمة؟",
        options: ["Egypt", "Syria", "Jordan", "Lebanon"],
        optionsAr: ["مصر", "سوريا", "الأردن", "لبنان"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Cyprus?",
        questionAr: "ما هي عاصمة قبرص؟",
        options: ["Limassol", "Larnaca", "Nicosia", "Paphos"],
        optionsAr: ["ليماسول", "لارنكا", "نيقوسيا", "بافوس"],
        correctIndex: 2
      },
      {
        question: "Which country contains the most fresh water?",
        questionAr: "أي دولة تحتوي على أكبر كمية من المياه العذبة؟",
        options: ["Russia", "USA", "Brazil", "Canada"],
        optionsAr: ["روسيا", "الولايات المتحدة", "البرازيل", "كندا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Georgia?",
        questionAr: "ما هي عاصمة جورجيا؟",
        options: ["Batumi", "Kutaisi", "Tbilisi", "Rustavi"],
        optionsAr: ["باتومي", "كوتايسي", "تبليسي", "روستافي"],
        correctIndex: 2
      },
      {
        question: "Which continent has no permanent human residents?",
        questionAr: "أي قارة ليس لديها سكان بشر دائمون؟",
        options: ["Arctic", "Greenland", "Antarctica", "Siberia"],
        optionsAr: ["القطب الشمالي", "غرينلاند", "القطب الجنوبي", "سيبيريا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Armenia?",
        questionAr: "ما هي عاصمة أرمينيا؟",
        options: ["Gyumri", "Vanadzor", "Yerevan", "Abovyan"],
        optionsAr: ["غيومري", "فانادزور", "يريفان", "أبوفيان"],
        correctIndex: 2
      },
      {
        question: "Which ocean has the deepest trench?",
        questionAr: "أي محيط لديه أعمق خندق؟",
        options: ["Atlantic", "Indian", "Pacific", "Arctic"],
        optionsAr: ["الأطلسي", "الهندي", "الهادئ", "المتجمد الشمالي"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Azerbaijan?",
        questionAr: "ما هي عاصمة أذربيجان؟",
        options: ["Ganja", "Sumqayit", "Baku", "Lankaran"],
        optionsAr: ["غنجة", "سومقايت", "باكو", "لانكاران"],
        correctIndex: 2
      },
      {
        question: "Which European country has the most castles per square mile?",
        questionAr: "أي دولة أوروبية لديها أكثر القلاع لكل ميل مربع؟",
        options: ["France", "Germany", "Wales", "Scotland"],
        optionsAr: ["فرنسا", "ألمانيا", "ويلز", "اسكتلندا"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Belarus?",
        questionAr: "ما هي عاصمة بيلاروسيا؟",
        options: ["Gomel", "Vitebsk", "Minsk", "Grodno"],
        optionsAr: ["غوميل", "فيتيبسك", "مينسك", "غرودنو"],
        correctIndex: 2
      },
      {
        question: "Which mountain range is the longest in the world?",
        questionAr: "أي سلسلة جبال هي الأطول في العالم؟",
        options: ["Rockies", "Himalayas", "Andes", "Alps"],
        optionsAr: ["جبال روكي", "الهيمالايا", "جبال الأنديز", "الألب"],
        correctIndex: 2
      },
      {
        question: "What is the capital of Ukraine?",
        questionAr: "ما هي عاصمة أوكرانيا؟",
        options: ["Kharkiv", "Odessa", "Kyiv", "Lviv"],
        optionsAr: ["خاركيف", "أوديسا", "كييف", "لفيف"],
        correctIndex: 2
      },
      {
        question: "Which country has a flag that is not rectangular?",
        questionAr: "أي دولة لديها علم ليس مستطيلاً؟",
        options: ["Switzerland", "Vatican City", "Nepal", "Monaco"],
        optionsAr: ["سويسرا", "الفاتيكان", "نيبال", "موناكو"],
        correctIndex: 2
      }
    ]
  },

  FOOTBALL: {
    id: 'FOOTBALL',
    name: 'Football',
    nameAr: 'كرة القدم',
    icon: '⚽',
    color: '#ef4444',
    timeLimit: 15, // seconds per question
    questions: [
      {
        question: "Who won the FIFA World Cup in 2018?",
        questionAr: "من فاز بكأس العالم FIFA 2018؟",
        options: ["Brazil", "Germany", "France", "Argentina"],
        optionsAr: ["البرازيل", "ألمانيا", "فرنسا", "الأرجنتين"],
        correctIndex: 2
      },
      {
        question: "Which player has won the most Ballon d'Or awards?",
        questionAr: "أي لاعب فاز بأكبر عدد من جوائز الكرة الذهبية؟",
        options: ["Cristiano Ronaldo", "Lionel Messi", "Michel Platini", "Johan Cruyff"],
        optionsAr: ["كريستيانو رونالدو", "ليونيل ميسي", "ميشيل بلاتيني", "يوهان كرويف"],
        correctIndex: 1
      },
      {
        question: "Which club has won the most UEFA Champions League titles?",
        questionAr: "أي نادي فاز بأكبر عدد من ألقاب دوري أبطال أوروبا؟",
        options: ["Barcelona", "AC Milan", "Liverpool", "Real Madrid"],
        optionsAr: ["برشلونة", "ميلان", "ليفربول", "ريال مدريد"],
        correctIndex: 3
      },
      {
        question: "Who is the all-time top scorer in World Cup history?",
        questionAr: "من هو الهداف التاريخي لكأس العالم؟",
        options: ["Pelé", "Ronaldo", "Miroslav Klose", "Gerd Müller"],
        optionsAr: ["بيليه", "رونالدو", "ميروسلاف كلوزه", "غيرد مولر"],
        correctIndex: 2
      },
      {
        question: "Which country won the first World Cup in 1930?",
        questionAr: "أي دولة فازت بأول كأس عالم عام ١٩٣٠؟",
        options: ["Brazil", "Argentina", "Uruguay", "Italy"],
        optionsAr: ["البرازيل", "الأرجنتين", "أوروغواي", "إيطاليا"],
        correctIndex: 2
      },
      {
        question: "What is the maximum number of players a team can have on the field?",
        questionAr: "ما هو الحد الأقصى لعدد اللاعبين في الفريق على الملعب؟",
        options: ["9", "10", "11", "12"],
        optionsAr: ["٩", "١٠", "١١", "١٢"],
        correctIndex: 2
      },
      {
        question: "Which player scored the 'Hand of God' goal?",
        questionAr: "من سجل هدف 'يد الله'؟",
        options: ["Pelé", "Diego Maradona", "Zinedine Zidane", "Johan Cruyff"],
        optionsAr: ["بيليه", "دييغو مارادونا", "زين الدين زيدان", "يوهان كرويف"],
        correctIndex: 1
      },
      {
        question: "What is the duration of a standard football match?",
        questionAr: "ما هي مدة مباراة كرة القدم القياسية؟",
        options: ["80 minutes", "90 minutes", "100 minutes", "120 minutes"],
        optionsAr: ["٨٠ دقيقة", "٩٠ دقيقة", "١٠٠ دقيقة", "١٢٠ دقيقة"],
        correctIndex: 1
      },
      {
        question: "Which country has won the most World Cups?",
        questionAr: "أي دولة فازت بأكبر عدد من كؤوس العالم؟",
        options: ["Germany", "Argentina", "Brazil", "Italy"],
        optionsAr: ["ألمانيا", "الأرجنتين", "البرازيل", "إيطاليا"],
        correctIndex: 2
      },
      {
        question: "Who is known as 'The King of Football'?",
        questionAr: "من يُعرف بـ 'ملك كرة القدم'؟",
        options: ["Maradona", "Pelé", "Messi", "Ronaldo"],
        optionsAr: ["مارادونا", "بيليه", "ميسي", "رونالدو"],
        correctIndex: 1
      },
      {
        question: "Which English club is known as 'The Red Devils'?",
        questionAr: "أي نادي إنجليزي يُعرف بـ 'الشياطين الحمر'؟",
        options: ["Liverpool", "Arsenal", "Manchester United", "Chelsea"],
        optionsAr: ["ليفربول", "أرسنال", "مانشستر يونايتد", "تشيلسي"],
        correctIndex: 2
      },
      {
        question: "What color card results in immediate ejection?",
        questionAr: "أي بطاقة لونية تؤدي إلى الطرد الفوري؟",
        options: ["Yellow", "Red", "Blue", "Green"],
        optionsAr: ["صفراء", "حمراء", "زرقاء", "خضراء"],
        correctIndex: 1
      },
      {
        question: "Which player transferred for the highest fee?",
        questionAr: "أي لاعب انتقل برسوم الانتقال الأعلى؟",
        options: ["Cristiano Ronaldo", "Neymar", "Kylian Mbappé", "Gareth Bale"],
        optionsAr: ["كريستيانو رونالدو", "نيمار", "كيليان مبابي", "غاريث بيل"],
        correctIndex: 1
      },
      {
        question: "How many teams participate in the World Cup finals?",
        questionAr: "كم عدد الفرق المشاركة في نهائيات كأس العالم؟",
        options: ["16", "24", "32", "48"],
        optionsAr: ["١٦", "٢٤", "٣٢", "٤٨"],
        correctIndex: 2
      },
      {
        question: "Which stadium is known as 'The Theatre of Dreams'?",
        questionAr: "أي ملعب يُعرف بـ 'مسرح الأحلام'؟",
        options: ["Camp Nou", "Old Trafford", "Santiago Bernabéu", "Anfield"],
        optionsAr: ["كامب نو", "أولد ترافورد", "سانتياغو برنابيو", "أنفيلد"],
        correctIndex: 1
      },
      {
        question: "Who won the World Cup in 2014?",
        questionAr: "من فاز بكأس العالم 2014؟",
        options: ["Argentina", "Netherlands", "Germany", "Brazil"],
        optionsAr: ["الأرجنتين", "هولندا", "ألمانيا", "البرازيل"],
        correctIndex: 2
      },
      {
        question: "What is the nickname of Argentina's national team?",
        questionAr: "ما هو لقب المنتخب الوطني للأرجنتين؟",
        options: ["La Furia Roja", "La Albiceleste", "Die Mannschaft", "Les Bleus"],
        optionsAr: ["لا فوريا روخا", "الأبيض والأزرق السماوي", "دي مانشافت", "ليه بلو"],
        correctIndex: 1
      },
      {
        question: "Who scored the fastest hat-trick in the Premier League?",
        questionAr: "من سجل أسرع هاتريك في الدوري الإنجليزي؟",
        options: ["Sadio Mané", "Robbie Fowler", "Alan Shearer", "Sergio Agüero"],
        optionsAr: ["ساديو ماني", "روبي فاولر", "آلان شيرر", "سيرجيو أغويرو"],
        correctIndex: 0
      },
      {
        question: "Which country won the first European Championship?",
        questionAr: "أي دولة فازت ببطولة أوروبا الأولى؟",
        options: ["France", "Soviet Union", "Italy", "West Germany"],
        optionsAr: ["فرنسا", "الاتحاد السوفييتي", "إيطاليا", "ألمانيا الغربية"],
        correctIndex: 1
      },
      {
        question: "What is the maximum time allowed for a goalkeeper to hold the ball?",
        questionAr: "ما هو الحد الأقصى للوقت المسموح لحارس المرمى لحمل الكرة؟",
        options: ["4 seconds", "6 seconds", "8 seconds", "10 seconds"],
        optionsAr: ["٤ ثوان", "٦ ثوان", "٨ ثوان", "١٠ ثوان"],
        correctIndex: 1
      },
      {
        question: "Who is the youngest player to score in a World Cup final?",
        questionAr: "من هو أصغر لاعب يسجل في نهائي كأس العالم؟",
        options: ["Pelé", "Kylian Mbappé", "Lionel Messi", "Michael Owen"],
        optionsAr: ["بيليه", "كيليان مبابي", "ليونيل ميسي", "مايكل أوين"],
        correctIndex: 0
      },
      {
        question: "Which club is known as 'The Gunners'?",
        questionAr: "أي نادي يُعرف بـ 'المدفعجية'؟",
        options: ["Manchester United", "Arsenal", "Liverpool", "Chelsea"],
        optionsAr: ["مانشستر يونايتد", "أرسنال", "ليفربول", "تشيلسي"],
        correctIndex: 1
      },
      {
        question: "What year did the Premier League begin?",
        questionAr: "في أي عام بدأ الدوري الإنجليزي الممتاز؟",
        options: ["1990", "1991", "1992", "1993"],
        optionsAr: ["١٩٩٠", "١٩٩١", "١٩٩٢", "١٩٩٣"],
        correctIndex: 2
      },
      {
        question: "Who won the Golden Boot at the 2018 World Cup?",
        questionAr: "من فاز بالحذاء الذهبي في كأس العالم 2018؟",
        options: ["Cristiano Ronaldo", "Romelu Lukaku", "Harry Kane", "Antoine Griezmann"],
        optionsAr: ["كريستيانو رونالدو", "روميلو لوكاكو", "هاري كين", "أنطوان جريزمان"],
        correctIndex: 2
      },
      {
        question: "Which Spanish club is nicknamed 'Los Blancos'?",
        questionAr: "أي نادي إسباني يلقب بـ 'البيض'؟",
        options: ["Barcelona", "Real Madrid", "Atlético Madrid", "Valencia"],
        optionsAr: ["برشلونة", "ريال مدريد", "أتلتيكو مدريد", "فالنسيا"],
        correctIndex: 1
      },
      {
        question: "How many substitutions are allowed in regular time?",
        questionAr: "كم عدد الاستبدالات المسموح بها في الوقت الأصلي؟",
        options: ["3", "4", "5", "6"],
        optionsAr: ["٣", "٤", "٥", "٦"],
        correctIndex: 2
      },
      {
        question: "Who is the all-time top scorer for Barcelona?",
        questionAr: "من هو الهداف التاريخي لبرشلونة؟",
        options: ["Ronaldinho", "Xavi", "Lionel Messi", "Luis Suárez"],
        optionsAr: ["رونالدينهو", "تشافي", "ليونيل ميسي", "لويس سواريز"],
        correctIndex: 2
      },
      {
        question: "What is the diameter of a football?",
        questionAr: "ما هو قطر كرة القدم؟",
        options: ["18-20 cm", "22-24 cm", "26-28 cm", "30-32 cm"],
        optionsAr: ["١٨-٢٠ سم", "٢٢-٢٤ سم", "٢٦-٢٨ سم", "٣٠-٣٢ سم"],
        correctIndex: 1
      },
      {
        question: "Which country hosted the 2010 World Cup?",
        questionAr: "أي دولة استضافت كأس العالم 2010؟",
        options: ["Brazil", "Germany", "South Africa", "Russia"],
        optionsAr: ["البرازيل", "ألمانيا", "جنوب أفريقيا", "روسيا"],
        correctIndex: 2
      },
      {
        question: "Who is known as 'The Special One'?",
        questionAr: "من يُعرف بـ 'الخاص'؟",
        options: ["Pep Guardiola", "José Mourinho", "Carlo Ancelotti", "Jürgen Klopp"],
        optionsAr: ["بيب غوارديولا", "جوزيه مورينيو", "كارلو أنشيلوتي", "يورغن كلوب"],
        correctIndex: 1
      },
      {
        question: "Which club won the first Champions League?",
        questionAr: "أي نادي فاز بدوري الأبطال الأول؟",
        options: ["AC Milan", "Ajax", "Real Madrid", "Marseille"],
        optionsAr: ["ميلان", "أياكس", "ريال مدريد", "مارسيليا"],
        correctIndex: 3
      },
      {
        question: "What is the standard size of a football pitch in meters?",
        questionAr: "ما هو الحجم القياسي لملعب كرة القدم بالأمتار؟",
        options: ["90-100 x 45-50", "100-110 x 50-60", "105-110 x 68-75", "110-120 x 70-80"],
        optionsAr: ["٩٠-١٠٠ × ٤٥-٥٠", "١٠٠-١١٠ × ٥٠-٦٠", "١٠٥-١١٠ × ٦٨-٧٥", "١١٠-١٢٠ × ٧٠-٨٠"],
        correctIndex: 2
      },
      {
        question: "Who scored the 'Goal of the Century' in 1986?",
        questionAr: "من سجل 'هدف القرن' عام 1986؟",
        options: ["Pelé", "Diego Maradona", "Michel Platini", "Marco van Basten"],
        optionsAr: ["بيليه", "دييغو مارادونا", "ميشيل بلاتيني", "ماركو فان باستن"],
        correctIndex: 1
      },
      {
        question: "Which Italian club is known as 'The Old Lady'?",
        questionAr: "أي نادي إيطالي يُعرف بـ 'السيدة العجوز'؟",
        options: ["AC Milan", "Inter Milan", "Juventus", "AS Roma"],
        optionsAr: ["ميلان", "إنتر ميلان", "يوفنتوس", "روما"],
        correctIndex: 2
      },
      {
        question: "Who won the Copa América most times?",
        questionAr: "من فاز بكوبا أمريكا أكثر المرات؟",
        options: ["Brazil", "Argentina", "Uruguay", "Chile"],
        optionsAr: ["البرازيل", "الأرجنتين", "أوروغواي", "تشيلي"],
        correctIndex: 2
      },
      {
        question: "What is the height of a goal crossbar?",
        questionAr: "ما هو ارتفاع العارضة؟",
        options: ["2.24 meters", "2.44 meters", "2.64 meters", "2.84 meters"],
        optionsAr: ["٢٫٢٤ متر", "٢٫٤٤ متر", "٢٫٦٤ متر", "٢٫٨٤ متر"],
        correctIndex: 1
      },
      {
        question: "Who is the all-time top scorer for Real Madrid?",
        questionAr: "من هو الهداف التاريخي لريال مدريد؟",
        options: ["Raúl", "Alfredo Di Stéfano", "Cristiano Ronaldo", "Karim Benzema"],
        optionsAr: ["راؤول", "ألفريدو دي ستيفانو", "كريستيانو رونالدو", "كريم بنزيما"],
        correctIndex: 2
      },
      {
        question: "Which country won Euro 2016?",
        questionAr: "أي دولة فازت ببطولة أوروبا 2016؟",
        options: ["France", "Portugal", "Germany", "Spain"],
        optionsAr: ["فرنسا", "البرتغال", "ألمانيا", "إسبانيا"],
        correctIndex: 1
      },
      {
        question: "What is the record for most goals in a single World Cup?",
        questionAr: "ما هو الرقم القياسي لأكثر الأهداف في كأس عالم واحد؟",
        options: ["11", "12", "13", "14"],
        optionsAr: ["١١", "١٢", "١٣", "١٤"],
        correctIndex: 2
      },
      {
        question: "Which club is nicknamed 'The Reds' in England?",
        questionAr: "أي نادي يلقب بـ 'الحمر' في إنجلترا؟",
        options: ["Manchester United", "Liverpool", "Arsenal", "Both A and B"],
        optionsAr: ["مانشستر يونايتد", "ليفربول", "أرسنال", "كلاهما أ و ب"],
        correctIndex: 3
      },
      {
        question: "Who won the first World Cup Golden Ball?",
        questionAr: "من فاز بأول كرة ذهبية لكأس العالم؟",
        options: ["Pelé", "Paolo Rossi", "Diego Maradona", "Ronaldo"],
        optionsAr: ["بيليه", "باولو روسي", "دييغو مارادونا", "رونالدو"],
        correctIndex: 1
      },
      {
        question: "What is the width of a goal?",
        questionAr: "ما هو عرض المرمى؟",
        options: ["6.32 meters", "7.32 meters", "8.32 meters", "9.32 meters"],
        optionsAr: ["٦٫٣٢ متر", "٧٫٣٢ متر", "٨٫٣٢ متر", "٩٫٣٢ متر"],
        correctIndex: 1
      },
      {
        question: "Which German club is known as 'Der FCB'?",
        questionAr: "أي نادي ألماني يُعرف بـ 'دير FCB'؟",
        options: ["Borussia Dortmund", "Schalke 04", "Bayern Munich", "Bayer Leverkusen"],
        optionsAr: ["بوروسيا دورتموند", "شالكه 04", "بايرن ميونخ", "باير ليفركوزن"],
        correctIndex: 2
      },
      {
        question: "Who has won the most FIFA World Player of the Year awards?",
        questionAr: "من فاز بأكثر جوائز أفضل لاعب في العالم من الفيفا؟",
        options: ["Zinedine Zidane", "Ronaldo", "Lionel Messi", "Cristiano Ronaldo"],
        optionsAr: ["زين الدين زيدان", "رونالدو", "ليونيل ميسي", "كريستيانو رونالدو"],
        correctIndex: 2
      },
      {
        question: "What year was VAR first used in the World Cup?",
        questionAr: "في أي عام تم استخدام تقنية الفيديو المساعد لأول مرة في كأس العالم؟",
        options: ["2014", "2016", "2018", "2022"],
        optionsAr: ["٢٠١٤", "٢٠١٦", "٢٠١٨", "٢٠٢٢"],
        correctIndex: 2
      },
      {
        question: "Which African team reached the World Cup quarter-finals first?",
        questionAr: "أي فريق أفريقي وصل إلى ربع نهائي كأس العالم أولاً؟",
        options: ["Nigeria", "Cameroon", "Ghana", "Senegal"],
        optionsAr: ["نيجيريا", "الكاميرون", "غانا", "السنغال"],
        correctIndex: 1
      },
      {
        question: "What is the minimum number of players needed to start a match?",
        questionAr: "ما هو الحد الأدنى لعدد اللاعبين المطلوب لبدء المباراة؟",
        options: ["6", "7", "8", "9"],
        optionsAr: ["٦", "٧", "٨", "٩"],
        correctIndex: 1
      },
      {
        question: "Who scored the fastest goal in World Cup history?",
        questionAr: "من سجل أسرع هدف في تاريخ كأس العالم؟",
        options: ["Clint Dempsey", "Bryan Robson", "Hakan Şükür", "Emilio Butragueño"],
        optionsAr: ["كلينت ديمبسي", "بريان روبسون", "هاكان شوكور", "إيميليو بوتراغينيو"],
        correctIndex: 2
      },
      {
        question: "Which club has won the most English league titles?",
        questionAr: "أي نادي فاز بأكثر ألقاب الدوري الإنجليزي؟",
        options: ["Liverpool", "Arsenal", "Manchester United", "Chelsea"],
        optionsAr: ["ليفربول", "أرسنال", "مانشستر يونايتد", "تشيلسي"],
        correctIndex: 2
      },
      {
        question: "What is the official name of the World Cup trophy?",
        questionAr: "ما هو الاسم الرسمي لكأس العالم؟",
        options: ["FIFA Trophy", "Golden Cup", "FIFA World Cup Trophy", "Jules Rimet Trophy"],
        optionsAr: ["كأس الفيفا", "الكأس الذهبية", "كأس العالم FIFA", "كأس جول ريميه"],
        correctIndex: 2
      },
      {
        question: "Who was the first African player to win the Ballon d'Or?",
        questionAr: "من كان أول لاعب أفريقي يفوز بالكرة الذهبية؟",
        options: ["Samuel Eto'o", "Didier Drogba", "George Weah", "Jay-Jay Okocha"],
        optionsAr: ["صامويل إيتو", "ديدييه دروغبا", "جورج ويا", "جاي جاي أوكوتشا"],
        correctIndex: 2
      },
      {
        question: "How long is extra time in a match?",
        questionAr: "كم مدة الوقت الإضافي في المباراة؟",
        options: ["15 minutes", "20 minutes", "30 minutes", "40 minutes"],
        optionsAr: ["١٥ دقيقة", "٢٠ دقيقة", "٣٠ دقيقة", "٤٠ دقيقة"],
        correctIndex: 2
      },
      {
        question: "Which French club is based in Paris?",
        questionAr: "أي نادي فرنسي مقره في باريس؟",
        options: ["Marseille", "Lyon", "Paris Saint-Germain", "Monaco"],
        optionsAr: ["مارسيليا", "ليون", "باريس سان جيرمان", "موناكو"],
        correctIndex: 2
      },
      {
        question: "Who is the youngest manager to win the Champions League?",
        questionAr: "من هو أصغر مدرب يفوز بدوري الأبطال؟",
        options: ["José Mourinho", "Pep Guardiola", "Julian Nagelsmann", "Jürgen Klopp"],
        optionsAr: ["جوزيه مورينيو", "بيب غوارديولا", "جوليان ناغلسمان", "يورغن كلوب"],
        correctIndex: 1
      },
      {
        question: "What is the penalty spot distance from the goal line?",
        questionAr: "ما هي مسافة نقطة الجزاء من خط المرمى؟",
        options: ["10 yards", "11 yards", "12 yards", "13 yards"],
        optionsAr: ["١٠ ياردة", "١١ ياردة", "١٢ ياردة", "١٣ ياردة"],
        correctIndex: 2
      },
      {
        question: "Which country won the first Women's World Cup?",
        questionAr: "أي دولة فازت بأول كأس عالم للسيدات؟",
        options: ["Norway", "Germany", "USA", "China"],
        optionsAr: ["النرويج", "ألمانيا", "الولايات المتحدة", "الصين"],
        correctIndex: 2
      },
      {
        question: "Who is the all-time top scorer in the Champions League?",
        questionAr: "من هو الهداف التاريخي لدوري الأبطال؟",
        options: ["Lionel Messi", "Robert Lewandowski", "Cristiano Ronaldo", "Raúl"],
        optionsAr: ["ليونيل ميسي", "روبرت ليفاندوفسكي", "كريستيانو رونالدو", "راؤول"],
        correctIndex: 2
      },
      {
        question: "What is the radius of the center circle?",
        questionAr: "ما هو نصف قطر دائرة المنتصف؟",
        options: ["8 yards", "9 yards", "10 yards", "11 yards"],
        optionsAr: ["٨ ياردات", "٩ ياردات", "١٠ ياردات", "١١ ياردة"],
        correctIndex: 2
      },
      {
        question: "Which Brazilian club did Ronaldinho play for?",
        questionAr: "أي نادي برازيلي لعب له رونالدينهو؟",
        options: ["Santos", "Flamengo", "Grêmio", "Corinthians"],
        optionsAr: ["سانتوس", "فلامنغو", "غريميو", "كورينثيانز"],
        correctIndex: 2
      },
      {
        question: "Who won the World Cup in 2006?",
        questionAr: "من فاز بكأس العالم 2006؟",
        options: ["France", "Brazil", "Italy", "Germany"],
        optionsAr: ["فرنسا", "البرازيل", "إيطاليا", "ألمانيا"],
        correctIndex: 2
      },
      {
        question: "What is offside in football?",
        questionAr: "ما هو التسلل في كرة القدم؟",
        options: ["Player ahead of ball", "Player ahead of last defender", "Player in opponent's half", "Player not marking opponent"],
        optionsAr: ["لاعب أمام الكرة", "لاعب أمام آخر مدافع", "لاعب في نصف الخصم", "لاعب لا يراقب الخصم"],
        correctIndex: 1
      },
      {
        question: "Which club is known as 'The Blues' in London?",
        questionAr: "أي نادي يُعرف بـ 'الزرق' في لندن؟",
        options: ["Arsenal", "Tottenham", "Chelsea", "West Ham"],
        optionsAr: ["أرسنال", "توتنهام", "تشيلسي", "ويست هام"],
        correctIndex: 2
      },
      {
        question: "Who scored in three different World Cup finals?",
        questionAr: "من سجل في ثلاثة نهائيات مختلفة لكأس العالم؟",
        options: ["Pelé", "Zinedine Zidane", "Ronaldo", "Geoff Hurst"],
        optionsAr: ["بيليه", "زين الدين زيدان", "رونالدو", "جيف هيرست"],
        correctIndex: 0
      },
      {
        question: "What is the corner arc radius?",
        questionAr: "ما هو نصف قطر قوس الركنية؟",
        options: ["0.5 yard", "1 yard", "1.5 yards", "2 yards"],
        optionsAr: ["٠٫٥ ياردة", "١ ياردة", "١٫٥ ياردة", "٢ ياردة"],
        correctIndex: 1
      },
      {
        question: "Which country hosted Euro 2020 (played in 2021)?",
        questionAr: "أي دولة استضافت بطولة أوروبا 2020 (لُعبت في 2021)؟",
        options: ["England", "Germany", "Multiple countries", "France"],
        optionsAr: ["إنجلترا", "ألمانيا", "عدة دول", "فرنسا"],
        correctIndex: 2
      },
      {
        question: "Who is the oldest outfield player to play in a World Cup?",
        questionAr: "من هو أكبر لاعب في الملعب لعب في كأس العالم؟",
        options: ["Paolo Maldini", "Roger Milla", "Dino Zoff", "Stanley Matthews"],
        optionsAr: ["باولو مالديني", "روجيه ميلا", "دينو زوف", "ستانلي ماثيوز"],
        correctIndex: 1
      },
      {
        question: "What is the standard football weight?",
        questionAr: "ما هو الوزن القياسي لكرة القدم؟",
        options: ["350-400 grams", "410-450 grams", "460-500 grams", "510-550 grams"],
        optionsAr: ["٣٥٠-٤٠٠ غرام", "٤١٠-٤٥٠ غرام", "٤٦٠-٥٠٠ غرام", "٥١٠-٥٥٠ غرام"],
        correctIndex: 1
      },
      {
        question: "Which Dutch club has won the most Eredivisie titles?",
        questionAr: "أي نادي هولندي فاز بأكثر ألقاب الدوري الهولندي؟",
        options: ["Feyenoord", "PSV", "Ajax", "AZ Alkmaar"],
        optionsAr: ["فاينورد", "بي إس في", "أياكس", "ألكمار"],
        correctIndex: 2
      },
      {
        question: "Who won the African Cup of Nations most times?",
        questionAr: "من فاز بكأس الأمم الأفريقية أكثر المرات؟",
        options: ["Cameroon", "Ghana", "Egypt", "Nigeria"],
        optionsAr: ["الكاميرون", "غانا", "مصر", "نيجيريا"],
        correctIndex: 2
      },
      {
        question: "What is the half-time break duration?",
        questionAr: "ما هي مدة استراحة الشوط الأول؟",
        options: ["10 minutes", "15 minutes", "20 minutes", "25 minutes"],
        optionsAr: ["١٠ دقائق", "١٥ دقيقة", "٢٠ دقيقة", "٢٥ دقيقة"],
        correctIndex: 1
      },
      {
        question: "Which Scottish club is known as 'The Bhoys'?",
        questionAr: "أي نادي اسكتلندي يُعرف بـ 'الأولاد'؟",
        options: ["Rangers", "Celtic", "Aberdeen", "Hearts"],
        optionsAr: ["رينجرز", "سيلتيك", "أبردين", "هارتس"],
        correctIndex: 1
      },
      {
        question: "Who is the only goalkeeper to win the Ballon d'Or?",
        questionAr: "من هو حارس المرمى الوحيد الذي فاز بالكرة الذهبية؟",
        options: ["Gianluigi Buffon", "Iker Casillas", "Lev Yashin", "Manuel Neuer"],
        optionsAr: ["جانلويجي بوفون", "إيكر كاسياس", "ليف ياشين", "مانويل نوير"],
        correctIndex: 2
      },
      {
        question: "What is the goal area width?",
        questionAr: "ما هو عرض منطقة المرمى؟",
        options: ["4 yards", "5 yards", "6 yards", "7 yards"],
        optionsAr: ["٤ ياردات", "٥ ياردات", "٦ ياردات", "٧ ياردات"],
        correctIndex: 2
      },
      {
        question: "Which Portuguese club did Cristiano Ronaldo start his career at?",
        questionAr: "في أي نادي برتغالي بدأ كريستيانو رونالدو مسيرته؟",
        options: ["Benfica", "Porto", "Sporting CP", "Braga"],
        optionsAr: ["بنفيكا", "بورتو", "سبورتنغ لشبونة", "براغا"],
        correctIndex: 2
      },
      {
        question: "Who won the World Cup in 1998?",
        questionAr: "من فاز بكأس العالم 1998؟",
        options: ["Brazil", "Italy", "France", "Germany"],
        optionsAr: ["البرازيل", "إيطاليا", "فرنسا", "ألمانيا"],
        correctIndex: 2
      },
      {
        question: "What is the penalty area length?",
        questionAr: "ما هو طول منطقة الجزاء؟",
        options: ["16 yards", "18 yards", "20 yards", "22 yards"],
        optionsAr: ["١٦ ياردة", "١٨ ياردة", "٢٠ ياردة", "٢٢ ياردة"],
        correctIndex: 1
      },
      {
        question: "Which Argentine club is Lionel Messi's boyhood team?",
        questionAr: "أي نادي أرجنتيني هو نادي ليونيل ميسي في طفولته؟",
        options: ["Boca Juniors", "River Plate", "Newell's Old Boys", "Racing Club"],
        optionsAr: ["بوكا جونيورز", "ريفر بليت", "نيوز أولد بويز", "راسينغ كلوب"],
        correctIndex: 2
      },
      {
        question: "Who scored the most goals in a single World Cup tournament?",
        questionAr: "من سجل أكثر الأهداف في بطولة كأس عالم واحدة؟",
        options: ["Pelé", "Gerd Müller", "Just Fontaine", "Ronaldo"],
        optionsAr: ["بيليه", "غيرد مولر", "جوست فونتين", "رونالدو"],
        correctIndex: 2
      },
      {
        question: "What is the throw-in rule distance?",
        questionAr: "ما هي قاعدة مسافة رمية التماس؟",
        options: ["Behind the line", "On the line", "1 yard from line", "No specific distance"],
        optionsAr: ["خلف الخط", "على الخط", "١ ياردة من الخط", "لا مسافة محددة"],
        correctIndex: 1
      },
      {
        question: "Which Turkish club is most successful?",
        questionAr: "أي نادي تركي هو الأكثر نجاحاً؟",
        options: ["Fenerbahçe", "Beşiktaş", "Galatasaray", "Trabzonspor"],
        optionsAr: ["فنربخشه", "بشيكتاش", "غلطة سراي", "طرابزون سبور"],
        correctIndex: 2
      },
      {
        question: "Who won Euro 2020 (played in 2021)?",
        questionAr: "من فاز ببطولة أوروبا 2020 (لُعبت في 2021)؟",
        options: ["England", "Spain", "Italy", "France"],
        optionsAr: ["إنجلترا", "إسبانيا", "إيطاليا", "فرنسا"],
        correctIndex: 2
      },
      {
        question: "What is the goal depth minimum?",
        questionAr: "ما هو الحد الأدنى لعمق المرمى؟",
        options: ["0.5 meters", "1 meter", "1.5 meters", "2 meters"],
        optionsAr: ["٠٫٥ متر", "١ متر", "١٫٥ متر", "٢ متر"],
        correctIndex: 3
      },
      {
        question: "Which Russian club has won the most league titles?",
        questionAr: "أي نادي روسي فاز بأكثر ألقاب الدوري؟",
        options: ["Zenit", "Spartak Moscow", "CSKA Moscow", "Lokomotiv Moscow"],
        optionsAr: ["زينيت", "سبارتاك موسكو", "سسكا موسكو", "لوكوموتيف موسكو"],
        correctIndex: 1
      },
      {
        question: "Who is the all-time top scorer in international football?",
        questionAr: "من هو الهداف التاريخي في كرة القدم الدولية؟",
        options: ["Ali Daei", "Lionel Messi", "Cristiano Ronaldo", "Pelé"],
        optionsAr: ["علي دائي", "ليونيل ميسي", "كريستيانو رونالدو", "بيليه"],
        correctIndex: 2
      },
      {
        question: "What is the minimum rest time between matches in a tournament?",
        questionAr: "ما هو الحد الأدنى لوقت الراحة بين المباريات في البطولة؟",
        options: ["12 hours", "24 hours", "36 hours", "48 hours"],
        optionsAr: ["١٢ ساعة", "٢٤ ساعة", "٣٦ ساعة", "٤٨ ساعة"],
        correctIndex: 1
      },
      {
        question: "Which Mexican club has won the most league titles?",
        questionAr: "أي نادي مكسيكي فاز بأكثر ألقاب الدوري؟",
        options: ["Chivas", "Cruz Azul", "América", "Pumas"],
        optionsAr: ["تشيفاس", "كروز أزول", "أمريكا", "بوماس"],
        correctIndex: 2
      },
      {
        question: "Who won the World Cup in 2022?",
        questionAr: "من فاز بكأس العالم 2022؟",
        options: ["France", "Brazil", "Argentina", "Germany"],
        optionsAr: ["فرنسا", "البرازيل", "الأرجنتين", "ألمانيا"],
        correctIndex: 2
      },
      {
        question: "What is the technical area length?",
        questionAr: "ما هو طول المنطقة الفنية؟",
        options: ["1 meter", "1.5 meters", "2 meters", "Varies"],
        optionsAr: ["١ متر", "١٫٥ متر", "٢ متر", "يختلف"],
        correctIndex: 3
      },
      {
        question: "Which Egyptian club is known as 'Al Ahly'?",
        questionAr: "أي نادي مصري يُعرف بـ 'الأهلي'؟",
        options: ["Zamalek", "Al Ahly SC", "Pyramids FC", "Ismaily"],
        optionsAr: ["الزمالك", "النادي الأهلي", "بيراميدز", "الإسماعيلي"],
        correctIndex: 1
      },
      {
        question: "Who has appeared in the most World Cups?",
        questionAr: "من شارك في أكثر بطولات كأس العالم؟",
        options: ["Pelé", "Lothar Matthäus", "Antonio Carbajal", "Miroslav Klose"],
        optionsAr: ["بيليه", "لوثار ماتيوس", "أنطونيو كارباخال", "ميروسلاف كلوزه"],
        correctIndex: 2
      },
      {
        question: "What is the standard ball pressure?",
        questionAr: "ما هو الضغط القياسي للكرة؟",
        options: ["0.4-0.6 atm", "0.6-1.1 atm", "1.1-1.6 atm", "1.6-2.1 atm"],
        optionsAr: ["٠٫٤-٠٫٦ ضغط جوي", "٠٫٦-١٫١ ضغط جوي", "١٫١-١٫٦ ضغط جوي", "١٫٦-٢٫١ ضغط جوي"],
        correctIndex: 1
      },
      {
        question: "Which Saudi club has won the most league titles?",
        questionAr: "أي نادي سعودي فاز بأكثر ألقاب الدوري؟",
        options: ["Al-Nassr", "Al-Hilal", "Al-Ittihad", "Al-Shabab"],
        optionsAr: ["النصر", "الهلال", "الاتحاد", "الشباب"],
        correctIndex: 1
      },
      {
        question: "Who won the Golden Ball at the 2022 World Cup?",
        questionAr: "من فاز بالكرة الذهبية في كأس العالم 2022؟",
        options: ["Kylian Mbappé", "Lionel Messi", "Luka Modrić", "Cristiano Ronaldo"],
        optionsAr: ["كيليان مبابي", "ليونيل ميسي", "لوكا مودريتش", "كريستيانو رونالدو"],
        correctIndex: 1
      },
      {
        question: "Which country hosted the first World Cup?",
        questionAr: "أي دولة استضافت أول كأس عالم؟",
        options: ["Brazil", "Argentina", "Uruguay", "Italy"],
        optionsAr: ["البرازيل", "الأرجنتين", "الأوروغواي", "إيطاليا"],
        correctIndex: 2
      },
      {
        question: "Who is known as 'The Special One'?",
        questionAr: "من يعرف بـ 'الخاص'؟",
        options: ["Pep Guardiola", "Jose Mourinho", "Carlo Ancelotti", "Jurgen Klopp"],
        optionsAr: ["بيب غوارديولا", "جوزيه مورينيو", "كارلو أنشيلوتي", "يورغن كلوب"],
        correctIndex: 1
      },
      {
        question: "What is the maximum number of substitutions allowed in a match?",
        questionAr: "ما هو الحد الأقصى لعدد التبديلات المسموح بها في المباراة؟",
        options: ["3", "5", "7", "Unlimited"],
        optionsAr: ["٣", "٥", "٧", "غير محدود"],
        correctIndex: 1
      },
      {
        question: "Which team has won the most Copa America titles?",
        questionAr: "أي فريق فاز بأكثر ألقاب كوبا أمريكا؟",
        options: ["Brazil", "Argentina", "Uruguay", "Chile"],
        optionsAr: ["البرازيل", "الأرجنتين", "الأوروغواي", "تشيلي"],
        correctIndex: 2
      },
      {
        question: "Who scored the fastest goal in World Cup history?",
        questionAr: "من سجل أسرع هدف في تاريخ كأس العالم؟",
        options: ["Clint Dempsey", "Hakan Şükür", "Bryan Robson", "Emilio Butragueño"],
        optionsAr: ["كلينت ديمبسي", "هاكان شوكور", "برايان روبسون", "إميليو بوتراغينيو"],
        correctIndex: 1
      },
      {
        question: "Which club did David Beckham end his career with?",
        questionAr: "مع أي نادي أنهى ديفيد بيكهام مسيرته؟",
        options: ["LA Galaxy", "AC Milan", "PSG", "Manchester United"],
        optionsAr: ["لوس أنجلوس غالاكسي", "إيه سي ميلان", "باريس سان جيرمان", "مانشستر يونايتد"],
        correctIndex: 2
      },
      {
        question: "What is the diameter of a football goal post?",
        questionAr: "ما هو قطر قائم مرمى كرة القدم؟",
        options: ["8 cm", "10 cm", "12 cm", "15 cm"],
        optionsAr: ["٨ سم", "١٠ سم", "١٢ سم", "١٥ سم"],
        correctIndex: 2
      },
      {
        question: "Which player has scored the most goals in a single World Cup?",
        questionAr: "أي لاعب سجل أكبر عدد من الأهداف في كأس عالم واحد؟",
        options: ["Ronaldo", "Gerd Müller", "Just Fontaine", "Miroslav Klose"],
        optionsAr: ["رونالدو", "جيرد مولر", "جوست فونتين", "ميروسلاف كلوزه"],
        correctIndex: 2
      },
      {
        question: "Which team is known as 'The Red Devils'?",
        questionAr: "أي فريق يعرف بـ 'الشياطين الحمر'؟",
        options: ["Liverpool", "Manchester United", "Arsenal", "Bayern Munich"],
        optionsAr: ["ليفربول", "مانشستر يونايتد", "أرسنال", "بايرن ميونخ"],
        correctIndex: 1
      },
      {
        question: "Who is the all-time top scorer in La Liga?",
        questionAr: "من هو الهداف التاريخي في الدوري الإسباني؟",
        options: ["Cristiano Ronaldo", "Lionel Messi", "Raul", "Telmo Zarra"],
        optionsAr: ["كريستيانو رونالدو", "ليونيل ميسي", "راؤول", "تيلمو زارا"],
        correctIndex: 1
      },
      {
        question: "What year was the first Women's World Cup held?",
        questionAr: "في أي عام أقيمت أول كأس عالم للسيدات؟",
        options: ["1987", "1989", "1991", "1993"],
        optionsAr: ["١٩٨٧", "١٩٨٩", "١٩٩١", "١٩٩٣"],
        correctIndex: 2
      },
      {
        question: "Which African team reached the World Cup quarter-finals first?",
        questionAr: "أي فريق أفريقي وصل إلى ربع نهائي كأس العالم أولاً؟",
        options: ["Nigeria", "Cameroon", "Senegal", "Ghana"],
        optionsAr: ["نيجيريا", "الكاميرون", "السنغال", "غانا"],
        correctIndex: 1
      },
      {
        question: "Who is Arsenal's all-time top scorer?",
        questionAr: "من هو الهداف التاريخي لأرسنال؟",
        options: ["Ian Wright", "Thierry Henry", "Robin van Persie", "Dennis Bergkamp"],
        optionsAr: ["إيان رايت", "تيري هنري", "روبن فان بيرسي", "دينيس بيركامب"],
        correctIndex: 1
      },
      {
        question: "Which player has won the UEFA Champions League with three different clubs?",
        questionAr: "أي لاعب فاز بدوري أبطال أوروبا مع ثلاثة أندية مختلفة؟",
        options: ["Zlatan Ibrahimovic", "Clarence Seedorf", "Xabi Alonso", "Samuel Eto'o"],
        optionsAr: ["زلاتان إبراهيموفيتش", "كلارنس سيدورف", "تشابي ألونسو", "صامويل إيتو"],
        correctIndex: 1
      },
      {
        question: "What is the official name of the World Cup trophy?",
        questionAr: "ما هو الاسم الرسمي لكأس العالم؟",
        options: ["Jules Rimet Trophy", "FIFA World Cup Trophy", "Golden Globe", "Victory Cup"],
        optionsAr: ["كأس جول ريميه", "كأس العالم FIFA", "الكرة الذهبية", "كأس النصر"],
        correctIndex: 1
      },
      {
        question: "Which goalkeeper has the most clean sheets in Premier League history?",
        questionAr: "أي حارس مرمى لديه أكثر الشباك النظيفة في تاريخ الدوري الإنجليزي؟",
        options: ["Peter Schmeichel", "David Seaman", "Petr Čech", "Edwin van der Sar"],
        optionsAr: ["بيتر شمايكل", "ديفيد سيمان", "بيتر تشيك", "إدوين فان در سار"],
        correctIndex: 2
      },
      {
        question: "Which country won the first European Championship?",
        questionAr: "أي دولة فازت بأول بطولة أوروبية؟",
        options: ["Spain", "France", "Soviet Union", "Italy"],
        optionsAr: ["إسبانيا", "فرنسا", "الاتحاد السوفيتي", "إيطاليا"],
        correctIndex: 2
      },
      {
        question: "What is the capacity of Camp Nou?",
        questionAr: "ما هي سعة ملعب كامب نو؟",
        options: ["75,000", "85,000", "99,000", "105,000"],
        optionsAr: ["٧٥٬٠٠٠", "٨٥٬٠٠٠", "٩٩٬٠٠٠", "١٠٥٬٠٠٠"],
        correctIndex: 2
      },
      {
        question: "Who won the Golden Boot at the 2018 World Cup?",
        questionAr: "من فاز بالحذاء الذهبي في كأس العالم 2018؟",
        options: ["Cristiano Ronaldo", "Romelu Lukaku", "Harry Kane", "Antoine Griezmann"],
        optionsAr: ["كريستيانو رونالدو", "روميلو لوكاكو", "هاري كين", "أنطوان غريزمان"],
        correctIndex: 2
      },
      {
        question: "Which team won the first Premier League title?",
        questionAr: "أي فريق فاز بأول لقب للدوري الإنجليزي الممتاز؟",
        options: ["Arsenal", "Liverpool", "Manchester United", "Blackburn Rovers"],
        optionsAr: ["أرسنال", "ليفربول", "مانشستر يونايتد", "بلاكبيرن روفرز"],
        correctIndex: 2
      },
      {
        question: "Who is known as 'El Pistolero'?",
        questionAr: "من يعرف بـ 'المسدس'؟",
        options: ["Sergio Aguero", "Luis Suarez", "Edinson Cavani", "Diego Forlan"],
        optionsAr: ["سيرجيو أغويرو", "لويس سواريز", "إدينسون كافاني", "دييغو فورلان"],
        correctIndex: 1
      },
      {
        question: "Which club has won the most Serie A titles?",
        questionAr: "أي نادي فاز بأكثر ألقاب الدوري الإيطالي؟",
        options: ["AC Milan", "Inter Milan", "Juventus", "Roma"],
        optionsAr: ["إيه سي ميلان", "إنتر ميلان", "يوفنتوس", "روما"],
        correctIndex: 2
      },
      {
        question: "What is the record transfer fee paid for a player?",
        questionAr: "ما هو الرقم القياسي لرسوم انتقال لاعب؟",
        options: ["€180 million", "€200 million", "€222 million", "€250 million"],
        optionsAr: ["١٨٠ مليون يورو", "٢٠٠ مليون يورو", "٢٢٢ مليون يورو", "٢٥٠ مليون يورو"],
        correctIndex: 2
      },
      {
        question: "Which player scored the 'Hand of God' goal?",
        questionAr: "أي لاعب سجل هدف 'يد الله'؟",
        options: ["Pele", "Diego Maradona", "Johan Cruyff", "Franz Beckenbauer"],
        optionsAr: ["بيليه", "دييغو مارادونا", "يوهان كرويف", "فرانز بيكنباور"],
        correctIndex: 1
      },
      {
        question: "What is the nickname of the Uruguayan national team?",
        questionAr: "ما هو لقب المنتخب الوطني الأوروغوياني؟",
        options: ["La Albiceleste", "La Celeste", "La Roja", "La Verde"],
        optionsAr: ["الألبيسيليستي", "لا سيليستي", "لا روخا", "لا فيردي"],
        correctIndex: 1
      },
      {
        question: "Who holds the record for most goals in a calendar year?",
        questionAr: "من يحمل الرقم القياسي لأكثر الأهداف في سنة تقويمية؟",
        options: ["Cristiano Ronaldo", "Lionel Messi", "Gerd Müller", "Romario"],
        optionsAr: ["كريستيانو رونالدو", "ليونيل ميسي", "جيرد مولر", "روماريو"],
        correctIndex: 1
      },
      {
        question: "Which team is known as 'The Gunners'?",
        questionAr: "أي فريق يعرف بـ 'المدفعجية'؟",
        options: ["Chelsea", "Arsenal", "Tottenham", "West Ham"],
        optionsAr: ["تشيلسي", "أرسنال", "توتنهام", "وست هام"],
        correctIndex: 1
      },
      {
        question: "What year did Qatar host the World Cup?",
        questionAr: "في أي عام استضافت قطر كأس العالم؟",
        options: ["2018", "2020", "2022", "2024"],
        optionsAr: ["٢٠١٨", "٢٠٢٠", "٢٠٢٢", "٢٠٢٤"],
        correctIndex: 2
      },
      {
        question: "Who is Liverpool's all-time top scorer?",
        questionAr: "من هو الهداف التاريخي لليفربول؟",
        options: ["Kenny Dalglish", "Ian Rush", "Steven Gerrard", "Mohamed Salah"],
        optionsAr: ["كيني دالغليش", "إيان راش", "ستيفن جيرارد", "محمد صلاح"],
        correctIndex: 1
      },
      {
        question: "Which player has won the most UEFA Super Cups?",
        questionAr: "أي لاعب فاز بأكثر كؤوس السوبر الأوروبية؟",
        options: ["Cristiano Ronaldo", "Paolo Maldini", "Clarence Seedorf", "Andres Iniesta"],
        optionsAr: ["كريستيانو رونالدو", "باولو مالديني", "كلارنس سيدورف", "أندريس إنييستا"],
        correctIndex: 0
      },
      {
        question: "What is the official size of a football pitch (length)?",
        questionAr: "ما هو الحجم الرسمي لملعب كرة القدم (الطول)؟",
        options: ["90-100 meters", "100-110 meters", "105-120 meters", "110-130 meters"],
        optionsAr: ["٩٠-١٠٠ متر", "١٠٠-١١٠ متر", "١٠٥-١٢٠ متر", "١١٠-١٣٠ متر"],
        correctIndex: 2
      },
      {
        question: "Which country has never missed a World Cup?",
        questionAr: "أي دولة لم تغب أبداً عن كأس العالم؟",
        options: ["Germany", "Argentina", "Brazil", "Italy"],
        optionsAr: ["ألمانيا", "الأرجنتين", "البرازيل", "إيطاليا"],
        correctIndex: 2
      },
      {
        question: "Who won the first Ballon d'Or Féminin?",
        questionAr: "من فازت بأول كرة ذهبية للسيدات؟",
        options: ["Megan Rapinoe", "Ada Hegerberg", "Marta", "Sam Kerr"],
        optionsAr: ["ميغان رابينو", "آدا هيغيربيرغ", "مارتا", "سام كير"],
        correctIndex: 1
      },
      {
        question: "Which club did Zinedine Zidane retire at?",
        questionAr: "مع أي نادي اعتزل زين الدين زيدان؟",
        options: ["Juventus", "Bordeaux", "Real Madrid", "Marseille"],
        optionsAr: ["يوفنتوس", "بوردو", "ريال مدريد", "مارسيليا"],
        correctIndex: 2
      },
      {
        question: "What is the minimum number of players needed to start a match?",
        questionAr: "ما هو الحد الأدنى لعدد اللاعبين المطلوب لبدء المباراة؟",
        options: ["5", "6", "7", "8"],
        optionsAr: ["٥", "٦", "٧", "٨"],
        correctIndex: 2
      },
      {
        question: "Which team won the treble in the 1998-99 season?",
        questionAr: "أي فريق فاز بالثلاثية في موسم ١٩٩٨-١٩٩٩؟",
        options: ["Barcelona", "Bayern Munich", "Manchester United", "Inter Milan"],
        optionsAr: ["برشلونة", "بايرن ميونخ", "مانشستر يونايتد", "إنتر ميلان"],
        correctIndex: 2
      },
      {
        question: "Who is known as 'The Egyptian King'?",
        questionAr: "من يعرف بـ 'الملك المصري'؟",
        options: ["Ahmed Hassan", "Mohamed Aboutrika", "Mohamed Salah", "Mahmoud El Khatib"],
        optionsAr: ["أحمد حسن", "محمد أبو تريكة", "محمد صلاح", "محمود الخطيب"],
        correctIndex: 2
      },
      {
        question: "Which club has the record for most consecutive league titles?",
        questionAr: "أي نادي لديه الرقم القياسي لأكثر ألقاب دوري متتالية؟",
        options: ["Real Madrid", "Juventus", "Celtic", "Lyon"],
        optionsAr: ["ريال مدريد", "يوفنتوس", "سلتيك", "ليون"],
        correctIndex: 2
      },
      {
        question: "What is the weight range of a regulation football?",
        questionAr: "ما هو نطاق وزن كرة القدم المعتمدة؟",
        options: ["380-420 grams", "410-450 grams", "430-470 grams", "450-500 grams"],
        optionsAr: ["٣٨٠-٤٢٠ غرام", "٤١٠-٤٥٠ غرام", "٤٣٠-٤٧٠ غرام", "٤٥٠-٥٠٠ غرام"],
        correctIndex: 1
      },
      {
        question: "Who scored the winning goal in the 2014 World Cup final?",
        questionAr: "من سجل هدف الفوز في نهائي كأس العالم 2014؟",
        options: ["Thomas Müller", "Mario Götze", "Miroslav Klose", "Mesut Özil"],
        optionsAr: ["توماس مولر", "ماريو غوتزه", "ميروسلاف كلوزه", "مسعود أوزيل"],
        correctIndex: 1
      },
      {
        question: "Which team is known as 'The Bianconeri'?",
        questionAr: "أي فريق يعرف بـ 'البيانكونيري'؟",
        options: ["AC Milan", "Inter Milan", "Juventus", "Lazio"],
        optionsAr: ["إيه سي ميلان", "إنتر ميلان", "يوفنتوس", "لاتسيو"],
        correctIndex: 2
      },
      {
        question: "Who has scored the most hat-tricks in football history?",
        questionAr: "من سجل أكثر الهاتريك في تاريخ كرة القدم؟",
        options: ["Pele", "Cristiano Ronaldo", "Lionel Messi", "Gerd Müller"],
        optionsAr: ["بيليه", "كريستيانو رونالدو", "ليونيل ميسي", "جيرد مولر"],
        correctIndex: 2
      },
      {
        question: "What year was the Video Assistant Referee (VAR) introduced?",
        questionAr: "في أي عام تم تقديم تقنية حكم الفيديو المساعد (VAR)؟",
        options: ["2016", "2017", "2018", "2019"],
        optionsAr: ["٢٠١٦", "٢٠١٧", "٢٠١٨", "٢٠١٩"],
        correctIndex: 2
      },
      {
        question: "Which player has won the most Premier League titles?",
        questionAr: "أي لاعب فاز بأكثر ألقاب الدوري الإنجليزي الممتاز؟",
        options: ["Roy Keane", "Paul Scholes", "Ryan Giggs", "Gary Neville"],
        optionsAr: ["روي كين", "بول سكولز", "رايان غيغز", "غاري نيفيل"],
        correctIndex: 2
      },
      {
        question: "What is the nickname of Brazil's national team?",
        questionAr: "ما هو لقب المنتخب الوطني البرازيلي؟",
        options: ["La Albiceleste", "La Roja", "A Seleção", "Los Cafeteros"],
        optionsAr: ["الألبيسيليستي", "لا روخا", "سيليساو", "لوس كافيتيروس"],
        correctIndex: 2
      },
      {
        question: "Who is the youngest player to score in a World Cup?",
        questionAr: "من هو أصغر لاعب يسجل في كأس العالم؟",
        options: ["Michael Owen", "Pele", "Kylian Mbappé", "Lionel Messi"],
        optionsAr: ["مايكل أوين", "بيليه", "كيليان مبابي", "ليونيل ميسي"],
        correctIndex: 1
      },
      {
        question: "Which club is known as 'The Toffees'?",
        questionAr: "أي نادي يعرف بـ 'التوفيز'؟",
        options: ["Aston Villa", "West Ham", "Everton", "Newcastle"],
        optionsAr: ["أستون فيلا", "وست هام", "إيفرتون", "نيوكاسل"],
        correctIndex: 2
      },
      {
        question: "What is the duration of each half in extra time?",
        questionAr: "ما هي مدة كل شوط في الوقت الإضافي؟",
        options: ["10 minutes", "15 minutes", "20 minutes", "30 minutes"],
        optionsAr: ["١٠ دقائق", "١٥ دقيقة", "٢٠ دقيقة", "٣٠ دقيقة"],
        correctIndex: 1
      },
      {
        question: "Who won the UEFA Euro 2020?",
        questionAr: "من فاز بكأس أوروبا 2020؟",
        options: ["France", "Germany", "Italy", "Spain"],
        optionsAr: ["فرنسا", "ألمانيا", "إيطاليا", "إسبانيا"],
        correctIndex: 2
      },
      {
        question: "Which goalkeeper saved the most penalties in their career?",
        questionAr: "أي حارس مرمى أنقذ أكثر ضربات الجزاء في مسيرته؟",
        options: ["Gianluigi Buffon", "Manuel Neuer", "Iker Casillas", "Dino Zoff"],
        optionsAr: ["جيانلويجي بوفون", "مانويل نوير", "إيكر كاسياس", "دينو زوف"],
        correctIndex: 0
      },
      {
        question: "What is the maximum duration of a football match including extra time?",
        questionAr: "ما هي المدة القصوى لمباراة كرة القدم بما في ذلك الوقت الإضافي؟",
        options: ["90 minutes", "105 minutes", "120 minutes", "150 minutes"],
        optionsAr: ["٩٠ دقيقة", "١٠٥ دقيقة", "١٢٠ دقيقة", "١٥٠ دقيقة"],
        correctIndex: 2
      },
      {
        question: "Which Asian team reached the World Cup semi-finals?",
        questionAr: "أي فريق آسيوي وصل إلى نصف نهائي كأس العالم؟",
        options: ["Japan", "Saudi Arabia", "South Korea", "Iran"],
        optionsAr: ["اليابان", "السعودية", "كوريا الجنوبية", "إيران"],
        correctIndex: 2
      },
      {
        question: "Who is known as 'CR7'?",
        questionAr: "من يعرف بـ 'CR7'؟",
        options: ["Carlos Roberto", "Cristiano Ronaldo", "Clarence Rodgers", "Christian Romero"],
        optionsAr: ["كارلوس روبرتو", "كريستيانو رونالدو", "كلارنس رودجرز", "كريستيان روميرو"],
        correctIndex: 1
      },
      {
        question: "Which club has won the most Bundesliga titles?",
        questionAr: "أي نادي فاز بأكثر ألقاب الدوري الألماني؟",
        options: ["Borussia Dortmund", "Hamburg", "Bayern Munich", "Werder Bremen"],
        optionsAr: ["بوروسيا دورتموند", "هامبورغ", "بايرن ميونخ", "فيردر بريمن"],
        correctIndex: 2
      },
      {
        question: "What is the circumference range of a regulation football?",
        questionAr: "ما هو نطاق محيط كرة القدم المعتمدة؟",
        options: ["60-64 cm", "64-68 cm", "68-70 cm", "70-74 cm"],
        optionsAr: ["٦٠-٦٤ سم", "٦٤-٦٨ سم", "٦٨-٧٠ سم", "٧٠-٧٤ سم"],
        correctIndex: 2
      },
      {
        question: "Who scored the first goal in Premier League history?",
        questionAr: "من سجل أول هدف في تاريخ الدوري الإنجليزي الممتاز؟",
        options: ["Alan Shearer", "Brian Deane", "Eric Cantona", "Ian Wright"],
        optionsAr: ["آلان شيرر", "بريان دين", "إيريك كانتونا", "إيان رايت"],
        correctIndex: 1
      },
      {
        question: "Which team is known as 'The Citizens'?",
        questionAr: "أي فريق يعرف بـ 'المواطنون'؟",
        options: ["Chelsea", "Arsenal", "Manchester City", "Tottenham"],
        optionsAr: ["تشيلسي", "أرسنال", "مانشستر سيتي", "توتنهام"],
        correctIndex: 2
      },
      {
        question: "What year did Pele retire from professional football?",
        questionAr: "في أي عام اعتزل بيليه كرة القدم الاحترافية؟",
        options: ["1974", "1975", "1976", "1977"],
        optionsAr: ["١٩٧٤", "١٩٧٥", "١٩٧٦", "١٩٧٧"],
        correctIndex: 3
      },
      {
        question: "Who is the oldest player to score in a World Cup?",
        questionAr: "من هو أكبر لاعب يسجل في كأس العالم؟",
        options: ["Dino Zoff", "Roger Milla", "Stanley Matthews", "Paolo Maldini"],
        optionsAr: ["دينو زوف", "روجيه ميلا", "ستانلي ماثيوز", "باولو مالديني"],
        correctIndex: 1
      },
      {
        question: "Which country hosted the World Cup in 2010?",
        questionAr: "أي دولة استضافت كأس العالم في 2010؟",
        options: ["Brazil", "Germany", "South Africa", "Russia"],
        optionsAr: ["البرازيل", "ألمانيا", "جنوب أفريقيا", "روسيا"],
        correctIndex: 2
      },
      {
        question: "What is the penalty for a professional foul?",
        questionAr: "ما هي عقوبة المخالفة الاحترافية؟",
        options: ["Yellow card", "Red card", "Free kick", "Penalty kick"],
        optionsAr: ["بطاقة صفراء", "بطاقة حمراء", "ركلة حرة", "ركلة جزاء"],
        correctIndex: 1
      },
      {
        question: "Which player has won the most FIFA Club World Cups?",
        questionAr: "أي لاعب فاز بأكثر كؤوس العالم للأندية FIFA؟",
        options: ["Sergio Ramos", "Dani Alves", "Lionel Messi", "Cristiano Ronaldo"],
        optionsAr: ["سيرجيو راموس", "داني ألفيس", "ليونيل ميسي", "كريستيانو رونالدو"],
        correctIndex: 0
      },
      {
        question: "What is the official name of the English FA Cup?",
        questionAr: "ما هو الاسم الرسمي لكأس الاتحاد الإنجليزي؟",
        options: ["The Emirates FA Cup", "The Football Association Challenge Cup", "The Premier Cup", "The England Cup"],
        optionsAr: ["كأس الإمارات FA", "كأس تحدي الاتحاد لكرة القدم", "الكأس الممتاز", "كأس إنجلترا"],
        correctIndex: 1
      },
      {
        question: "Who won the 2019 Copa America?",
        questionAr: "من فاز بكوبا أمريكا 2019؟",
        options: ["Argentina", "Chile", "Brazil", "Uruguay"],
        optionsAr: ["الأرجنتين", "تشيلي", "البرازيل", "الأوروغواي"],
        correctIndex: 2
      },
      {
        question: "Which team is known as 'The Magpies'?",
        questionAr: "أي فريق يعرف بـ 'العقعق'؟",
        options: ["Fulham", "Crystal Palace", "Newcastle United", "West Bromwich"],
        optionsAr: ["فولهام", "كريستال بالاس", "نيوكاسل يونايتد", "ويست بروميتش"],
        correctIndex: 2
      },
      {
        question: "What is the distance from the penalty spot to the goal line?",
        questionAr: "ما هي المسافة من نقطة الجزاء إلى خط المرمى؟",
        options: ["10 yards", "11 yards", "12 yards", "13 yards"],
        optionsAr: ["١٠ ياردة", "١١ ياردة", "١٢ ياردة", "١٣ ياردة"],
        correctIndex: 2
      },
      {
        question: "Who is the all-time top scorer in international football?",
        questionAr: "من هو الهداف التاريخي في كرة القدم الدولية؟",
        options: ["Ali Daei", "Cristiano Ronaldo", "Lionel Messi", "Pele"],
        optionsAr: ["علي دايي", "كريستيانو رونالدو", "ليونيل ميسي", "بيليه"],
        correctIndex: 1
      },
      {
        question: "Which club has won the most Copa Libertadores titles?",
        questionAr: "أي نادي فاز بأكثر ألقاب كوبا ليبرتادوريس؟",
        options: ["Boca Juniors", "River Plate", "Independiente", "Peñarol"],
        optionsAr: ["بوكا جونيورز", "ريفر بليت", "إندبندينتي", "بينارول"],
        correctIndex: 2
      },
      {
        question: "What year was FIFA founded?",
        questionAr: "في أي عام تأسس الاتحاد الدولي لكرة القدم (فيفا)؟",
        options: ["1900", "1904", "1908", "1912"],
        optionsAr: ["١٩٠٠", "١٩٠٤", "١٩٠٨", "١٩١٢"],
        correctIndex: 1
      },
      {
        question: "Which player has won the most European Golden Shoe awards?",
        questionAr: "أي لاعب فاز بأكثر جوائز الحذاء الذهبي الأوروبي؟",
        options: ["Cristiano Ronaldo", "Lionel Messi", "Gerd Müller", "Thierry Henry"],
        optionsAr: ["كريستيانو رونالدو", "ليونيل ميسي", "جيرد مولر", "تيري هنري"],
        correctIndex: 1
      },
      {
        question: "What is the height of a standard goal crossbar?",
        questionAr: "ما هو ارتفاع العارضة القياسية للمرمى؟",
        options: ["2.24 meters", "2.34 meters", "2.44 meters", "2.54 meters"],
        optionsAr: ["٢٫٢٤ متر", "٢٫٣٤ متر", "٢٫٤٤ متر", "٢٫٥٤ متر"],
        correctIndex: 2
      },
      {
        question: "Who won the first FIFA World Cup?",
        questionAr: "من فاز بأول كأس عالم FIFA؟",
        options: ["Brazil", "Argentina", "Uruguay", "Italy"],
        optionsAr: ["البرازيل", "الأرجنتين", "الأوروغواي", "إيطاليا"],
        correctIndex: 2
      },
      {
        question: "Which team is known as 'The Foxes'?",
        questionAr: "أي فريق يعرف بـ 'الثعالب'؟",
        options: ["Norwich City", "Wolverhampton", "Leicester City", "Sheffield United"],
        optionsAr: ["نورويتش سيتي", "وولفرهامبتون", "ليستر سيتي", "شيفيلد يونايتد"],
        correctIndex: 2
      },
      {
        question: "What is the width of a standard goal?",
        questionAr: "ما هو عرض المرمى القياسي؟",
        options: ["6.32 meters", "7.32 meters", "8.32 meters", "9.32 meters"],
        optionsAr: ["٦٫٣٢ متر", "٧٫٣٢ متر", "٨٫٣٢ متر", "٩٫٣٢ متر"],
        correctIndex: 1
      },
      {
        question: "Who is known as 'The Phenomenon'?",
        questionAr: "من يعرف بـ 'الظاهرة'؟",
        options: ["Ronaldinho", "Ronaldo Nazario", "Cristiano Ronaldo", "Romario"],
        optionsAr: ["رونالدينيو", "رونالدو نازاريو", "كريستيانو رونالدو", "روماريو"],
        correctIndex: 1
      },
      {
        question: "Which country will host the 2026 World Cup?",
        questionAr: "أي دولة ستستضيف كأس العالم 2026؟",
        options: ["Qatar", "Russia", "USA, Mexico, Canada", "Germany"],
        optionsAr: ["قطر", "روسيا", "الولايات المتحدة والمكسيك وكندا", "ألمانيا"],
        correctIndex: 2
      },
      {
        question: "What is the nickname of the German national team?",
        questionAr: "ما هو لقب المنتخب الوطني الألماني؟",
        options: ["Die Mannschaft", "Die Adler", "Die Roten", "Die Blauen"],
        optionsAr: ["دي مانشافت", "دي أدلر", "دي روتن", "دي بلاون"],
        correctIndex: 0
      },
      {
        question: "Who scored the fastest hat-trick in Premier League history?",
        questionAr: "من سجل أسرع هاتريك في تاريخ الدوري الإنجليزي الممتاز؟",
        options: ["Sergio Aguero", "Sadio Mane", "Mohamed Salah", "Erling Haaland"],
        optionsAr: ["سيرجيو أغويرو", "ساديو ماني", "محمد صلاح", "إيرلينغ هالاند"],
        correctIndex: 1
      },
      {
        question: "Which club has won the most UEFA Champions League titles?",
        questionAr: "أي نادي فاز بأكثر ألقاب دوري أبطال أوروبا؟",
        options: ["AC Milan", "Bayern Munich", "Real Madrid", "Liverpool"],
        optionsAr: ["إيه سي ميلان", "بايرن ميونخ", "ريال مدريد", "ليفربول"],
        correctIndex: 2
      },
      {
        question: "What is the official ball of the World Cup 2022?",
        questionAr: "ما هي الكرة الرسمية لكأس العالم 2022؟",
        options: ["Telstar", "Jabulani", "Al Rihla", "Brazuca"],
        optionsAr: ["تلستار", "جابولاني", "الرحلة", "برازوكا"],
        correctIndex: 2
      },
      {
        question: "Who is Real Madrid's all-time top scorer?",
        questionAr: "من هو الهداف التاريخي لريال مدريد؟",
        options: ["Raul", "Alfredo Di Stefano", "Cristiano Ronaldo", "Karim Benzema"],
        optionsAr: ["راؤول", "ألفريدو دي ستيفانو", "كريستيانو رونالدو", "كريم بنزيما"],
        correctIndex: 2
      },
      {
        question: "Which team won the first UEFA Champions League (after rebranding)?",
        questionAr: "أي فريق فاز بأول دوري أبطال أوروبا (بعد إعادة التسمية)؟",
        options: ["AC Milan", "Barcelona", "Marseille", "Ajax"],
        optionsAr: ["إيه سي ميلان", "برشلونة", "مارسيليا", "أياكس"],
        correctIndex: 2
      },
      {
        question: "What is the radius of the center circle on a football pitch?",
        questionAr: "ما هو نصف قطر الدائرة المركزية في ملعب كرة القدم؟",
        options: ["7.5 meters", "8.5 meters", "9.15 meters", "10 meters"],
        optionsAr: ["٧٫٥ متر", "٨٫٥ متر", "٩٫١٥ متر", "١٠ متر"],
        correctIndex: 2
      },
      {
        question: "Who was the first African player to win the Ballon d'Or?",
        questionAr: "من كان أول لاعب أفريقي يفوز بالكرة الذهبية؟",
        options: ["Samuel Eto'o", "Didier Drogba", "George Weah", "Jay-Jay Okocha"],
        optionsAr: ["صامويل إيتو", "ديدييه دروغبا", "جورج ويا", "جاي جاي أوكوتشا"],
        correctIndex: 2
      },
      {
        question: "Which team is known as 'The Blues' in the Premier League?",
        questionAr: "أي فريق يعرف بـ 'الزرق' في الدوري الإنجليزي الممتاز؟",
        options: ["Everton", "Manchester City", "Chelsea", "Leicester City"],
        optionsAr: ["إيفرتون", "مانشستر سيتي", "تشيلسي", "ليستر سيتي"],
        correctIndex: 2
      },
      {
        question: "What year did the Bosman ruling change football transfers?",
        questionAr: "في أي عام غير قرار بوسمان انتقالات كرة القدم؟",
        options: ["1993", "1995", "1997", "1999"],
        optionsAr: ["١٩٩٣", "١٩٩٥", "١٩٩٧", "١٩٩٩"],
        correctIndex: 1
      },
      {
        question: "Who is the youngest player to win a World Cup?",
        questionAr: "من هو أصغر لاعب يفوز بكأس العالم؟",
        options: ["Diego Maradona", "Pele", "Kylian Mbappé", "Ronaldo Nazario"],
        optionsAr: ["دييغو مارادونا", "بيليه", "كيليان مبابي", "رونالدو نازاريو"],
        correctIndex: 1
      }
    ]
  },

  MATH: {
    id: 'MATH',
    name: 'Math',
    nameAr: 'رياضيات',
    icon: '🔢',
    color: '#f59e0b',
    timeLimit: 10, // seconds per question (faster for math calculations)
    questions: [
      {
        question: "What is 15 × 12?",
        questionAr: "ما هو ١٥ × ١٢؟",
        options: ["150", "180", "200", "175"],
        optionsAr: ["١٥٠", "١٨٠", "٢٠٠", "١٧٥"],
        correctIndex: 1
      },
      {
        question: "What is the square root of 144?",
        questionAr: "ما هو الجذر التربيعي لـ ١٤٤؟",
        options: ["10", "11", "12", "13"],
        optionsAr: ["١٠", "١١", "١٢", "١٣"],
        correctIndex: 2
      },
      {
        question: "What is 25% of 200?",
        questionAr: "ما هو ٢٥٪ من ٢٠٠؟",
        options: ["25", "50", "75", "100"],
        optionsAr: ["٢٥", "٥٠", "٧٥", "١٠٠"],
        correctIndex: 1
      },
      {
        question: "What is 8²?",
        questionAr: "ما هو ٨²؟",
        options: ["16", "32", "64", "128"],
        optionsAr: ["١٦", "٣٢", "٦٤", "١٢٨"],
        correctIndex: 2
      },
      {
        question: "What is 144 ÷ 12?",
        questionAr: "ما هو ١٤٤ ÷ ١٢؟",
        options: ["10", "11", "12", "13"],
        optionsAr: ["١٠", "١١", "١٢", "١٣"],
        correctIndex: 2
      },
      {
        question: "What is the value of π (pi) approximately?",
        questionAr: "ما هي قيمة π (باي) تقريباً؟",
        options: ["2.14", "3.14", "4.14", "5.14"],
        optionsAr: ["٢٫١٤", "٣٫١٤", "٤٫١٤", "٥٫١٤"],
        correctIndex: 1
      },
      {
        question: "What is 7 × 8?",
        questionAr: "ما هو ٧ × ٨؟",
        options: ["48", "54", "56", "64"],
        optionsAr: ["٤٨", "٥٤", "٥٦", "٦٤"],
        correctIndex: 2
      },
      {
        question: "What is 100 - 37?",
        questionAr: "ما هو ١٠٠ - ٣٧؟",
        options: ["53", "63", "73", "83"],
        optionsAr: ["٥٣", "٦٣", "٧٣", "٨٣"],
        correctIndex: 1
      },
      {
        question: "What is 9³?",
        questionAr: "ما هو ٩³؟",
        options: ["243", "729", "81", "27"],
        optionsAr: ["٢٤٣", "٧٢٩", "٨١", "٢٧"],
        correctIndex: 1
      },
      {
        question: "What is 45 + 67?",
        questionAr: "ما هو ٤٥ + ٦٧؟",
        options: ["102", "112", "122", "132"],
        optionsAr: ["١٠٢", "١١٢", "١٢٢", "١٣٢"],
        correctIndex: 1
      },
      {
        question: "What is the square root of 81?",
        questionAr: "ما هو الجذر التربيعي لـ ٨١؟",
        options: ["7", "8", "9", "10"],
        optionsAr: ["٧", "٨", "٩", "١٠"],
        correctIndex: 2
      },
      {
        question: "What is 13 × 7?",
        questionAr: "ما هو ١٣ × ٧؟",
        options: ["81", "91", "101", "111"],
        optionsAr: ["٨١", "٩١", "١٠١", "١١١"],
        correctIndex: 1
      },
      {
        question: "What is 20% of 150?",
        questionAr: "ما هو ٢٠٪ من ١٥٠؟",
        options: ["20", "25", "30", "35"],
        optionsAr: ["٢٠", "٢٥", "٣٠", "٣٥"],
        correctIndex: 2
      },
      {
        question: "What is 1000 ÷ 25?",
        questionAr: "ما هو ١٠٠٠ ÷ ٢٥؟",
        options: ["30", "35", "40", "45"],
        optionsAr: ["٣٠", "٣٥", "٤٠", "٤٥"],
        correctIndex: 2
      },
      {
        question: "What is 6²?",
        questionAr: "ما هو ٦²؟",
        options: ["12", "24", "36", "48"],
        optionsAr: ["١٢", "٢٤", "٣٦", "٤٨"],
        correctIndex: 2
      },
      {
        question: "What is 50% of 80?",
        questionAr: "ما هو ٥٠٪ من ٨٠؟",
        options: ["30", "40", "50", "60"],
        optionsAr: ["٣٠", "٤٠", "٥٠", "٦٠"],
        correctIndex: 1
      },
      {
        question: "What is 9 × 9?",
        questionAr: "ما هو ٩ × ٩؟",
        options: ["72", "81", "90", "99"],
        optionsAr: ["٧٢", "٨١", "٩٠", "٩٩"],
        correctIndex: 1
      },
      {
        question: "What is 200 - 87?",
        questionAr: "ما هو ٢٠٠ - ٨٧؟",
        options: ["103", "113", "123", "133"],
        optionsAr: ["١٠٣", "١١٣", "١٢٣", "١٣٣"],
        correctIndex: 1
      },
      {
        question: "What is 10²?",
        questionAr: "ما هو ١٠²؟",
        options: ["10", "20", "100", "1000"],
        optionsAr: ["١٠", "٢٠", "١٠٠", "١٠٠٠"],
        correctIndex: 2
      },
      {
        question: "What is 17 + 28?",
        questionAr: "ما هو ١٧ + ٢٨؟",
        options: ["35", "45", "55", "65"],
        optionsAr: ["٣٥", "٤٥", "٥٥", "٦٥"],
        correctIndex: 1
      },
      {
        question: "What is the square root of 49?",
        questionAr: "ما هو الجذر التربيعي لـ ٤٩؟",
        options: ["6", "7", "8", "9"],
        optionsAr: ["٦", "٧", "٨", "٩"],
        correctIndex: 1
      },
      {
        question: "What is 11 × 11?",
        questionAr: "ما هو ١١ × ١١؟",
        options: ["111", "121", "131", "141"],
        optionsAr: ["١١١", "١٢١", "١٣١", "١٤١"],
        correctIndex: 1
      },
      {
        question: "What is 75% of 100?",
        questionAr: "ما هو ٧٥٪ من ١٠٠؟",
        options: ["65", "70", "75", "80"],
        optionsAr: ["٦٥", "٧٠", "٧٥", "٨٠"],
        correctIndex: 2
      },
      {
        question: "What is 250 ÷ 5?",
        questionAr: "ما هو ٢٥٠ ÷ ٥؟",
        options: ["40", "45", "50", "55"],
        optionsAr: ["٤٠", "٤٥", "٥٠", "٥٥"],
        correctIndex: 2
      },
      {
        question: "What is 14 × 5?",
        questionAr: "ما هو ١٤ × ٥؟",
        options: ["60", "65", "70", "75"],
        optionsAr: ["٦٠", "٦٥", "٧٠", "٧٥"],
        correctIndex: 2
      },
      {
        question: "What is 5³?",
        questionAr: "ما هو ٥³؟",
        options: ["15", "25", "125", "625"],
        optionsAr: ["١٥", "٢٥", "١٢٥", "٦٢٥"],
        correctIndex: 2
      },
      {
        question: "What is 63 + 29?",
        questionAr: "ما هو ٦٣ + ٢٩؟",
        options: ["82", "92", "102", "112"],
        optionsAr: ["٨٢", "٩٢", "١٠٢", "١١٢"],
        correctIndex: 1
      },
      {
        question: "What is the square root of 100?",
        questionAr: "ما هو الجذر التربيعي لـ ١٠٠؟",
        options: ["8", "9", "10", "11"],
        optionsAr: ["٨", "٩", "١٠", "١١"],
        correctIndex: 2
      },
      {
        question: "What is 16 × 4?",
        questionAr: "ما هو ١٦ × ٤؟",
        options: ["56", "60", "64", "68"],
        optionsAr: ["٥٦", "٦٠", "٦٤", "٦٨"],
        correctIndex: 2
      },
      {
        question: "What is 10% of 500?",
        questionAr: "ما هو ١٠٪ من ٥٠٠؟",
        options: ["40", "45", "50", "55"],
        optionsAr: ["٤٠", "٤٥", "٥٠", "٥٥"],
        correctIndex: 2
      },
      {
        question: "What is 300 - 156?",
        questionAr: "ما هو ٣٠٠ - ١٥٦؟",
        options: ["134", "144", "154", "164"],
        optionsAr: ["١٣٤", "١٤٤", "١٥٤", "١٦٤"],
        correctIndex: 1
      },
      {
        question: "What is 12 × 8?",
        questionAr: "ما هو ١٢ × ٨؟",
        options: ["86", "92", "96", "102"],
        optionsAr: ["٨٦", "٩٢", "٩٦", "١٠٢"],
        correctIndex: 2
      },
      {
        question: "What is 7²?",
        questionAr: "ما هو ٧²؟",
        options: ["42", "49", "56", "63"],
        optionsAr: ["٤٢", "٤٩", "٥٦", "٦٣"],
        correctIndex: 1
      },
      {
        question: "What is 88 + 77?",
        questionAr: "ما هو ٨٨ + ٧٧؟",
        options: ["155", "165", "175", "185"],
        optionsAr: ["١٥٥", "١٦٥", "١٧٥", "١٨٥"],
        correctIndex: 1
      },
      {
        question: "What is the square root of 64?",
        questionAr: "ما هو الجذر التربيعي لـ ٦٤؟",
        options: ["6", "7", "8", "9"],
        optionsAr: ["٦", "٧", "٨", "٩"],
        correctIndex: 2
      },
      {
        question: "What is 600 ÷ 20?",
        questionAr: "ما هو ٦٠٠ ÷ ٢٠؟",
        options: ["25", "30", "35", "40"],
        optionsAr: ["٢٥", "٣٠", "٣٥", "٤٠"],
        correctIndex: 1
      },
      {
        question: "What is 15 × 9?",
        questionAr: "ما هو ١٥ × ٩؟",
        options: ["125", "135", "145", "155"],
        optionsAr: ["١٢٥", "١٣٥", "١٤٥", "١٥٥"],
        correctIndex: 1
      },
      {
        question: "What is 30% of 200?",
        questionAr: "ما هو ٣٠٪ من ٢٠٠؟",
        options: ["50", "60", "70", "80"],
        optionsAr: ["٥٠", "٦٠", "٧٠", "٨٠"],
        correctIndex: 1
      },
      {
        question: "What is 500 - 237?",
        questionAr: "ما هو ٥٠٠ - ٢٣٧؟",
        options: ["253", "263", "273", "283"],
        optionsAr: ["٢٥٣", "٢٦٣", "٢٧٣", "٢٨٣"],
        correctIndex: 1
      },
      {
        question: "What is 4³?",
        questionAr: "ما هو ٤³؟",
        options: ["12", "16", "64", "128"],
        optionsAr: ["١٢", "١٦", "٦٤", "١٢٨"],
        correctIndex: 2
      },
      {
        question: "What is 19 × 5?",
        questionAr: "ما هو ١٩ × ٥؟",
        options: ["85", "90", "95", "100"],
        optionsAr: ["٨٥", "٩٠", "٩٥", "١٠٠"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 36?",
        questionAr: "ما هو الجذر التربيعي لـ ٣٦؟",
        options: ["4", "5", "6", "7"],
        optionsAr: ["٤", "٥", "٦", "٧"],
        correctIndex: 2
      },
      {
        question: "What is 125 + 89?",
        questionAr: "ما هو ١٢٥ + ٨٩؟",
        options: ["204", "214", "224", "234"],
        optionsAr: ["٢٠٤", "٢١٤", "٢٢٤", "٢٣٤"],
        correctIndex: 1
      },
      {
        question: "What is 18 × 6?",
        questionAr: "ما هو ١٨ × ٦؟",
        options: ["98", "102", "108", "114"],
        optionsAr: ["٩٨", "١٠٢", "١٠٨", "١١٤"],
        correctIndex: 2
      },
      {
        question: "What is 90% of 50?",
        questionAr: "ما هو ٩٠٪ من ٥٠؟",
        options: ["40", "45", "50", "55"],
        optionsAr: ["٤٠", "٤٥", "٥٠", "٥٥"],
        correctIndex: 1
      },
      {
        question: "What is 360 ÷ 12?",
        questionAr: "ما هو ٣٦٠ ÷ ١٢؟",
        options: ["25", "28", "30", "32"],
        optionsAr: ["٢٥", "٢٨", "٣٠", "٣٢"],
        correctIndex: 2
      },
      {
        question: "What is 11²?",
        questionAr: "ما هو ١١²؟",
        options: ["101", "111", "121", "131"],
        optionsAr: ["١٠١", "١١١", "١٢١", "١٣١"],
        correctIndex: 2
      },
      {
        question: "What is 156 - 78?",
        questionAr: "ما هو ١٥٦ - ٧٨؟",
        options: ["68", "72", "78", "82"],
        optionsAr: ["٦٨", "٧٢", "٧٨", "٨٢"],
        correctIndex: 2
      },
      {
        question: "What is 22 × 4?",
        questionAr: "ما هو ٢٢ × ٤؟",
        options: ["78", "84", "88", "92"],
        optionsAr: ["٧٨", "٨٤", "٨٨", "٩٢"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 121?",
        questionAr: "ما هو الجذر التربيعي لـ ١٢١؟",
        options: ["9", "10", "11", "12"],
        optionsAr: ["٩", "١٠", "١١", "١٢"],
        correctIndex: 2
      },
      {
        question: "What is 55 + 66?",
        questionAr: "ما هو ٥٥ + ٦٦؟",
        options: ["111", "121", "131", "141"],
        optionsAr: ["١١١", "١٢١", "١٣١", "١٤١"],
        correctIndex: 1
      },
      {
        question: "What is 13 × 9?",
        questionAr: "ما هو ١٣ × ٩؟",
        options: ["107", "112", "117", "122"],
        optionsAr: ["١٠٧", "١١٢", "١١٧", "١٢٢"],
        correctIndex: 2
      },
      {
        question: "What is 40% of 250?",
        questionAr: "ما هو ٤٠٪ من ٢٥٠؟",
        options: ["90", "95", "100", "105"],
        optionsAr: ["٩٠", "٩٥", "١٠٠", "١٠٥"],
        correctIndex: 2
      },
      {
        question: "What is 480 ÷ 8?",
        questionAr: "ما هو ٤٨٠ ÷ ٨؟",
        options: ["50", "55", "60", "65"],
        optionsAr: ["٥٠", "٥٥", "٦٠", "٦٥"],
        correctIndex: 2
      },
      {
        question: "What is 9²?",
        questionAr: "ما هو ٩²؟",
        options: ["72", "81", "90", "99"],
        optionsAr: ["٧٢", "٨١", "٩٠", "٩٩"],
        correctIndex: 1
      },
      {
        question: "What is 234 + 177?",
        questionAr: "ما هو ٢٣٤ + ١٧٧؟",
        options: ["401", "411", "421", "431"],
        optionsAr: ["٤٠١", "٤١١", "٤٢١", "٤٣١"],
        correctIndex: 1
      },
      {
        question: "What is 17 × 7?",
        questionAr: "ما هو ١٧ × ٧؟",
        options: ["109", "114", "119", "124"],
        optionsAr: ["١٠٩", "١١٤", "١١٩", "١٢٤"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 25?",
        questionAr: "ما هو الجذر التربيعي لـ ٢٥؟",
        options: ["3", "4", "5", "6"],
        optionsAr: ["٣", "٤", "٥", "٦"],
        correctIndex: 2
      },
      {
        question: "What is 750 - 268?",
        questionAr: "ما هو ٧٥٠ - ٢٦٨؟",
        options: ["472", "482", "492", "502"],
        optionsAr: ["٤٧٢", "٤٨٢", "٤٩٢", "٥٠٢"],
        correctIndex: 1
      },
      {
        question: "What is 2⁴?",
        questionAr: "ما هو ٢⁴؟",
        options: ["8", "12", "16", "20"],
        optionsAr: ["٨", "١٢", "١٦", "٢٠"],
        correctIndex: 2
      },
      {
        question: "What is 24 × 3?",
        questionAr: "ما هو ٢٤ × ٣؟",
        options: ["62", "68", "72", "78"],
        optionsAr: ["٦٢", "٦٨", "٧٢", "٧٨"],
        correctIndex: 2
      },
      {
        question: "What is 60% of 150?",
        questionAr: "ما هو ٦٠٪ من ١٥٠؟",
        options: ["80", "85", "90", "95"],
        optionsAr: ["٨٠", "٨٥", "٩٠", "٩٥"],
        correctIndex: 2
      },
      {
        question: "What is 540 ÷ 9?",
        questionAr: "ما هو ٥٤٠ ÷ ٩؟",
        options: ["50", "55", "60", "65"],
        optionsAr: ["٥٠", "٥٥", "٦٠", "٦٥"],
        correctIndex: 2
      },
      {
        question: "What is 12²?",
        questionAr: "ما هو ١٢²؟",
        options: ["124", "132", "144", "156"],
        optionsAr: ["١٢٤", "١٣٢", "١٤٤", "١٥٦"],
        correctIndex: 2
      },
      {
        question: "What is 99 + 102?",
        questionAr: "ما هو ٩٩ + ١٠٢؟",
        options: ["191", "201", "211", "221"],
        optionsAr: ["١٩١", "٢٠١", "٢١١", "٢٢١"],
        correctIndex: 1
      },
      {
        question: "What is 21 × 5?",
        questionAr: "ما هو ٢١ × ٥؟",
        options: ["95", "100", "105", "110"],
        optionsAr: ["٩٥", "١٠٠", "١٠٥", "١١٠"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 16?",
        questionAr: "ما هو الجذر التربيعي لـ ١٦؟",
        options: ["2", "3", "4", "5"],
        optionsAr: ["٢", "٣", "٤", "٥"],
        correctIndex: 2
      },
      {
        question: "What is 400 - 173?",
        questionAr: "ما هو ٤٠٠ - ١٧٣؟",
        options: ["217", "227", "237", "247"],
        optionsAr: ["٢١٧", "٢٢٧", "٢٣٧", "٢٤٧"],
        correctIndex: 1
      },
      {
        question: "What is 3³?",
        questionAr: "ما هو ٣³؟",
        options: ["9", "18", "27", "36"],
        optionsAr: ["٩", "١٨", "٢٧", "٣٦"],
        correctIndex: 2
      },
      {
        question: "What is 28 × 4?",
        questionAr: "ما هو ٢٨ × ٤؟",
        options: ["102", "108", "112", "118"],
        optionsAr: ["١٠٢", "١٠٨", "١١٢", "١١٨"],
        correctIndex: 2
      },
      {
        question: "What is 35% of 200?",
        questionAr: "ما هو ٣٥٪ من ٢٠٠؟",
        options: ["60", "65", "70", "75"],
        optionsAr: ["٦٠", "٦٥", "٧٠", "٧٥"],
        correctIndex: 2
      },
      {
        question: "What is 630 ÷ 7?",
        questionAr: "ما هو ٦٣٠ ÷ ٧؟",
        options: ["80", "85", "90", "95"],
        optionsAr: ["٨٠", "٨٥", "٩٠", "٩٥"],
        correctIndex: 2
      },
      {
        question: "What is 13²?",
        questionAr: "ما هو ١٣²؟",
        options: ["149", "159", "169", "179"],
        optionsAr: ["١٤٩", "١٥٩", "١٦٩", "١٧٩"],
        correctIndex: 2
      },
      {
        question: "What is 147 + 168?",
        questionAr: "ما هو ١٤٧ + ١٦٨؟",
        options: ["305", "315", "325", "335"],
        optionsAr: ["٣٠٥", "٣١٥", "٣٢٥", "٣٣٥"],
        correctIndex: 1
      },
      {
        question: "What is 19 × 6?",
        questionAr: "ما هو ١٩ × ٦؟",
        options: ["104", "109", "114", "119"],
        optionsAr: ["١٠٤", "١٠٩", "١١٤", "١١٩"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 9?",
        questionAr: "ما هو الجذر التربيعي لـ ٩؟",
        options: ["2", "3", "4", "5"],
        optionsAr: ["٢", "٣", "٤", "٥"],
        correctIndex: 1
      },
      {
        question: "What is 850 - 394?",
        questionAr: "ما هو ٨٥٠ - ٣٩٤؟",
        options: ["446", "456", "466", "476"],
        optionsAr: ["٤٤٦", "٤٥٦", "٤٦٦", "٤٧٦"],
        correctIndex: 1
      },
      {
        question: "What is 2⁵?",
        questionAr: "ما هو ٢⁵؟",
        options: ["16", "24", "32", "40"],
        optionsAr: ["١٦", "٢٤", "٣٢", "٤٠"],
        correctIndex: 2
      },
      {
        question: "What is 32 × 3?",
        questionAr: "ما هو ٣٢ × ٣؟",
        options: ["86", "92", "96", "102"],
        optionsAr: ["٨٦", "٩٢", "٩٦", "١٠٢"],
        correctIndex: 2
      },
      {
        question: "What is 80% of 125?",
        questionAr: "ما هو ٨٠٪ من ١٢٥؟",
        options: ["90", "95", "100", "105"],
        optionsAr: ["٩٠", "٩٥", "١٠٠", "١٠٥"],
        correctIndex: 2
      },
      {
        question: "What is 720 ÷ 8?",
        questionAr: "ما هو ٧٢٠ ÷ ٨؟",
        options: ["80", "85", "90", "95"],
        optionsAr: ["٨٠", "٨٥", "٩٠", "٩٥"],
        correctIndex: 2
      },
      {
        question: "What is 14²?",
        questionAr: "ما هو ١٤²؟",
        options: ["186", "196", "206", "216"],
        optionsAr: ["١٨٦", "١٩٦", "٢٠٦", "٢١٦"],
        correctIndex: 1
      },
      {
        question: "What is 213 + 158?",
        questionAr: "ما هو ٢١٣ + ١٥٨؟",
        options: ["361", "371", "381", "391"],
        optionsAr: ["٣٦١", "٣٧١", "٣٨١", "٣٩١"],
        correctIndex: 1
      },
      {
        question: "What is 23 × 5?",
        questionAr: "ما هو ٢٣ × ٥؟",
        options: ["105", "110", "115", "120"],
        optionsAr: ["١٠٥", "١١٠", "١١٥", "١٢٠"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 196?",
        questionAr: "ما هو الجذر التربيعي لـ ١٩٦؟",
        options: ["12", "13", "14", "15"],
        optionsAr: ["١٢", "١٣", "١٤", "١٥"],
        correctIndex: 2
      },
      {
        question: "What is 600 - 287?",
        questionAr: "ما هو ٦٠٠ - ٢٨٧؟",
        options: ["303", "313", "323", "333"],
        optionsAr: ["٣٠٣", "٣١٣", "٣٢٣", "٣٣٣"],
        correctIndex: 1
      },
      {
        question: "What is 10³?",
        questionAr: "ما هو ١٠³؟",
        options: ["100", "300", "1000", "3000"],
        optionsAr: ["١٠٠", "٣٠٠", "١٠٠٠", "٣٠٠٠"],
        correctIndex: 2
      },
      {
        question: "What is 27 × 4?",
        questionAr: "ما هو ٢٧ × ٤؟",
        options: ["98", "104", "108", "114"],
        optionsAr: ["٩٨", "١٠٤", "١٠٨", "١١٤"],
        correctIndex: 2
      },
      {
        question: "What is 45% of 300?",
        questionAr: "ما هو ٤٥٪ من ٣٠٠؟",
        options: ["125", "135", "145", "155"],
        optionsAr: ["١٢٥", "١٣٥", "١٤٥", "١٥٥"],
        correctIndex: 1
      },
      {
        question: "What is 810 ÷ 9?",
        questionAr: "ما هو ٨١٠ ÷ ٩؟",
        options: ["80", "85", "90", "95"],
        optionsAr: ["٨٠", "٨٥", "٩٠", "٩٥"],
        correctIndex: 2
      },
      {
        question: "What is 15²?",
        questionAr: "ما هو ١٥²؟",
        options: ["205", "215", "225", "235"],
        optionsAr: ["٢٠٥", "٢١٥", "٢٢٥", "٢٣٥"],
        correctIndex: 2
      },
      {
        question: "What is 189 + 256?",
        questionAr: "ما هو ١٨٩ + ٢٥٦؟",
        options: ["435", "445", "455", "465"],
        optionsAr: ["٤٣٥", "٤٤٥", "٤٥٥", "٤٦٥"],
        correctIndex: 1
      },
      {
        question: "What is 26 × 5?",
        questionAr: "ما هو ٢٦ × ٥؟",
        options: ["120", "125", "130", "135"],
        optionsAr: ["١٢٠", "١٢٥", "١٣٠", "١٣٥"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 169?",
        questionAr: "ما هو الجذر التربيعي لـ ١٦٩؟",
        options: ["11", "12", "13", "14"],
        optionsAr: ["١١", "١٢", "١٣", "١٤"],
        correctIndex: 2
      },
      {
        question: "What is 900 - 456?",
        questionAr: "ما هو ٩٠٠ - ٤٥٦؟",
        options: ["434", "444", "454", "464"],
        optionsAr: ["٤٣٤", "٤٤٤", "٤٥٤", "٤٦٤"],
        correctIndex: 1
      },
      {
        question: "What is 6³?",
        questionAr: "ما هو ٦³؟",
        options: ["186", "196", "206", "216"],
        optionsAr: ["١٨٦", "١٩٦", "٢٠٦", "٢١٦"],
        correctIndex: 3
      },
      {
        question: "What is 35 × 4?",
        questionAr: "ما هو ٣٥ × ٤؟",
        options: ["130", "135", "140", "145"],
        optionsAr: ["١٣٠", "١٣٥", "١٤٠", "١٤٥"],
        correctIndex: 2
      },
      {
        question: "What is 55% of 400?",
        questionAr: "ما هو ٥٥٪ من ٤٠٠؟",
        options: ["200", "210", "220", "230"],
        optionsAr: ["٢٠٠", "٢١٠", "٢٢٠", "٢٣٠"],
        correctIndex: 2
      },
      {
        question: "What is 1000 ÷ 8?",
        questionAr: "ما هو ١٠٠٠ ÷ ٨؟",
        options: ["115", "120", "125", "130"],
        optionsAr: ["١١٥", "١٢٠", "١٢٥", "١٣٠"],
        correctIndex: 2
      },
      {
        question: "What is 16²?",
        questionAr: "ما هو ١٦²؟",
        options: ["246", "256", "266", "276"],
        optionsAr: ["٢٤٦", "٢٥٦", "٢٦٦", "٢٧٦"],
        correctIndex: 1
      },
      {
        question: "What is 275 + 348?",
        questionAr: "ما هو ٢٧٥ + ٣٤٨؟",
        options: ["613", "623", "633", "643"],
        optionsAr: ["٦١٣", "٦٢٣", "٦٣٣", "٦٤٣"],
        correctIndex: 1
      },
      {
        question: "What is 29 × 6?",
        questionAr: "ما هو ٢٩ × ٦؟",
        options: ["164", "169", "174", "179"],
        optionsAr: ["١٦٤", "١٦٩", "١٧٤", "١٧٩"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 225?",
        questionAr: "ما هو الجذر التربيعي لـ ٢٢٥؟",
        options: ["13", "14", "15", "16"],
        optionsAr: ["١٣", "١٤", "١٥", "١٦"],
        correctIndex: 2
      },
      {
        question: "What is 1200 - 567?",
        questionAr: "ما هو ١٢٠٠ - ٥٦٧؟",
        options: ["623", "633", "643", "653"],
        optionsAr: ["٦٢٣", "٦٣٣", "٦٤٣", "٦٥٣"],
        correctIndex: 1
      },
      {
        question: "What is 7³?",
        questionAr: "ما هو ٧³؟",
        options: ["303", "323", "343", "363"],
        optionsAr: ["٣٠٣", "٣٢٣", "٣٤٣", "٣٦٣"],
        correctIndex: 2
      },
      {
        question: "What is 38 × 5?",
        questionAr: "ما هو ٣٨ × ٥؟",
        options: ["180", "185", "190", "195"],
        optionsAr: ["١٨٠", "١٨٥", "١٩٠", "١٩٥"],
        correctIndex: 2
      },
      {
        question: "What is 70% of 350?",
        questionAr: "ما هو ٧٠٪ من ٣٥٠؟",
        options: ["225", "235", "245", "255"],
        optionsAr: ["٢٢٥", "٢٣٥", "٢٤٥", "٢٥٥"],
        correctIndex: 2
      },
      {
        question: "What is 1440 ÷ 12?",
        questionAr: "ما هو ١٤٤٠ ÷ ١٢؟",
        options: ["110", "115", "120", "125"],
        optionsAr: ["١١٠", "١١٥", "١٢٠", "١٢٥"],
        correctIndex: 2
      },
      {
        question: "What is 17²?",
        questionAr: "ما هو ١٧²؟",
        options: ["279", "289", "299", "309"],
        optionsAr: ["٢٧٩", "٢٨٩", "٢٩٩", "٣٠٩"],
        correctIndex: 1
      },
      {
        question: "What is 367 + 445?",
        questionAr: "ما هو ٣٦٧ + ٤٤٥؟",
        options: ["802", "812", "822", "832"],
        optionsAr: ["٨٠٢", "٨١٢", "٨٢٢", "٨٣٢"],
        correctIndex: 1
      },
      {
        question: "What is 20 × 15?",
        questionAr: "ما هو ٢٠ × ١٥؟",
        options: ["250", "300", "350", "400"],
        optionsAr: ["٢٥٠", "٣٠٠", "٣٥٠", "٤٠٠"],
        correctIndex: 1
      },
      {
        question: "What is 8²?",
        questionAr: "ما هو ٨²؟",
        options: ["56", "64", "72", "80"],
        optionsAr: ["٥٦", "٦٤", "٧٢", "٨٠"],
        correctIndex: 1
      },
      {
        question: "What is 25% of 400?",
        questionAr: "ما هو ٢٥٪ من ٤٠٠؟",
        options: ["80", "90", "100", "110"],
        optionsAr: ["٨٠", "٩٠", "١٠٠", "١١٠"],
        correctIndex: 2
      },
      {
        question: "What is 500 - 348?",
        questionAr: "ما هو ٥٠٠ - ٣٤٨؟",
        options: ["142", "152", "162", "172"],
        optionsAr: ["١٤٢", "١٥٢", "١٦٢", "١٧٢"],
        correctIndex: 1
      },
      {
        question: "What is 144 ÷ 12?",
        questionAr: "ما هو ١٤٤ ÷ ١٢؟",
        options: ["10", "11", "12", "13"],
        optionsAr: ["١٠", "١١", "١٢", "١٣"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 81?",
        questionAr: "ما هو الجذر التربيعي لـ ٨١؟",
        options: ["7", "8", "9", "10"],
        optionsAr: ["٧", "٨", "٩", "١٠"],
        correctIndex: 2
      },
      {
        question: "What is 45 + 67?",
        questionAr: "ما هو ٤٥ + ٦٧؟",
        options: ["102", "112", "122", "132"],
        optionsAr: ["١٠٢", "١١٢", "١٢٢", "١٣٢"],
        correctIndex: 1
      },
      {
        question: "What is 18 × 7?",
        questionAr: "ما هو ١٨ × ٧؟",
        options: ["116", "126", "136", "146"],
        optionsAr: ["١١٦", "١٢٦", "١٣٦", "١٤٦"],
        correctIndex: 1
      },
      {
        question: "What is 15% of 200?",
        questionAr: "ما هو ١٥٪ من ٢٠٠؟",
        options: ["20", "25", "30", "35"],
        optionsAr: ["٢٠", "٢٥", "٣٠", "٣٥"],
        correctIndex: 2
      },
      {
        question: "What is 1000 - 673?",
        questionAr: "ما هو ١٠٠٠ - ٦٧٣؟",
        options: ["317", "327", "337", "347"],
        optionsAr: ["٣١٧", "٣٢٧", "٣٣٧", "٣٤٧"],
        correctIndex: 1
      },
      {
        question: "What is 2⁶?",
        questionAr: "ما هو ٢⁶؟",
        options: ["32", "48", "64", "128"],
        optionsAr: ["٣٢", "٤٨", "٦٤", "١٢٨"],
        correctIndex: 2
      },
      {
        question: "What is 25 × 8?",
        questionAr: "ما هو ٢٥ × ٨؟",
        options: ["180", "190", "200", "210"],
        optionsAr: ["١٨٠", "١٩٠", "٢٠٠", "٢١٠"],
        correctIndex: 2
      },
      {
        question: "What is 234 + 189?",
        questionAr: "ما هو ٢٣٤ + ١٨٩؟",
        options: ["413", "423", "433", "443"],
        optionsAr: ["٤١٣", "٤٢٣", "٤٣٣", "٤٤٣"],
        correctIndex: 1
      },
      {
        question: "What is 900 ÷ 15?",
        questionAr: "ما هو ٩٠٠ ÷ ١٥؟",
        options: ["50", "55", "60", "65"],
        optionsAr: ["٥٠", "٥٥", "٦٠", "٦٥"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 400?",
        questionAr: "ما هو الجذر التربيعي لـ ٤٠٠؟",
        options: ["18", "19", "20", "21"],
        optionsAr: ["١٨", "١٩", "٢٠", "٢١"],
        correctIndex: 2
      },
      {
        question: "What is 33 × 6?",
        questionAr: "ما هو ٣٣ × ٦؟",
        options: ["188", "198", "208", "218"],
        optionsAr: ["١٨٨", "١٩٨", "٢٠٨", "٢١٨"],
        correctIndex: 1
      },
      {
        question: "What is 85% of 300?",
        questionAr: "ما هو ٨٥٪ من ٣٠٠؟",
        options: ["245", "255", "265", "275"],
        optionsAr: ["٢٤٥", "٢٥٥", "٢٦٥", "٢٧٥"],
        correctIndex: 1
      },
      {
        question: "What is 678 - 245?",
        questionAr: "ما هو ٦٧٨ - ٢٤٥؟",
        options: ["423", "433", "443", "453"],
        optionsAr: ["٤٢٣", "٤٣٣", "٤٤٣", "٤٥٣"],
        correctIndex: 1
      },
      {
        question: "What is 19²?",
        questionAr: "ما هو ١٩²؟",
        options: ["351", "361", "371", "381"],
        optionsAr: ["٣٥١", "٣٦١", "٣٧١", "٣٨١"],
        correctIndex: 1
      },
      {
        question: "What is 42 × 5?",
        questionAr: "ما هو ٤٢ × ٥؟",
        options: ["200", "205", "210", "215"],
        optionsAr: ["٢٠٠", "٢٠٥", "٢١٠", "٢١٥"],
        correctIndex: 2
      },
      {
        question: "What is 156 + 297?",
        questionAr: "ما هو ١٥٦ + ٢٩٧؟",
        options: ["443", "453", "463", "473"],
        optionsAr: ["٤٤٣", "٤٥٣", "٤٦٣", "٤٧٣"],
        correctIndex: 1
      },
      {
        question: "What is 1200 ÷ 16?",
        questionAr: "ما هو ١٢٠٠ ÷ ١٦؟",
        options: ["65", "70", "75", "80"],
        optionsAr: ["٦٥", "٧٠", "٧٥", "٨٠"],
        correctIndex: 2
      },
      {
        question: "What is 65% of 500?",
        questionAr: "ما هو ٦٥٪ من ٥٠٠؟",
        options: ["315", "325", "335", "345"],
        optionsAr: ["٣١٥", "٣٢٥", "٣٣٥", "٣٤٥"],
        correctIndex: 1
      },
      {
        question: "What is the square root of 256?",
        questionAr: "ما هو الجذر التربيعي لـ ٢٥٦؟",
        options: ["14", "15", "16", "17"],
        optionsAr: ["١٤", "١٥", "١٦", "١٧"],
        correctIndex: 2
      },
      {
        question: "What is 28 × 9?",
        questionAr: "ما هو ٢٨ × ٩؟",
        options: ["242", "252", "262", "272"],
        optionsAr: ["٢٤٢", "٢٥٢", "٢٦٢", "٢٧٢"],
        correctIndex: 1
      },
      {
        question: "What is 950 - 487?",
        questionAr: "ما هو ٩٥٠ - ٤٨٧؟",
        options: ["453", "463", "473", "483"],
        optionsAr: ["٤٥٣", "٤٦٣", "٤٧٣", "٤٨٣"],
        correctIndex: 1
      },
      {
        question: "What is 3⁴?",
        questionAr: "ما هو ٣⁴؟",
        options: ["27", "64", "81", "128"],
        optionsAr: ["٢٧", "٦٤", "٨١", "١٢٨"],
        correctIndex: 2
      },
      {
        question: "What is 36 × 7?",
        questionAr: "ما هو ٣٦ × ٧؟",
        options: ["242", "252", "262", "272"],
        optionsAr: ["٢٤٢", "٢٥٢", "٢٦٢", "٢٧٢"],
        correctIndex: 1
      },
      {
        question: "What is 345 + 478?",
        questionAr: "ما هو ٣٤٥ + ٤٧٨؟",
        options: ["813", "823", "833", "843"],
        optionsAr: ["٨١٣", "٨٢٣", "٨٣٣", "٨٤٣"],
        correctIndex: 1
      },
      {
        question: "What is 1500 ÷ 25?",
        questionAr: "ما هو ١٥٠٠ ÷ ٢٥؟",
        options: ["50", "55", "60", "65"],
        optionsAr: ["٥٠", "٥٥", "٦٠", "٦٥"],
        correctIndex: 2
      },
      {
        question: "What is 18²?",
        questionAr: "ما هو ١٨²؟",
        options: ["314", "324", "334", "344"],
        optionsAr: ["٣١٤", "٣٢٤", "٣٣٤", "٣٤٤"],
        correctIndex: 1
      },
      {
        question: "What is 48 × 6?",
        questionAr: "ما هو ٤٨ × ٦؟",
        options: ["278", "288", "298", "308"],
        optionsAr: ["٢٧٨", "٢٨٨", "٢٩٨", "٣٠٨"],
        correctIndex: 1
      },
      {
        question: "What is 95% of 600?",
        questionAr: "ما هو ٩٥٪ من ٦٠٠؟",
        options: ["550", "560", "570", "580"],
        optionsAr: ["٥٥٠", "٥٦٠", "٥٧٠", "٥٨٠"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 289?",
        questionAr: "ما هو الجذر التربيعي لـ ٢٨٩؟",
        options: ["15", "16", "17", "18"],
        optionsAr: ["١٥", "١٦", "١٧", "١٨"],
        correctIndex: 2
      },
      {
        question: "What is 567 - 298?",
        questionAr: "ما هو ٥٦٧ - ٢٩٨؟",
        options: ["259", "269", "279", "289"],
        optionsAr: ["٢٥٩", "٢٦٩", "٢٧٩", "٢٨٩"],
        correctIndex: 1
      },
      {
        question: "What is 4⁴?",
        questionAr: "ما هو ٤⁴؟",
        options: ["128", "196", "256", "512"],
        optionsAr: ["١٢٨", "١٩٦", "٢٥٦", "٥١٢"],
        correctIndex: 2
      },
      {
        question: "What is 54 × 8?",
        questionAr: "ما هو ٥٤ × ٨؟",
        options: ["412", "422", "432", "442"],
        optionsAr: ["٤١٢", "٤٢٢", "٤٣٢", "٤٤٢"],
        correctIndex: 2
      },
      {
        question: "What is 456 + 589?",
        questionAr: "ما هو ٤٥٦ + ٥٨٩؟",
        options: ["1035", "1045", "1055", "1065"],
        optionsAr: ["١٠٣٥", "١٠٤٥", "١٠٥٥", "١٠٦٥"],
        correctIndex: 1
      },
      {
        question: "What is 2000 ÷ 40?",
        questionAr: "ما هو ٢٠٠٠ ÷ ٤٠؟",
        options: ["40", "45", "50", "55"],
        optionsAr: ["٤٠", "٤٥", "٥٠", "٥٥"],
        correctIndex: 2
      },
      {
        question: "What is 20²?",
        questionAr: "ما هو ٢٠²؟",
        options: ["300", "350", "400", "450"],
        optionsAr: ["٣٠٠", "٣٥٠", "٤٠٠", "٤٥٠"],
        correctIndex: 2
      },
      {
        question: "What is 37 × 9?",
        questionAr: "ما هو ٣٧ × ٩؟",
        options: ["323", "333", "343", "353"],
        optionsAr: ["٣٢٣", "٣٣٣", "٣٤٣", "٣٥٣"],
        correctIndex: 1
      },
      {
        question: "What is 125 × 8?",
        questionAr: "ما هو ١٢٥ × ٨؟",
        options: ["900", "950", "1000", "1050"],
        optionsAr: ["٩٠٠", "٩٥٠", "١٠٠٠", "١٠٥٠"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 324?",
        questionAr: "ما هو الجذر التربيعي لـ ٣٢٤؟",
        options: ["16", "17", "18", "19"],
        optionsAr: ["١٦", "١٧", "١٨", "١٩"],
        correctIndex: 2
      },
      {
        question: "What is 789 - 456?",
        questionAr: "ما هو ٧٨٩ - ٤٥٦؟",
        options: ["323", "333", "343", "353"],
        optionsAr: ["٣٢٣", "٣٣٣", "٣٤٣", "٣٥٣"],
        correctIndex: 1
      },
      {
        question: "What is 2⁷?",
        questionAr: "ما هو ٢⁷؟",
        options: ["64", "96", "128", "256"],
        optionsAr: ["٦٤", "٩٦", "١٢٨", "٢٥٦"],
        correctIndex: 2
      },
      {
        question: "What is 63 × 7?",
        questionAr: "ما هو ٦٣ × ٧؟",
        options: ["421", "431", "441", "451"],
        optionsAr: ["٤٢١", "٤٣١", "٤٤١", "٤٥١"],
        correctIndex: 2
      },
      {
        question: "What is 567 + 678?",
        questionAr: "ما هو ٥٦٧ + ٦٧٨؟",
        options: ["1235", "1245", "1255", "1265"],
        optionsAr: ["١٢٣٥", "١٢٤٥", "١٢٥٥", "١٢٦٥"],
        correctIndex: 1
      },
      {
        question: "What is 2400 ÷ 30?",
        questionAr: "ما هو ٢٤٠٠ ÷ ٣٠؟",
        options: ["70", "75", "80", "85"],
        optionsAr: ["٧٠", "٧٥", "٨٠", "٨٥"],
        correctIndex: 2
      },
      {
        question: "What is 75% of 800?",
        questionAr: "ما هو ٧٥٪ من ٨٠٠؟",
        options: ["550", "575", "600", "625"],
        optionsAr: ["٥٥٠", "٥٧٥", "٦٠٠", "٦٢٥"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 361?",
        questionAr: "ما هو الجذر التربيعي لـ ٣٦١؟",
        options: ["17", "18", "19", "20"],
        optionsAr: ["١٧", "١٨", "١٩", "٢٠"],
        correctIndex: 2
      },
      {
        question: "What is 46 × 9?",
        questionAr: "ما هو ٤٦ × ٩؟",
        options: ["404", "414", "424", "434"],
        optionsAr: ["٤٠٤", "٤١٤", "٤٢٤", "٤٣٤"],
        correctIndex: 1
      },
      {
        question: "What is 998 - 567?",
        questionAr: "ما هو ٩٩٨ - ٥٦٧؟",
        options: ["421", "431", "441", "451"],
        optionsAr: ["٤٢١", "٤٣١", "٤٤١", "٤٥١"],
        correctIndex: 1
      },
      {
        question: "What is 5⁴?",
        questionAr: "ما هو ٥⁴؟",
        options: ["525", "575", "625", "675"],
        optionsAr: ["٥٢٥", "٥٧٥", "٦٢٥", "٦٧٥"],
        correctIndex: 2
      },
      {
        question: "What is 72 × 8?",
        questionAr: "ما هو ٧٢ × ٨؟",
        options: ["556", "566", "576", "586"],
        optionsAr: ["٥٥٦", "٥٦٦", "٥٧٦", "٥٨٦"],
        correctIndex: 2
      },
      {
        question: "What is 689 + 745?",
        questionAr: "ما هو ٦٨٩ + ٧٤٥؟",
        options: ["1424", "1434", "1444", "1454"],
        optionsAr: ["١٤٢٤", "١٤٣٤", "١٤٤٤", "١٤٥٤"],
        correctIndex: 1
      },
      {
        question: "What is 3200 ÷ 64?",
        questionAr: "ما هو ٣٢٠٠ ÷ ٦٤؟",
        options: ["40", "45", "50", "55"],
        optionsAr: ["٤٠", "٤٥", "٥٠", "٥٥"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 441?",
        questionAr: "ما هو الجذر التربيعي لـ ٤٤١؟",
        options: ["19", "20", "21", "22"],
        optionsAr: ["١٩", "٢٠", "٢١", "٢٢"],
        correctIndex: 2
      },
      {
        question: "What is 55 × 11?",
        questionAr: "ما هو ٥٥ × ١١؟",
        options: ["595", "605", "615", "625"],
        optionsAr: ["٥٩٥", "٦٠٥", "٦١٥", "٦٢٥"],
        correctIndex: 1
      },
      {
        question: "What is 1234 - 789?",
        questionAr: "ما هو ١٢٣٤ - ٧٨٩؟",
        options: ["435", "445", "455", "465"],
        optionsAr: ["٤٣٥", "٤٤٥", "٤٥٥", "٤٦٥"],
        correctIndex: 1
      },
      {
        question: "What is 22²?",
        questionAr: "ما هو ٢٢²؟",
        options: ["464", "474", "484", "494"],
        optionsAr: ["٤٦٤", "٤٧٤", "٤٨٤", "٤٩٤"],
        correctIndex: 2
      },
      {
        question: "What is 84 × 6?",
        questionAr: "ما هو ٨٤ × ٦؟",
        options: ["494", "504", "514", "524"],
        optionsAr: ["٤٩٤", "٥٠٤", "٥١٤", "٥٢٤"],
        correctIndex: 1
      },
      {
        question: "What is 50% of 1200?",
        questionAr: "ما هو ٥٠٪ من ١٢٠٠؟",
        options: ["550", "575", "600", "625"],
        optionsAr: ["٥٥٠", "٥٧٥", "٦٠٠", "٦٢٥"],
        correctIndex: 2
      },
      {
        question: "What is 4000 ÷ 50?",
        questionAr: "ما هو ٤٠٠٠ ÷ ٥٠؟",
        options: ["70", "75", "80", "85"],
        optionsAr: ["٧٠", "٧٥", "٨٠", "٨٥"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 484?",
        questionAr: "ما هو الجذر التربيعي لـ ٤٨٤؟",
        options: ["20", "21", "22", "23"],
        optionsAr: ["٢٠", "٢١", "٢٢", "٢٣"],
        correctIndex: 2
      },
      {
        question: "What is 97 × 5?",
        questionAr: "ما هو ٩٧ × ٥؟",
        options: ["475", "485", "495", "505"],
        optionsAr: ["٤٧٥", "٤٨٥", "٤٩٥", "٥٠٥"],
        correctIndex: 1
      },
      {
        question: "What is 1567 - 898?",
        questionAr: "ما هو ١٥٦٧ - ٨٩٨؟",
        options: ["659", "669", "679", "689"],
        optionsAr: ["٦٥٩", "٦٦٩", "٦٧٩", "٦٨٩"],
        correctIndex: 1
      },
      {
        question: "What is 6⁴?",
        questionAr: "ما هو ٦⁴؟",
        options: ["1196", "1256", "1296", "1356"],
        optionsAr: ["١١٩٦", "١٢٥٦", "١٢٩٦", "١٣٥٦"],
        correctIndex: 2
      },
      {
        question: "What is 93 × 7?",
        questionAr: "ما هو ٩٣ × ٧؟",
        options: ["631", "641", "651", "661"],
        optionsAr: ["٦٣١", "٦٤١", "٦٥١", "٦٦١"],
        correctIndex: 2
      },
      {
        question: "What is 888 + 999?",
        questionAr: "ما هو ٨٨٨ + ٩٩٩؟",
        options: ["1877", "1887", "1897", "1907"],
        optionsAr: ["١٨٧٧", "١٨٨٧", "١٨٩٧", "١٩٠٧"],
        correctIndex: 1
      },
      {
        question: "What is 5400 ÷ 60?",
        questionAr: "ما هو ٥٤٠٠ ÷ ٦٠؟",
        options: ["80", "85", "90", "95"],
        optionsAr: ["٨٠", "٨٥", "٩٠", "٩٥"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 529?",
        questionAr: "ما هو الجذر التربيعي لـ ٥٢٩؟",
        options: ["21", "22", "23", "24"],
        optionsAr: ["٢١", "٢٢", "٢٣", "٢٤"],
        correctIndex: 2
      },
      {
        question: "What is 125 × 4?",
        questionAr: "ما هو ١٢٥ × ٤؟",
        options: ["450", "475", "500", "525"],
        optionsAr: ["٤٥٠", "٤٧٥", "٥٠٠", "٥٢٥"],
        correctIndex: 2
      },
      {
        question: "What is 2000 - 1234?",
        questionAr: "ما هو ٢٠٠٠ - ١٢٣٤؟",
        options: ["756", "766", "776", "786"],
        optionsAr: ["٧٥٦", "٧٦٦", "٧٧٦", "٧٨٦"],
        correctIndex: 1
      },
      {
        question: "What is 24²?",
        questionAr: "ما هو ٢٤²؟",
        options: ["556", "566", "576", "586"],
        optionsAr: ["٥٥٦", "٥٦٦", "٥٧٦", "٥٨٦"],
        correctIndex: 2
      },
      {
        question: "What is 88 × 9?",
        questionAr: "ما هو ٨٨ × ٩؟",
        options: ["772", "782", "792", "802"],
        optionsAr: ["٧٧٢", "٧٨٢", "٧٩٢", "٨٠٢"],
        correctIndex: 2
      },
      {
        question: "What is 1234 + 5678?",
        questionAr: "ما هو ١٢٣٤ + ٥٦٧٨؟",
        options: ["6892", "6902", "6912", "6922"],
        optionsAr: ["٦٨٩٢", "٦٩٠٢", "٦٩١٢", "٦٩٢٢"],
        correctIndex: 2
      },
      {
        question: "What is 7200 ÷ 80?",
        questionAr: "ما هو ٧٢٠٠ ÷ ٨٠؟",
        options: ["80", "85", "90", "95"],
        optionsAr: ["٨٠", "٨٥", "٩٠", "٩٥"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 576?",
        questionAr: "ما هو الجذر التربيعي لـ ٥٧٦؟",
        options: ["22", "23", "24", "25"],
        optionsAr: ["٢٢", "٢٣", "٢٤", "٢٥"],
        correctIndex: 2
      },
      {
        question: "What is 111 × 9?",
        questionAr: "ما هو ١١١ × ٩؟",
        options: ["989", "999", "1009", "1019"],
        optionsAr: ["٩٨٩", "٩٩٩", "١٠٠٩", "١٠١٩"],
        correctIndex: 1
      },
      {
        question: "What is 3456 - 1789?",
        questionAr: "ما هو ٣٤٥٦ - ١٧٨٩؟",
        options: ["1657", "1667", "1677", "1687"],
        optionsAr: ["١٦٥٧", "١٦٦٧", "١٦٧٧", "١٦٨٧"],
        correctIndex: 1
      },
      {
        question: "What is 25²?",
        questionAr: "ما هو ٢٥²؟",
        options: ["605", "615", "625", "635"],
        optionsAr: ["٦٠٥", "٦١٥", "٦٢٥", "٦٣٥"],
        correctIndex: 2
      },
      {
        question: "What is 144 × 5?",
        questionAr: "ما هو ١٤٤ × ٥؟",
        options: ["700", "710", "720", "730"],
        optionsAr: ["٧٠٠", "٧١٠", "٧٢٠", "٧٣٠"],
        correctIndex: 2
      },
      {
        question: "What is 90% of 1000?",
        questionAr: "ما هو ٩٠٪ من ١٠٠٠؟",
        options: ["850", "875", "900", "925"],
        optionsAr: ["٨٥٠", "٨٧٥", "٩٠٠", "٩٢٥"],
        correctIndex: 2
      },
      {
        question: "What is 9600 ÷ 120?",
        questionAr: "ما هو ٩٦٠٠ ÷ ١٢٠؟",
        options: ["70", "75", "80", "85"],
        optionsAr: ["٧٠", "٧٥", "٨٠", "٨٥"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 625?",
        questionAr: "ما هو الجذر التربيعي لـ ٦٢٥؟",
        options: ["23", "24", "25", "26"],
        optionsAr: ["٢٣", "٢٤", "٢٥", "٢٦"],
        correctIndex: 2
      },
      {
        question: "What is 222 × 4?",
        questionAr: "ما هو ٢٢٢ × ٤؟",
        options: ["868", "878", "888", "898"],
        optionsAr: ["٨٦٨", "٨٧٨", "٨٨٨", "٨٩٨"],
        correctIndex: 2
      },
      {
        question: "What is 5000 - 2345?",
        questionAr: "ما هو ٥٠٠٠ - ٢٣٤٥؟",
        options: ["2645", "2655", "2665", "2675"],
        optionsAr: ["٢٦٤٥", "٢٦٥٥", "٢٦٦٥", "٢٦٧٫٥"],
        correctIndex: 1
      },
      {
        question: "What is 2⁸?",
        questionAr: "ما هو ٢⁸؟",
        options: ["128", "192", "256", "512"],
        optionsAr: ["١٢٨", "١٩٢", "٢٥٦", "٥١٢"],
        correctIndex: 2
      },
      {
        question: "What is 135 × 6?",
        questionAr: "ما هو ١٣٥ × ٦؟",
        options: ["790", "800", "810", "820"],
        optionsAr: ["٧٩٠", "٨٠٠", "٨١٠", "٨٢٠"],
        correctIndex: 2
      },
      {
        question: "What is 2468 + 1357?",
        questionAr: "ما هو ٢٤٦٨ + ١٣٥٧؟",
        options: ["3815", "3825", "3835", "3845"],
        optionsAr: ["٣٨١٥", "٣٨٢٥", "٣٨٣٥", "٣٨٤٥"],
        correctIndex: 1
      },
      {
        question: "What is 10000 ÷ 125?",
        questionAr: "ما هو ١٠٠٠٠ ÷ ١٢٥؟",
        options: ["70", "75", "80", "85"],
        optionsAr: ["٧٠", "٧٥", "٨٠", "٨٥"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 676?",
        questionAr: "ما هو الجذر التربيعي لـ ٦٧٦؟",
        options: ["24", "25", "26", "27"],
        optionsAr: ["٢٤", "٢٥", "٢٦", "٢٧"],
        correctIndex: 2
      },
      {
        question: "What is 333 × 3?",
        questionAr: "ما هو ٣٣٣ × ٣؟",
        options: ["989", "999", "1009", "1019"],
        optionsAr: ["٩٨٩", "٩٩٩", "١٠٠٩", "١٠١٩"],
        correctIndex: 1
      },
      {
        question: "What is 7890 - 3456?",
        questionAr: "ما هو ٧٨٩٠ - ٣٤٥٦؟",
        options: ["4424", "4434", "4444", "4454"],
        optionsAr: ["٤٤٢٤", "٤٤٣٤", "٤٤٤٤", "٤٤٥٤"],
        correctIndex: 1
      },
      {
        question: "What is 27²?",
        questionAr: "ما هو ٢٧²؟",
        options: ["709", "719", "729", "739"],
        optionsAr: ["٧٠٩", "٧١٩", "٧٢٩", "٧٣٩"],
        correctIndex: 2
      },
      {
        question: "What is 156 × 7?",
        questionAr: "ما هو ١٥٦ × ٧؟",
        options: ["1072", "1082", "1092", "1102"],
        optionsAr: ["١٠٧٢", "١٠٨٢", "١٠٩٢", "١١٠٢"],
        correctIndex: 2
      },
      {
        question: "What is 35% of 2000?",
        questionAr: "ما هو ٣٥٪ من ٢٠٠٠؟",
        options: ["650", "675", "700", "725"],
        optionsAr: ["٦٥٠", "٦٧٥", "٧٠٠", "٧٢٥"],
        correctIndex: 2
      },
      {
        question: "What is 12000 ÷ 150?",
        questionAr: "ما هو ١٢٠٠٠ ÷ ١٥٠؟",
        options: ["70", "75", "80", "85"],
        optionsAr: ["٧٠", "٧٥", "٨٠", "٨٥"],
        correctIndex: 2
      },
      {
        question: "What is the square root of 729?",
        questionAr: "ما هو الجذر التربيعي لـ ٧٢٩؟",
        options: ["25", "26", "27", "28"],
        optionsAr: ["٢٥", "٢٦", "٢٧", "٢٨"],
        correctIndex: 2
      }
    ]
  }
};

module.exports = CATEGORIES;
