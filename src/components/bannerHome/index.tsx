import Button from "../button";
import styles from "./bannerHome.module.css";

export function BannerHome() {
  return (
    <section className={styles.banner}>
      <div className={styles.content}>
      <img className={styles.image} src="/src/assets/img/img-hero.png" alt="" />
      <div className={styles.text}>
        <h1 className={styles.title}>Hora de abraçar seu</h1>
        <h1 className={styles.subtitle}>lado geek!</h1>
        <Button type="submit">
          Ver as novidades!
        </Button>
      </div>
      </div>
    </section>
  );
}
