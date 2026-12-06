import WhatsAppIcon from "@/components/WhatsAppIcon";
import styles from "./page.module.css";

const SHOP_WHATSAPP_NUMBER = "212703702976";
const SHOP_WHATSAPP_MESSAGE =
  "سلام، بغيت نعرف معلومات أكثر على طيح كاووو.";
const SHOP_WHATSAPP_URL = `https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${encodeURIComponent(
  SHOP_WHATSAPP_MESSAGE
)}`;

export default function ProductWhatsAppButton() {
  return (
    <a
      className={styles.whatsappButton}
      href={SHOP_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا عبر واتساب بخصوص طيح كاووو"
    >
      <WhatsAppIcon className={styles.whatsappIcon} />
    </a>
  );
}
