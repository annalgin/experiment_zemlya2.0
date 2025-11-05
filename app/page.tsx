"use client";

import Button from "./components/ui/Button";
import Header from "./components/ui/Header";
import Hero from "./components/sections/Hero";
import Modal from "./components/ui/Modal";
import { useState } from "react";
import ContactForm from "./components/forms/ContactForm";
import Card from "./components/ui/Card";

export default function Home() {
  const handleLogin = (data: {
    email: string;
    password: string;
    remember: boolean;
  }) => {
    console.log("Вход:", data);
  };
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="sticky top-0 z-50 bg-gradient-to-br from-blue-200 to-green-300">
      <Header
        actions={
          <>
            <div className="flex gap-4">
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  const element = document.getElementById("target-task");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Задача участников
              </Button>

              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  const element = document.getElementById("target-inter");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Интерактивность
              </Button>
         
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  const element = document.getElementById("target-eks");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Команда экспертов
              </Button>
              
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  const element = document.getElementById("target-hero");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Потенциал программы
              </Button>
            </div>
            <div className="ml-auto">
            <Button variant="primary" size="sm" onClick={() => setIsOpen(true)}>
              Подать заявку
            </Button>
            </div>
            <Modal
              isOpen={isOpen}
              onClose={() => setIsOpen(false)}
              title="Заявка"
            >
              <ContactForm
                onSubmit={(data) => {
                  console.log("Данные сообщения:", data);
                }}
              />
            </Modal>
          </>
        }
      />
      </div>
      <Hero
        title="Эксперимент: Земля 2.0"
        description={
          <p>
            <strong>
              <span className="text-2xl font-bold">
                «Лаборатория будущего под открытым небом»
              </span>
            </strong>
            <br />
            Мы представляем Вам новое телевизионное шоу, в котором группа из 10
            участников (разного возраста, профессий и взглядов) отправляется
            жить на несколько недель в полностью автономный «микрогород
            будущего» — специально построенный экопосёлок, где всё устроено по
            принципам устойчивого развития:
          </p>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 container mx-auto p-4">
        <Card
          title="Энергия"
          description="Только солнечная, ветровая и биогаз"
          image="/images/energy.jpg"
          imageMode="contain"
        />
        <Card
          title="Вода"
          description="Замкнутый цикл очистки и повторного использования"
          image="/images/woter.jpg"
          imageMode="contain"
        />
        <Card
          title="Еда"
          description="Выращивается на вертикальных фермах и в теплицах"
          image="/images/ferma.jpg"
          imageMode="contain"
        />
        <Card
          title="Транспорт"
          description="Электрический или велосипедный"
          image="/images/electrocar.jpg"
          imageMode="contain"
        />
        <Card
          title="Отходы"
          description="Сортируются и перерабатываются на 99%"
          image="/images/otxod.jpg"
          imageMode="contain"
        />
        <Card
          title="Красивая природа"
          description="Живописные пейзажи и удивительные места"
          image="/images/priroda.jpg"
          imageMode="contain"
        />
      </div>
      <Hero
        id="target-task"
        title=""
        description={
          <p>
            <strong>
              <span className="text-2xl font-bold">
                Задача участников заключается в том, что они должны:
              </span>
            </strong>
          </p>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 container mx-auto p-4">
        <Card
          title="Поддерживать психологическое и эмоциональное благополучие"
          description="Организовывать досуг, помогать друг другу справляться со стрессом, скукой или разногласиями"
          image="/images/podderjka.jpg"
          imageMode="contain"
        />
        <Card
          title="Развивать внутреннюю «экономику»"
          description="Ввести систему обмена трудом или баллами, не исползуя привычную валюту; организовать мини-производства"
          image="/images/economika.webp"
          imageMode="contain"
        />
        <Card
          title="Выстроить систему самоуправления"
          description="Принимать коллективные решения методом консенсуса или голосования"
          image="/images/konsensys.jpg"
          imageMode="contain"
        />
        <Card
          title="Приспособиться"
          description="Организовать повседневную жизнь по принципам устойчивого развития"
          image="/images/jizn.jpg"
          imageMode="contain"
        />
      </div>
      <Hero
        id="target-inter"
        title=""
        description={
          <p>
            <strong>
              <span className="text-4xl font-bold">Интерактивность</span>
            </strong>
            <br />
            <br />
            <strong>
              <span className="text-2xl">Зрители через приложение могут:</span>
            </strong>
          </p>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 container mx-auto p-4">
        <Card
          title="Голосовать за решения"
          background="bg-gradient-to-br from-blue-50 to-green-100"
          className="border-4 border-green-100 rounded-lg"
        />
        <Card
          title="Предлагать вызовы участникам"
          background="bg-gradient-to-br from-blue-50 to-green-100"
          className="border-4 border-green-100 rounded-lg"
        />
        <Card
          title="Предлагать идеи для будущих сезонов"
          background="bg-gradient-to-br from-blue-50 to-green-100"
          className="border-4 border-green-100 rounded-lg"
        />
        <Card
          title="Выполнять задания, предложенные в приложении"
          background="bg-gradient-to-br from-blue-50 to-green-100"
          className="border-4 border-green-100 rounded-lg"
        />
      </div>
      <Hero
        id="target-eks"
        title=""
        description={
          <p>
            <span className="text-3xl font-bold">Команда экспертов</span>
            <br />
            На протяжении всего эксперимента команда независимых экспертов
            наблюдает за происходящим в «микрогороде будущего» — не как судьи, а
            как наставники и проводники в мире устойчивого будущего. Их роль —
            объяснять и вдохновлять. В экспертную группу входят:
          </p>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 container mx-auto p-4">
        <Card
          title="Эколог / климатолог"
          description=""
          image="/images/ecolog.webp"
          imageMode="contain"
        />
        <Card
          title="Социальный психолог / фасилитатор"
          description=""
          image="/images/psixolog.jpg"
          imageMode="contain"
        />
        <Card
          title="Урбанист"
          description=""
          image="/images/yrbanist.png"
          imageMode="contain"
        />
        <Card
          title="Футуролог / технологический этик"
          description=""
          image="/images/fytyrolog.webp"
          imageMode="contain"
        />
      </div>
      <Hero
        title=""
        description={
          <div>
            <p className="text-left">
              <span className="text-2xl">
                Эксперты комментируют ключевые моменты выпуска. После каждого
                дня в «микрогороде будущего» они обсуждают:
              </span>
            </p>
            <ul className="list-disc text-left mt-4 inline-block text-start ml-6">
              <li>Что сработало, а что — нет?</li>
              <li>
                Какие решения были рациональными, а какие были приняты на
                эмоциях?
              </li>
              <li>
                Что зрители могут выделить для себя — даже если живут в
                мегаполисе?
              </li>
              <li>Были ли «непредвиденные побочные эффекты» хороших идей?</li>
              <li>
                Изменились ли их взгляды на «нормальную» жизнь после нескольких
                дней в автономии?
              </li>
            </ul>
          </div>
        }
      />
      <div className="container mx-auto p-4"></div>
      <Hero
        id="target-hero"
        title=""
        description={
          <div>
            <p className="text-left">
              <span className="text-3xl">
                Программа «Эксперимент: Земля 2.0» выходит за рамки
                развлекательного формата и обладает значительным социальным,
                образовательным и коммерческим потенциалом.
              </span>
              <br />
              <br />
              <span className="text-2xl font-bold">Социальное влияние:</span>
              <br />
              <ul className="list-disc text-left mt-4 inline-block text-start ml-6">
                <li>
                  <strong>Просветительская миссия:</strong> Шоу делает темы
                  устойчивого развития, экологии и рационального потребления
                  доступными и понятными для широкой аудитории — без
                  морализаторства и «зелёного фанатизма».
                </li>
                <li>
                  <strong>Изменение поведения:</strong> Зрители начинают
                  внедрять простые практики в повседневную жизнь — от сортировки
                  мусора до снижения потребления энергии, вдохновляясь реальными
                  примерами.
                </li>
                <li>
                  <strong>Формирование новой нормы:</strong> Программа
                  способствует популяризации «ответственного образа жизни» как
                  стиля, а не жертвы.
                </li>
              </ul>
              <br />
              <br />
              <span className="text-2xl font-bold">
                Образовательные возможности
              </span>
              <br />
              <ul className="list-disc text-left mt-4 inline-block text-start ml-6">
                <li>
                  <strong>Школьные и студенческие программы:</strong> Материалы
                  шоу могут использоваться в курсах по экологии, социологии,
                  гражданскому образованию и урбанистике.
                </li>
                <li>
                  <strong>Спецпроекты с вузами и НКО:</strong> Совместные
                  лекции, воркшопы, онлайн-курсы на основе кейсов из выпусков.
                </li>
                <li>
                  <strong>Интерактивные платформы:</strong> Мобильное приложение
                  с «экологическим челленджем», где зрители повторяют
                  эксперименты из шоу у себя дома.
                </li>
              </ul>
              <br />
              <br />
              <span className="text-2xl font-bold">
                Коммерческие и медиавозможности
              </span>
              <br />
              <ul className="list-disc text-left mt-4 inline-block text-start ml-6">
                <li>
                  <strong>Брендированные партнёрства:</strong> Сотрудничество с
                  экотехнологическими компаниями, производителями солнечных
                  панелей, биоразлагаемой упаковки, органических продуктов и
                  устойчивой моды — не в формате навязчивой рекламы, а через
                  демонстрацию реального применения.
                </li>
                <li>
                  <strong>Франчайзинг и международные адаптации:</strong> Формат
                  легко адаптируется под локальные условия — от скандинавских
                  эко-коммун до азиатских вертикальных ферм.
                </li>
              </ul>
              <br />
              <br />
              <span className="text-2xl font-bold">Долгосрочное развитие</span>
              <br />
              <ul className="list-disc text-left mt-4 inline-block text-start ml-6">
                <li>
                  <strong>Сезонность:</strong> Каждый сезон может фокусироваться
                  на новом аспекте устойчивости — например, «Энергия», «Еда»,
                  «Сообщество», «Цифровая автономия» и так дале.
                </li>
                <li>
                  <strong>Реальные прототипы:</strong> «Микрогород будущего» из
                  шоу может исполнять роль образовательного центра или
                  эко-резиденцией для волонтёров и стартапов.
                </li>
              </ul>
              <br />
              <br />
              <span className="text-2xl font-bold">Медийная уникальность</span>
              <br />
              <ul className="list-disc text-left mt-4 inline-block text-start ml-6">
                <li>
                  На фоне традиционных реалити-шоу (основанных на конфликтах,
                  романах или выживании) «Земля 2.0» предлагает новый нарратив —
                  о сотрудничестве, разумном потреблении и надежде.
                </li>
                <li>
                  Программа следуетет глобальным тенденциям: ESG, цели
                  устойчивого развития ООН (SDGs), «зелёная» повестка.
                </li>
              </ul>
              <br />
            </p>
          </div>
        }
      />

      <div className="container mx-auto p-4"></div>
      <Hero
        title=""
        description={
          <p>
            <strong>«Эксперимент: Земля 2.0»</strong> — это не просто шоу, а
            культурный проект, способный вдохновить, просветить, а так же изменить
            повседневную жизнь тысяч зрителей. И Вы можете поучавствовать в нём через приложение или подав 
            заявку, чтобы стать участником следующего сезона.
          </p>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 container mx-auto p-4"></div>
    </>
  );
}
