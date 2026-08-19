import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Kako Archi</h1>
      <p className={styles.subtitle}>
        Votre plateforme de formation interactive en architecture d'intérieur.
        Le programme va débuter très bientôt.
      </p>
    </main>
  );
}
