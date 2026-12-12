import styles from "./credits.module.css";
import T from "./T";
import { S } from "@/lib/i18n";

export default function Credits() {
  return (
    <footer className={styles.footer}>
      <p className={styles.maker}><T of={S.madeBy} /> <a className="creator-handle" href="https://www.instagram.com/ixi_flower/" target="_blank" rel="noopener noreferrer">@ixi_flower</a></p>
    </footer>
  );
}
