
'use server';

import * as z from 'zod';
import { aboutData } from '@/lib/data';

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function sendMessageAction(values: z.infer<typeof formSchema>) {
  const result = formSchema.safeParse(values);

  if (!result.success) {
    return { success: false, error: 'Invalid data.' };
  }

  const { name, email, message } = result.data;
  const webhookUrl = aboutData.socials.discordWebhookUrl;

  if (!webhookUrl || webhookUrl === 'YOUR_DISCORD_WEBHOOK_URL') {
    console.error('Discord webhook URL is not configured.');
    return { success: false, error: 'The webhook is not configured.' };
  }

  const payload = {
    embeds: [
      {
        title: 'New Contact Form Submission',
        color: 5814783, // A nice purple color
        fields: [
          {
            name: 'Name',
            value: name,
            inline: true,
          },
          {
            name: 'Email',
            value: email,
            inline: true,
          },
          {
            name: 'Message',
            value: message,
          },
        ],
        timestamp: new Date().toISOString(),
      },
    ],
  };

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.error(`Discord webhook failed with status: ${response.status}`);
      return { success: false, error: 'Failed to send message.' };
    }

    return { success: true };
  } catch (error) {
    console.error('Error sending message to Discord:', error);
    return { success: false, error: 'An unexpected error occurred.' };
  }
}
