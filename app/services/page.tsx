import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import IconWithBadge from "../components/ui/IconWithBadge";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-4">Наши услуги</h1>
        <p className="text-xl text-gray-600 text-center mb-12">
          Мы предлагаем лучшие решения для вашего бизнеса
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            title="Находим виновников происшествия"
            description="С помощью недоступных обычным людям сил"
            //buttonText="Подробнее"
          />
          <Card
            title="Проводим проверку"
            description="Каждый медиум подтверждвет свою сверхспособность"
            //buttonText="Подробнее"
          />
          <Card
            title="Отвечаем на вопросы, которые могли у Вас возникнуть"
            description="Диалог проходит индивидуально, если информация слишком личная"
            //buttonText="Подробнее"
          />
        </div>
        {/* <div>
          <Badge variant="success">Готово!</Badge>

          <IconWithBadge icon={<Bell className="w-6 h-6" />} count={5} />
        </div> */}
      </div>
    </div>
  );
}
