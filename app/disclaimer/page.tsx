import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "إخلاء المسؤولية | SALT North Coast",
  robots: { index: true, follow: true },
}

export default function DisclaimerPage() {
  return (
    <main className="min-h-screen bg-background py-16 px-4">
      <div className="container mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-bold text-foreground">إخلاء المسؤولية</h1>

        <section className="space-y-4 text-foreground/90 leading-relaxed">
          <p>
            <b>استقلالية الموقع:</b> هذا الموقع منصة تسويقية مستقلة يديرها فريق مبيعات معتمد،
            وليس الموقع الرسمي لشركة تطوير مصر للتنمية العقارية ولا يتبعها إدارياً. أسماء المشروعات
            والعلامات التجارية الواردة ملك لأصحابها وتُستخدم لغرض التعريف بالمشروعات فقط.
          </p>
          <p>
            <b>الأسعار والمساحات:</b> جميع الأسعار والمساحات وأنظمة السداد الواردة في الموقع
            استرشادية وفقاً لآخر تحديث معلن وقت النشر، وهي قابلة للتغيير من المطور في أي وقت
            دون إخطار مسبق. المرجع النهائي والملزم هو عروض الأسعار الرسمية الصادرة من المطور
            وقت التعاقد.
          </p>
          <p>
            <b>الصور والتصميمات:</b> الصور المعروضة تشمل تصورات معمارية (رندرات) للمشروع قد
            تختلف تفاصيلها عن التنفيذ النهائي وفقاً لتحديثات المطور.
          </p>
          <p>
            <b>عدم وجود التزام:</b> تسجيل بياناتك في الموقع لا يُعد حجزاً ولا يرتب أي التزام مالي
            أو قانوني عليك — هو طلب تواصل فقط ليقوم فريقنا بموافاتك بالتفاصيل.
          </p>
        </section>

        <Link href="/" className="inline-block text-primary font-bold hover:underline">
          ← العودة للصفحة الرئيسية
        </Link>
      </div>
    </main>
  )
}
