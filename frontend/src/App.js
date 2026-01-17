import { useState, useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Данные услуг
const services = [
  {
    id: 1,
    title: "Иглоукалывание (акупунктура)",
    description: "Древнейший метод китайской медицины. Тонкие иглы воздействуют на биологически активные точки тела, восстанавливая энергетический баланс и активируя естественные механизмы исцеления организма.",
    tags: ["Снятие боли", "Улучшение кровообращения"],
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Лечебный массаж Туйна",
    description: "Традиционный китайский массаж, сочетающий глубокое разминание мышц, работу с энергетическими меридианами и мануальную терапию для комплексного оздоровления.",
    tags: ["Лечение суставов", "Снятие мышечного напряжения"],
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Фитотерапия",
    description: "Индивидуально подобранные травяные сборы по рецептам китайской медицины. Более 5000 лет опыта использования лечебных растений для восстановления здоровья.",
    tags: ["Укрепление иммунитета", "Очищение организма"],
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    title: "Баночная терапия",
    description: "Древняя методика с использованием вакуумных банок для улучшения кровообращения, снятия мышечного напряжения и детоксикации организма.",
    tags: ["Детоксикация", "Улучшение кожи"],
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=400&h=300&fit=crop"
  },
  {
    id: 5,
    title: "Стоматология",
    description: "Современные стоматологические услуги с использованием передовых технологий: имплантация, протезирование, эстетическая стоматология по доступным ценам.",
    tags: ["Имплантация", "Протезирование"],
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=300&fit=crop"
  },
  {
    id: 6,
    title: "Кардиология",
    description: "Полная диагностика сердечно-сосудистой системы на современном оборудовании. Консультации ведущих кардиологов и индивидуальные программы лечения.",
    tags: ["Диагностика", "Профилактика"],
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=300&fit=crop"
  }
];

// Данные косметологических услуг
const cosmetologyServices = [
  {
    id: 1,
    title: "Омоложение лица",
    description: "Комплексные программы омоложения с использованием передовых китайских методик и современных технологий.",
    price: "от 5000 ¥",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Лазерная косметология",
    description: "Удаление пигментации, шрамов, морщин с помощью лазерных технологий последнего поколения.",
    price: "от 3000 ¥",
    image: "https://images.unsplash.com/photo-1612908689306-dd3b8a26be69?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Инъекционная косметология",
    description: "Ботокс, филлеры, биоревитализация от сертифицированных специалистов.",
    price: "от 2000 ¥",
    image: "https://images.unsplash.com/photo-1598524374912-6b0b0bda5e97?w=400&h=300&fit=crop"
  }
];

// Данные туров
const tours = [
  {
    id: 1,
    title: "Базовый тур",
    duration: "5 дней / 4 ночи",
    price: "от 35 000 ₽",
    includes: ["Трансфер", "Проживание 3*", "Диагностика", "3 процедуры"],
    popular: false
  },
  {
    id: 2,
    title: "Оздоровительный тур",
    duration: "7 дней / 6 ночей",
    price: "от 55 000 ₽",
    includes: ["Трансфер", "Проживание 4*", "Полная диагностика", "7 процедур", "Экскурсии"],
    popular: true
  },
  {
    id: 3,
    title: "Премиум тур",
    duration: "10 дней / 9 ночей",
    price: "от 85 000 ₽",
    includes: ["VIP трансфер", "Проживание 5*", "Расширенная диагностика", "15 процедур", "Персональный гид"],
    popular: false
  }
];

// Галерея изображений
const galleryImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&h=400&fit=crop", title: "Клиника" },
  { id: 2, src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=400&fit=crop", title: "Процедурный кабинет" },
  { id: 3, src: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&h=400&fit=crop", title: "Спа центр" },
  { id: 4, src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&h=400&fit=crop", title: "Отель" },
  { id: 5, src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop", title: "Хуньчунь" },
  { id: 6, src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&h=400&fit=crop", title: "Природа Китая" }
];

// Навигация
const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Главная" },
    { path: "/treatment", label: "Лечение" },
    { path: "/cosmetology", label: "Косметология" },
    { path: "/tours", label: "Туры" },
    { path: "/gallery", label: "Галерея" },
    { path: "/about", label: "О нас" },
    { path: "/contacts", label: "Контакты" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-emerald-500">Аллегро</span>
            <span className="text-sm text-gray-500">медицинский туризм</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? "text-emerald-500"
                    : "text-gray-600 hover:text-emerald-500"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="block py-2 text-gray-600 hover:text-emerald-500"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

// Hero секция
const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900 text-white">
    <div className="absolute inset-0 bg-black/30"></div>
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <div className="inline-block bg-emerald-500/90 text-white px-6 py-2 rounded-full text-sm mb-8">
        🌿 Медицинский туризм в Китай
      </div>
      <h1 className="text-5xl md:text-7xl font-bold mb-4">
        Компания <span className="text-emerald-400">Аллегро</span>
      </h1>
      <p className="text-xl md:text-2xl mb-4">
        Экскурсии и лечение в славном городе <span className="text-emerald-400">Хуньчунь</span>
      </p>
      <p className="text-gray-300 mb-8">
        Восточная медицина • Косметология • Стоматология • Диагностика
      </p>
      
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 max-w-2xl mx-auto">
        <p className="text-lg">
          «Каждому туристу — <span className="text-emerald-400">индивидуальный подход</span> и персональная программа лечения»
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to="/contacts"
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-full font-medium transition-colors"
        >
          Бесплатная консультация
        </Link>
        <Link
          to="/treatment"
          className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-medium transition-colors border border-white/30"
        >
          Узнать о лечении
        </Link>
      </div>
    </div>
    
    {/* Scroll indicator */}
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  </section>
);

// Карточка услуги
const ServiceCard = ({ service }) => (
  <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
    <div className="h-48 overflow-hidden">
      <img
        src={service.image}
        alt={service.title}
        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
      />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{service.description}</p>
      <div className="flex flex-wrap gap-2">
        {service.tags.map((tag, index) => (
          <span
            key={index}
            className="text-xs px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-200"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

// Секция услуг
const ServicesSection = () => (
  <section className="py-20 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Методы лечения
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Мы предлагаем проверенные временем методики традиционной китайской медицины
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  </section>
);

// Главная страница
const Home = () => (
  <>
    <Hero />
    <ServicesSection />
    
    {/* Why Us Section */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Почему выбирают нас?
          </h2>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { icon: "🏥", title: "Проверенные клиники", desc: "Сотрудничаем только с лицензированными медицинскими центрами" },
            { icon: "👨‍⚕️", title: "Опытные врачи", desc: "Специалисты с многолетним опытом работы" },
            { icon: "💰", title: "Доступные цены", desc: "Стоимость лечения в 2-3 раза ниже, чем в России" },
            { icon: "🌏", title: "Полное сопровождение", desc: "Переводчик и куратор на всё время пребывания" }
          ].map((item, index) => (
            <div key={index} className="text-center p-6">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA Section */}
    <section className="py-16 bg-emerald-500 text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Готовы к путешествию за здоровьем?</h2>
        <p className="mb-8 text-emerald-100">Оставьте заявку и получите бесплатную консультацию</p>
        <Link
          to="/contacts"
          className="inline-block bg-white text-emerald-600 px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-colors"
        >
          Связаться с нами
        </Link>
      </div>
    </section>
  </>
);

// Страница лечения
const Treatment = () => (
  <div className="pt-20">
    <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">Лечение в Китае</h1>
        <p className="text-emerald-100 max-w-2xl">
          Традиционная китайская медицина — это тысячелетний опыт исцеления, объединённый с современными технологиями
        </p>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  </div>
);

// Страница косметологии
const Cosmetology = () => (
  <div className="pt-20">
    <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">Косметология</h1>
        <p className="text-pink-100 max-w-2xl">
          Передовые косметологические процедуры в лучших клиниках Хуньчуня
        </p>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-3 gap-8">
        {cosmetologyServices.map((service) => (
          <div key={service.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <img src={service.image} alt={service.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{service.description}</p>
              <p className="text-emerald-500 font-bold">{service.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Страница туров
const Tours = () => (
  <div className="pt-20">
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">Туры в Хуньчунь</h1>
        <p className="text-blue-100 max-w-2xl">
          Выберите подходящий тур для вашего оздоровительного путешествия
        </p>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-3 gap-8">
        {tours.map((tour) => (
          <div
            key={tour.id}
            className={`bg-white rounded-2xl shadow-lg overflow-hidden relative ${
              tour.popular ? "ring-2 ring-emerald-500" : ""
            }`}
          >
            {tour.popular && (
              <div className="absolute top-4 right-4 bg-emerald-500 text-white text-xs px-3 py-1 rounded-full">
                Популярный
              </div>
            )}
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{tour.title}</h3>
              <p className="text-gray-500 mb-4">{tour.duration}</p>
              <p className="text-3xl font-bold text-emerald-500 mb-6">{tour.price}</p>
              <ul className="space-y-2 mb-6">
                {tour.includes.map((item, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <svg className="w-5 h-5 text-emerald-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/contacts"
                className="block w-full text-center bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-full font-medium transition-colors"
              >
                Забронировать
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Страница галереи
const Gallery = () => (
  <div className="pt-20">
    <div className="bg-gradient-to-r from-purple-600 to-violet-600 text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">Галерея</h1>
        <p className="text-purple-100 max-w-2xl">
          Фотографии наших клиник, процедур и красивых мест Хуньчуня
        </p>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {galleryImages.map((image) => (
          <div key={image.id} className="relative group overflow-hidden rounded-2xl">
            <img
              src={image.src}
              alt={image.title}
              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white font-medium">{image.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Страница о нас
const About = () => (
  <div className="pt-20">
    <div className="bg-gradient-to-r from-gray-700 to-gray-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">О компании Аллегро</h1>
        <p className="text-gray-300 max-w-2xl">
          Ваш надёжный партнёр в мире медицинского туризма
        </p>
      </div>
    </div>
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="prose prose-lg max-w-none">
        <p className="text-gray-600 mb-6">
          Компания «Аллегро» специализируется на организации медицинских туров в город Хуньчунь (Китай) с 2015 года. 
          За это время мы помогли тысячам клиентов получить качественное лечение по доступным ценам.
        </p>
        <p className="text-gray-600 mb-6">
          Мы сотрудничаем только с проверенными медицинскими учреждениями, имеющими все необходимые лицензии 
          и сертификаты. Наши врачи — это специалисты с многолетним опытом работы в области традиционной 
          китайской медицины и современных методов лечения.
        </p>
        <div className="grid md:grid-cols-3 gap-8 my-12">
          <div className="text-center">
            <div className="text-4xl font-bold text-emerald-500 mb-2">8+</div>
            <div className="text-gray-600">Лет опыта</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-emerald-500 mb-2">5000+</div>
            <div className="text-gray-600">Довольных клиентов</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-emerald-500 mb-2">15+</div>
            <div className="text-gray-600">Партнёрских клиник</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Страница контактов
const Contacts = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <div className="pt-20">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Контакты</h1>
          <p className="text-emerald-100 max-w-2xl">
            Свяжитесь с нами для бесплатной консультации
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Оставить заявку</h2>
            {isSubmitted && (
              <div className="mb-6 p-4 bg-emerald-100 text-emerald-700 rounded-lg">
                Спасибо! Мы свяжемся с вами в ближайшее время.
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Ваше имя</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Телефон</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Сообщение</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-medium transition-colors"
              >
                Отправить заявку
              </button>
            </form>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Наши контакты</h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">📞</span>
                </div>
                <div>
                  <h3 className="font-medium text-gray-800">Телефон</h3>
                  <p className="text-gray-600">+7 (XXX) XXX-XX-XX</p>
                  <p className="text-gray-600">+86 XXX XXXX XXXX</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">✉️</span>
                </div>
                <div>
                  <h3 className="font-medium text-gray-800">Email</h3>
                  <p className="text-gray-600">info@allegro-tour.ru</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">📍</span>
                </div>
                <div>
                  <h3 className="font-medium text-gray-800">Адрес</h3>
                  <p className="text-gray-600">Китай, г. Хуньчунь</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">💬</span>
                </div>
                <div>
                  <h3 className="font-medium text-gray-800">Мессенджеры</h3>
                  <p className="text-gray-600">WhatsApp, Telegram, WeChat</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Footer
const Footer = () => (
  <footer className="bg-gray-900 text-white py-12">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid md:grid-cols-4 gap-8 mb-8">
        <div>
          <h3 className="text-2xl font-bold text-emerald-400 mb-4">Аллегро</h3>
          <p className="text-gray-400 text-sm">
            Медицинский туризм в Китай. Экскурсии и лечение в городе Хуньчунь.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Услуги</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><Link to="/treatment" className="hover:text-emerald-400">Лечение</Link></li>
            <li><Link to="/cosmetology" className="hover:text-emerald-400">Косметология</Link></li>
            <li><Link to="/tours" className="hover:text-emerald-400">Туры</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Компания</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><Link to="/about" className="hover:text-emerald-400">О нас</Link></li>
            <li><Link to="/gallery" className="hover:text-emerald-400">Галерея</Link></li>
            <li><Link to="/contacts" className="hover:text-emerald-400">Контакты</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Контакты</h4>
          <p className="text-gray-400 text-sm">+7 (XXX) XXX-XX-XX</p>
          <p className="text-gray-400 text-sm">info@allegro-tour.ru</p>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
        © 2025 Компания Аллегро. Все права защищены.
      </div>
    </div>
  </footer>
);

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <ScrollToTop />
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/treatment" element={<Treatment />} />
          <Route path="/cosmetology" element={<Cosmetology />} />
          <Route path="/tours" element={<Tours />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
