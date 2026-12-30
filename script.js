
// فهرست کلمات و دسته‌بندی‌های زبان اشاره
const words = [
    {
        word: "سلام",
        category: "احوالپرسی",
        description: "برای سلام کردن و شروع ارتباط با دیگران استفاده می‌شود.",
        images: [""],
        video: "videos/salam.mp4"
    },
    {
        word: "چه خبر ؟",
        category: "احوالپرسی",
        description: "",
        images: [""],
        video: "videos/chekhbar.mp4"
    },
   {
        word: "چه کار می کنی ؟",
        category: "احوالپرسی",
        description: "",
        images: [""],
        video: "videos/chekarmiconi.mp4"
    },
    {
        word: "خداحافظ",
        category: "احوالپرسی",
        description: "برای خداحافظی هنگام پایان گفتگو استفاده می‌شود.",
        images: [""],
        video: "videos/goodbye.mp4"
    },
    {
        word: "کجایی ؟",
        category: "احوالپرسی",
        description: "",
        images: [""],
        video: "videos/kojay.mp4"
    },{
        word: "حالت خوبه ؟",
        category: "احوالپرسی",
        description: "",
        images: [""],
        video: "videos/youare.mp4"
    },{
        word: "حال تو/ شما چطوره ؟",
        category: "احوالپرسی",
        description: "",
        images: [""],
        video: "videos/youarr.mp4"
    },{
        word: "خوبی  ؟",
        category: "احوالپرسی",
        description: "",
        images: [""],
        video: "videos/youare2.mp4"
    },{
        word: "من خوبم",
        category: "احوالپرسی",
        description: "",
        images: [""],
        video: "videos/meare.mp4"
    },{
        word: "صبح بخیر",
        category: "احوالپرسی",
        description: "",
        images: [""],
        video: "videos/mooning.mp4"
    },
    {
        word: "شب بخیر",
        category: "احوالپرسی",
        description: "",
        images: [""],
        video: "videos/goodnith.mp4"
    },{
        word: "ظهر بخیر",
        category: "احوالپرسی",
        description: "",
        images: [""],
        video: "videos/zohrbe.mp4"
    },{
        word: "روز بخیر",
        category: "احوالپرسی",
        description: "",
        images: [""],
        video: "videos/rozbe.mp4"
    },
    {
        word: "از دیدن شما خوشحالم",
        category: 
        "احوالپرسی",
        description: "",
        images: [""],
        video: "videos/meetyou.mp4"
    },

    {
        word: "مادر",
        category: "خانواده",
        description: "این کلمه برای اشاره به مادر استفاده می‌شود.",
        images: [""],
        video: "videos/madar.mp4"
    },
    {
        word: "خواهر",
        category: "خانواده",
        description: "",
        images: [""],
        video: "videos/khahar.mp4"
    },{
        word: "پدر",
        category: "خانواده",
        description: "",
        images: [""],
        video: "videos/fater.mp4"
    },{
        word: "برادر",
        category: "خانواده",
        description: "",
        images: [""],
        video: "videos/bradar.mp4"
    },{
        word: "عمو",
        category: "خانواده",
        description: "",
        images: [""],
        video: "videos/amou.mp4"
    },{
        word: "عمه",
        category: "خانواده",
        description: "",
        images: [""],
        video: "videos/ameh.mp4"
    },{
        word: "دایی",
        category: "خانواده",
        description: "",
        images: [""],
        video: "videos/dayi.mp4"
    },
    {
        word: "خاله",
        category: "خانواده",
        description: "",
        images: [""],
        video: "videos/khaleh.mp4"
    },{
        word: "مادر بزرگ",
        category: "خانواده",
        description: "",
        images: [""],
        video: "videos/madarp.mp4"
    },{
        word: "پدر بزرگ",
        category: "خانواده",
        description: "",
        images: [""],
        video: "videos/faterp.mp4"
    },{
        word: "پسر",
        category: "خانواده",
        description: "",
        images: [""],
        video: "videos/boy.mp4"
    },{
        word: "همسایه",
        category: "خانواده",
        description: "",
        images: [""],
        video: "videos/hamsayeh.mp4"
    },
    {
        word: "دختر",
        category: "خانواده",
        description: "",
        images: [""],
        video: "videos/girl.mp4"
    },{
        word: "دوستی",
        category: "خانواده",
        description: "",
        images: [""],
        video: "videos/dosti.mp4"
    },{
        word: "فرزند",
        category: "خانواده",
        description: "",
        images: [""],
        video: "videos/farzand.mp4"
    },
    {
        word: "خانواده",
        category: "خانواده",
        description: "",
        images: [""],
        video: "videos/valadin.mp4"
    },
    
    {
        word: "خوشحال",
        category: "احساسات",
        description: "برای نشان دادن احساس شادی و خوشحالی استفاده می‌شود.",
        images: [""],
        video: "videos/happ.mp4"
    },
    {
        word: "ناراحت",
        category: "احساسات",
        description: "برای نشان دادن احساس ناراحت استفاده می‌شود.",
        images: [""],
        video: "videos/narat.mp4"
    },
    {
        word: "گریه",
        category: "احساسات",
        description: "برای نشان دادن احساس گریه استفاده می‌شود.",
        images: [""],
        video: "videos/geryeh.mp4"
    },
    {
        word: "ساکت",
        category: "احساسات",
        description: "برای نشان دادن احساس ساکت استفاده می‌شود.",
        images: [""],
        video: "videos/quint.mp4"
    },{
        word: "استرس",
        category: "احساسات",
        description: "برای نشان دادن احساس استرس استفاده می‌شود.",
        images: [""],
        video: "videos/esters.mp4"
    },{
        word: "امنیت",
        category: "احساسات",
        description: "برای نشان دادن احساس امنیت استفاده می‌شود.",
        images: [""],
        video: "videos/amnit.mp4"
    },{
        word: "عصبانی",
        category: "احساسات",
        description: "برای نشان دادن احساس عصبانی استفاده می‌شود.",
        images: [""],
        video: "videos/asbani.mp4"
    },{
        word: "خستگی",
        category: "احساسات",
        description: "برای نشان دادن احساس خستگی استفاده می‌شود.",
        images: [""],
        video: "videos/khstgi.mp4"
    },{
        word: "خشم",
        category: "احساسات",
        description: "برای نشان دادن احساس خشم استفاده می‌شود.",
        images: [""],
        video: "videos/khashm.mp4"
    },{
        word: "دلسوزی",
        category: "احساسات",
        description: "برای نشان دادن احساس دلسوزی استفاده می‌شود.",
        images: [""],
        video: "videos/delsozi.mp4"
    },{
        word: "حسادت",
        category: "احساسات",
        description: "برای نشان دادن احساس حسادت استفاده می‌شود.",
        images: [""],
        video: "videos/hasadt.mp4"
    },{
        word: "احترام",
        category: "احساسات",
        description: "برای نشان دادن احساس احترام استفاده می‌شود.",
        images: [""],
        video: "videos/ehtram.mp4"
    },
    {
        word: "عشق",
        category: "احساسات",
        description: "برای نشان دادن احساس عشق استفاده می‌شود.",
        images: [""],
        video: "videos/love.mp4"
    },{
        word: "تنهایی",
        category: "احساسات",
        description: "برای نشان دادن احساس تنهایی استفاده می‌شود.",
        images: [""],
        video: "videos/tahnay.mp4"
    },
    {
        word: "الف",
        category: "هجی با دست",
        description: "این بخش سه تصویر آموزشی برای نمایش حرف اِ و اَ و آ در زبان اشاره دارد.",
        images: [
            "images/alef1.jpg.jpg",
            "images/alef2.jpg.jpg",
            "images/alef3.jpg.jpg",

        ],
        video: ""
    },
    {
        word: "ب",
        category: "هجی با دست",
        description: "این تصویر آموزشی برای نمایش حرف ب در زبان اشاره دارد.",
        images: [
            "images/b.jpg"
        ],
        video: ""
    },
    {
        word: "پ",
        category: "هجی با دست",
        description: "این تصویر آموزشی برای نمایش حرف پ در زبان اشاره دارد.",
        images: [
            "images/p.jpg"
        ],
        video: ""
    },
    {
        word: "ت",
        category: "هجی با دست",
        description: "این تصویر آموزشی برای نمایش حرف ت در زبان اشاره دارد.",
        images: [
            "images/t.jpg"
        ],
        video: ""
    },
    {
        word: "ث",
        category: "هجی با دست",
        description: "این تصویر آموزشی برای نمایش حرف ث در زبان اشاره دارد.",
        images: [
            "images/th.jpg"
        ],
        video: ""
    },
    {
        word: "ج",
        category: "هجی با دست",
        description: "این تصویر آموزشی برای نمایش حرف ج در زبان اشاره دارد.",
        images: [
            "images/j.jpg"
        ],
        video: ""
    },
    {
        word: "چ",
        category: "هجی با دست",
        description: "این تصویر آموزشی برای نمایش حرف چ در زبان اشاره دارد.",
        images: [
            "images/ch.jpg"
        ],
        video: ""
    },
    {
        word: "خ",
        category: "هجی با دست",
        description: "این  تصویر آموزشی برای نمایش حرف خ در زبان اشاره دارد.",
        images: [
            "images/kh.jpg"
        ],
        video: ""
    },
    {
        word: "د",
        category: "هجی با دست",
        description: "این تصویر آموزشی برای نمایش حرف د در زبان اشاره دارد.",
        images: [
            "images/d.jpg"
        ],
        video: ""
    },
    {
        word: "ذ",
        category: "هجی با دست",
        description: "این  تصویر آموزشی برای نمایش حرف ذ در زبان اشاره دارد.",
        images: [
            "images/z1.jpg"
        ],
        video: ""
    },
    {
        word: "ر",
        category: "هجی با دست",
        description: "این  تصویر آموزشی برای نمایش حرف ر در زبان اشاره دارد.",
        images: [
            "images/r.jpg"
        ],
        video: ""
    },
    {
        word: "ز",
        category: "هجی با دست",
        description: "این  تصویر آموزشی برای نمایش حرف ز در زبان اشاره دارد.",
        images: [
            "images/z.jpg"
        ],
        video: ""
    },
    {
        word: "ش",
        category: "هجی با دست",
        description: "این  تصویر آموزشی برای نمایش حرف ش در زبان اشاره دارد.",
        images: [
            "images/sh.jpg"
        ],
        video: ""
    },
    {
        word: "ض",
        category: "هجی با دست",
        description: "این  تصویر آموزشی برای نمایش حرف ض در زبان اشاره دارد.",
        images: [
            "images/z3.jpg"
        ],
        video: ""
    },
    {
        word: "ط",
        category: "هجی با دست",
        description: "این تصویر آموزشی برای نمایش حرف ط در زبان اشاره دارد.",
        images: [
            "images/t1.jpg"
        ],
        video: ""
    },
    {
        word: "ظ",
        category: "هجی با دست",
        description: "این تصویر آموزشی برای نمایش حرف ظ در زبان اشاره دارد.",
        images: [
            "images/z2.jpg"
        ],
        video: ""
    },
    {
        word: "ع",
        category: "هجی با دست",
        description: "این  تصویر آموزشی برای نمایش حرف ع در زبان اشاره دارد.",
        images: [
            "images/a.jpg"
        ],
        video: ""
    },
    {
        word: "غ",
        category: "هجی با دست",
        description: "این  تصویر آموزشی برای نمایش حرف غ در زبان اشاره دارد.",
        images: [
            "images/gh1.jpg"
        ],
        video: ""
    },
    {
        word: "ف",
        category: "هجی با دست",
        description: "این  تصویر آموزشی برای نمایش حرف ف در زبان اشاره دارد.",
        images: [
            "images/f.jpg"
        ],
        video: ""
    },
    {
        word: "ق",
        category: "هجی با دست",
        description: "این تصویر آموزشی برای نمایش حرف ق در زبان اشاره دارد.",
        images: [
            "images/gh.jpg"
        ],
        video: ""
    },
    {
        word: "ک",
        category: "هجی با دست",
        description: "این تصویر آموزشی برای نمایش حرف ک در زبان اشاره دارد.",
        images: [
            "images/k.jpg"
        ],
        video: ""
    },
    {
        word: "گ",
        category: "هجی با دست",
        description: "این  تصویر آموزشی برای نمایش حرف گ در زبان اشاره دارد.",
        images: [
            "images/g.jpg"
        ],
        video: ""
    },
    {
        word: "ل",
        category: "هجی با دست",
        description: "این  تصویر آموزشی برای نمایش حرف ل در زبان اشاره دارد.",
        images: [
            "images/l.jpg"
        ],
        video: ""
    },
    {
        word: "م",
        category: "هجی با دست",
        description: "این تصویر آموزشی برای نمایش حرف م در زبان اشاره دارد.",
        images: [
            "images/m.jpg"
        ],
        video: ""
    },
    {
        word: "ن",
        category: "هجی با دست",
        description: "این  تصویر آموزشی برای نمایش حرف ن در زبان اشاره دارد.",
        images: [
            "images/n.jpg"
        ],
        video: ""
    },
    {
        word: "و",
        category: "هجی با دست",
        description: "این  تصویر آموزشی برای نمایش حرف و در زبان اشاره دارد.",
        images: [
            "images/v.jpg"
        ],
        video: ""
    },
    {
        word: "ه",
        category: "هجی با دست",
        description: "این  تصویر آموزشی برای نمایش حرف ه در زبان اشاره دارد.",
        images: [
            "images/h.jpg"
        ],
        video: ""
    },
    {
        word: "اُ.او",
        category: "هجی با دست",
        description: "این  تصویر آموزشی برای نمایش حرف اُ.او در زبان اشاره دارد.",
        images: [
            "images/o.jpg"
        ],
        video: ""
    },
    {
        word: "ای . یی",
        category: "هجی با دست",
        description: "این  تصویر آموزشی برای نمایش حرف ای . یی در زبان اشاره دارد.",
        images: [
            "images/y.jpg"
        ],
        video: ""
    },
    {
        word: "یک",
        category: "اعداد",
        description: "عدد یک در زبان اشاره.",
        images: ["images/one.jpg"],
        video: ""
    },
    {
        word: "دو",
        category: "اعداد",
        description: "عدد دو در زبان اشاره.",
        images: ["images/do.jpg"],
        video: ""
    },
    {
        word: "سه",
        category: "اعداد",
        description: "عدد سه در زبان اشاره.",
        images: ["images/seh.jpg"],
        video: ""
    },{
        word: "چهار",
        category: "اعداد",
        description: "عدد چهار در زبان اشاره.",
        images: ["images/for.jpg"],
        video: ""
    },{
        word: "پنج",
        category: "اعداد",
        description: "عدد پنج در زبان اشاره.",
        images: ["images/fain.jpg"],
        video: ""
    },{
        word: "شش",
        category: "اعداد",
        description: "عدد شش در زبان اشاره.",
        images: ["images/seix.jpg"],
        video: ""
    },{
        word: "هفت",
        category: "اعداد",
        description: "عدد هفت در زبان اشاره.",
        images: ["images/sevan.jpg"],
        video: ""
    },{
        word: "هشت",
        category: "اعداد",
        description: "عدد هشت در زبان اشاره.",
        images: ["images/hsht.jpg"],
        video: ""
    },{
        word: "نه",
        category: "اعداد",
        description: "عدد نه در دو نوع زبان اشاره.",
        images: ["images/nine.jpg",
            "images/nine1.jpg"],

        video: ""
    },{
        word: "ده",
        category: "اعداد",
        description: "عدد ده در زبان اشاره.",
        images: ["images/dah.jpg"],
        video: ""
    },
    {
        word: "یازده",
        category: "اعداد",
        description: "عدد یازده در زبان اشاره.",
        images: [""],
        video: "videos/11.mp4"
    },{
        word: "دوازده",
        category: "اعداد",
        description: "عدد دوازده در زبان اشاره.",
        images: [""],
        video: "videos/12.mp4"
    },{
        word: "سیزده",
        category: "اعداد",
        description: "عدد سیزده در زبان اشاره.",
        images: [""],
        video: "videos/13.mp4"
    },{
        word: "چهارده",
        category: "اعداد",
        description: "عدد چهارده در زبان اشاره.",
        images: [""],
        video: "videos/14.mp4"
    },
    {
        word: "پانزده",
        category: "اعداد",
        description: "عدد پانزده در دو نوع زبان اشاره.",
        images: [""],
        video: "videos/15.mp4"
    },{
        word: "شانزده",
        category: "اعداد",
        description: "عدد شانزده در زبان اشاره.",
        images: [""],
        video: "videos/16.mp4"
    },{
        word: "هفده",
        category: "اعداد",
        description: "عدد هفده در زبان اشاره.",
        images: [""],
        video: "videos/17.mp4"
    },{
        word: "هجده",
        category: "اعداد",
        description: "عدد هجده در زبان اشاره.",
        images: [""],
        video: "videos/18.mp4"
    },{
        word: "نوزده",
        category: "اعداد",
        description: "عدد نوزده در دو نوع زبان اشاره.",
        images: [""],
        video: "videos/19.mp4"
    },{
        word: "بیست",
        category: "اعداد",
        description: "عدد بیست در دو نوع زبان اشاره.",
        images: [""],
        video: "videos/20.mp4"
    },
    {
        word: "سی",
        category: "اعداد",
        description: "عدد سی در دو نوع زبان اشاره.",
        images: [""],
        video: "videos/30.mp4"
    },{
        word: "چهل",
        category: "اعداد",
        description: "عدد چهل در دو نوع زبان اشاره.",
        images: [""],
        video: "videos/40.mp4"
    },{
        word: "پنجاه",
        category: "اعداد",
        description: "عدد پنجاه در دو نوع زبان اشاره.",
        images: [""],
        video: "videos/50.mp4"
    },{
        word: "شصت",
        category: "اعداد",
        description: "عدد شصت در دو نوع زبان اشاره.",
        images: [""],
        video: "videos/60.mp4"
    },{
        word: "هفتاد",
        category: "اعداد",
        description: "عدد هفتاد در دو نوع زبان اشاره.",
        images: [""],
        video: "videos/70.mp4"
    },{
        word: "هشتاد",
        category: "اعداد",
        description: "عدد هشتاد در دو نوع زبان اشاره.",
        images: [""],
        video: "videos/80.mp4"
    },{
        word: "نود",
        category: "اعداد",
        description: "عدد نود در دو نوع زبان اشاره.",
        images: [""],
        video: "videos/90.mp4"
    },{
        word: "صد",
        category: "اعداد",
        description: "عدد صد در زبان اشاره.",
        images: [],
        video: "videos/100.mp4"
    },
    {
        word: "دویست",
        category: "اعداد",
        description: "عدد دویست در زبان اشاره.",
        images: [],
        video: "videos/200.mp4"
    },{
        word: "سیصد",
        category: "اعداد",
        description: "عدد سیصد در زبان اشاره.",
        images: [""],
        video: "videos/300.mp4"
    },{
        word: "چهارصد",
        category: "اعداد",
        description: "عدد چهارصد در زبان اشاره.",
        images: [""],
        video: "videos/400.mp4"
    },{
        word: "پانصد",
        category: "اعداد",
        description: "عدد پانصد در زبان اشاره.",
        images: [""],
        video: "videos/500.mp4"
    },{
        word: "ششصد",
        category: "اعداد",
        description: "عدد ششصد در زبان اشاره.",
        images: [""],
        video: "videos/600.mp4"
    },{
        word: "هفتصد",
        category: "اعداد",
        description: "عدد هفتصد در زبان اشاره.",
        images: [""],
        video: "videos/700.mp4"
    },{
        word: "هشتصد",
        category: "اعداد",
        description: "عدد هشتصد در زبان اشاره.",
        images: [""],
        video: "videos/800.mp4"
    },{
        word: "نهصد",
        category: "اعداد",
        description: "عدد نهصد در زبان اشاره.",
        images: [""],
        video: "videos/900.mp4"
    },{
        word: "هزار",
        category: "اعداد",
        description: "عدد هزار در زبان اشاره.",
        images: [""],
        video: "videos/هزار.mp4"
    },{
        word: "میلیون",
        category: "اعداد",
        description: "عدد میلیون در زبان اشاره.",
        images: [""],
        video: "videos/میلیون.mp4"
    },
    {
        word: "شنبه",
        category: "ایام روز",
        description: "این کلمه برای اشاره به شنبه استفاده می‌شود.",
        images: [""],
        video: "videos/شنبه.mp4"
    },
    {
        word: "یکشنبه",
        category: "ایام روز",
        description: "این کلمه برای اشاره به یکشنبه استفاده می‌شود.",
        images: [""],
        video: "videos/یکشنبه.mp4"
    },{
        word: "دوشنبه",
        category: "ایام روز",
        description: "این کلمه برای اشاره به دوشنبه استفاده می‌شود.",
        images: [""],
        video: "videos/دوشنبه.mp4"
    },{
        word: "سه شنبه",
        category: "ایام روز",
        description: "این کلمه برای اشاره به سه شنبه استفاده می‌شود.",
        images: [""],
        video: "videos/سهشنبه.mp4"
    },{
        word: "چهارشنبه",
        category: "ایام روز",
        description: "این کلمه برای اشاره به چهارشنبه استفاده می‌شود.",
        images: [""],
        video: "videos/چهارشنبه.mp4"
    },{
        word: "پنجشنبه",
        category: "ایام روز",
        description: "این کلمه برای اشاره به پنجشنبه استفاده می‌شود.",
        images: [""],
        video: "videos/پنجشنبه.mp4"
    },{
        word: "جمعه",
        category: "ایام روز",
        description: "این کلمه برای اشاره به جمعه استفاده می‌شود.",
        images: [""],
        video: "videos/جمعه.mp4"
    },
    {
        word: "هفته",
        category: "ایام روز",
        description: "این کلمه برای اشاره به هفته استفاده می‌شود.",
        images: [""],
        video: "videos/هفته.mp4"
    },{
        word: "روز حال",
        category: "ایام روز",
        description: "این کلمه برای اشاره به روز حال استفاده می‌شود.",
        images: [""],
        video: "videos/روزحال.mp4"
    },{
        word: "روز آینده",
        category: "ایام روز",
        description: "این کلمه برای اشاره به روز آینده استفاده می‌شود.",
        images: [""],
        video: "videos/روزآینده.mp4"
    },{
        word: "روز گذشته",
        category: "ایام روز",
        description: "این کلمه برای اشاره به روز گذشته استفاده می‌شود.",
        images: [""],
        video: "videos/روزگدشته.mp4"
    },{
        word: "فردا",
        category: "ایام روز",
        description: "این کلمه برای اشاره به فردا استفاده می‌شود.",
        images: [""],
        video: "videos/فردا.mp4"
    },{
        word: "دیروز",
        category: "ایام روز",
        description: "این کلمه برای اشاره به دیروز استفاده می‌شود.",
        images: [""],
        video: "videos/دیروز.mp4"
    },{
        word: "امروز",
        category: "ایام روز",
        description: "این کلمه برای اشاره به امروز استفاده می‌شود.",
        images: [""],
        video: "videos/امروز.mp4"
    },{
        word: "شب",
        category: "ایام روز",
        description: "این کلمه برای اشاره به شب استفاده می‌شود.",
        images: [""],
        video: "videos/شب.mp4"
    },{
        word: "صبح",
        category: "ایام روز",
        description: "این کلمه برای اشاره به صبح استفاده می‌شود.",
        images: [""],
        video: "videos/صبح.mp4"
    },{
        word: "ظهر",
        category: "ایام روز",
        description: "این کلمه برای اشاره به ظهر استفاده می‌شود.",
        images: [""],
        video: "videos/ظهر.mp4"
    },{
        word: "غروب",
        category: "ایام روز",
        description: "این کلمه برای اشاره به غروب استفاده می‌شود.",
        images: [""],
        video: "videos/غروب.mp4"
    },{
        word: "عصر",
        category: "ایام روز",
        description: "این کلمه برای اشاره به عصر استفاده می‌شود.",
        images: [""],
        video: "videos/عصر.mp4"
    },
];


