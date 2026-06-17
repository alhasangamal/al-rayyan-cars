'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(3, { message: 'يرجى إدخال اسم صحيح (على الأقل 3 أحرف).' }),
  phone: z.string().regex(/^[\d+\s-]+$/, { message: 'يرجى إدخال رقم هاتف صحيح.' }).min(8, { message: 'رقم الهاتف قصير جداً.' }),
  message: z.string().min(10, { message: 'يرجى كتابة رسالة توضيحية لا تقل عن 10 أحرف.' }),
});

export async function submitContactForm(_prevState: unknown, formData: FormData) {
  const result = contactSchema.safeParse({
    name: String(formData.get('name') || ''),
    phone: String(formData.get('phone') || ''),
    message: String(formData.get('message') || ''),
  });

  if (!result.success) {
    return {
      success: false,
      error: result.error.issues[0].message,
    };
  }

  const { name, phone, message } = result.data;
  const normalizedPhone = phone.replace(/[^\d+]/g, '');

  const whatsappText = encodeURIComponent(
    `رسالة من موقع الريان كار\nالاسم: ${name.trim()}\nالهاتف: ${normalizedPhone}\nالرسالة: ${message.trim()}`
  );

  return {
    success: true,
    message: 'شكراً لتواصلك معنا! تم استلام رسالتك بنجاح، وسيقوم فريق خدمة العملاء بالتواصل معك في أقرب وقت ممكن.',
    whatsappUrl: `https://wa.me/201033257024?text=${whatsappText}`,
  };
}

