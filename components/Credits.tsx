import Link from "next/link";
import styles from "./credits.module.css";
import T from "./T";
import { S } from "@/lib/i18n";

export default function Credits() {
  return (
    <footer className={styles.footer}>
      <p className={styles.maker}><T of={S.madeBy} /> <a className="creator-handle" href="https://www.instagram.com/ixi_flower/" target="_blank" rel="noopener noreferrer">@ixi_flower</a></p>
      <details className={styles.credits}>
        <summary><T of={S.credits} /></summary>
        <div className={styles.panel}><T of={S.creditsBody} /> <Link href="https://x.com/pau_wee_">@pau_wee_</Link>. <T of={S.reusePending} /></div>
      </details>
    </footer>
  );
}
