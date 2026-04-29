import { Header, Footer, Main } from "../";
import style from "./HomeLayout.module.css";

export const HomeLayout = () => {
  return (
    <div className={style.container}>
      <Header />
      <Main />
      <Footer />
    </div>
  );
};
