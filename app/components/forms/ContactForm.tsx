"use client";

import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Select from "../ui/Select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Modal from "../ui/Modal";
import Card from "../ui/Card";

interface ContactFormProps {
  onSubmit?: (data: {
    name: string;
    email: string;
    age: string;
    gender: string;
    mj: string;
    prof: string;
    zd: string;
  }) => void;
}

export default function ContactForm({ onSubmit }: ContactFormProps) {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState('');
  const [mj, setMj] = useState("");
  const [prof, setProf] = useState("");
  const [zd, setZd] = useState("");
  const [isOpen, setIsOpen] = useState(false);

   const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({ name, email, age, gender, mj, prof, zd });
    }
    setIsOpen(true);
    };

  return (
    <>
    <form onSubmit={handleSubmit} className="space-y-4 w-full">
      <Input
        label="Имя"
        placeholder="Иван"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <Input
        type="email"
        label="Email"
        placeholder="example@mail.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Дата рождения
        </label>
        <DatePicker
          selected={startDate}
          onChange={(date) => setStartDate(date)}
          dateFormat="dd.MM.yyyy"
          placeholderText="дд.мм.гггг" 
          className={`
            w-96 px-4 py-2 text-left bg-white border rounded-lg
            transition-all
            ${isOpen ? "border-blue-500 ring-2 ring-blue-200" : "border-gray-300"}
            focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none
            transition-all"
          `}
          required
        />
      </div>

      <Select 
        label="Пол"
        options={["Мужской", "Женский"]}
        value={gender}
        onChange={setGender}
        placeholder="Пол"
        required
      />

      <Select 
        label="Где Вы проживаете?"
        options={["Город","Посёлок городского типа", "Посёлок", "Деревня"]}
        value={mj}
        onChange={setMj}
        placeholder="Выберите"
        required
      />

      <Input
        label="Профессия и сфера деятельности"
        placeholder="Специальность / Место учёбы / Место работы"
        value={prof}
        onChange={(e) => setProf(e.target.value)}
        required
      />

      <div className="w-full">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Физическая форма и ограничения по здоровью <span className="text-red-500">*</span>
        </label>
        <textarea
          value={zd}
          onChange={(e) => setZd(e.target.value)}
          placeholder="Важно для обеспечения безопасности в условиях автономного проживания"
          required
          rows={5}
          className={`
            w-full px-4 py-2 text-left bg-white border rounded-lg
            transition-all
            ${isOpen ? "border-blue-500 ring-2 ring-blue-200" : "border-gray-300"}
            focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none
            transition-all"
          `}
        />
      </div>
      <div className="flex justify-center">
      <Button variant="primary" size="md" onClick={() => setIsOpen(true)}>
        Отправить
      </Button>
      </div>
      </form>
        <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Ваша анкета"
      >
        <div className="space-y-2">
          <p><strong>Имя:</strong> {name}</p>
          <p><strong>Email:</strong> {email}</p>
          <p><strong>Дата рождения:</strong> {age}</p>
          <p><strong>Пол:</strong> {gender}</p>
          <p><strong>Место жительства:</strong> {mj}</p>
          <p><strong>Профессия:</strong> {prof}</p>
          <p><strong>Здоровье:</strong> {zd}</p>
        </div>

        <div className="flex gap-3 justify-center mt-4">
          <Button variant="primary" onClick={() => setIsOpen(false)}>
            Подтвердить
          </Button>
        </div>
      </Modal>
    </>
  );
}