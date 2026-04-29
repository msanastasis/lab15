import { Link } from "react-router";
import style from "./NotFound.module.css";

export const NotFound = () => {
  return (
    <section
      style={{ marginTop: 100, textAlign: "center", display: "grid", gap: 25 }}
    >
      <h1>Ooops</h1>
      <p style={{ fontSize: 20 }}>Данной страницы не найдено</p>
      <Link to="/" className={style.button}>
        Вернуться на главную
      </Link>
    </section>
  );
};
