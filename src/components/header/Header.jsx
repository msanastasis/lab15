import style from "./Header.module.css";
import { Link } from "react-router";

export const Header = () => {
  return (
    <header className={style.header}>
      <Link to="news" className={style.link}>
        Новости
      </Link>
      <Link to="about" className={style.link}>
        О проекте
      </Link>
      <Link to="contacts" className={style.link}>
        Контакты
      </Link>
    </header>
  );
};
