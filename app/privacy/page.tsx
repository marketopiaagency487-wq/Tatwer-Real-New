import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "سياسة الخصوصية | SALT North Coast",
  robots: { index: true, follow: true },
}

/* TODO: غيّر بيانات التواصل دي لبياناتك الفعلية */
const CONTACT_PHONE = "01001050018"
const CONTACT_EMAIL = "info@YOUR-DOMAIN.com"

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background py-16 px-4">
      <div className="container mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-bold text-foreground">سياسة الخصوصية</h1>
        <p className="text-muted-foreground text-sm">آخر تحديث: يوليو 2026</p>

        <section className="space-y-3 text-foreground/90 leading-relaxed">
          <h2 className="text-xl font-bold">البيانات التي نجمعها</h2>
          <p>
            نجمع البيانات التي تقدمها طواعية عبر نماذج التواصل في الموقع، وهي: الاسم، رقم الهاتف،
            البريد الإلكتروني (اختياري)، ونوع الوحدة التي تهتم بها. لا نجمع أي بيانات مالية أو بيانات
            حساسة من أي نوع.
          </p>

          <h2 className="text-xl font-bold">كيف نستخدم بياناتك</h2>
          <p>
            تُستخدم بياناتك لغرض واحد فقط: تواصل فريق المبيعات معك بخصوص استفسارك عن المشروعات
            المعروضة في هذا الموقع (SALT North Coast ومشروعات تطوير مصر). لا نرسل رسائل تسويقية
            جماعية ولا نضيفك لأي قوائم بريدية دون طلبك.
          </p>

          <h2 className="text-xl font-bold">مشاركة البيانات</h2>
          <p>
            لا نبيع بياناتك ولا نشاركها مع أي طرف ثالث لأغراض تسويقية. قد تُشارك بياناتك فقط مع
            فريق المبيعات المختص بالمشروع لإتمام خدمتك.
          </p>

          <h2 className="text-xl font-bold">أدوات القياس</h2>
          <p>
            نستخدم أدوات تحليل مثل Google Analytics وGoogle Ads لقياس أداء الموقع بشكل مجمّع
            (عدد الزيارات ومصادرها) دون تحديد هويتك الشخصية. يمكنك رفض ملفات تعريف الارتباط من
            إعدادات متصفحك.
          </p>

          <h2 className="text-xl font-bold">حقوقك</h2>
          <p>
            يمكنك في أي وقت طلب الاطلاع على بياناتك أو تعديلها أو حذفها نهائياً بالتواصل معنا على
            رقم {CONTACT_PHONE} أو عبر البريد {CONTACT_EMAIL}، وسيتم تنفيذ طلبك خلال 48 ساعة.
          </p>
        </section>

        <Link href="/" className="inline-block text-primary font-bold hover:underline">
          ← العودة للصفحة الرئيسية
        </Link>
      </div>
    </main>
  )
}
