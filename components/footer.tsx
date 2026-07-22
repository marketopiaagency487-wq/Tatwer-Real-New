import Link from "next/link"

/* TODO: غيّر الاسم لاسم كيانك (مثال: Baytak Investment) */
const COMPANY_NAME = "فريق مبيعات معتمد"

export default function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border py-8 md:pb-8 pb-28">
      <div className="container mx-auto px-4 text-center space-y-4">
        <p className="text-sm text-foreground/80 max-w-2xl mx-auto">
          <b>{COMPANY_NAME}</b> لمشروعات تطوير مصر — نوفر لك <b>نفس أسعار الشركة الرسمية بدون أي
          عمولة من العميل</b>، مع أولوية الوصول لأحدث الوحدات المتاحة.
        </p>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          <Link href="/about" className="text-primary hover:underline">من نحن</Link>
          <Link href="/privacy" className="text-primary hover:underline">سياسة الخصوصية</Link>
          <Link href="/disclaimer" className="text-primary hover:underline">إخلاء المسؤولية</Link>
        </nav>
        <p className="text-muted-foreground text-xs max-w-2xl mx-auto">
          منصة تسويقية مستقلة — ليست الموقع الرسمي لشركة تطوير مصر. الأسعار استرشادية والمرجع
          النهائي هو العروض الرسمية للمطور.
        </p>
        <p className="text-muted-foreground text-sm">جميع الحقوق محفوظة © {COMPANY_NAME} 2026</p>
      </div>
    </footer>
  )
}
