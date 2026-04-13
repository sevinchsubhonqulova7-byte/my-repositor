import { AppData } from './types';

export const INITIAL_DATA: AppData = {
  subjects: [
    { id: '1', name: 'Matematika', description: 'Mantiqiy fikrlash va hisoblash qobiliyatini rivojlantirish.', fullDescription: 'Matematika kursi asosiy arifmetikadan boshlab murakkab algebra va geometriya mavzularigacha qamrab oladi. Darslarimizda mantiqiy masalalar va olimpiada darajasidagi misollar yechiladi.', teacherExperience: '10+ yil', icon: 'Calculator' },
    { id: '2', name: 'Fizika', description: 'Tabiat qonuniyatlarini chuqur o\'rganish va amaliy tajribalar.', fullDescription: 'Fizika kursi mexanika, termodinamika, elektrodinamika va kvant fizikasi bo\'limlarini o\'z ichiga oladi. Nazariy bilimlar laboratoriya ishlari bilan mustahkamlanadi.', teacherExperience: '8 yil', icon: 'Zap' },
    { id: '3', name: 'Kimyo', description: 'Moddalar tarkibi va reaksiyalar olamiga sayohat.', fullDescription: 'Anorganik va organik kimyo asoslari, kimyoviy reaksiyalar va laboratoriya tajribalari. Tibbiyot va texnika yo\'nalishlariga tayyorgarlik ko\'ruvchilar uchun ideal.', teacherExperience: '12 yil', icon: 'Beaker' },
    { id: '4', name: 'Ingliz tili', description: 'Xalqaro muloqot tili va IELTS imtihonlariga tayyorgarlik.', fullDescription: 'General English va IELTS kurslari. Speaking, Listening, Reading va Writing ko\'nikmalarini xalqaro standartlar asosida rivojlantirish.', teacherExperience: '7 yil', icon: 'Languages' },
    { id: '5', name: 'Rus tili', description: 'Grammatika va so\'zlashuv ko\'nikmalarini mukammallashtirish.', fullDescription: 'Rus tilida ravon so\'zlashish, to\'g\'ri yozish va adabiy til me\'yorlarini o\'rganish. Maktab va oliy o\'quv yurtlariga tayyorgarlik.', teacherExperience: '15 yil', icon: 'BookOpen' },
    { id: '6', name: 'Informatika', description: 'Dasturlash asoslari va zamonaviy IT texnologiyalari.', fullDescription: 'Algoritmlash, Python va C++ dasturlash tillari, ma\'lumotlar bazasi va kompyuter savodxonligi darslari.', teacherExperience: '5 yil', icon: 'Code' },
    { id: '7', name: 'Biologiya', description: 'Tirik tabiat va inson organizmi sirlari.', fullDescription: 'Botanika, zoologiya, anatomiya va genetika bo\'limlari. Tibbiyot oliygohlariga kirish imtihonlariga chuqurlashtirilgan tayyorgarlik.', teacherExperience: '9 yil', icon: 'Dna' },
    { id: '8', name: 'Tarix', description: 'O\'tmish saboqlari va buyuk sivilizatsiyalar tarixi.', fullDescription: 'O\'zbekiston va jahon tarixi, muhim sanalar, shaxslar va voqealar tahlili. Abituriyentlar uchun maxsus dastur.', teacherExperience: '11 yil', icon: 'History' },
  ],
  courses: [
    { id: '1', name: 'Boshlang\'ich guruh (0-dan)', duration: '6 oy', price: '400,000 so\'m', lessonsPerWeek: '3 marta', description: 'Asosiy bilimlarni egallash uchun mo\'ljallangan.' },
    { id: '2', name: 'O\'rta guruh', duration: '8 oy', price: '500,000 so\'m', lessonsPerWeek: '3 marta', description: 'Bilimlarni chuqurlashtirish va mustahkamlash.' },
    { id: '3', name: 'Intensiv guruh', duration: '4 oy', price: '700,000 so\'m', lessonsPerWeek: '5 marta', description: 'Imtihonlarga tezkor va sifatli tayyorgarlik.' },
    { id: '4', name: 'Premium individual', duration: 'Moslashuvchan', price: '1,500,000 so\'m', lessonsPerWeek: 'Kelishilgan holda', description: 'Shaxsiy yondashuv va maksimal natija.' },
  ],
  teachers: [
    { id: '1', name: 'Ali Valiyev', subject: 'Matematika', experience: '12 yil', rating: 5, image: 'https://picsum.photos/seed/teacher1/400/500' },
    { id: '2', name: 'Malika Karimova', subject: 'Ingliz tili', experience: '8 yil', rating: 4.9, image: 'https://picsum.photos/seed/teacher2/400/500' },
    { id: '3', name: 'Jasur Ahmedov', subject: 'Fizika', experience: '10 yil', rating: 4.8, image: 'https://picsum.photos/seed/teacher3/400/500' },
    { id: '4', name: 'Nigora Sobirova', subject: 'Rus tili', experience: '15 yil', rating: 5, image: 'https://picsum.photos/seed/teacher4/400/500' },
  ],
  contactInfo: {
    phone: '+998 90 123 45 67',
    address: 'Toshkent sh., Chilonzor tumani, 5-kvartal',
    workingHours: 'Dushanba–Shanba: 08:00–20:00',
  },
  stats: {
    students: '1500+',
    subjects: '12+',
    successRate: '95%',
    experience: '10+ yil',
  },
  heroImage: 'https://picsum.photos/seed/academy/1200/800',
  adminCredentials: {
    login: 'aliacademy_admin',
    password: 'Ali@2024#secure',
  },
  messages: [],
};
