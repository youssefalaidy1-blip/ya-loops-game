"use strict";
/* ============ DATA: full C++ course, lessons + review every 3 lessons ============ */
/* type: guess | fill | trace | code ; code questions use checks:[[alt,...],...] */
const LEVELS=[
{icon:"🚀",name:"المستوى ١: الأساسيات",desc:"cout و cin، المتغيرات وأنواعها، والعمليات الحسابية.",qs:[
{type:"guess",title:"هيتطبع إيه؟",code:`#include <iostream>
using namespace std;
int main() {
    cout << "Hello" << endl;
    cout << "C++";
    return 0;
}`,options:["HelloC++ في سطر واحد","Hello في سطر، و C++ في سطر جديد","C++ وبعدها Hello","مش هيتطبع حاجة"],answer:1,
exp:"cout بتطبع على الشاشة، و endl بتنزل سطر جديد. فالأولى Hello وبعدين سطر جديد فيه C++."},
{type:"fill",title:"أكمل الفراغ: عايزين نقرأ رقم من المستخدم ونخزنه في x",code:`int x;
____ >> x;`,options:["cout","cin","endl","return"],answer:1,
exp:"cin هي اللي بتاخد إدخال من المستخدم، وسهمها >> داخل على المتغير. أما cout سهمها << طالع للشاشة."},
{type:"guess",title:"إيه قيمة الناتج؟ (خد بالك من نوع البيانات)",code:`int a = 5, b = 2;
cout << a / b;`,options:["2.5","2","3","2.0"],answer:1,
exp:"المتغيرين int، فالقسمة بين عددين صحيحين بتطلع عدد صحيح وبتشيل الكسر. 5 على 2 بتطلع 2 مش 2.5."},
{type:"fill",title:"أكمل الفراغ: متغير يخزن رقم عشري زي 3.14",code:`____ pi = 3.14;`,options:["int","char","double","bool"],answer:2,
exp:"double بيخزن أرقام عشرية بدقة عالية. int للصحيح، char لحرف واحد، bool لـ true/false."},
{type:"guess",title:"هيتطبع إيه؟ (عملية باقي القسمة)",code:`cout << 17 % 5;`,options:["3","2","3.4","12"],answer:1,
exp:"علامة % بتجيب باقي القسمة. 17 فيها 3 خمسات = 15، والباقي 2."},
{type:"code",title:"اكتب برنامج يقرأ اسم المستخدم ويطبع ترحيب بيه",text:"اقرأ الاسم في متغير string اسمه name، وبعدين اطبع: Hello وبعده الاسم.",checks:[["string","char"],["cin"],["name","username"],["cout"]],prints:["Hello"],
model:`#include <iostream>
#include <string>
using namespace std;
int main() {
    string name;
    cin >> name;
    cout << "Hello " << name;
    return 0;
}`,
exp:"بنعرّف متغير string، نقرأ فيه بـ cin، ونطبع بـ cout: إدخال، تخزين، إخراج."},
{type:"trace",title:"تتبع المتغيرات: إيه قيمة x في الآخر؟",code:`int x = 3;
x = x + 4;
x = x * 2;
x++;`,options:["14","15","12","16"],answer:1,
exp:"نمشي خطوة خطوة: x=3، بعد +4 تبقى 7، بعد ×2 تبقى 14، و x++ بتزود واحد فتبقى 15."},
{type:"code",title:"اكتب كود يحسب مساحة مستطيل",text:"عرّف متغيرين double هما length و width بقيم من عندك، احسب المساحة في متغير area، واطبعها.",checks:[["double"],["length"],["width"],["area"],["*"],["cout"]],
model:`double length = 5, width = 3;
double area = length * width;
cout << area;`,
exp:"المساحة = الطول × العرض. بنخزن النتيجة في متغير جديد وبعدين نطبعها."}
]},
{icon:"🔀",name:"المستوى ٢: الشروط",desc:"if / else و switch والمقارنات والعمليات المنطقية.",qs:[
{type:"guess",title:"هيتطبع إيه؟",code:`int x = 7;
if (x > 10)
    cout << "Big";
else if (x > 5)
    cout << "Medium";
else
    cout << "Small";`,options:["Big","Medium","Small","BigMedium"],answer:1,
exp:"x=7 مش أكبر من 10، بس أكبر من 5، فبيتنفذ فرع Medium وبس."},
{type:"fill",title:"أكمل الفراغ: لو الرقم زوجي اطبع Even",code:`if (n ____ 2 == 0)
    cout << "Even";`,options:["/","%","*","+"],answer:1,
exp:"الرقم الزوجي باقي قسمته على 2 يساوي صفر، فبنستخدم %. دي أشهر طريقة لفحص الزوجي والفردي."},
{type:"guess",title:"هيتطبع إيه؟ (خد بالك من break)",code:`int day = 2;
switch (day) {
    case 1: cout << "Sat"; break;
    case 2: cout << "Sun"; break;
    case 3: cout << "Mon"; break;
    default: cout << "Other";
}`,options:["Sat","Sun","SunMon","Other"],answer:1,
exp:"day=2 فبيدخل case 2 ويطبع Sun، و break بتخرجه من الـ switch على طول."},
{type:"guess",title:"هيتطبع إيه لو شيلنا break من case 2؟",code:`int day = 2;
switch (day) {
    case 2: cout << "Sun";
    case 3: cout << "Mon"; break;
    default: cout << "Other";
}`,options:["Sun","SunMon","SunMonOther","Mon"],answer:1,
exp:"من غير break التنفيذ بيكمّل على الـ case اللي بعدها، فهيطبع SunMon. عشان كده break مهمة جدًا."},
{type:"fill",title:"أكمل الفراغ: ناجح لو الدرجة من 50 لـ 100",code:`if (grade >= 50 ____ grade <= 100)
    cout << "Pass";`,options:["||","&&","!","=="],answer:1,
exp:"عايزين الشرطين يتحققوا مع بعض، فبنستخدم && (و). أما || معناها واحد منهم بس يكفي."},
{type:"code",title:"اكتب كود يقول الرقم موجب ولا سالب ولا صفر",text:"اقرأ رقم n من المستخدم، واستخدم if / else if / else للطباعة.",checks:[["cin"],["if"],["else"],["n>0","n > 0"],["cout"]],
model:`int n;
cin >> n;
if (n > 0)
    cout << "Positive";
else if (n < 0)
    cout << "Negative";
else
    cout << "Zero";`,
exp:"بنفحص الاحتمالات بالترتيب: أكبر من صفر، أصغر من صفر، وغير كده يبقى صفر."},
{type:"trace",title:"تتبع: إيه اللي هيتطبع؟",code:`int age = 17;
bool canVote = (age >= 18);
if (!canVote)
    cout << "No";
else
    cout << "Yes";`,options:["Yes","No","true","17"],answer:1,
exp:"age=17 فشرط >=18 غلط، canVote=false، وعلامة ! بتعكسها فتبقى true ويدخل فرع No."},
{type:"code",title:"اكتب switch يطبع اسم اليوم",text:"اقرأ رقم day من 1 لـ 3، واطبع Sat أو Sun أو Mon، و default تطبع Invalid. متنساش break!",checks:[["switch"],["case"],["break"],["default"]],prints:["Sat","Sun","Mon","Invalid"],
model:`int day;
cin >> day;
switch (day) {
    case 1: cout << "Sat"; break;
    case 2: cout << "Sun"; break;
    case 3: cout << "Mon"; break;
    default: cout << "Invalid";
}`,
exp:"switch مناسبة لما بنقارن متغير واحد بقيم ثابتة كتير. كل case ليها break، و default للحالات الغريبة."}
]},
{icon:"🔁",name:"المستوى ٣: while",desc:"طباعة الأرقام، المجاميع، المضروب، وجدول الضرب بـ while.",qs:[
{type:"guess",title:"هيتطبع إيه؟ (طباعة من 0 لـ 10)",code:`int i = 0;
while (i <= 10) {
    cout << i << " ";
    i++;
}`,options:["0 1 2 ... 9","0 1 2 ... 10","1 2 3 ... 10","لوب لا نهائي"],answer:1,
exp:"الشرط i<=10 فآخر دورة i=10 بتتطبع، وبعدها i تبقى 11 والشرط يبقى غلط فيقف."},
{type:"fill",title:"أكمل الفراغ: طباعة من 10 لـ 0 تنازلي",code:`int i = 10;
while (i >= 0) {
    cout << i << " ";
    ____;
}`,options:["i++","i--","i = 0","cout << i"],answer:1,
exp:"بننزل لتحت فبننقص واحد كل دورة بـ i--. لو عملنا i++ اللوب مش هيقف أبدًا."},
{type:"trace",title:"تتبع اللوب: إيه قيمة sum في الآخر؟",code:`int i = 1, sum = 0;
while (i <= 4) {
    sum += i;
    i++;
}`,options:["sum = 6 و i = 4","sum = 10 و i = 5","sum = 10 و i = 4","sum = 15 و i = 5"],answer:1,
exp:"بنجمع 1+2+3+4=10. بعد آخر دورة i بتزيد وتبقى 5، فالشرط i<=4 يبقى غلط واللوب يقف."},
{type:"guess",title:"حاصل ضرب الأرقام من 1 لـ 5 هيطلع كام؟",code:`int i = 1, product = 1;
while (i <= 5) {
    product *= i;
    i++;
}
cout << product;`,options:["15","60","120","25"],answer:2,
exp:"بنضرب 1×2×3×4×5=120. لاحظ إن product بدأت بـ 1 مش 0، لأن الضرب في صفر بيبوّظ كل حاجة."},
{type:"code",title:"اكتب كود يحسب مضروب رقم (Factorial)",text:"اقرأ n، واحسب n! بـ while (مثال: 5! = 120)، واطبع النتيجة.",checks:[["while"],["fact","factorial","result","res","product","ans"],["*=","=fact*","=factorial*","=result*","=res*","=ans*"],["i++","++i","i+=1","i=i+1","n--","--n","n-=1","n=n-1"],["cout"]],
model:`int n, i = 1, fact = 1;
cin >> n;
while (i <= n) {
    fact *= i;
    i++;
}
cout << fact;`,
exp:"المضروب هو ضرب كل الأرقام من 1 لحد n. بنبدأ fact بـ 1 ونضرب فيها كل دورة."},
{type:"fill",title:"أكمل الفراغ: مجموع الأرقام الموجبة لحد ما المستخدم يدخل 0",code:`int n, sum = 0;
cin >> n;
while (n != 0) {
    if (n > 0) sum += n;
    ____;
}
cout << sum;`,options:["cout << n","cin >> n","sum = 0","break"],answer:1,
exp:"لازم نقرأ رقم جديد جوه اللوب، وإلا هنفضل نجمع نفس الرقم للأبد. الصفر هو إشارة الوقوف. و`if (n > 0)` بتخلي الأرقام السالبة ما تتجمعش."},
{type:"code",title:"اكتب كود: مجموع مكعبات الأرقام الزوجية من 2 لـ 10",text:"استخدم while، وفي كل دورة زوّد sum بمكعب i (i*i*i)، وامشِ i بخطوة 2.",checks:[["while"],["sum","total","acc","ans"],["i*i*i","pow"],["i+=2","i=i+2"],["cout"]],
model:`int i = 2, sum = 0;
while (i <= 10) {
    sum += i * i * i;
    i += 2;
}
cout << sum; // 2^3+4^3+6^3+8^3+10^3 = 1800`,
exp:"بنمشي على الزوجي بس بخطوة 2، وكل مرة نضيف المكعب للمجموع. النتيجة 1800."},
{type:"code",title:"اكتب جدول ضرب رقم يدخله المستخدم",text:"اقرأ n، وبـ while اطبع n × 1 لحد n × 10، كل واحدة في سطر.",checks:[["while"],["cin"],["i<=10","i<11"],["n*i","i*n"],["cout"]],loopPrint:true,
model:`int n, i = 1;
cin >> n;
while (i <= 10) {
    cout << n << " x " << i << " = " << n * i << endl;
    i++;
}`,
exp:"i بتمشي من 1 لـ 10، وكل دورة بنطبع سطر من الجدول: سطر واحد بيتكرر."}
]},
{icon:"🔂",name:"المستوى ٤: do-while",desc:"التنفيذ مرة على الأقل: قوائم، تحقق من الإدخال، ومجاميع.",qs:[
{type:"guess",title:"هيتطبع إيه؟ (الفرق الجوهري)",code:`int i = 10;
do {
    cout << i;
    i++;
} while (i < 5);`,options:["مش هيتطبع حاجة","10","10 11 12","لوب لا نهائي"],answer:1,
exp:"do-while بتنفذ الجسم مرة واحدة على الأقل قبل ما تفحص الشرط، فهيطبع 10 وبعدين الشرط غلط فيقف."},
{type:"fill",title:"أكمل الفراغ: التحقق إن الرقم بين 1 و 100",code:`int n;
do {
    cout << "Enter 1-100: ";
    cin >> n;
} while (n < 1 ____ n > 100);`,options:["&&","||","==","!="],answer:1,
exp:"بنكرر الطلب لو الرقم أصغر من 1 أو أكبر من 100، فبنستخدم ||. الرقم الصح هو اللي يخرجنا من اللوب."},
{type:"trace",title:"تتبع: المستخدم دخل 5 ثم 3 ثم -1. إيه sum؟",code:`int n, sum = 0;
do {
    cin >> n;
    if (n > 0) sum += n;
} while (n >= 0);
cout << sum;`,options:["8","7","-1","5"],answer:0,
exp:"بنجمع الموجب بس: 5+3=8. الرقم السالب بيوقف اللوب ومبيتضافش للمجموع."},
{type:"guess",title:"كام مرة هيتطبع Hi؟",code:`int i = 1;
do {
    cout << "Hi ";
    i++;
} while (i <= 3);`,options:["مرتين","3 مرات","4 مرات","مرة واحدة"],answer:1,
exp:"i بتاخد 1 و2 و3 فبيتطبع 3 مرات، ولما i تبقى 4 الشرط يبقى غلط."},
{type:"code",title:"اكتب كود: مجموع الأرقام لحد ما يدخل رقم سالب",text:"استخدم do-while: اقرأ أرقام واجمعها، وأول رقم سالب يوقف اللوب (وميتجمعش).",checks:[["do"],["while"],["cin"],["sum","total","acc","ans"],["cout"],["n>0","if(n>=0)","n<0"]],
model:`int n, sum = 0;
do {
    cin >> n;
    if (n > 0)
        sum += n;
} while (n >= 0);
cout << sum;`,
exp:"do-while مناسبة هنا لأننا لازم نقرأ رقم واحد على الأقل قبل ما نقرر نكمل ولا لأ."},
{type:"code",title:"اكتب كود: مجموع الزوجي والفردي من 1 لـ 50",text:"بـ do-while امشِ من 1 لـ 50، واجمع الزوجي في evenSum والفردي في oddSum، واطبعهم.",checks:[["do"],["while"],["%2","% 2"],["evenSum","even"],["oddSum","odd"],["cout"]],
model:`int i = 1, evenSum = 0, oddSum = 0;
do {
    if (i % 2 == 0)
        evenSum += i;
    else
        oddSum += i;
    i++;
} while (i <= 50);
cout << evenSum << " " << oddSum; // 650 625`,
exp:"كل رقم بيروح لمكانه حسب باقي قسمته على 2. مجموع الزوجي 650 والفردي 625."},
{type:"fill",title:"أكمل الفراغ: قائمة بتتكرر لحد ما يختار 0 للخروج",code:`int choice;
do {
    cout << "1-Play 2-Help 0-Exit: ";
    cin >> choice;
} while (choice ____ 0);`,options:["==","!=","<",">"],answer:1,
exp:"القائمة بتفضل تظهر طول ما الاختيار مش صفر. أول ما يختار 0 الشرط يبقى غلط ونخرج."},
{type:"code",title:"اكتب قائمة (Menu) بـ do-while و switch",text:"اعرض اختيارات 1 و 2 و 0 للخروج، اقرأ choice، ونفذ بـ switch، وكرر لحد الخروج.",checks:[["do"],["switch"],["case"],["while"],["choice"],["re:\\bwhile\\s*\\(\\s*(?:choice\\s*(?:!=\\s*0\\s*|>\\s*0\\s*|>=\\s*1\\s*)?|0\\s*(?:!=|<)\\s*choice\\s*)\\)"]],loopPrint:true,
model:`int choice;
do {
    cout << "1-Say Hi  2-Say Bye  0-Exit: ";
    cin >> choice;
    switch (choice) {
        case 1: cout << "Hi" << endl; break;
        case 2: cout << "Bye" << endl; break;
        case 0: cout << "Exit" << endl; break;
        default: cout << "Invalid" << endl;
    }
} while (choice != 0);`,
exp:"دي أشهر استخدامات do-while: القائمة تظهر مرة على الأقل، وتتكرر لحد ما المستخدم يختار الخروج."}
]},
{icon:"🎯",name:"المستوى ٥: for",desc:"مجاميع ومتوسطات ومكعبات وقوى بـ for.",qs:[
{type:"guess",title:"مجموع أول 10 أرقام هيطلع كام؟",code:`int sum = 0;
for (int i = 1; i <= 10; i++)
    sum += i;
cout << sum;`,options:["45","55","50","100"],answer:1,
exp:"بنجمع من 1 لـ 10 والنتيجة 55. لوب for جمعت البداية والشرط والزيادة في سطر واحد."},
{type:"fill",title:"أكمل الفراغ: طباعة الأرقام الفردية من 1 لـ 20",code:`for (int i = 1; i <= 20; ____)
    cout << i << " ";`,options:["i++","i += 2","i--","i = i * 2"],answer:1,
exp:"بنبدأ من 1 ونزود 2 كل مرة فنعدي على الفردي بس: 1، 3، 5... لحد 19."},
{type:"trace",title:"تتبع اللوب: إيه قيمة sum و i في الآخر؟",code:`int sum = 0, i;
for (i = 1; i <= 3; i++)
    sum += i * i;`,options:["sum=14, i=4","sum=9, i=3","sum=14, i=3","sum=6, i=4"],answer:0,
exp:"بنجمع المربعات: 1+4+9=14. وبعد آخر دورة i بتزيد لـ 4 فالشرط يبقى غلط ويقف اللوب."},
{type:"guess",title:"هيتطبع إيه؟",code:`for (int i = 5; i >= 1; i--)
    cout << i;`,options:["12345","54321","543210","مش هيتطبع حاجة"],answer:1,
exp:"بنبدأ من 5 وننقص واحد كل دورة لحد 1، فالناتج 54321 من غير مسافات."},
{type:"code",title:"اكتب كود: مجموع ومتوسط 10 أرقام",text:"بـ for اقرأ 10 أرقام من المستخدم، اجمعهم، وبعدين اطبع المجموع والمتوسط (double).",checks:[["for"],["cin"],["sum","total","acc","ans"],["avg","average","/10","/10.0"],["cout"]],
model:`int n, sum = 0;
for (int i = 1; i <= 10; i++) {
    cin >> n;
    sum += n;
}
double avg = sum / 10.0;
cout << sum << " " << avg;`,
exp:"بنقسم على 10.0 مش 10 عشان المتوسط يطلع عشري صح ومايضيعش الكسر."},
{type:"code",title:"اكتب كود: مكعبات الأرقام من 1 لـ n",text:"اقرأ n، وبـ for اطبع مكعب كل رقم من 1 لـ n (i*i*i).",checks:[["for"],["cin"],["i*i*i","pow"],["cout"]],loopPrint:true,
model:`int n;
cin >> n;
for (int i = 1; i <= n; i++)
    cout << i * i * i << " ";`,
exp:"كل دورة بنطبع مكعب الرقم الحالي. لو n=4 الناتج: 1 8 27 64."},
{type:"code",title:"اكتب كود: مجموع الأرقام الفردية من 1 لـ n",text:"اقرأ n، واجمع الفردي بس (بخطوة 2 أو بشرط %)، واطبع المجموع.",checks:[["for","while"],["sum","total","acc","ans"],["i+=2","%2","% 2"],["cout"]],
model:`int n, sum = 0;
cin >> n;
for (int i = 1; i <= n; i += 2)
    sum += i;
cout << sum;`,
exp:"بنمشي بخطوة 2 من أول فردي، فكل اللي بنعدي عليه فردي أصلًا."},
{type:"code",title:"اكتب كود: حساب القوة base^exp من غير pow",text:"اقرأ base و exp، وبـ for اضرب base في النتيجة exp مرة، واطبع النتيجة.",checks:[["for"],["result","res","ans","power"],["*=","=result*","=res*","=ans*","=power*"],["cout"]],
model:`int base, exp, result = 1;
cin >> base >> exp;
for (int i = 1; i <= exp; i++)
    result *= base;
cout << result;`,
exp:"القوة معناها ضرب متكرر: 2^5 يعني 2 مضروبة في نفسها 5 مرات = 32. بنبدأ النتيجة بـ 1."}
]},
{icon:"🏆",name:"المستوى ٦: الأنماط والتحديات",desc:"مثلثات و Floyd والماسة والمربع، أعداد أولية وتحديات مركبة.",qs:[
{type:"guess",title:"إيه الشكل اللي هيتطبع؟",code:`for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= i; j++)
        cout << "*";
    cout << endl;
}`,options:["*\n**\n***","***\n**\n*","***\n***\n***","*\n*\n*"],answer:0,
exp:"اللوب الخارجي للسطور، والداخلي بيطبع نجوم بعدد رقم السطر: سطر 1 نجمة، سطر 2 نجمتين، سطر 3 تلاتة."},
{type:"fill",title:"أكمل الفراغ: مثلث أرقام مقلوب",code:`for (int i = 4; i >= 1; i--) {
    for (int j = 1; j <= ____; j++)
        cout << j;
    cout << endl;
}`,options:["4","i","j","1"],answer:1,
exp:"عدد الأرقام في كل سطر بيساوي i اللي بيقل كل مرة، فالشكل: 1234 ثم 123 ثم 12 ثم 1."},
{type:"guess",title:"مثلث Floyd: إيه السطر التالت؟",code:`int num = 1;
for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= i; j++)
        cout << num++ << " ";
    cout << endl;
}`,options:["1 2 3","4 5 6","7 8 9 10","3 3 3"],answer:1,
exp:"num بتزيد ومبترجعش لورا: السطر الأول 1، التاني 2 3، التالت 4 5 6، الرابع 7 8 9 10."},
{type:"code",title:"اكتب كود يرسم مربع نجوم 4×4",text:"بلوبين متداخلين: الخارجي للسطور والداخلي للنجوم، و endl بعد كل سطر.",checks:[["for","while"],["for","while"],["*"],["endl","\\n"]],loopPrint:true,
model:`for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= 4; j++)
        cout << "* ";
    cout << endl;
}`,
exp:"كل سطر فيه 4 نجوم، وعندنا 4 سطور، فيطلع مربع. اللوب الداخلي بيخلص كله قبل ما الخارجي يتحرك خطوة."},
{type:"code",title:"اكتب كود يفحص: الرقم أولي (Prime) ولا لأ؟",text:"اقرأ n، وبـ for جرّب القسمة من 2 لـ n-1. لو قبل القسمة على أي رقم يبقى مش أولي.",checks:[["for"],["%"],["prime","isPrime","flag"],["cout"]],
model:`int n;
bool isPrime = true;
cin >> n;
if (n < 2) isPrime = false;
for (int i = 2; i < n; i++) {
    if (n % i == 0) {
        isPrime = false;
        break;
    }
}
cout << (isPrime ? "Prime" : "Not Prime");`,
exp:"الرقم الأولي مبيتقسمش غير على 1 ونفسه. أول ما نلاقي قاسم بنوقف بـ break ونعلّم إنه مش أولي."},
{type:"trace",title:"تتبع: كام نجمة هيتطبعوا في الشكل ده كله؟",code:`for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= i; j++)
        cout << "*";
    cout << endl;
}`,options:["4","10","16","7"],answer:1,
exp:"السطور فيها 1+2+3+4=10 نجوم. ده نفس مجموع أول 4 أرقام اللي شفناه قبل كده."},
{type:"code",title:"اكتب كود يرسم ماسة (Diamond) نجوم",text:"جزء علوي مثلث بيكبر وجزء سفلي مثلث بيصغر، مع مسافات قبل النجوم عشان الشكل يتوسط. (5 سطور على الأقل)",checks:[["for","while"],["*"],["cout"],["endl","\\n"]],loopPrint:true,
model:`int n = 3;
for (int i = 1; i <= n; i++) {
    for (int s = 1; s <= n - i; s++) cout << " ";
    for (int j = 1; j <= 2 * i - 1; j++) cout << "*";
    cout << endl;
}
for (int i = n - 1; i >= 1; i--) {
    for (int s = 1; s <= n - i; s++) cout << " ";
    for (int j = 1; j <= 2 * i - 1; j++) cout << "*";
    cout << endl;
}`,
exp:"الماسة مثلثين: واحد بيكبر وواحد بيصغر. المسافات بتقل كل ما النجوم تزيد، وعدد النجوم فردي: 1، 3، 5."},
{type:"code",title:"تحدي أخير: جدول ضرب كامل من 1 لـ 5",text:"بلوبين متداخلين اطبع جدول الضرب: كل سطر فيه مضاعفات رقم من 1 لـ 5.",checks:[["for","while"],["for","while"],["i*j","j*i"],["cout"],["endl","\\n"]],loopPrint:true,
model:`for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= 5; j++)
        cout << i * j << "\\t";
    cout << endl;
}`,
exp:"اللوب الخارجي بيختار الرقم، والداخلي بيضربه في 1 لـ 5. كده الجدول كله بيتبني سطر سطر. أحسنت يا بطل! 🏆"}
]},
{icon:"📝",name:"مراجعة الأساسيات واللوبس",desc:"أسئلة مخلوطة من Structured Programming كلها لحد الـ Loops: أولويات، تتبّع، أرقام، وأنماط.",qs:[
{type:"guess",title:"هيتطبع إيه؟ (أولوية العمليات)",hint:"الضرب بيتنفذ قبل الجمع.",code:`cout << 2 + 3 * 4;`,options:["20","14","24","9"],answer:1,
exp:"الضرب أقوى من الجمع، فبنحسب 3×4=12 الأول، وبعدين 2+12=14. الأقواس بس هي اللي تغيّر الترتيب."},
{type:"guess",title:"هيتطبع إيه؟ (x++ و ++x)",hint:"واحدة بتطبع قبل الزيادة، والتانية بتزوّد قبل الطباعة.",code:`int x = 5;
cout << x++ << " ";
cout << ++x;`,options:["5 7","6 7","5 6","6 6"],answer:0,
exp:"x++ بتطبع 5 الأول وبعدين x تبقى 6. وبعدها ++x بتزوّد الأول فتبقى 7 وتتطبع 7."},
{type:"fill",title:"أكمل الفراغ: متغير يخزن تقدير حرفي",hint:"حرف واحد بين علامتين مفردتين.",code:`____ grade = 'A';`,options:["string","char","int","bool"],answer:1,
exp:"char بيخزن حرف واحد زي 'A'. أما string فبتخزن نص كامل بين علامتين مزدوجتين."},
{type:"guess",title:"هيتطبع إيه؟",hint:"وجود رقم عشري واحد بيغيّر نوع القسمة.",code:`cout << 5 / 2.0;`,options:["2","2.5","3","2.0"],answer:1,
exp:"لأن 2.0 رقم عشري، القسمة بقت عشرية فالناتج 2.5. لو الاتنين int كان الناتج 2."},
{type:"guess",title:"هيتطبع إيه؟ (شروط متداخلة)",hint:"امشِ على الشرط الخارجي الأول.",code:`int x = 8;
if (x > 5) {
    if (x % 2 == 0)
        cout << "A";
    else
        cout << "B";
} else
    cout << "C";`,options:["A","B","C","AB"],answer:0,
exp:"x أكبر من 5 فدخلنا الشرط الخارجي، وهي زوجية فالشرط الداخلي صح ويتطبع A."},
{type:"fill",title:"أكمل الفراغ: اطبع الفردي بس وعدّي الزوجي",hint:"كلمة بتعدّي باقي الدورة الحالية بس.",code:`for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) ____;
    cout << i << " ";
}`,options:["break","continue","return 0","i++"],answer:1,
exp:"continue بتعدّي باقي الدورة الحالية وتروح للي بعدها. أما break فبتوقف اللوب كله."},
{type:"trace",title:"تتبّع: مجموع أرقام العدد 123 هيطلع كام؟",hint:"%10 بتجيب آخر رقم، و /10 بتشيله.",code:`int n = 123, sum = 0;
while (n > 0) {
    sum += n % 10;
    n /= 10;
}
cout << sum;`,options:["123","6","321","3"],answer:1,
exp:"بناخد الأرقام من اليمين: 3 ثم 2 ثم 1، ومجموعهم 6. كل دورة n بتقصر رقم."},
{type:"code",title:"اكتب كود يعدّ أرقام عدد صحيح",text:"اقرأ n، وبـ while عدّ أرقامه (مثال: 507 فيه 3 أرقام)، واطبع العدد.",hint:"كل مرة اقسم على 10 وزوّد العدّاد.",checks:[["while"],["count","c","cnt","counter","vowels"],["/10","/=10"],["cout"]],
model:`int n, count = 0;
cin >> n;
if (n == 0) count = 1;
while (n > 0) {
    count++;
    n /= 10;
}
cout << count;`,
exp:"كل قسمة على 10 بتشيل رقم، فعدد مرات القسمة هو عدد الأرقام. الصفر حالة خاصة: رقم واحد."},
{type:"code",title:"اكتب كود يجيب أكبر رقم من 10 أرقام",text:"بـ for اقرأ 10 أرقام، واحتفظ بالأكبر في max، واطبعه في الآخر.",hint:"قارن كل رقم جديد بالـ max الحالي.",checks:[["for"],["cin"],["max","mx","maximum"],["if"],["cout"]],
model:`int n, max;
cin >> max;
for (int i = 2; i <= 10; i++) {
    cin >> n;
    if (n > max)
        max = n;
}
cout << max;`,
exp:"بنبدأ بأول رقم كأكبر قيمة مؤقتًا، وكل رقم أكبر منه بياخد مكانه."},
{type:"guess",title:"هيتطبع إيه؟ (break جوه for)",hint:"اللوب بيقف أول ما i توصل 4.",code:`for (int i = 1; i <= 10; i++) {
    if (i == 4) break;
    cout << i << " ";
}`,options:["1 2 3","1 2 3 4","4 5 6","1 2 3 5 6"],answer:0,
exp:"عند i=4 بيتنفذ break قبل الطباعة، فاللي اتطبع 1 2 3 بس واللوب وقف."},
{type:"fill",title:"أكمل الفراغ: مثلث كل سطر بيكرر رقم السطر",hint:"الشكل: 1 ثم 22 ثم 333.",code:`for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= i; j++)
        cout << ____;
    cout << endl;
}`,options:["j","i","*","i + j"],answer:1,
exp:"بنطبع i نفسه كل مرة، فالسطر التالت مثلًا بيطبع 333. لو طبعنا j كان الشكل 123."},
{type:"code",title:"اكتب كود: مضاعفات 3 لحد n وعدّها",text:"اقرأ n، واطبع مضاعفات 3 من 3 لحد n، وفي الآخر اطبع عددها.",hint:"امشِ بخطوة 3 أو افحص %3.",checks:[["for","while"],["count","c","cnt","counter","vowels"],["i+=3","%3","% 3"],["cout"]],loopPrint:true,
model:`int n, count = 0;
cin >> n;
for (int i = 3; i <= n; i += 3) {
    cout << i << " ";
    count++;
}
cout << endl << count;`,
exp:"بنبدأ من أول مضاعفة ونمشي بخطوة 3، وكل طبعة بنزوّد العدّاد."},
{type:"code",title:"اكتب كود يعكس رقم (Reverse)",text:"اقرأ n واعكسه بـ while (مثال: 123 تبقى 321)، واطبع الناتج.",hint:"ابني الرقم الجديد: rev = rev*10 + آخر رقم.",checks:[["while"],["rev","r","reversed"],["%10","% 10"],["*10"],["cout"]],
model:`int n, rev = 0;
cin >> n;
while (n > 0) {
    rev = rev * 10 + n % 10;
    n /= 10;
}
cout << rev;`,
exp:"كل دورة بنزق الرقم المعكوس خانة شمال بالضرب في 10 ونحط الرقم الجديد في الآحاد."},
{type:"trace",title:"تتبّع: كام مرة هيتنفذ جسم اللوب؟",hint:"عدّ قيم i اللي الشرط عندها صح.",code:`int i = 2, count = 0;
while (i <= 20) {
    count++;
    i *= 2;
}
cout << count;`,options:["3","4","5","10"],answer:1,
exp:"i بتاخد 2 ثم 4 ثم 8 ثم 16، وبعدها 32 فالشرط يبقى غلط. يعني الجسم اتنفذ 4 مرات."},
{type:"code",title:"اكتب كود: متوسط أرقام موجبة لحد إدخال 0",text:"اقرأ أرقام واجمع الموجب منها وعدّه لحد ما يدخل 0، وبعدين اطبع المتوسط كرقم عشري.",hint:"محتاج sum و count، والقسمة على count كـ double.",checks:[["while","do"],["sum","total","acc","ans"],["count","c","cnt","counter","vowels"],["cout"]],
model:`int n, sum = 0, count = 0;
cin >> n;
while (n != 0) {
    if (n > 0) {
        sum += n;
        count++;
    }
    cin >> n;
}
if (count > 0)
    cout << (double)sum / count;`,
exp:"المتوسط = المجموع على العدد. بنحوّل sum لـ double عشان الكسر ميضيعش، وبنتأكد إن فيه أرقام أصلًا."},
{type:"code",title:"تحدي الامتحان: مجموع الزوجي وعدد الفردي من 1 لـ n",text:"اقرأ n، وبـ for احسب مجموع الأرقام الزوجية وعدد الأرقام الفردية، واطبعهم.",hint:"شرط واحد بـ %2 بيفرّق بين الاتنين.",checks:[["for"],["%2","% 2"],["sum","total","acc","ans"],["count","c","cnt","counter","vowels"],["cout"]],
model:`int n, sum = 0, count = 0;
cin >> n;
for (int i = 1; i <= n; i++) {
    if (i % 2 == 0)
        sum += i;
    else
        count++;
}
cout << sum << " " << count;`,
exp:"كل رقم يا إما زوجي فيتضاف للمجموع، يا فردي فيزوّد العدّاد. ده سؤال امتحان كلاسيكي بيجمع for مع if. بالتوفيق يا بطل! 📝"}
]},
{icon:"🧩",name:"الدوال Functions",desc:"قسّم الشغل: تعريف الدالة، المدخلات، وreturn.",qs:[
{type:"guess",title:"هيتطبع إيه؟",code:`int square(int x) { return x * x; }
int main() { cout << square(5); }`,options:["5","10","25","خطأ"],answer:2,exp:"square(5) بتحسب 5*5 وترجع 25."},
{type:"fill",title:"أكمل: دالة مش بترجع قيمة",code:`____ greet() { cout << "Hi"; }`,options:["int","void","return","char"],answer:1,exp:"void يعني الدالة بتشتغل ومش بترجع قيمة."},
{type:"guess",title:"هيتطبع إيه؟ (تمرير بالقيمة)",code:`void inc(int x) { x++; }
int main() { int a = 5; inc(a); cout << a; }`,options:["6","5","0","خطأ"],answer:1,exp:"الدالة خدت نسخة من a، فالأصل فضل 5. عشان تعدّل الأصل عدّي بالمرجع &."},
{type:"fill",title:"أكمل: تعديل الأصل بالمرجع",code:`void inc(int____ x) { x++; }`,options:["*","&","#","+"],answer:1,exp:"int& x يعني x اسم تاني للمتغير الأصلي."},
{type:"trace",title:"تتبع: ناتج add(2,3) + add(1,1)؟",code:`int add(int a, int b) { return a + b; }
int main() { cout << add(2, 3) + add(1, 1); }`,options:["5","7","6","8"],answer:1,exp:"الأولى 5 والتانية 2، المجموع 7."},
{type:"guess",title:"إيه اللي يحصل عند return؟",code:`int f() { return 3; cout << "Hi"; }`,options:["يطبع Hi ويرجع 3","يرجع 3 وميطبعش","خطأ ترجمة","يرجع 0"],answer:1,exp:"return بتوقف الدالة فورًا، اللي بعدها مش بيتنفذ."},
{type:"code",title:"اكتب دالة max2 ترجع الأكبر من رقمين",text:"عرّف int max2(int a, int b) ترجع الأكبر، وناديها في main واطبع النتيجة.",checks:[["max2"],["return"],["if","?"],["cout"]],model:`#include <iostream>
using namespace std;
int max2(int a, int b) {
    if (a > b) return a;
    return b;
}
int main() {
    cout << max2(7, 4);
    return 0;
}`,exp:"الدالة بتقارن وترجع الأكبر، وmain بتطبع اللي رجع."},
{type:"code",title:"اكتب دالة isEven تقول الرقم زوجي ولا لأ",text:"عرّف bool isEven(int n) ترجع true لو زوجي، وجرّبها على رقم واطبع النتيجة.",checks:[["iseven"],["bool"],["%2","% 2"],["return"],["cout"]],model:`#include <iostream>
using namespace std;
bool isEven(int n) {
    return n % 2 == 0;
}
int main() {
    cout << isEven(10);
    return 0;
}`,exp:"باقي القسمة على 2 لو صفر يبقى زوجي، والتعبير نفسه بيرجع true أو false."}
]},
{icon:"📦",name:"المصفوفات Arrays",desc:"قيم كتير في مكان واحد، والترقيم من صفر.",qs:[
{type:"guess",title:"هيتطبع إيه؟",code:`int a[3] = {10, 20, 30};
cout << a[1];`,options:["10","20","30","1"],answer:1,exp:"الترقيم من صفر: a[0]=10 و a[1]=20."},
{type:"fill",title:"أكمل: آخر خانة في مصفوفة 5 عناصر",code:`int a[5];
cout << a[____];`,options:["5","4","0","6"],answer:1,exp:"5 عناصر ترقيمهم من 0 لـ 4."},
{type:"trace",title:"تتبع: مجموع العناصر؟",code:`int a[3] = {1, 2, 3};
int sum = 0;
for (int i = 0; i < 3; i++) sum += a[i];
cout << sum;`,options:["3","5","6","0"],answer:2,exp:"1+2+3 = 6."},
{type:"guess",title:"هيتطبع إيه؟",code:`int a[2][3] = {{1,2,3},{4,5,6}};
cout << a[1][2];`,options:["3","5","6","4"],answer:2,exp:"الصف التاني (1) والعمود التالت (2) = 6."},
{type:"fill",title:"أكمل: امشِ على كل عناصر مصفوفة 10",code:`for (int i = 0; i ____ 10; i++)`,options:["<=", "<", ">", "=="],answer:1,exp:"i < 10 يعني من 0 لـ 9، عشر خانات بالظبط."},
{type:"guess",title:"إيه الخطر هنا؟",code:`int a[3] = {1,2,3};
cout << a[3];`,options:["يطبع 3","خروج برّه حدود المصفوفة","يطبع 0 دايمًا","خطأ ترجمة أكيد"],answer:1,exp:"a[3] برّه المصفوفة، سلوك غير مضمون وممكن يبوّظ البرنامج."},
{type:"code",title:"اكتب كود: مجموع 5 أرقام في مصفوفة",text:"عرّف int a[5] بقيم، واجمع عناصرها بـ for في sum واطبعه.",checks:[["a[5]"],["for"],["sum","total","acc","ans"],["cout"],["re:(?:\\b(?:sum|total|acc|ans)\\s*(?:\\+=|=\\s*(?:sum|total|acc|ans)\\s*\\+)\\s*(?:a\\s*\\[\\s*[a-z_]\\w*\\s*\\]|\\*\\s*\\(\\s*a\\s*\\+\\s*[a-z_]\\w*\\s*\\))|\\bfor\\s*\\(\\s*(?:const\\s+)?(?:int|double|float|auto)\\s*&?\\s*([a-z_]\\w*)\\s*:\\s*a\\s*\\)[\\s\\S]*?\\b(?:sum|total|acc|ans)\\s*(?:\\+=|=\\s*(?:sum|total|acc|ans)\\s*\\+)\\s*\\1\\b)"]],model:`#include <iostream>
using namespace std;
int main() {
    int a[5] = {1, 2, 3, 4, 5};
    int sum = 0;
    for (int i = 0; i < 5; i++)
        sum += a[i];
    cout << sum;
    return 0;
}`,exp:"اللوب بيمشي على الخانات من 0 لـ 4 ويجمع."},
{type:"code",title:"اكتب كود: أكبر عنصر في مصفوفة",text:"عرّف مصفوفة، وابدأ max بأول عنصر، وقارن الباقي واطبع الأكبر.",checks:[["for","while"],["max","mx","maximum"],["if"],["cout"]],model:`#include <iostream>
using namespace std;
int main() {
    int a[5] = {3, 9, 2, 7, 5};
    int max = a[0];
    for (int i = 1; i < 5; i++)
        if (a[i] > max) max = a[i];
    cout << max;
    return 0;
}`,exp:"بنبدأ بأول عنصر كأكبر مؤقت، وكل عنصر أكبر بياخد مكانه."}
]},
{icon:"🔤",name:"النصوص Strings",desc:"طول النص، الحروف، والجمع، وقراءة سطر كامل.",qs:[
{type:"guess",title:"هيتطبع إيه؟",code:`string s = "hello";
cout << s.length();`,options:["4","5","6","hello"],answer:1,exp:"hello خمس حروف."},
{type:"guess",title:"هيتطبع إيه؟",code:`string s = "Ali";
cout << s[0];`,options:["A","l","i","Ali"],answer:0,exp:"أول حرف ترقيمه صفر."},
{type:"fill",title:"أكمل: قراءة الاسم بالكامل بالمسافات",code:`string name;
____(cin, name);`,options:["cin","getline","cout","length"],answer:1,exp:"getline بتاخد السطر كله، cin >> بتقف عند أول مسافة."},
{type:"guess",title:"هيتطبع إيه؟",code:`string a = "Hi ";
string b = "Ali";
cout << a + b;`,options:["HiAli","Hi Ali","خطأ","Ali Hi"],answer:1,exp:"جمع النصوص بيلزقهم ورا بعض، والمسافة موجودة في الأول."},
{type:"trace",title:"تتبع: كام مرة الحرف a؟",code:`string s = "banana";
int count = 0;
for (int i = 0; i < s.length(); i++)
    if (s[i] == 'a') count++;
cout << count;`,options:["2","3","6","1"],answer:1,exp:"banana فيها a ثلاث مرات."},
{type:"fill",title:"أكمل: مقارنة نصين",code:`if (s1 ____ s2) cout << "same";`,options:["=","==","+","&"],answer:1,exp:"المقارنة بـ ==، و= دي إسناد."},
{type:"code",title:"اكتب كود: اعكس نص",text:"اقرأ string s، واطبع حروفها بالعكس بلوب من الآخر للأول.",checks:[["string"],["cin"],["for","while"],["cout"],["s[i]"]],loopPrint:true,model:`#include <iostream>
#include <string>
using namespace std;
int main() {
    string s;
    cin >> s;
    int n = s.length();
    for (int i = n - 1; i >= 0; i--)
        cout << s[i];
    return 0;
}`,exp:"بنبدأ من آخر حرف (الطول ناقص واحد) وننقص لحد صفر."},
{type:"code",title:"اكتب كود: عدّ حروف نص من غير مسافات",text:"اقرأ سطر بـ getline، وعدّ الحروف اللي مش مسافة في count واطبعه.",checks:[["getline"],["for","while"],["count","c","cnt","counter","vowels"],["cout"],["re:(?:[a-z_]\\w*\\s*\\[\\s*[a-z_]\\w*\\s*\\]\\s*(?:!=\\s*(?:' '|32\\b)|>\\s*32\\b|>=\\s*33\\b)|\\b32\\s*(?:!=|<)\\s*[a-z_]\\w*\\s*\\[|!\\s*isspace\\s*\\(\\s*[a-z_]\\w*\\s*\\[)"]],model:`#include <iostream>
#include <string>
using namespace std;
int main() {
    string s;
    getline(cin, s);
    int count = 0;
    for (int i = 0; i < s.length(); i++)
        if (s[i] != ' ') count++;
    cout << count;
    return 0;
}`,exp:"بنمشي على كل حرف، واللي مش مسافة يزوّد العدّاد."}
]},
{icon:"👉",name:"المؤشرات والمراجع",desc:"العنوان في الذاكرة، و* و&، وتعديل الأصل.",qs:[
{type:"fill",title:"أكمل: مؤشر على int",code:`int x = 5;
int____ p = &x;`,options:["&","*","#","%"],answer:1,exp:"int* p يعني p مؤشر بيخزن عنوان int."},
{type:"guess",title:"هيتطبع إيه؟",code:`int x = 5;
int* p = &x;
*p = 9;
cout << x;`,options:["5","9","عنوان x","خطأ"],answer:1,exp:"*p هي x نفسها، فتغييرها غيّر x لـ 9."},
{type:"guess",title:"&x معناها إيه؟",code:`int x = 5;
cout << &x;`,options:["قيمة x","عنوان x في الذاكرة","5","خطأ"],answer:1,exp:"& قبل المتغير بتجيب عنوانه."},
{type:"trace",title:"تتبع: قيمة a بعد النداء؟",code:`void inc(int& x) { x++; }
int main() { int a = 5; inc(a); cout << a; }`,options:["5","6","0","خطأ"],answer:1,exp:"المرجع بيعدّل الأصل، فبقت 6."},
{type:"fill",title:"أكمل: مرجع لمتغير",code:`int x = 5;
int____ r = x;`,options:["*","&","=","+"],answer:1,exp:"int& r اسم تاني لنفس المتغير x."},
{type:"guess",title:"هيتطبع إيه؟",code:`int a[3] = {10, 20, 30};
int* p = a;
cout << *(p + 1);`,options:["10","20","30","11"],answer:1,exp:"p+1 بيشاور على العنصر التاني، وقيمته 20."},
{type:"code",title:"اكتب دالة swap تبدّل رقمين بالمرجع",text:"عرّف void swap2(int& a, int& b) تبدّل قيمهم بمتغير مؤقت، وجرّبها واطبع.",checks:[["swap2"],["int&"],["temp","t","tmp"],["cout"]],model:`#include <iostream>
using namespace std;
void swap2(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}
int main() {
    int x = 3, y = 7;
    swap2(x, y);
    cout << x << " " << y;
    return 0;
}`,exp:"المرجع بيخلي التبديل يحصل على الأصل، والمتغير المؤقت بيحفظ قيمة قبل ما تضيع."},
{type:"code",title:"اكتب كود: غيّر قيمة بمؤشر",text:"عرّف int x و مؤشر p عليها، وغيّر قيمتها بـ *p واطبع x.",checks:[["int*"],["&x"],["*p ="],["cout"]],model:`#include <iostream>
using namespace std;
int main() {
    int x = 5;
    int* p = &x;
    *p = 12;
    cout << x;
    return 0;
}`,exp:"المؤشر خزن عنوان x، و*p وصلت لقيمتها وغيّرتها."}
]},
{icon:"🏗️",name:"Struct وClass والـ OOP",desc:"أنواع من صنعك، كونستركتور، ووراثة.",qs:[
{type:"guess",title:"هيتطبع إيه؟",code:`struct Student { string name; int age; };
Student s{"Ali", 20};
cout << s.age;`,options:["Ali","20","s","خطأ"],answer:1,exp:"بنوصل لعضو الـ struct بالنقطة: s.age."},
{type:"fill",title:"أكمل: إخفاء بيانات الكلاس",code:`class Account {
____:
    double balance;
public:
    double get() { return balance; }
};`,options:["public","private","void","static"],answer:1,exp:"private بيخبي البيانات، والوصول ليها بدوال public."},
{type:"guess",title:"الكونستركتور بيشتغل إمتى؟",code:`class Car {
public:
    Car() { cout << "new"; }
};
int main() { Car c; }`,options:["عند النداء بس","أول ما الكائن يتعمل","آخر البرنامج","أبدًا"],answer:1,exp:"الكونستركتور بيشتغل تلقائيًا عند إنشاء الكائن."},
{type:"fill",title:"أكمل: وراثة",code:`class Dog : ____ Animal { };`,options:["private","public","void","new"],answer:1,exp:"class Dog : public Animal يعني Dog بيرث من Animal."},
{type:"trace",title:"تتبع: هيتطبع إيه؟",code:`class Counter {
public:
    int n = 0;
    void inc() { n++; }
};
int main() { Counter c; c.inc(); c.inc(); cout << c.n; }`,options:["0","1","2","خطأ"],answer:2,exp:"inc اتنادت مرتين، فـ n بقت 2."},
{type:"guess",title:"الفرق الأساسي struct وclass؟",code:`struct A { int x; };
class B { int x; };`,options:["مفيش فرق خالص","struct أعضاؤها public افتراضيًا وclass private","class أسرع","struct مفيهاش دوال"],answer:1,exp:"الفرق الافتراضي: struct public وclass private."},
{type:"code",title:"اكتب struct لطالب واطبع بياناته",text:"عرّف struct Student فيه name و grade، واعمل كائن واطبع اسمه ودرجته.",checks:[["struct"],["student"],["cout"]],model:`#include <iostream>
#include <string>
using namespace std;
struct Student {
    string name;
    int grade;
};
int main() {
    Student s{"Ali", 90};
    cout << s.name << " " << s.grade;
    return 0;
}`,exp:"الـ struct جمع الاسم والدرجة في نوع واحد."},
{type:"code",title:"اكتب class لمستطيل يحسب مساحته",text:"كلاس Rectangle فيه width و height ودالة area ترجع المساحة، وجرّبه واطبع.",checks:[["class"],["rectangle"],["area()"],["return"],["cout"],["rectarea"]],model:`#include <iostream>
using namespace std;
class Rectangle {
public:
    double width, height;
    double area() { return width * height; }
};
int main() {
    Rectangle r;
    r.width = 4; r.height = 5;
    cout << r.area();
    return 0;
}`,exp:"الكلاس جمع البيانات والدالة اللي بتشتغل عليها في مكان واحد."}
]},
{icon:"🌀",name:"Recursion والبحث والترتيب",desc:"دالة تنده نفسها، بحث، وBubble Sort.",qs:[
{type:"guess",title:"هيتطبع إيه؟",code:`int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}
int main() { cout << fact(4); }`,options:["12","24","4","16"],answer:1,exp:"4! = 4*3*2*1 = 24."},
{type:"fill",title:"أكمل: حالة الوقوف",code:`int sum(int n) {
    if (n == ____) return 0;
    return n + sum(n - 1);
}`,options:["1","0","n","-1"],answer:1,exp:"لما n توصل صفر نقف ونرجع صفر."},
{type:"guess",title:"من غير حالة وقوف يحصل إيه؟",code:`int f(int n) { return f(n - 1); }`,options:["يرجع صفر","نداءات لا نهائية والبرنامج يقع","خطأ ترجمة","يشتغل عادي"],answer:1,exp:"هيفضل ينده نفسه لحد ما الذاكرة تخلص."},
{type:"trace",title:"تتبع: fib(4) بكام؟ (fib: 0,1,1,2,3,5)",code:`int fib(int n) {
    if (n < 2) return n;
    return fib(n-1) + fib(n-2);
}`,options:["2","3","5","4"],answer:1,exp:"fib(4)=fib(3)+fib(2)=2+1=3."},
{type:"fill",title:"أكمل: بحث خطي، لقينا العنصر",code:`for (int i = 0; i < n; i++)
    if (a[i] == target) ____ i;`,options:["break","return","cout","continue"],answer:1,exp:"return i بترجع مكان العنصر وتوقف البحث."},
{type:"guess",title:"البحث الثنائي بيشتغل على إيه؟",code:`int a[] = {2, 5, 8, 12, 16};
int lo = 0, hi = 4;
int mid = (lo + hi) / 2; // a[mid] = 8`,options:["أي مصفوفة","مصفوفة مترتبة بس","نصوص بس","مصفوفة فاضية"],answer:1,exp:"لازم مترتبة عشان نعرف نروح يمين ولا شمال."},
{type:"code",title:"اكتب دالة recursion لمجموع 1..n",text:"عرّف int sumTo(int n) بحالة وقوف، وجرّبها على 5 واطبع (المفروض 15).",checks:[["sumto"],["return"],["if"],["cout"]],model:`#include <iostream>
using namespace std;
int sumTo(int n) {
    if (n == 0) return 0;
    return n + sumTo(n - 1);
}
int main() {
    cout << sumTo(5);
    return 0;
}`,exp:"كل نداء بيضيف n لمجموع اللي قبله، وحالة الوقوف عند صفر."},
{type:"code",title:"اكتب Bubble Sort بسيط",text:"رتّب مصفوفة صغيرة بلوبين ومقارنة الجيران والتبديل، واطبعها مترتبة.",checks:[["for","while"],["for","while"],["if"],["temp","t","tmp"],["cout"]],loopPrint:true,model:`#include <iostream>
using namespace std;
int main() {
    int a[5] = {5, 2, 4, 1, 3};
    for (int i = 0; i < 5; i++)
        for (int j = 0; j < 4 - i; j++)
            if (a[j] > a[j + 1]) {
                int temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;
            }
    for (int i = 0; i < 5; i++)
        cout << a[i] << " ";
    return 0;
}`,exp:"كل مرة أكبر عنصر بيطفو لآخر المصفوفة زي الفقاعة."}
]},
{icon:"🧰",name:"STL والمشروع الأخير",desc:"vector وmap وsort، وتجميع كل اللي اتعلمته.",qs:[
{type:"guess",title:"هيتطبع إيه؟",code:`vector<int> v = {3, 1, 2};
sort(v.begin(), v.end());
cout << v[0];`,options:["3","1","2","0"],answer:1,exp:"بعد الترتيب أول عنصر هو الأصغر: 1."},
{type:"fill",title:"أكمل: زوّد عنصر في vector",code:`vector<int> v;
v.____(10);`,options:["push_back","add","insert_end","append"],answer:0,exp:"push_back بتزود عنصر في الآخر."},
{type:"guess",title:"هيتطبع إيه؟",code:`map<string,int> m;
m["Ali"] = 90;
cout << m["Ali"];`,options:["Ali","90","0","خطأ"],answer:1,exp:"الـ map بيربط المفتاح Ali بالقيمة 90."},
{type:"trace",title:"تتبع: حجم الـ vector؟",code:`vector<int> v;
v.push_back(1); v.push_back(2); v.pop_back();
cout << v.size();`,options:["2","1","0","3"],answer:1,exp:"زودنا اتنين وشيلنا واحد، فاضل واحد."},
{type:"fill",title:"أكمل: لوب مختصرة على vector",code:`for (int x ____ v) cout << x;`,options:[":","in","=",";"],answer:0,exp:"for (int x : v) بيمشي على كل عنصر."},
{type:"guess",title:"sort محتاجة أنهي مكتبة؟",code:`sort(v.begin(), v.end());`,options:["<string>","<algorithm>","<map>","<cmath>"],answer:1,exp:"sort موجودة في <algorithm>."},
{type:"code",title:"اكتب كود: درجات طلاب بـ vector",text:"حط درجات في vector، واحسب مجموعها بلوب مختصرة واطبعه.",checks:[["vector"],["for","while"],["sum","total","acc","ans"],["cout"],["re:(?:\\bfor\\s*\\(\\s*(?:const\\s+)?(?:int|double|float|auto)\\s*&?\\s*([a-z_]\\w*)\\s*:[^)]*\\)[\\s\\S]*?\\b(?:sum|total|acc|ans)\\s*(?:\\+=|=\\s*(?:sum|total|acc|ans)\\s*\\+)\\s*\\1\\b|\\b(?:sum|total|acc|ans)\\s*(?:\\+=|=\\s*(?:sum|total|acc|ans)\\s*\\+)\\s*(?:[a-z_]\\w*\\s*\\[\\s*[a-z_]\\w*\\s*\\]|g\\b))"]],model:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    vector<int> grades = {80, 90, 70};
    int sum = 0;
    for (int g : grades)
        sum += g;
    cout << sum;
    return 0;
}`,exp:"اللوب المختصرة مشيت على كل درجة وجمعتها."},
{type:"code",title:"المشروع الأخير: دفتر درجات بـ map",text:"استخدم map من اسم لدرجة، حط طالبين، واطبع درجة واحد منهم.",checks:[["map"],["cout"]],mapAssign:2,model:`#include <iostream>
#include <map>
#include <string>
using namespace std;
int main() {
    map<string, int> grades;
    grades["Ali"] = 90;
    grades["Mona"] = 95;
    cout << grades["Ali"];
    return 0;
}`,exp:"كده جمعت النصوص والـ map في برنامج صغير شغال. برافو، خلصت C++ كلها! 🏆"}
]}

];
const REVIEW_A={icon:"🔁",name:"مراجعة مجمعة: الأساسيات والشروط وwhile",desc:"أسئلة مخلوطة من أول ٣ دروس + كتابة كود.",qs:[
{type:"guess",title:"هيتطبع إيه؟",code:`int x = 10;
if (x > 5) cout << "big";
else cout << "small";`,options:["small","big","10","حاجة تانية"],answer:1,exp:"الشرط صح فبيطبع big."},
{type:"trace",title:"تتبع: قيمة sum؟",code:`int i = 1, sum = 0;
while (i <= 4) { sum += i; i++; }
cout << sum;`,options:["4","10","6","0"],answer:1,exp:"1+2+3+4=10."},
{type:"fill",title:"أكمل: زوجي ولا فردي",code:`if (n % 2 ____ 0) cout << "even";`,options:["=","==","!=","<"],answer:1,exp:"المقارنة بـ ==."},
{type:"guess",title:"هيتطبع إيه؟",code:`cout << 7 / 2 << " " << 7 % 2;`,options:["3.5 1","3 1","3 0","4 1"],answer:1,exp:"قسمة int بتقص الكسر: 3، والباقي 1."},
{type:"code",title:"اكتب كود: عدّ من 1 لـ n بـ while",text:"اقرأ n واطبع الأرقام من 1 لـ n بـ while.",checks:[["while"],["cin"],["cout"],["re:(?:\\b(?:i|j|k)\\s*(?:\\+\\+|\\+=\\s*1\\b|=\\s*(?:i|j|k)\\s*\\+\\s*1\\b)|\\+\\+\\s*(?:i|j|k)\\b)"],["cout << i","cout<<i","cout << j","cout<<j","cout << k","cout<<k"]],loopPrint:true,model:`#include <iostream>
using namespace std;
int main() {
    int n, i = 1;
    cin >> n;
    while (i <= n) {
        cout << i << " ";
        i++;
    }
    return 0;
}`,exp:"بداية وشرط وخطوة: التلاتة بتوع while."},
{type:"code",title:"اكتب كود: أكبر رقم من رقمين بـ if",text:"اقرأ a و b واطبع الأكبر.",checks:[["cin"],["if"],["cout"],["a>b","b>a","a>=b","b<=a"]],model:`#include <iostream>
using namespace std;
int main() {
    int a, b;
    cin >> a >> b;
    if (a > b) cout << a;
    else cout << b;
    return 0;
}`,exp:"شرط واحد بيقرر مين الأكبر."}
]};
const REVIEW_B={icon:"🔁",name:"مراجعة مجمعة: do-while وfor والأنماط",desc:"أسئلة مخلوطة من دروس اللوبس + كتابة كود.",qs:[
{type:"guess",title:"كام مرة هيتطبع Hi؟",code:`int i = 10;
do { cout << "Hi"; i++; } while (i < 5);`,options:["0","1","5","لا نهائي"],answer:1,exp:"do-while بتنفذ مرة على الأقل."},
{type:"trace",title:"تتبع: مجموع الحلقة؟",code:`int sum = 0;
for (int i = 1; i <= 5; i++) sum += i;
cout << sum;`,options:["5","15","10","25"],answer:1,exp:"1+2+3+4+5=15."},
{type:"fill",title:"أكمل: عدّ تنازلي",code:`for (int i = 5; i >= 1; ____)`,options:["i++","i--","i+=2","i=0"],answer:1,exp:"i-- بتنقص واحد كل مرة."},
{type:"guess",title:"كام نجمة في الشكل؟",code:`for (int i = 1; i <= 3; i++)
    for (int j = 1; j <= i; j++)
        cout << "*";`,options:["3","6","9","5"],answer:1,exp:"1+2+3=6 نجوم."},
{type:"code",title:"اكتب كود: جدول ضرب 3 بـ for",text:"اطبع مضاعفات 3 من 3 لـ 30.",checks:[["for"],["cout"],["3*i","i*3","3 * i"]],loopPrint:true,model:`#include <iostream>
using namespace std;
int main() {
    for (int i = 1; i <= 10; i++)
        cout << 3 * i << " ";
    return 0;
}`,exp:"اللوب بيعد والطباعة جواه بتتكرر."},
{type:"code",title:"اكتب كود: مثلث نجوم 4 سطور",text:"بلوبين متداخلين ارسم مثلث نجوم.",checks:[["for","while"],["for","while"],["cout"],["endl","\\n"]],loopPrint:true,model:`#include <iostream>
using namespace std;
int main() {
    for (int i = 1; i <= 4; i++) {
        for (int j = 1; j <= i; j++)
            cout << "*";
        cout << endl;
    }
    return 0;
}`,exp:"الخارجي للسطور والداخلي للنجوم."}
]};
const REVIEW_C={icon:"🔁",name:"مراجعة مجمعة: الدوال والمصفوفات والنصوص",desc:"أسئلة مخلوطة من ٣ دروس + كتابة كود.",qs:[
{type:"guess",title:"هيتطبع إيه؟",code:`int dbl(int x) { return x * 2; }
int main() { cout << dbl(dbl(3)); }`,options:["6","12","9","3"],answer:1,exp:"dbl(3)=6 وبعدين dbl(6)=12."},
{type:"trace",title:"تتبع: أكبر عنصر؟",code:`int a[4] = {4, 8, 2, 6};
int max = a[0];
for (int i = 1; i < 4; i++) if (a[i] > max) max = a[i];
cout << max;`,options:["4","8","6","2"],answer:1,exp:"الأكبر 8."},
{type:"guess",title:"هيتطبع إيه؟",code:`string s = "code";
cout << s[3] << s.length();`,options:["e4","d4","e3","c4"],answer:0,exp:"s[3] هي e والطول 4."},
{type:"fill",title:"أكمل: دالة ترجع double",code:`____ avg(int a, int b) { return (a + b) / 2.0; }`,options:["void","double","int","char"],answer:1,exp:"نوع الرجوع double عشان المتوسط ممكن يكون عشري."},
{type:"code",title:"اكتب دالة تجمع مصفوفة",text:"دالة sumArray تاخد مصفوفة وحجمها وترجع المجموع، وجرّبها واطبع.",checks:[["sumarray"],["for","while"],["return"],["cout"],["re:([a-z_]\\w*)\\s*(?:\\+=|=\\s*\\1\\s*\\+)\\s*a\\s*\\[\\s*[a-z_]\\w*\\s*\\]"]],model:`#include <iostream>
using namespace std;
int sumArray(int a[], int n) {
    int sum = 0;
    for (int i = 0; i < n; i++)
        sum += a[i];
    return sum;
}
int main() {
    int a[3] = {1, 2, 3};
    cout << sumArray(a, 3);
    return 0;
}`,exp:"المصفوفة بتتعدى للدالة مع حجمها."},
{type:"code",title:"اكتب كود: عدّ حروف العلة في نص",text:"اقرأ نص وعدّ aeiou فيه واطبع العدد.",checks:[["string"],["cin"],["for","while"],["count","c","cnt","counter","vowels"],["cout"],["re:\\b(count|c|cnt|counter|vowels)\\s*(?:\\+\\+|\\+=\\s*1\\b|=\\s*\\1\\s*\\+\\s*1\\b)|\\+\\+\\s*(?:count|c|cnt|counter|vowels)\\b"]],model:`#include <iostream>
#include <string>
using namespace std;
int main() {
    string s;
    cin >> s;
    int count = 0;
    for (int i = 0; i < s.length(); i++)
        if (s[i]=='a'||s[i]=='e'||s[i]=='i'||s[i]=='o'||s[i]=='u') count++;
    cout << count;
    return 0;
}`,exp:"بنفحص كل حرف ضد حروف العلة."}
]};
const REVIEW_D={icon:"🔁",name:"مراجعة مجمعة: المؤشرات والكلاسات وRecursion",desc:"أسئلة مخلوطة من ٣ دروس + كتابة كود.",qs:[
{type:"guess",title:"هيتطبع إيه؟",code:`int x = 4;
int& r = x;
r = 10;
cout << x;`,options:["4","10","14","خطأ"],answer:1,exp:"المرجع اسم تاني لـ x."},
{type:"trace",title:"تتبع: sumTo(4)؟",code:`int sumTo(int n) {
    if (n == 0) return 0;
    return n + sumTo(n - 1);
}`,options:["4","10","6","24"],answer:1,exp:"4+3+2+1=10."},
{type:"fill",title:"أكمل: كونستركتور",code:`class Point {
public:
    int x, y;
    ____(int a, int b) { x = a; y = b; }
};`,options:["void","Point","init","new"],answer:1,exp:"الكونستركتور بنفس اسم الكلاس."},
{type:"guess",title:"هيتطبع إيه؟",code:`int a[3] = {5, 6, 7};
int* p = a;
cout << *p + *(p + 2);`,options:["11","12","13","5"],answer:1,exp:"5+7=12."},
{type:"code",title:"اكتب class لطالب بدرجة",text:"كلاس Student فيه name و grade ودالة print تطبعهم، وجرّبه.",checks:[["class"],["student"],["print"],["cout"]],model:`#include <iostream>
#include <string>
using namespace std;
class Student {
public:
    string name;
    int grade;
    void print() { cout << name << " " << grade; }
};
int main() {
    Student s;
    s.name = "Ali"; s.grade = 90;
    s.print();
    return 0;
}`,exp:"البيانات والدالة في كلاس واحد."},
{type:"code",title:"اكتب recursion لقوة عدد",text:"دالة power(base, exp) بـ recursion وجرّبها واطبع.",checks:[["power("],["return"],["if"],["cout"]],model:`#include <iostream>
using namespace std;
int power(int base, int exp) {
    if (exp == 0) return 1;
    return base * power(base, exp - 1);
}
int main() {
    cout << power(2, 5);
    return 0;
}`,exp:"كل نداء بيضرب الأساس مرة وينقص الأس."}
]};
LEVELS.splice(3,0,REVIEW_A);
LEVELS.splice(7,0,REVIEW_B);
LEVELS.splice(12,0,REVIEW_C);
LEVELS.splice(16,0,REVIEW_D);
const AR_NUM=["١","٢","٣","٤","٥","٦","٧","٨","٩","١٠","١١","١٢","١٣","١٤","١٥","١٦","١٧","١٨","١٩","٢٠"];
LEVELS.forEach((lv,i)=>{lv.name=lv.name.replace(/^المستوى [^:]+:\s*/,"").replace(/^مراجعة مجمعة:\s*/,"مراجعة ");lv.name="المستوى "+AR_NUM[i]+": "+lv.name;});

/* ============ STATE ============ */
const KEY="ya_cpp_v2";
let save={unlocked:1,best:{},stars:{}};
try{const parsed=JSON.parse(localStorage.getItem(KEY)||"null");
  if(parsed&&typeof parsed==="object"&&!Array.isArray(parsed))
    save={unlocked:Math.max(1,parseInt(parsed.unlocked)||1),
      best:(parsed.best&&typeof parsed.best==="object"&&!Array.isArray(parsed.best))?parsed.best:{},
      stars:(parsed.stars&&typeof parsed.stars==="object"&&!Array.isArray(parsed.stars))?parsed.stars:{}};
}catch(e){save={unlocked:1,best:{},stars:{}};}

let cur=null; // {level,idx,score,hearts,streak,answered,timerId,timeLeft,selected,codeChecked}
const $=id=>document.getElementById(id);
const TYPE_LABEL={guess:"🔮 خمّن الناتج",fill:"🧩 أكمل الفراغ",trace:"👣 تتبّع اللوب",code:"⌨️ اكتب كود"};
function persist(){localStorage.setItem(KEY,JSON.stringify(save));}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/C\+\+/g,'<bdi dir="ltr">C++</bdi>');}
function qLabel(n){return n===1?"سؤال واحد":n===2?"سؤالان":n>=3&&n<=10?n+" أسئلة":n+" سؤالًا";}
function missingLabel(n){return n===1?"عنصر أساسي واحد":n===2?"عنصران أساسيان":n>=3&&n<=10?n+" عناصر أساسية":n+" عنصرًا أساسيًا";}
function missingName(group){
  const g=group.map(a=>String(a).toLowerCase().trim());
  const has=(...xs)=>xs.some(x=>g.includes(x));
  const joined=g.join(" ");
  if(has("cin"))return "قراءة cin";
  if(has("getline"))return "قراءة سطر بـ getline";
  if(has("cout"))return "طباعة cout";
  if(has("if","?"))return "شرط if";
  if(has("else"))return "فرع else";
  if(has("switch"))return "switch";
  if(has("case"))return "حالات case";
  if(has("break"))return "break";
  if(has("default"))return "حالة default";
  if(has("for","while","do"))return "لوب "+g.filter(a=>["for","while","do"].includes(a)).join(" أو ");
  if(has("sum","total","acc","ans"))return "متغير المجموع (sum أو total)";
  if(has("count","c","cnt","counter","vowels"))return "عدّاد (count أو c)";
  if(has("rev","r","reversed"))return "متغير الرقم المعكوس (rev أو r)";
  if(has("temp","t","tmp"))return "متغير مؤقت للتبديل (temp أو t)";
  if(has("fact","factorial"))return "متغير المضروب (fact أو factorial)";
  if(has("result","res","power","product"))return "متغير النتيجة (result أو res)";
  if(has("max","mx","maximum"))return "متغير الأكبر (max)";
  if(has("evensum","even"))return "متغير مجموع الزوجي";
  if(has("oddsum","odd"))return "متغير مجموع الفردي";
  if(has("avg","average"))return "حساب المتوسط";
  if(has("name","username"))return "متغير الاسم";
  if(has("length"))return "متغير length";
  if(has("width"))return "متغير width";
  if(has("area"))return "متغير المساحة area";
  if(has("choice"))return "متغير الاختيار choice";
  if(has("prime","isprime","flag"))return "متغير حالة الأولي (prime أو flag)";
  if(has("string","char"))return "متغير نص string";
  if(has("double"))return "متغير double";
  if(has("bool"))return "نوع bool";
  if(has("vector"))return "vector";
  if(has("map"))return "map";
  if(has("struct"))return "struct";
  if(has("class"))return "class";
  if(has("return"))return "return";
  if(has("endl"))return "سطر جديد endl أو \\n";
  if(joined.includes("sum|total")||joined.includes("a["))return "جمع عناصر المصفوفة في المجموع";
  if(joined.includes("count|c|"))return "زيادة العدّاد";
  if(joined.includes("while")&&joined.includes("choice"))return "شرط استمرار اللوب لحد الخروج";
  if(joined.includes("cout <<"))return "طباعة العدّاد جوه اللوب";
  if(has("rectarea")||(joined.includes("width")&&joined.includes("height")))return "ضرب العرض في الارتفاع لحساب المساحة";
  if(joined.includes("isspace"))return "فحص إن الحرف مش مسافة";
  if(joined.includes("\\1")&&joined.includes("a\\s*"))return "جمع عناصر المصفوفة في المجموع";
  if(joined.includes("(?:i|j|k)"))return "زيادة العدّاد خطوة كل دورة (i++)";
  if(joined.startsWith("re:"))return "خطوة مطلوبة في الحل";
  if(has("*"))return "علامة النجمة * في الطباعة أو الحساب";
  if(has("%"))return "عملية باقي القسمة %";
  if(has("n>0"))return "شرط إن الرقم أكبر من صفر";
  if(has("*="))return "ضرب تراكمي في النتيجة";
  if(has("i++"))return "زيادة العدّاد أو تقليل الرقم خطوة";
  if(has("i*i*i"))return "حساب مكعب الرقم";
  if(has("i+=2"))return "المشي خطوتين أو فحص الزوجي والفردي";
  if(has("i<=10"))return "شرط الوصول لحد 10";
  if(has("n*i"))return "ضرب الرقم في العدّاد";
  if(has("a>b"))return "مقارنة الرقمين لمعرفة الأكبر";
  if(has("%2","% 2"))return "فحص الزوجي والفردي بباقي القسمة على 2";
  if(has("i*j"))return "ضرب رقمي اللوبين";
  if(has("3*i"))return "ضرب 3 في العدّاد";
  if(has("/10","/=10"))return "القسمة على 10 لحذف آخر رقم";
  if(has("i+=3"))return "المشي بمضاعفات 3 أو فحص القسمة عليها";
  if(has("%10","% 10"))return "أخذ آخر رقم بباقي القسمة على 10";
  if(has("*10"))return "الضرب في 10 لبناء الرقم المعكوس";
  if(has("max2"))return "دالة max2";
  if(has("iseven"))return "دالة isEven";
  if(has("s[i]"))return "الوصول لحرف من النص";
  if(has("sumarray"))return "دالة sumArray";
  if(has("swap2"))return "دالة swap2";
  if(has("int&"))return "تمرير الرقم بالمرجع";
  if(has("int*"))return "تعريف مؤشر";
  if(has("&x"))return "أخذ عنوان المتغير";
  if(has("*p ="))return "تغيير القيمة من خلال المؤشر";
  if(has("student"))return "كلاس أو struct باسم Student";
  if(has("rectangle"))return "كلاس Rectangle";
  if(has("area()"))return "دالة area لحساب المساحة";
  if(joined.includes("width"))return "ضرب العرض في الارتفاع";
  if(has("sumto"))return "دالة sumTo";
  if(has("print"))return "دالة print للطباعة";
  if(has("power("))return "دالة power";
  return "خطوة مطلوبة في الحل";
}
function hl(code){
  const re=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])')|(#[a-z]+(?:\s*<[^>]*>)?)|\b(int|double|float|char|bool|string|void|if|else|while|do|for|switch|case|default|break|continue|return|using|namespace|true|false)\b|\b(\d+(?:\.\d+)?)\b/g;
  return code.replace(re,(m,com,str,pre,kw,num)=>{
    const cls=com?"com":str?"str":pre?"pre":kw?"kw":"num";
    return `<span class="${cls}">${esc(m)}</span>`;
  }).split(/(<span class="(?:com|str|pre|kw|num)">[\s\S]*?<\/span>)/g)
    .map(part=>part.startsWith('<span class="')?part:esc(part)).join("");
}
/* تلوين أمثلة قسم المراجعة الثابتة بنفس الطريقة */
document.querySelectorAll(".rcard pre.code").forEach(el=>{el.innerHTML=hl(el.textContent);});
function maxScore(lv){return lv.qs.reduce((s,q)=>s+(q.type==="code"?150:100),0);}

function renderHome(){
  $("home").classList.remove("hidden");$("game").classList.add("hidden");$("result").classList.add("hidden");
  const total=Object.values(save.best).reduce((a,b)=>a+b,0);
  $("totalScore").textContent=total;
  /* «مستويات خلصتها» = الناجحة بس (نجمة واحدة على الأقل)، مش المحاولات:
     save.best بيتسجل حتى لو المستوى فشل، وsave.stars ما بيزيدش غير عند النجاح. */
  $("doneLevels").textContent=LEVELS.reduce((n,_,i)=>n+((parseInt(save.stars[i])||0)>=1?1:0),0)+" / "+LEVELS.length;
  $("totalQuestions").textContent=LEVELS.reduce((a,l)=>a+l.qs.length,0);
  $("levels").innerHTML=LEVELS.map((lv,i)=>{
    const locked=i+1>save.unlocked, st=Math.max(0,Math.min(3,parseInt(save.stars[i])||0)), best=save.best[i];
    return `<button class="level" ${locked?"disabled":""} onclick="startLevel(${i})">
      <span class="num">${i+1}</span><span class="icon">${locked?"🔒":lv.icon}</span>
      <h3>${esc(lv.name)}</h3><p>${esc(lv.desc)}</p>
      <div class="meta"><span>${qLabel(lv.qs.length)} · ${maxScore(lv)} نقطة (+ بونص مؤقت لحد ${30*lv.qs.length})</span>
      <span class="stars">${"★".repeat(st)}${"☆".repeat(3-st)}</span></div>
      <div class="meta"><span>${locked?"خلّص اللي قبله عشان تفتحه":best!==undefined?"أفضل نتيجة: "+best+" نقطة"+(best>maxScore(lv)?" (شاملة بونص المؤقت)":"")+" · العب تاني":"جاهز؟ دوس وابدأ ▶"}</span></div>
    </button>`;}).join("");
}
function goHome(e){if(e)e.preventDefault();stopTimer();renderHome();window.scrollTo({top:0,behavior:"smooth"});}
function resetProgress(){if(confirm("متأكد؟ هيتمسح تقدمك ونجومك كلها.")){save={unlocked:1,best:{},stars:{}};persist();renderHome();}}
function quitLevel(){if(cur&&(cur.idx>0||cur.answeredCount>0||cur.score>0)&&!confirm("تخرج من المستوى؟ المحاولة الحالية هتضيع."))return;stopTimer();renderHome();}

function startLevel(i){
  cur={level:i,idx:0,score:0,hearts:3,streak:0,correct:0,answeredCount:0,wrong:[],answered:false,selected:-1,codeChecked:false,timerId:null,timeLeft:60,timerOn:$("timerToggle").checked};
  $("home").classList.add("hidden");$("result").classList.add("hidden");$("game").classList.remove("hidden");
  window.scrollTo({top:0});renderQ();
}
function hud(){
  const lv=LEVELS[cur.level];
  $("hudLevel").textContent=lv.icon+" "+lv.name.split(":")[0]+" · سؤال "+(cur.idx+1)+"/"+lv.qs.length;
  $("hudHearts").textContent="❤️".repeat(Math.max(cur.hearts,0))||"💔";
  $("hudScore").textContent="🏆 "+cur.score;
  $("hudStreak").classList.toggle("hidden",cur.streak<2);
  $("hudStreak").textContent="🔥 "+cur.streak+" ورا بعض";
  $("progBar").style.width=((cur.idx+(cur.answered?1:0))/lv.qs.length*100)+"%";
}
function stopTimer(){if(cur&&cur.timerId){clearInterval(cur.timerId);cur.timerId=null;}}
function startTimer(){
  stopTimer();
  const on=$("timerToggle").checked;
  $("hudTimer").classList.toggle("hidden",!on);
  $("timerWrap").classList.toggle("hidden",!on);
  if(!on)return;
  cur.timeLeft=60;$("hudTimer").textContent="⏱️ 60";$("timerBar").style.width="100%";
  cur.timerId=setInterval(()=>{
    cur.timeLeft--;$("hudTimer").textContent="⏱️ "+Math.max(cur.timeLeft,0);
    $("timerBar").style.width=Math.max(cur.timeLeft,0)/60*100+"%";
    if(cur.timeLeft<=0){stopTimer();timeUp();}
  },1000);
}
function timeUp(){
  if(cur.answered)return;
  const q=LEVELS[cur.level].qs[cur.idx];
  if(q.type==="code"){revealCode(false,true);}
  else{answerMCQ(-1,true);}
}

function renderQ(){
  const lv=LEVELS[cur.level],q=lv.qs[cur.idx];
  cur.answered=false;cur.selected=-1;cur.codeChecked=false;hud();
  let h=`<span class="qtype">${TYPE_LABEL[q.type]}</span><h2 class="qtitle">${esc(q.title)}</h2>`;
  if(q.text)h+=`<p class="qtext">${esc(q.text)}</p>`;
  if(q.code)h+=`<pre class="code">${hl(q.code)}</pre>`;
  if(q.type==="code"){
    h+=`<textarea class="codein" id="codeIn" placeholder="// اكتب الكود هنا..." spellcheck="false"></textarea>
    <div class="actions code-actions"><button class="btn" id="checkBtn" onclick="checkCode()">✔️ راجع الكود</button>
    <button class="btn ghost" id="revealBtn" onclick="revealCode(false)" disabled>👀 شوف الحل النموذجي<small>(اكتب ٣٠ حرف الأول)</small></button></div>
    <div id="codeArea"></div>`;
  }else{
    const ltr=q.options.some(o=>/[A-Za-z]/.test(o)&&(!/[\u0600-\u06FF]/.test(o)||o.includes("=")));
    cur.optionOrder=q.options.map((_,i)=>i);
    for(let i=cur.optionOrder.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[cur.optionOrder[i],cur.optionOrder[j]]=[cur.optionOrder[j],cur.optionOrder[i]];}
    h+=`<div class="options">`+cur.optionOrder.map((oi,i)=>
      `<button class="opt" ${ltr?'dir="ltr"':""} onclick="pick(${i})" id="opt${i}"><span class="optnum">${AR_NUM[i]}</span> ${esc(q.options[oi])}</button>`).join("")+"</div>";
    h+=`<div class="actions"><button class="btn" id="checkBtn" onclick="answerMCQ(cur.selected)" disabled>✔️ تأكيد الإجابة</button></div>`;
  }
  h+=`<div class="actions"><button class="btn ghost" id="hintBtn" onclick="showHint()">💡 تلميح</button></div><div id="hintBox"></div>`;
  h+=`<div class="feedback" id="fb"></div>
      <div class="actions hidden" id="nextRow"><button class="btn" id="nextBtn" onclick="nextQ()">${cur.idx+1<lv.qs.length?"السؤال اللي بعده ←":"شوف النتيجة 🏁"}</button></div>`;
  $("qcard").innerHTML=h;const ci=$("codeIn");if(ci)ci.addEventListener("input",()=>{const b=$("revealBtn");if(b)b.disabled=ci.value.trim().length<30;});startTimer();
}
function showHint(){
  const q=LEVELS[cur.level].qs[cur.idx];
  const generic={guess:"امشِ على الكود سطر سطر واكتب قيمة كل متغير على ورقة.",fill:"اسأل نفسك: إيه اللي يخلي الشرط أو اللوب يشتغل صح ويقف في الوقت الصح؟",trace:"اعمل جدول صغير لقيم المتغيرات بعد كل دورة.",code:"ابدأ بالمتغيرات، بعدين اللوب أو الشرط، وفي الآخر الطباعة."};
  $("hintBox").innerHTML=`<div class="hintbox">💡 ${esc(q.hint||generic[q.type]||"ركّز في أول سطرين من الكود.")}</div>`;
  const b=$("hintBtn");if(b){b.disabled=true;b.blur();}
}
function pick(i){
  if(cur.answered)return;cur.selected=i;
  document.querySelectorAll(".opt").forEach(el=>el.classList.remove("sel"));
  const el=$("opt"+i);if(el)el.classList.add("sel");
  $("checkBtn").disabled=false;
}
function showFeedback(ok,head,body){
  const fb=$("fb");fb.className="feedback show "+(ok?"ok":"bad");
  fb.innerHTML=`<b class="head">${head}</b><br>💡 <b>الفكرة بسيطة:</b> ${esc(body.replace(/الفكرة بسيطة\s*[:：]\s*/g,""))}`;
  $("nextRow").classList.remove("hidden");
}
function award(points,ok){
  cur.answeredCount=(cur.answeredCount||0)+1;
  if(ok){cur.correct++;cur.streak++;cur.score+=points;
    if($("timerToggle").checked&&cur.timeLeft>0)cur.score+=Math.min(cur.timeLeft,30);
    if(cur.streak%3===0&&cur.hearts<5)cur.hearts++;}
  else{cur.streak=0;cur.hearts--;
    const q=LEVELS[cur.level].qs[cur.idx];
    const qid=cur.level+":"+cur.idx;
    if(q&&!cur.wrong.some(w=>w.id===qid))cur.wrong.push({id:qid,title:q.title+" (سؤال "+AR_NUM[cur.idx]+")"});}
  hud();
}
function answerMCQ(sel,timeout){
  if(cur.answered)return;cur.answered=true;stopTimer();
  const q=LEVELS[cur.level].qs[cur.idx];
  const order=cur.optionOrder||q.options.map((_,i)=>i);
  const selOrig=sel>=0?order[sel]:-1, ok=selOrig===q.answer;
  document.querySelectorAll(".opt").forEach((el,i)=>{
    const idx=order[i];
    el.disabled=true;
    if(idx===q.answer)el.classList.add("correct");
    else if(idx===selOrig)el.classList.add("wrong");
  });
  const cb=$("checkBtn");if(cb)cb.disabled=true;
  award(100,ok);
  showFeedback(ok,timeout?"⏰ خلص الوقت!":ok?"✅ إجابة صح! +100":"❌ مش دي… ركّز في الشرح",q.exp);
}
function normalize(s){return s.toLowerCase().replace(/\s+/g,"");}
function stripCommentsAndStrings(src){
  let out="",i=0;
  while(i<src.length){
    const c=src[i],n=src[i+1]||"";
    if(c==="/"&&n==="/"){while(i<src.length&&src[i]!=="\n")i++;}
    else if(c==="/"&&n==="*"){i+=2;while(i<src.length&&!(src[i]==="*"&&src[i+1]==="/"))i++;i+=2;out+=" ";}
    else if(c==='"'||c==="'"){
      const q=c;let j=i+1,content="";
      while(j<src.length&&src[j]!==q){if(src[j]==="\\"){content+=src[j]+(src[j+1]||"");j+=2;}else{content+=src[j];j++;}}
      /* نحتفظ بس بالرموز القصيرة اللي الأسئلة بتحتاجها فعلًا زي "*" و"\\n"، ونرمي أي كلمات جوه نص */
      out+=content===" "?"' '":/^[\s*\\nt]+$/.test(content)&&content.length<=4?content:" ";
      i=j+1;
    }
    else{out+=c;i++;}
  }
  return out;
}
/* مساحة المستطيل: ضرب العرض في الارتفاع مباشرة، أو بعد تخزينهم
   في متغيرين وسيطين (double w = width; double h = height; return w * h;).
   بنتتبع آخر قيمة لكل متغير قبل الضرب، فـ w=width وبعدها w=height
   أو ضرب متغيرين مالهمش علاقة بالعرض والارتفاع ما بيتحسبش. */
function countRectArea(raw){
  const assigns=[];
  const are=/\b([a-z_]\w*)\s*(?:=(?!=)\s*([^;,}]*)|\(\s*(?:this\s*->\s*)?(width|height)\s*\)|\{\s*(?:this\s*->\s*)?(width|height)\s*\})/g;let m;
  while((m=are.exec(raw))){
    if(raw[m.index-1]===".")continue; /* r.width = 4 مش متغير وسيط */
    const rhs=m[2]!==undefined?m[2].trim().match(/^\(?\s*(?:this\s*->\s*)?(width|height)\s*\)?$/):null;
    assigns.push({name:m[1],value:m[3]||m[4]||(rhs?rhs[1]:null),index:m.index});
  }
  const resolve=(name,at)=>{
    if(name==="width"||name==="height")return name;
    let value=null;
    for(const a of assigns){if(a.index>=at)break;if(a.name===name)value=a.value;}
    return value;
  };
  const mre=/(?:this\s*->\s*)?\(?\s*\b([a-z_]\w*)\b\s*\)?\s*\*\s*(?:this\s*->\s*)?\(?\s*\b([a-z_]\w*)\b/g;
  let count=0;
  while((m=mre.exec(raw))){
    const a=resolve(m[1],m.index),b=resolve(m[2],m.index);
    if((a==="width"&&b==="height")||(a==="height"&&b==="width"))count++;
  }
  return count;
}
function countCheck(raw,norm,alt){
  const a=alt.toLowerCase().trim();
  if(a==="rectarea")return countRectArea(raw);
  /* بديل يبدأ بـ re: يعني regex على الكود (حروف صغيرة)، عشان نقبل أي اسم متغير
     في العملية المطلوبة من غير ما نقبل عملية غلط زي sum++ أو sum+=i */
  if(a.startsWith("re:")){const m=raw.match(new RegExp(a.slice(3),"g"));return m?m.length:0;}
  if(/^[a-z]+$/.test(a)){const m=raw.match(new RegExp("\\b"+a+"\\b","g"));return m?m.length:0;}
  const na=normalize(a);if(!na)return 0;
  return norm.split(na).length-1;
}
/* مصحح أقوى من مجرد وجود الكلمات: بيشيل الكود الميت، ويفحص البنية
   واستخدام المتغيرات واللوب والطباعة. هو مش مترجم C++ كامل،
   فالنجاح معناه إن البنية والمنطق الأساسي سليم، مش ضمان ١٠٠٪. */
function stripComments(src){
  let out="",i=0;
  while(i<src.length){
    const c=src[i],n=src[i+1]||"";
    if(c==="/"&&n==="/"){while(i<src.length&&src[i]!=="\n")i++;}
    else if(c==="/"&&n==="*"){i+=2;while(i<src.length&&!(src[i]==="*"&&src[i+1]==="/"))i++;i+=2;out+=" ";}
    else if(c==='"'||c==="'"){
      const q=c;out+=c;i++;
      while(i<src.length&&src[i]!==q){if(src[i]==="\\"){out+=src[i]+(src[i+1]||"");i+=2;}else{out+=src[i];i++;}}
      if(i<src.length){out+=src[i];i++;}
    }
    else{out+=c;i++;}
  }
  return out;
}
function findMatching(str,openIdx,open,close){
  let depth=0;
  for(let i=openIdx;i<str.length;i++){
    if(str[i]===open)depth++;
    else if(str[i]===close){depth--;if(depth===0)return i;}
  }
  return str.length-1;
}
function removeDeadCode(code){
  code=code.replace(/#if\s+0[\s\S]*?#endif/g," ");
  let changed=true;
  while(changed){
    changed=false;
    const re=/\b(if|while)\s*\(\s*(?:false|0)\s*\)|\bfor\s*\([^;]*;\s*(?:false|0)\s*;/g;
    const m=re.exec(code);
    if(m){
      let i=m.index+m[0].length;
      if(/^for\b/.test(m[0])){const open=code.indexOf("(",m.index);i=findMatching(code,open,"(",")")+1;}
      while(i<code.length&&/\s/.test(code[i]))i++;
      let end;
      if(code[i]==="{")end=findMatching(code,i,"{","}")+1;
      else{const semi=code.indexOf(";",i);end=semi<0?code.length:semi+1;}
      code=code.slice(0,m.index)+" "+code.slice(end);changed=true;
    }
  }
  /* أي كود بعد return في نفس البلوك الرئيسي مش هيتنفذ فمش بيتحسب */
  const rm=/\breturn\b[^;]*;/.exec(code);
  if(rm){
    const before=code.slice(0,rm.index);
    const depth=(before.match(/{/g)||[]).length-(before.match(/}/g)||[]).length;
    const prev=before.replace(/\s+$/,"").slice(-1);
    if(depth<=1&&(prev===""||prev==="{"||prev===";"||prev==="}")){
      const stmtEnd=rm.index+rm[0].length;
      if(depth===0)code=code.slice(0,stmtEnd);
      else{
        let d=depth,end=code.length;
        for(let i=stmtEnd;i<code.length;i++){
          if(code[i]==="{")d++;
          else if(code[i]==="}"){d--;if(d===0){end=i;break;}}
        }
        code=code.slice(0,stmtEnd)+" "+code.slice(end);
      }
    }
  }
  return code;
}
function loopParts(code){
  const parts=[],re=/\b(for|while|do)\b/g;let m;
  while((m=re.exec(code))){
    const kw=m[1];let i=m.index+kw.length,header="";
    if(kw==="do"){
      while(i<code.length&&/\s/.test(code[i]))i++;
    }else{
      if(kw==="while"){
        const prev=code.slice(0,m.index).replace(/\s+$/,"");
        if(prev.endsWith("}")){
          /* while بتاعة do-while مش لوب لوحدها */
          let d=0,open=-1;
          for(let j=prev.length-1;j>=0;j--){
            if(prev[j]==="}")d++;
            else if(prev[j]==="{"){d--;if(d===0){open=j;break;}}
          }
          if(open>=0&&/\bdo\s*$/.test(prev.slice(0,open)))continue;
        }
      }
      while(i<code.length&&/\s/.test(code[i]))i++;
      if(code[i]!=="(")continue;
      const close=findMatching(code,i,"(",")");
      header=code.slice(i+1,close);i=close+1;
      while(i<code.length&&/\s/.test(code[i]))i++;
    }
    let body="",bodyStart=i,bodyEnd=i;
    if(code[i]==="{"){bodyEnd=findMatching(code,i,"{","}");body=code.slice(i+1,bodyEnd);bodyEnd++;}
    else{const semi=code.indexOf(";",i);bodyEnd=semi<0?code.length:semi+1;body=code.slice(i,bodyEnd);}
    if(kw==="do"){
      const tail=/^\s*while\s*\(/.exec(code.slice(bodyEnd));
      if(tail){const open=bodyEnd+tail[0].length-1;header=code.slice(open+1,findMatching(code,open,"(",")"));}
    }
    parts.push({kw,header,body,start:m.index,bodyStart,bodyEnd});
  }
  return parts;
}
function wordCount(code,word){
  const m=code.match(new RegExp("\\b"+word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b","g"));
  return m?m.length:0;
}
function assignmentsOf(code,v){
  const out=[],re=new RegExp("\\b"+v+"\\s*(\\+=|-=|\\*=|/=|%=|\\+\\+|--|=(?!=))([^;,}]*)","g");let m;
  while((m=re.exec(code)))out.push({op:m[1],rhs:m[2]||"",index:m.index,end:m.index+m[0].length});
  const pre=new RegExp("(\\+\\+|--)\\s*"+v+"\\b","g");
  while((m=pre.exec(code)))out.push({op:m[1],rhs:"",index:m.index,end:m.index+m[0].length});
  return out.sort((a,b)=>a.index-b.index);
}
function validateCode(q,source){
  const liveSource=removeDeadCode(stripComments(source));
  const raw=removeDeadCode(stripCommentsAndStrings(source)).toLowerCase();
  const code=normalize(raw);
  const problems=[];
  const seen={},chosen=[];
  const loopCount=loopParts(raw).length;
  const missing=q.checks.filter((group,gi)=>{
    const key=JSON.stringify(group);seen[key]=(seen[key]||0)+1;
    /* مجموعة لوب عامة (for أو while): أي لوب يتحسب، حتى لو متداخلين ومخلوطين */
    const loopAny=group.includes("for")&&group.includes("while");
    const alt=loopAny?(loopCount>=seen[key]?(wordCount(raw,"for")?"for":"while"):null)
      :group.find(a=>countCheck(raw,code,a)>=seen[key]);
    chosen[gi]=alt?alt.toLowerCase().trim():null;
    return !alt;
  });
  const flat=q.checks.flat().map(a=>a.toLowerCase().trim());
  const chosenFlat=chosen.filter(Boolean);

  /* أقواس متوازنة وفواصل منقوطة */
  const stack=[],pairs={")":"(","]":"[","}":"{"};
  let balanced=true;
  for(const ch of raw){
    if("([{".includes(ch))stack.push(ch);
    else if(")]}".includes(ch)){if(stack.pop()!==pairs[ch]){balanced=false;break;}}
  }
  if(!balanced||stack.length)problems.push("الأقواس مش متوازنة، راجع كل قوس فتحته قفلته ولا لأ.");
  if((raw.match(/;/g)||[]).length<2)problems.push("الكود ناقص فواصل منقوطة ؛ في آخر الجمل.");

  /* إدخال وإخراج حقيقيين، والمدخل لازم يُستخدم بعد قراءته */
  if(flat.includes("cin")){
    const targets=[...raw.matchAll(/\bcin\s*((?:>>\s*[a-z_]\w*\s*)+)/g)]
      .flatMap(m=>[...m[1].matchAll(/>>\s*([a-z_]\w*)/g)].map(x=>x[1]))
      .concat([...raw.matchAll(/\bgetline\s*\(\s*cin\s*,\s*([a-z_]\w*)/g)].map(m=>m[1]));
    if(!targets.length)problems.push("القراءة لازم تكون على شكل cin >> متغير أو getline(cin, متغير).");
    else if(targets.some(t=>wordCount(raw,t)<2))
      problems.push("في متغير قريته بـ cin ومستخدمتوش بعد كده في الحل.");
  }
  const couts=[...raw.matchAll(/\bcout\b[^;]*;/g)].map(m=>({text:m[0],index:m.index}));
  if(flat.includes("cout")&&!couts.some(c=>/cout\s*<</.test(c.text)))
    problems.push("الطباعة لازم تكون على شكل cout << قيمة.");

  /* بنية الشروط واللوبات */
  const loops=loopParts(raw);
  const hasLoop=flat.some(a=>["for","while","do"].includes(a));
  if(flat.includes("if")&&!/\bif\s*\([^)]+\)/.test(raw))
    problems.push("شرط if لازم يكون جوه أقواس.");
  if(flat.includes("switch")){
    if(!/\bswitch\s*\([^)]+\)/.test(raw))problems.push("switch لازم يكون ليها متغير جوه أقواس.");
    if((raw.match(/\bcase\b/g)||[]).length<2)problems.push("switch محتاجة أكتر من case واحدة.");
    if(!/\bbreak\b/.test(raw))problems.push("متنساش break جوه switch.");
  }
  if(chosenFlat.includes("do")&&!/\bdo\b[\s\S]*\}\s*while\s*\([^)]+\)\s*;/.test(raw)&&!/\bdo\b[^;]*;\s*while\s*\([^)]+\)\s*;/.test(raw))
    problems.push("do-while بتخلص بـ while (الشرط) وبعدها فاصلة منقوطة ؛");
  if(hasLoop&&!loops.length)problems.push("اللوب مش مكتوب ببنية صحيحة.");
  for(const lp of loops){
    const body=lp.body.trim();
    if(!body||body===";")problems.push("جسم اللوب فاضي، لازم يكون فيه شغل حقيقي.");
    if(lp.kw==="for"){
      const seg=lp.header.split(";");
      if(seg.length!==3&&!lp.header.includes(":"))problems.push("for لازم يكون فيها بداية؛ شرط؛ خطوة.");
      else if(seg.length===3&&(!seg[1].trim()||/^(true|1)$/.test(seg[1].trim()))&&!/\bbreak\b/.test(lp.body))
        problems.push("لوب for من غير شرط وقوف واضح ممكن يبقى لا نهائي.");
    }
    if(lp.kw==="while"&&/^(true|1)$/.test(lp.header.trim())&&!/\bbreak\b/.test(lp.body))
      problems.push("while(true) من غير break لوب لا نهائي.");
    if((lp.kw==="while"||lp.kw==="do")&&lp.header.trim()&&!/^(true|1)$/.test(lp.header.trim())){
      const condVars=[...new Set([...lp.header.matchAll(/[a-z_]\w*/g)].map(m=>m[0])
        .filter(v=>!["true","false","cin","cout","endl","length","size"].includes(v)))];
      const changesInside=condVars.some(v=>
        assignmentsOf(lp.body,v).length>0||
        assignmentsOf(lp.header,v).length>0||
        new RegExp("\\bcin\\s*>>\\s*"+v+"\\b").test(lp.body+" "+lp.header)||
        new RegExp("\\bgetline\\s*\\(\\s*cin\\s*,\\s*"+v+"\\b").test(lp.body+" "+lp.header));
      if(condVars.length&&!changesInside&&!/\bbreak\b/.test(lp.body))
        problems.push("متغير شرط اللوب ("+condVars.join("، ")+") مش بيتغيّر جوه اللوب، كده اللوب ممكن يبقى لا نهائي. حط التغيير جوه جسم اللوب مش براه.");
    }
  }

  /* المتغير المطلوب لازم يُستخدم، مش يتعرف ويتساب */
  const skipWords=new Set(["string","char","double","float","int","bool","cin","cout","endl","pow","for","while","do","if","else","switch","case","break","default","return","using","namespace","getline","struct","class","vector","map","public","private","rectarea"]);
  const idents=[...new Set(chosenFlat.filter(a=>/^[a-z][a-z0-9]*$/.test(a)&&!skipWords.has(a)))];
  for(const v of idents)
    if(wordCount(raw,v)<2)problems.push("المتغير "+v+" مذكور مرة واحدة بس، لازم تستخدمه في الحل والطباعة أو الحساب.");

  /* متغيرات النتيجة لازم تتحسب أو تتحدث، والتحديث يكون جوه اللوب لو فيه لوب */
  const accumulators=["sum","total","acc","ans","count","c","cnt","counter","vowels","rev","r","reversed","evensum","even","oddsum","odd","fact","factorial","result","res","power","product","max","mx","maximum","area","avg","average","isprime","flag","prime"];
  const loopUpdated=["sum","total","acc","ans","count","c","cnt","counter","vowels","rev","r","reversed","evensum","even","oddsum","odd","fact","factorial","result","res","power","product","max","mx","maximum","isprime","flag","prime"];
  const loopText=loops.map(l=>l.header+" "+l.body).join("\n");
  let lastUpdateEnd=-1;
  for(const v of idents.filter(x=>accumulators.includes(x))){
    const asg=assignmentsOf(raw,v);
    const strong=asg.some(a=>{
      if(a.op!=="="||asg.length>=2||(/[+\-*/%]/.test(a.rhs)&&/[a-z_]/.test(a.rhs)))return true;
      const seg=raw.slice(Math.max(raw.lastIndexOf(";",a.index-1),raw.lastIndexOf("{",a.index-1),raw.lastIndexOf("}",a.index-1))+1,a.index);
      return !/\b(int|double|float|char|bool|string|long)\b/.test(seg);
    });
    if(!strong)problems.push("المتغير "+v+" متعرف بس ومفيش حساب أو تحديث حقيقي ليه.");
    if(hasLoop&&loopUpdated.includes(v)){
      const inLoop=assignmentsOf(loopText,v).length>0;
      if(!inLoop)problems.push("تحديث "+v+" لازم يكون جوه اللوب، مش براه.");
    }
    for(const a of asg)lastUpdateEnd=Math.max(lastUpdateEnd,a.end);
  }

  /* العملية المطلوبة لازم تكون في حساب أو شرط أو طباعة، مش سطر لوحده */
  for(const alt of [...new Set(chosenFlat)]){
    if(!/[%*/+<>=]/.test(alt)||alt.startsWith("int*")||alt==="*"&&flat.includes("area")||/^([a-z_]\w*(\+\+|--)|(\+\+|--)[a-z_]\w*)$/.test(alt))continue;
    const pat=alt.replace(/\s+/g,"").split("").map(c=>c.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("\\s*");
    const occ=[...raw.matchAll(new RegExp(pat,"g"))];
    const used=occ.some(m=>{
      const seg=raw.slice(Math.max(raw.lastIndexOf(";",m.index-1),raw.lastIndexOf("{",m.index-1),raw.lastIndexOf("}",m.index-1))+1,m.index);
      return /^(cout|return|if|while|for|switch)\b/.test(alt)||/(cout|return|\bif\s*\(|\bwhile\s*\(|\bfor\s*\(|\bswitch\s*\(|<<|>>|\+=|-=|\*=|\/=|%=|=(?!=)|\?)/.test(seg)||/(?:\+=|-=|\*=|\/=|%=|=)/.test(alt);
    });
    if(occ.length&&!used)problems.push("في عملية مكتوبة لوحدها ومش داخلة في حساب أو شرط أو طباعة.");
  }
  if(idents.includes("area")&&!/area\s*=[^;]*\*/.test(raw)&&!/cout[^;]*length\s*\*\s*width/.test(raw))
    problems.push("المساحة لازم تتحسب بضرب الطول في العرض وتتخزن أو تتطبع.");

  /* الطباعة لازم تعرض النتيجة المحسوبة، مش رقم أو نص ثابت غلط */
  const resultVars=idents.filter(v=>["name","username","area","sum","total","acc","ans","evensum","even","oddsum","odd","fact","factorial","result","res","power","product","count","c","cnt","counter","vowels","max","mx","maximum","rev","r","reversed","avg","average","isprime","flag","prime"].includes(v));
  if(flat.includes("cout")&&couts.length){
    const coutText=couts.map(c=>c.text).join("\n");
    if(resultVars.length){
      const printedViaIf=resultVars.some(v=>
        new RegExp("\\bif\\s*\\([^)]*\\b"+v+"\\b[^)]*\\)[^;{]*(\\{[^}]*\\bcout\\b|\\bcout\\b)").test(raw));
      if(!resultVars.some(v=>new RegExp("\\b"+v+"\\b").test(coutText))&&!printedViaIf)
        problems.push("الطباعة مش بتعرض النتيجة اللي حسبتها، اطبع المتغير نفسه مش قيمة ثابتة.");
      const evenVar=idents.find(v=>["evensum","even"].includes(v)),oddVar=idents.find(v=>["oddsum","odd"].includes(v));
      if(evenVar&&oddVar&&
         !(new RegExp("\\b"+evenVar+"\\b").test(coutText)&&new RegExp("\\b"+oddVar+"\\b").test(coutText)))
        problems.push("اطبع مجموع الزوجي ومجموع الفردي الاتنين.");
      const sumVar=idents.find(v=>["sum","total","acc","ans"].includes(v));
      if(sumVar&&idents.includes("avg")&&
         !(new RegExp("\\b"+sumVar+"\\b").test(coutText)&&/\bavg\b/.test(coutText)))
        problems.push("اطبع المجموع والمتوسط الاتنين.");
      const printedAfter=couts.some(c=>c.index>lastUpdateEnd&&resultVars.some(v=>new RegExp("\\b"+v+"\\b").test(c.text)))||
        resultVars.some(v=>new RegExp("\\bif\\s*\\([^)]*\\b"+v+"\\b").test(raw.slice(Math.max(lastUpdateEnd,0))));
      const printedInLoop=loops.some(l=>couts.some(c=>c.index>=l.bodyStart&&c.index<l.bodyEnd&&resultVars.some(v=>new RegExp("\\b"+v+"\\b").test(c.text))));
      if(lastUpdateEnd>=0&&!printedAfter&&!printedInLoop)
        problems.push("اطبع النتيجة بعد ما تخلص حسابها، مش قبلها.");
    }else{
      const inLoop=loops.some(l=>couts.some(c=>c.index>=l.bodyStart&&c.index<l.bodyEnd));
      const computed=/cout[^;]*([a-z_]\w*\s*[*+\/%]\s*[a-z0-9_]|\*|[a-z_]\w*\s*\()/.test(coutText);
      if(hasLoop&&!inLoop&&!computed)
        problems.push("الطباعة لازم تكون جوه اللوب أو تعرض قيمة محسوبة، مش نص ثابت بس.");
    }
  }

  if(flat.includes("switch")&&couts.length<2)
    problems.push("لازم تطبع نتيجة الاختيار، مش switch فاضية.");
  if(chosenFlat.includes("n>0")&&flat.includes("else")){
    const literals=[...liveSource.matchAll(/"([^"]*)"|'([^']*)'/g)].map(m=>m[1]||m[2]);
    if(new Set(literals).size<3||(raw.match(/\belse\b/g)||[]).length<2)
      problems.push("لازم تلات حالات مختلفة: موجب وسالب وصفر، بـ if / else if / else.");
  }
  if(q.loopPrint&&!loops.some(l=>couts.some(c=>c.index>=l.bodyStart&&c.index<l.bodyEnd)))
    problems.push("الطباعة لازم تكون جوه اللوب عشان تتكرر كل دورة.");

  /* الكتابة على المؤشر لازم تكون *p = في جملة من غير نوع،
     عشان تعريف int* p = &x ميتحسبش كتابة على القيمة */
  if(flat.some(a=>a.replace(/\s+/g,"")==="*p=")){
    const derefAssign=raw.split(/[;{}]/).some(stmt=>
      /\*\s*p\s*=(?!=)/.test(stmt)&&!/\b(int|double|float|char|bool|string|long|auto)\b/.test(stmt));
    if(!derefAssign)
      problems.push("لازم تكتب على قيمة المؤشر نفسه بسطر زي *p = 12; — تعريف المؤشر int* p = &x لوحده مش كفاية.");
  }

  /* مشروع الـ map: لازم درجتين يتخزنوا فعلًا */
  if(q.mapAssign){
    const assigns=(liveSource.match(/\b[a-z_]\w*\s*\[\s*"[^"]+"\s*\]\s*=(?!=)/gi)||[]).length;
    if(assigns<q.mapAssign)
      problems.push("خزّن درجة طالبين على الأقل في الـ map، زي grades[\"Ali\"] = 90; و grades[\"Mona\"] = 95;");
  }

  /* كلمات مطلوبة صراحة في المطلوب زي Hello وأسماء الأيام */
  if(q.prints)for(const word of q.prints)
    if(!new RegExp('["\'][^"\']*'+word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i").test(liveSource))
      problems.push("الناتج لازم يحتوي على كلمة "+word+" زي ما المطلوب بيقول.");

  return {missing,problems:[...new Set(problems)],codeLength:code.length};
}
function checkCode(){
  if(cur.answered)return;
  const q=LEVELS[cur.level].qs[cur.idx];
  const result=validateCode(q,$("codeIn").value);
  if(result.codeLength<10){$("codeArea").innerHTML=`<div class="feedback show bad"><b class="head">⌨️ اكتب كود حقيقي الأول يا بطل</b><br>التعليقات لوحدها مش بتتحسب، اكتب محاولتك وبعدين دوس «راجع الكود».</div>`;const ci=$("codeIn");if(ci)ci.focus();return;}
  cur.codeChecked=true;
  if(result.missing.length===0&&result.problems.length===0){
    cur.answered=true;stopTimer();award(150,true);
    $("codeArea").innerHTML=modelHtml(q);
    showFeedback(true,"✅ البنية والكلمات المطلوبة سليمة +150 — اللعبة مش بتشغّل الكود، قارن ناتجك بالحل النموذجي اللي تحت",q.exp);
  }else{
    const details=[
      result.missing.length?"ناقصك: "+result.missing.map(missingName).join("، ")+".":"",
      ...result.problems.slice(0,4)
    ].filter(Boolean).map(t=>"• "+esc(t)).join("<br>");
    $("codeArea").innerHTML=`<div class="feedback show bad"><b class="head">🔍 قربت! راجع دول وحاول تاني</b><br>
      ${details}
      <div class="actions"><button class="btn ghost" onclick="revealCode(true)">👀 شوف الحل النموذجي وقارن</button></div></div>`;
  }
}
function modelHtml(q){return `<p class="qtext" style="margin-top:14px"><b>📘 الحل النموذجي:</b></p><pre class="code">${hl(q.model)}</pre>`;}
function revealCode(afterTry,timeout){
  if(cur.answered&&!timeout)return;
  const ci=$("codeIn");if(!timeout&&(!ci||ci.value.trim().length<30)){alert("اكتب محاولة حقيقية الأول (30 حرف على الأقل) قبل ما تشوف الحل.");return;}
  const q=LEVELS[cur.level].qs[cur.idx];
  stopTimer();
  $("codeArea").innerHTML=modelHtml(q)+`
    <p class="qtext"><b>🪞 قيّم نفسك بصراحة:</b> حلك كان صح في الفكرة والبنية؟</p>
    <div class="actions">
      <button class="btn green" onclick="selfCheck(true)">✅ أيوه، حلي صح</button>
      <button class="btn ghost" onclick="selfCheck(false)">📚 محتاج أراجع</button>
    </div>`;
}
function selfCheck(ok){
  if(cur.answered)return;cur.answered=true;
  const q=LEVELS[cur.level].qs[cur.idx];
  award(150,ok);
  showFeedback(ok,ok?"✅ برافو! +150":"📚 ولا يهمك، كده اتعلمتها",q.exp);
}
function nextQ(){
  cur.idx++;
  if(cur.idx>=LEVELS[cur.level].qs.length)return finishLevel(true);
  if(cur.hearts<=0)return finishLevel(false);
  renderQ();window.scrollTo({top:0,behavior:"smooth"});
}
function finishLevel(completed){
  stopTimer();
  const lv=LEVELS[cur.level],max=maxScore(lv),pct=cur.score/max;
  /* المقام المعروض يشمل بونص المؤقت لما يكون شغال (900+240=1140)،
     والحكم والنجوم على الأساسي 900 عشان البونص يفضل مكافأة مش شرط. */
  const timerOn=cur.timerOn!==undefined?cur.timerOn:$("timerToggle").checked;
  const displayMax=timerOn?max+30*lv.qs.length:max;
  const displayPct=cur.score/displayMax;
  const passed=completed&&pct>=0.5;
  const stars=!passed?0:pct>=0.9?3:pct>=0.75?2:1;
  if(completed){
    if(save.best[cur.level]===undefined||cur.score>save.best[cur.level])save.best[cur.level]=cur.score;
    if(stars>(save.stars[cur.level]||0))save.stars[cur.level]=stars;
    if(passed&&cur.level+2>save.unlocked&&cur.level+1<LEVELS.length)save.unlocked=cur.level+2;
    persist();
  }
  $("game").classList.add("hidden");$("result").classList.remove("hidden");
  const last=cur.level===LEVELS.length-1;
  const confetti=passed?`<div class="confetti">${Array.from({length:26},(_,i)=>`<i style="inset-inline-start:${(i*37)%100}%;background:${["#e10600","#f5c518","#c9ccd1","#22c55e"][i%4]};animation-delay:${(i%9)*0.12}s"></i>`).join("")}</div>`:"";
  const mistakes=cur.wrong.length?`<div class="mistakes"><b>📌 راجع دول قبل الامتحان:</b><br>${cur.wrong.map(w=>"• "+esc(typeof w==="string"?w:w.title)).join("<br>")}</div>`:`<div class="mistakes">🌟 مفيش غلطات في المحاولة دي. جاهز للامتحان!</div>`;
  $("resultCard").innerHTML=`
    ${confetti}<div class="big">${!completed?"💔":passed?(last?"🏆":"🎉"):"💪"}</div>
    <h2>${!completed?"خلصت القلوب!":passed?(last?"خلصت اللعبة كلها يا بطل!":"أحسنت! فتحت المستوى اللي بعده"):"قربت! محتاج ٥٠٪ على الأقل"}</h2>
    <div class="stars" style="font-size:34px">${"★".repeat(stars)}${"☆".repeat(3-stars)}</div>
    <p>نتيجتك: <b style="color:#fff">${cur.score} / ${displayMax}</b> نقطة (${Math.min(100,Math.round(displayPct*100))}٪)<br>
    إجابات صح: ${cur.correct} من ${completed?lv.qs.length:Math.max(cur.answeredCount||0,cur.correct)}${completed?"":" أسئلة جاوبتها"} · قلوب باقية: ${"❤️".repeat(Math.max(cur.hearts,0))||"—"}${timerOn?`<br><small>النجاح والنجوم بيتحسبوا على الأساسي ${max}، وبونص المؤقت زيادة فوقه.</small>`:""}</p>
    ${mistakes}
    <div class="actions" style="justify-content:center">
      <button class="btn ghost" onclick="shareResult()">📤 شارك نتيجتك</button>
      <button class="btn ghost" onclick="startLevel(${cur.level})">↺ العب المستوى تاني</button>
      ${passed&&!last?`<button class="btn" onclick="startLevel(${cur.level+1})">المستوى اللي بعده ←</button>`:""}
      <button class="btn ${passed&&!last?"ghost":""}" onclick="goHome()">🗺️ خريطة المستويات</button>
    </div>
    <p style="margin-top:18px">عايز تكمل تعلم؟ تابعني على <a href="https://t.me/youssef_alaidy" target="_blank" rel="noopener" style="color:var(--silver);font-weight:800">تيليجرام @youssef_alaidy ✈️</a></p>`;
  window.scrollTo({top:0});
}
function shareResult(){
  const lv=LEVELS[cur.level];
  const text=`جبت ${cur.score} نقطة في ${lv.name} من لعبة YA Structured Programming 🎮 جرّبها: ${location.href}`;
  if(navigator.share)navigator.share({title:"YA Structured Programming",text,url:location.href}).catch(()=>{});
  else if(navigator.clipboard)navigator.clipboard.writeText(text).then(()=>alert("اتنسخت النتيجة، الصقها لزمايلك 📤"));
}
document.addEventListener("keydown",e=>{
  if(!cur||$("game").classList.contains("hidden"))return;
  if(/TEXTAREA|INPUT/.test(document.activeElement.tagName))return;
  const q=LEVELS[cur.level].qs[cur.idx];
  /* الأرقام العربية ١-٤ والمشرقية ۱۲۳۴ زي الغربية 1-4 */
  const digit={"١":"1","٢":"2","٣":"3","٤":"4","۱":"1","۲":"2","۳":"3","۴":"4"}[e.key]||e.key;
  if(digit>="1"&&digit<="4"&&q.type!=="code"&&!cur.answered)pick(Number(digit)-1);
  else if(e.key==="Enter"){
    const ae=document.activeElement;
    /* Enter على اختيار اخترته بالماوس أو زرار التأكيد/التالي بيأكد،
       وباقي الأزرار (تلميح/حل/تقييم) بتشتغل بضغطتها الطبيعية */
    if(ae.tagName==="BUTTON"&&!ae.classList.contains("opt")&&ae.id!=="checkBtn"&&ae.id!=="nextBtn")return;
    if(q.type==="code"&&!cur.answered)return;
    e.preventDefault();
    if(cur.answered)nextQ();
    else if(q.type!=="code"&&cur.selected>=0)answerMCQ(cur.selected);
  }
});
renderHome();
