import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "من نحن | SALT North Coast",
  robots: { index: true, follow: true },
}

/* TODO: غيّر البيانات دي لبياناتك الفعلية قبل النشر */
const COMPANY_NAME = "فريق مبيعات معتمد" // مثال: Baytak Investment أو اسم كيانك التجاري
const CONTACT_PHONE = "01001050018"
const CONTACT_EMAIL = "info@YOUR-DOMAIN.com"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background py-16 px-4">
      <div className="container mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-bold text-foreground">من نحن</h1>

        <section className="space-y-4 text-foreground/90 leading-relaxed">
          <p>
            نحن {COMPANY_NAME} متخصص في تسويق مشروعات كبرى شركات التطوير العقاري في مصر،
            ومن بينها مشروعات شركة تطوير مصر المعروضة في هذا الموقع: SALT الساحل الشمالي،
            Marina Towers، وBloomfields.
          </p>

          <div className="bg-muted/40 border border-border rounded-lg p-6 space-y-3">
            <h2 className="text-lg font-bold text-foreground">ليه تحجز من خلالنا؟</h2>
            <ul className="space-y-2">
              <li>✓ <b>نفس أسعار الشركة الرسمية</b> — بدون أي عمولة أو رسوم إضافية من العميل نهائياً</li>
              <li>✓ وصول مباشر لأحدث قوائم الوحدات المتاحة والعروض قبل نفادها</li>
              <li>✓ مقارنة محايدة بين المشروعات والمراحل تساعدك تختار الأنسب لميزانيتك</li>
              <li>✓ متابعة كاملة معك من الاستفسار الأول حتى التعاقد</li>
            </ul>
          </div>

          <p className="text-sm text-muted-foreground">
            للشفافية الكاملة: هذا الموقع منصة تسويقية مستقلة وليس الموقع الرسمي لشركة تطوير مصر.
            جميع الأسعار والمساحات الواردة استرشادية وفقاً لآخر تحديث معلن، والمرجع النهائي هو
            العروض الرسمية للمطور وقت التعاقد.
          </p>

          <h2 className="text-xl font-bold">تواصل معنا</h2>
          <p>
            هاتف / واتساب: <a href={`tel:+2${CONTACT_PHONE}`} className="text-primary font-bold" dir="ltr">{CONTACT_PHONE}</a>
            <br />
            البريد الإلكتروني: <span className="text-primary">{CONTACT_EMAIL}</span>
          </p>
        </section>

        <Link href="/" className="inline-block text-primary font-bold hover:underline">
          ← العودة للصفحة الرئيسية
        </Link>
      </div>
    </main>
  )
}
