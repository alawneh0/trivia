const CATEGORIES = {
    GENERAL: {
        id: 'general',
        name: 'General Knowledge',
        nameAr: 'معلومات عامة',
        icon: '🧠',
        color: '#8b5cf6',
        questions: [
            {
                question: "What is the largest ocean on Earth?",
                questionAr: "ما هو أكبر محيط على الأرض؟",
                options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                optionsAr: ["المحيط الأطلسي", "المحيط الهندي", "المحيط المتجمد الشمالي", "المحيط الهادئ"],
                correctIndex: 3
            },
            {
                question: "Who painted the Mona Lisa?",
                questionAr: "من رسم لوحة الموناليزا؟",
                options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                optionsAr: ["فينسنت فان غوخ", "بابلو بيكاسو", "ليوناردو دا فينشي", "مايكل أنجلو"],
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
                question: "How many colors are in a rainbow?",
                questionAr: "كم عدد ألوان قوس قزح؟",
                options: ["5", "6", "7", "8"],
                optionsAr: ["5", "6", "7", "8"],
                correctIndex: 2
            },
            {
                question: "What is the hardest natural substance on Earth?",
                questionAr: "ما هي أصلب مادة طبيعية على الأرض؟",
                options: ["Gold", "Iron", "Diamond", "Platinum"],
                optionsAr: ["الذهب", "الحديد", "الماس", "البلاتين"],
                correctIndex: 2
            },
            {
                question: "Which planet is known as the Red Planet?",
                questionAr: "أي كوكب يُعرف بالكوكب الأحمر؟",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                optionsAr: ["الزهرة", "المريخ", "المشتري", "زحل"],
                correctIndex: 1
            },
            {
                question: "What year did the Titanic sink?",
                questionAr: "في أي عام غرقت سفينة تيتانيك؟",
                options: ["1905", "1912", "1920", "1898"],
                optionsAr: ["1905", "1912", "1920", "1898"],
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
                question: "Who wrote 'Romeo and Juliet'?",
                questionAr: "من كتب 'روميو وجولييت'؟",
                options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
                optionsAr: ["تشارلز ديكنز", "وليام شكسبير", "جين أوستن", "مارك توين"],
                correctIndex: 1
            },
            {
                question: "What is the speed of light?",
                questionAr: "ما هي سرعة الضوء؟",
                options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "200,000 km/s"],
                optionsAr: ["300,000 كم/ث", "150,000 كم/ث", "450,000 كم/ث", "200,000 كم/ث"],
                correctIndex: 0
            },
            {
                question: "How many continents are there?",
                questionAr: "كم عدد القارات؟",
                options: ["5", "6", "7", "8"],
                optionsAr: ["5", "6", "7", "8"],
                correctIndex: 2
            },
            {
                question: "What is the capital of Australia?",
                questionAr: "ما هي عاصمة أستراليا؟",
                options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
                optionsAr: ["سيدني", "ملبورن", "كانبرا", "بريزبن"],
                correctIndex: 2
            },
            {
                question: "Who invented the telephone?",
                questionAr: "من اخترع الهاتف؟",
                options: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Albert Einstein"],
                optionsAr: ["توماس إديسون", "ألكسندر غراهام بيل", "نيكولا تيسلا", "ألبرت أينشتاين"],
                correctIndex: 1
            },
            {
                question: "What is the largest desert in the world?",
                questionAr: "ما هي أكبر صحراء في العالم؟",
                options: ["Sahara", "Arabian", "Antarctic", "Gobi"],
                optionsAr: ["الصحراء الكبرى", "الصحراء العربية", "القارة القطبية الجنوبية", "غوبي"],
                correctIndex: 2
            },
            {
                question: "How many bones are in the adult human body?",
                questionAr: "كم عدد العظام في جسم الإنسان البالغ؟",
                options: ["186", "206", "226", "246"],
                optionsAr: ["186", "206", "226", "246"],
                correctIndex: 1
            }
        ]
    },
    
    GEOGRAPHY: {
        id: 'geography',
        name: 'Geography',
        nameAr: 'جغرافيا',
        icon: '🌍',
        color: '#10b981',
        questions: [
            {
                question: "Which is the longest river in the world?",
                questionAr: "ما هو أطول نهر في العالم؟",
                options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
                optionsAr: ["الأمازون", "النيل", "يانغتسي", "المسيسيبي"],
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
                question: "Which country has the most islands?",
                questionAr: "أي دولة لديها أكبر عدد من الجزر؟",
                options: ["Philippines", "Indonesia", "Sweden", "Japan"],
                optionsAr: ["الفلبين", "إندونيسيا", "السويد", "اليابان"],
                correctIndex: 2
            },
            {
                question: "Mount Everest is located in which mountain range?",
                questionAr: "يقع جبل إيفرست في أي سلسلة جبال؟",
                options: ["Alps", "Andes", "Himalayas", "Rockies"],
                optionsAr: ["الألب", "الأنديز", "الهيمالايا", "روكي"],
                correctIndex: 2
            },
            {
                question: "Which African country was formerly known as Abyssinia?",
                questionAr: "أي دولة أفريقية كانت تُعرف سابقاً باسم الحبشة؟",
                options: ["Eritrea", "Ethiopia", "Somalia", "Sudan"],
                optionsAr: ["إريتريا", "إثيوبيا", "الصومال", "السودان"],
                correctIndex: 1
            },
            {
                question: "What is the smallest continent by land area?",
                questionAr: "ما هي أصغر قارة من حيث المساحة؟",
                options: ["Europe", "Antarctica", "Australia", "South America"],
                optionsAr: ["أوروبا", "القارة القطبية الجنوبية", "أستراليا", "أمريكا الجنوبية"],
                correctIndex: 2
            },
            {
                question: "Which sea is the lowest point on Earth?",
                questionAr: "أي بحر هو أدنى نقطة على الأرض؟",
                options: ["Red Sea", "Dead Sea", "Caspian Sea", "Black Sea"],
                optionsAr: ["البحر الأحمر", "البحر الميت", "بحر قزوين", "البحر الأسود"],
                correctIndex: 1
            },
            {
                question: "What is the capital of Brazil?",
                questionAr: "ما هي عاصمة البرازيل؟",
                options: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"],
                optionsAr: ["ساو باولو", "ريو دي جانيرو", "برازيليا", "سلفادور"],
                correctIndex: 2
            },
            {
                question: "Which country is both in Europe and Asia?",
                questionAr: "أي دولة تقع في كل من أوروبا وآسيا؟",
                options: ["Russia", "Kazakhstan", "Turkey", "All of the above"],
                optionsAr: ["روسيا", "كازاخستان", "تركيا", "كل ما سبق"],
                correctIndex: 3
            },
            {
                question: "What is the largest island in the Mediterranean Sea?",
                questionAr: "ما هي أكبر جزيرة في البحر الأبيض المتوسط؟",
                options: ["Crete", "Cyprus", "Sicily", "Sardinia"],
                optionsAr: ["كريت", "قبرص", "صقلية", "سردينيا"],
                correctIndex: 2
            },
            {
                question: "Which country has the longest coastline?",
                questionAr: "أي دولة لديها أطول ساحل؟",
                options: ["Australia", "Russia", "Canada", "Indonesia"],
                optionsAr: ["أستراليا", "روسيا", "كندا", "إندونيسيا"],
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
                question: "The Sahara Desert is primarily located in which continent?",
                questionAr: "تقع الصحراء الكبرى بشكل أساسي في أي قارة؟",
                options: ["Asia", "Africa", "Australia", "South America"],
                optionsAr: ["آسيا", "أفريقيا", "أستراليا", "أمريكا الجنوبية"],
                correctIndex: 1
            },
            {
                question: "Which U.S. state is the largest by area?",
                questionAr: "أي ولاية أمريكية هي الأكبر من حيث المساحة؟",
                options: ["Texas", "California", "Alaska", "Montana"],
                optionsAr: ["تكساس", "كاليفورنيا", "ألاسكا", "مونتانا"],
                correctIndex: 2
            },
            {
                question: "What is the official language of Brazil?",
                questionAr: "ما هي اللغة الرسمية للبرازيل؟",
                options: ["Spanish", "Portuguese", "English", "French"],
                optionsAr: ["الإسبانية", "البرتغالية", "الإنجليزية", "الفرنسية"],
                correctIndex: 1
            }
        ]
    },
    
    FOOTBALL: {
        id: 'football',
        name: 'Football & World Cup',
        nameAr: 'كرة القدم والمونديال',
        icon: '⚽',
        color: '#ef4444',
        questions: [
            {
                question: "Which team won the 2023-24 Bundesliga, ending Bayern Munich's 11-year streak?",
                questionAr: "أي فريق فاز بالدوري الألماني 2023-24، منهياً سلسلة بايرن ميونخ التي استمرت 11 عاماً؟",
                options: ["Borussia Dortmund", "RB Leipzig", "Bayer Leverkusen", "Stuttgart"],
                optionsAr: ["بوروسيا دورتموند", "آر بي لايبزيغ", "باير ليفركوزن", "شتوتغارت"],
                correctIndex: 2
            },
            {
                question: "Which manager led Real Madrid to three consecutive Champions League titles (2016-2018)?",
                questionAr: "أي مدرب قاد ريال مدريد للفوز بثلاثة ألقاب متتالية في دوري أبطال أوروبا (2016-2018)؟",
                options: ["Carlo Ancelotti", "Zinedine Zidane", "Jose Mourinho", "Pep Guardiola"],
                optionsAr: ["كارلو أنشيلوتي", "زين الدين زيدان", "جوزيه مورينيو", "بيب غوارديولا"],
                correctIndex: 1
            },
            {
                question: "Which English team won the 'Treble' (PL, FA Cup, UCL) in the 2022-23 season?",
                questionAr: "أي فريق إنجليزي فاز بالثلاثية (الدوري، كأس الاتحاد، دوري الأبطال) في موسم 2022-23؟",
                options: ["Liverpool", "Manchester United", "Chelsea", "Manchester City"],
                optionsAr: ["ليفربول", "مانشستر يونايتد", "تشيلسي", "مانشستر سيتي"],
                correctIndex: 3
            },
            {
                question: "Who won the 2022 FIFA World Cup?",
                questionAr: "من فاز بكأس العالم 2022؟",
                options: ["France", "Argentina", "Brazil", "Germany"],
                optionsAr: ["فرنسا", "الأرجنتين", "البرازيل", "ألمانيا"],
                correctIndex: 1
            },
            {
                question: "Which country hosted the 2022 FIFA World Cup?",
                questionAr: "أي دولة استضافت كأس العالم 2022؟",
                options: ["UAE", "Saudi Arabia", "Qatar", "Bahrain"],
                optionsAr: ["الإمارات", "السعودية", "قطر", "البحرين"],
                correctIndex: 2
            },
            {
                question: "Which team won the 2019 Champions League Final against Tottenham?",
                questionAr: "أي فريق فاز بنهائي دوري أبطال أوروبا 2019 ضد توتنهام؟",
                options: ["Liverpool", "Ajax", "Barcelona", "Manchester City"],
                optionsAr: ["ليفربول", "أياكس", "برشلونة", "مانشستر سيتي"],
                correctIndex: 0
            },
            {
                question: "Which country has won the most FIFA World Cups?",
                questionAr: "أي دولة فازت بأكبر عدد من كؤوس العالم؟",
                options: ["Germany", "Argentina", "Brazil", "Italy"],
                optionsAr: ["ألمانيا", "الأرجنتين", "البرازيل", "إيطاليا"],
                correctIndex: 2
            },
            {
                question: "Who is Manchester City's all-time top goalscorer?",
                questionAr: "من هو الهداف التاريخي لمانشستر سيتي؟",
                options: ["Kevin De Bruyne", "Raheem Sterling", "Sergio Agüero", "Erling Haaland"],
                optionsAr: ["كيفن دي بروين", "رحيم سترلينغ", "سيرخيو أغويرو", "إيرلينج هالاند"],
                correctIndex: 2
            },
            {
                question: "Which Spanish team has won the Europa League a record 7 times?",
                questionAr: "أي فريق إسباني فاز بالدوري الأوروبي 7 مرات قياسية؟",
                options: ["Valencia", "Atletico Madrid", "Villarreal", "Sevilla"],
                optionsAr: ["فالنسيا", "أتلتيكو مدريد", "فياريال", "إشبيلية"],
                correctIndex: 3
            },
            {
                question: "Who won the Golden Boot at the 2018 World Cup?",
                questionAr: "من فاز بالحذاء الذهبي في كأس العالم 2018؟",
                options: ["Cristiano Ronaldo", "Kylian Mbappé", "Harry Kane", "Antoine Griezmann"],
                optionsAr: ["كريستيانو رونالدو", "كيليان مبابي", "هاري كين", "أنطوان غريزمان"],
                correctIndex: 2
            },
            {
                question: "Which Italian club reached the Champions League Final in 2023?",
                questionAr: "أي نادٍ إيطالي وصل لنهائي دوري أبطال أوروبا في 2023؟",
                options: ["AC Milan", "Juventus", "Napoli", "Inter Milan"],
                optionsAr: ["إيه سي ميلان", "يوفنتوس", "نابولي", "إنتر ميلان"],
                correctIndex: 3
            },
            {
                question: "Who scored the winning goal in the 2014 World Cup Final?",
                questionAr: "من سجل الهدف الحاسم في نهائي كأس العالم 2014؟",
                options: ["Thomas Müller", "Mario Götze", "Mesut Özil", "Toni Kroos"],
                optionsAr: ["توماس مولر", "ماريو غوتزه", "مسعود أوزيل", "توني كروس"],
                correctIndex: 1
            },
            {
                question: "Which player has won the most Ballon d'Or awards?",
                questionAr: "أي لاعب فاز بأكبر عدد من جوائز الكرة الذهبية؟",
                options: ["Cristiano Ronaldo", "Lionel Messi", "Michel Platini", "Johan Cruyff"],
                optionsAr: ["كريستيانو رونالدو", "ليونيل ميسي", "ميشيل بلاتيني", "يوهان كرويف"],
                correctIndex: 1
            },
            {
                question: "Which team won the first ever Premier League title in 1992-93?",
                questionAr: "أي فريق فاز بأول لقب للدوري الإنجليزي الممتاز في 1992-93؟",
                options: ["Arsenal", "Manchester United", "Liverpool", "Blackburn Rovers"],
                optionsAr: ["أرسنال", "مانشستر يونايتد", "ليفربول", "بلاكبيرن روفرز"],
                correctIndex: 1
            },
            {
                question: "Which French club reached the Champions League Final in 2020?",
                questionAr: "أي نادٍ فرنسي وصل لنهائي دوري أبطال أوروبا في 2020؟",
                options: ["Lyon", "Marseille", "Monaco", "Paris Saint-Germain"],
                optionsAr: ["ليون", "مارسيليا", "موناكو", "باريس سان جيرمان"],
                correctIndex: 3
            }
        ]
    },
    
    MATH: {
        id: 'math',
        name: 'Basic Math',
        nameAr: 'رياضيات أساسية',
        icon: '🔢',
        color: '#f59e0b',
        questions: [
            {
                question: "What is 15 × 8?",
                questionAr: "كم يساوي 15 × 8؟",
                options: ["110", "120", "130", "140"],
                optionsAr: ["110", "120", "130", "140"],
                correctIndex: 1
            },
            {
                question: "What is 144 ÷ 12?",
                questionAr: "كم يساوي 144 ÷ 12؟",
                options: ["10", "11", "12", "13"],
                optionsAr: ["10", "11", "12", "13"],
                correctIndex: 2
            },
            {
                question: "What is 25% of 200?",
                questionAr: "كم يساوي 25% من 200؟",
                options: ["25", "40", "50", "75"],
                optionsAr: ["25", "40", "50", "75"],
                correctIndex: 2
            },
            {
                question: "What is the square root of 81?",
                questionAr: "ما هو الجذر التربيعي للعدد 81؟",
                options: ["7", "8", "9", "10"],
                optionsAr: ["7", "8", "9", "10"],
                correctIndex: 2
            },
            {
                question: "What is 7² (7 squared)?",
                questionAr: "كم يساوي 7² (7 تربيع)؟",
                options: ["42", "49", "56", "63"],
                optionsAr: ["42", "49", "56", "63"],
                correctIndex: 1
            },
            {
                question: "If a pizza is cut into 8 slices and you eat 3, what fraction is left?",
                questionAr: "إذا قُطعت بيتزا إلى 8 قطع وأكلت 3، ما الكسر المتبقي؟",
                options: ["3/8", "5/8", "1/2", "2/3"],
                optionsAr: ["3/8", "5/8", "1/2", "2/3"],
                correctIndex: 1
            },
            {
                question: "What is 13 + 29?",
                questionAr: "كم يساوي 13 + 29؟",
                options: ["40", "41", "42", "43"],
                optionsAr: ["40", "41", "42", "43"],
                correctIndex: 2
            },
            {
                question: "What is 100 - 37?",
                questionAr: "كم يساوي 100 - 37؟",
                options: ["61", "62", "63", "64"],
                optionsAr: ["61", "62", "63", "64"],
                correctIndex: 2
            },
            {
                question: "How many sides does a hexagon have?",
                questionAr: "كم عدد أضلاع الشكل السداسي؟",
                options: ["5", "6", "7", "8"],
                optionsAr: ["5", "6", "7", "8"],
                correctIndex: 1
            },
            {
                question: "What is 20% of 150?",
                questionAr: "كم يساوي 20% من 150؟",
                options: ["20", "25", "30", "35"],
                optionsAr: ["20", "25", "30", "35"],
                correctIndex: 2
            },
            {
                question: "What is 9 × 9?",
                questionAr: "كم يساوي 9 × 9؟",
                options: ["72", "81", "90", "99"],
                optionsAr: ["72", "81", "90", "99"],
                correctIndex: 1
            },
            {
                question: "If you have $50 and spend $18.75, how much is left?",
                questionAr: "إذا كان لديك 50 دولاراً وأنفقت 18.75 دولاراً، كم يتبقى؟",
                options: ["$31.25", "$32.25", "$31.75", "$32.75"],
                optionsAr: ["31.25$", "32.25$", "31.75$", "32.75$"],
                correctIndex: 0
            },
            {
                question: "What is the next prime number after 7?",
                questionAr: "ما هو العدد الأولي التالي بعد 7؟",
                options: ["8", "9", "10", "11"],
                optionsAr: ["8", "9", "10", "11"],
                correctIndex: 3
            },
            {
                question: "What is 3/4 + 1/4?",
                questionAr: "كم يساوي 3/4 + 1/4؟",
                options: ["1/2", "4/8", "1", "5/4"],
                optionsAr: ["1/2", "4/8", "1", "5/4"],
                correctIndex: 2
            },
            {
                question: "What is the perimeter of a square with sides of 5cm?",
                questionAr: "ما هو محيط مربع طول ضلعه 5 سم؟",
                options: ["10cm", "15cm", "20cm", "25cm"],
                optionsAr: ["10 سم", "15 سم", "20 سم", "25 سم"],
                correctIndex: 2
            }
        ]
    }
};

// Export all categories
module.exports = CATEGORIES;
