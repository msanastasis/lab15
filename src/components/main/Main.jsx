import { Outlet } from "react-router";
import style from "./Main.module.css";
import cat from "../../img/cat.jpg";

export const Main = () => {
  return (
    <main className={style.main}>
      <section className={style.section}>
        <div className={style.img_box}>
          <img src={cat} alt="cat" />
        </div>
      </section>
      <article className={style.article}>
        <Outlet />
      </article>
      <aside className={style.aside}>
        <h2>Тег Aside</h2>
        <p>Леонтьева Анастасия Юрьевна</p>
      </aside>
    </main>
  );
};