// یکسان‌سازی متن فارسی برای جست‌وجو
function normalizeText(text) {
    return text
        .replace(/ي/g, "ی")
        .replace(/ك/g, "ک")
        .trim()
        .toLowerCase();
}


// جست‌وجوی کلمات در صفحه اصلی
function searchWord() {
    const searchInput = document.getElementById("searchInput");
    const searchResults = document.getElementById("searchResults");

    if (!searchInput || !searchResults) return;

    const searchText = normalizeText(searchInput.value);

    searchResults.innerHTML = "";

    if (searchText === "") {
        return;
    }

    const results = words.filter(item =>
        normalizeText(item.word).includes(searchText)
    );

    if (results.length === 0) {
        searchResults.innerHTML = "<p>کلمه‌ای پیدا نشد.</p>";
        return;
    }

    results.forEach(item => {
        const link = document.createElement("a");

        link.className = "search-result";
        link.href = "lesson.html?word=" + encodeURIComponent(item.word);
        link.textContent = item.word + " - " + item.category;

        searchResults.appendChild(link);
    });
}
// نمایش دسته‌بندی‌ها و کلمات در صفحه آموزش
function renderLearnPage() {
    const wordList = document.getElementById("wordList");
    const categoryTitle = document.getElementById("categoryTitle");

    if (!wordList || !categoryTitle) return;

    const params = new URLSearchParams(window.location.search);
    const selectedCategory = params.get("category");

    wordList.innerHTML = "";

    if (!selectedCategory) {
        categoryTitle.textContent = "دسته‌بندی‌های آموزش";

        const categories = [...new Set(words.map(item => item.category))];

        categories.forEach(category => {
            const link = document.createElement("a");
            link.className = "category-card";
            link.href = "learn.html?category=" + encodeURIComponent(category);
            link.textContent = category;
            wordList.appendChild(link);
        });

        return;
    }

    categoryTitle.textContent = selectedCategory;

    const categoryWords = words.filter(item =>
        normalizeText(item.category) === normalizeText(selectedCategory)
    );

    if (categoryWords.length === 0) {
        wordList.innerHTML = "<p>کلمه‌ای در این دسته‌بندی وجود ندارد.</p>";
        return;
    }

    categoryWords.forEach(item => {
        const link = document.createElement("a");
        link.className = "word-card";

        link.href = "lesson.html?word=" + encodeURIComponent(item.word)
            + "&category=" + encodeURIComponent(item.category);

        link.textContent = item.word;
        wordList.appendChild(link);
    });
}
// نمایش صفحه اختصاصی هر کلمه

