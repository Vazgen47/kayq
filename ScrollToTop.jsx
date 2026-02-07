import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop Component
 * Ապահովում է էջի վերադարձը սկզբնակետին ամեն Route change-ի ժամանակ:
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Օգտագործում ենք սա, որպեսզի բոլոր բրաուզերներում սահուն և հստակ աշխատի
    try {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant", // "smooth"-ը կարող է կոնֆլիկտ տալ GSAP ScrollTrigger-ի հետ
      });
    } catch (error) {
      // Հին բրաուզերների համար
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}