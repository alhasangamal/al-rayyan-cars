'use server';

import { ContactMessage } from '@/types';

export async function submitContactForm(_prevState: unknown, formData: FormData) {
  const contactMessage: ContactMessage = {
    name: String(formData.get('name') || ''),
    phone: String(formData.get('phone') || ''),
    message: String(formData.get('message') || ''),
  };
  const { name, phone, message } = contactMessage;

  // Simple validation
  if (!name || name.trim().length < 3) {
    return {
      success: false,
      error: 'يرجى إدخال اسم صحيح (على الأقل 3 أحرف).',
    };
  }

  const normalizedPhone = phone.replace(/[^\d+]/g, '');

  if (!normalizedPhone || normalizedPhone.length < 8) {
    return {
      success: false,
      error: 'يرجى إدخال رقم هاتف صحيح.',
    };
  }

  if (!message || message.trim().length < 10) {
    return {
      success: false,
      error: 'يرجى كتابة رسالة توضيحية لا تقل عن 10 أحرف.',
    };
  }

  const whatsappText = encodeURIComponent(
    `رسالة من موقع الريان كار\nالاسم: ${name.trim()}\nالهاتف: ${normalizedPhone}\nالرسالة: ${message.trim()}`
  );

  return {
    success: true,
    message: 'شكراً لتواصلك معنا! تم استلام رسالتك بنجاح، وسيقوم فريق خدمة العملاء بالتواصل معك في أقرب وقت ممكن.',
    whatsappUrl: `https://wa.me/201033257024?text=${whatsappText}`,
  };
}