function renderLessonPage() {
    const wordTitle = document.getElementById("wordTitle");
    const wordDescription = document.getElementById("wordDescription");
    const lessonImages = document.getElementById("lessonImages");
    const lessonVideo = document.getElementById("lessonVideo");

    const previousButton = document.getElementById("previousWord");
    const nextButton = document.getElementById("nextWord");

    if (!wordTitle || !wordDescription || !lessonImages || !lessonVideo) return;

    const params = new URLSearchParams(window.location.search);
    const selectedWord = params.get("word");
    const selectedCategory = params.get("category");

    // حذف کلمات تکراری
    const uniqueWords = words.filter((item, index, list) =>
        list.findIndex(word =>
            normalizeText(word.word) === normalizeText(item.word)
        ) === index
    );

    // اگر دسته‌بندی مشخص باشد، فقط کلمات همان دسته نمایش داده شوند
    const lessonList = selectedCategory
        ? uniqueWords.filter(item =>
            normalizeText(item.category) === normalizeText(selectedCategory)
        )
        : uniqueWords;

    let currentIndex = lessonList.findIndex(item =>
        normalizeText(item.word) === normalizeText(selectedWord || "")
    );

    if (currentIndex === -1) {
        wordTitle.textContent = "کلمه پیدا نشد";
        wordDescription.textContent = "لطفاً از صفحه آموزش یک کلمه انتخاب کن.";
        lessonImages.innerHTML = "";
        lessonVideo.innerHTML = "";
        return;
    }

    function showWord() {
        const item = lessonList[currentIndex];

        wordTitle.textContent = item.word;
        wordDescription.textContent = item.description;

// نمایش تصاویر در دسته هجی با دست و اعداد
lessonImages.innerHTML = "";

if (
    (item.category === "هجی با دست" || item.category === "اعداد")
    && item.images
) {

    item.images
        .filter(imagePath => imagePath.trim() !== "")
        .forEach(imagePath => {

            const image = document.createElement("img");

            image.src = imagePath;
            image.alt = "آموزش زبان اشاره " + item.word;

            lessonImages.appendChild(image);
        });
}

       // نمایش ویدئو برای بقیه دسته‌بندی‌ها
lessonVideo.innerHTML = "";

if (item.category !== "هجی با دست" && item.video) {

    const video = document.createElement("video");

    video.src = item.video;
    video.controls = true;
    video.preload = "metadata";
    video.playsInline = true;

    lessonVideo.appendChild(video);
}

        // فعال و غیرفعال کردن دکمه‌ها
        if (previousButton) {
            previousButton.disabled = currentIndex === 0;
        }

        if (nextButton) {
            nextButton.disabled = currentIndex === lessonList.length - 1;
        }
    }

    // کلمه قبلی
    if (previousButton) {
        previousButton.onclick = function () {
            if (currentIndex > 0) {
                currentIndex--;
                showWord();
            }
        };
    }

    // کلمه بعدی
    if (nextButton) {
        nextButton.onclick = function () {
            if (currentIndex < lessonList.length - 1) {
                currentIndex++;
                showWord();
            }
        };
    }

    showWord();
}

// اجرای توابع متناسب با صفحه بازشده
document.addEventListener("DOMContentLoaded", function () {
    renderLearnPage();
    renderLessonPage();
});