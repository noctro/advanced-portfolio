
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { MotionDiv } from '@/components/motion';
import { aboutData } from '@/lib/data';
import { Github, Linkedin, Mail } from 'lucide-react';
import { sendMessageAction } from './actions';

const DiscordIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"></path><path d="M8.5 7C7.67 7 7 7.67 7 8.5V15.5C7 16.33 7.67 17 8.5 17h7c.83 0 1.5-.67 1.5-1.5V8.5C17 7.67 16.33 7 15.5 7h-7z"></path><path d="M10 7.5v-1c0-.28.22-.5.5-.5h3c.28 0 .5.22.5.5v1"></path><path d="M10.5 14h3"></path></svg>
);

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  message: z.string().min(10, {
    message: 'Message must be at least 10 characters.',
  }),
});

export default function ContactPage() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const result = await sendMessageAction(values);

    if (result.success) {
      toast({
        title: 'Message Sent!',
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
      form.reset();
    } else {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: result.error || 'Could not send message. Please try again.',
      });
    }
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 md:py-16">
      <MotionDiv
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          Get In Touch
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Have a project in mind or just want to say hello? I'd love to hear from you.
        </p>
      </MotionDiv>

      <div className="grid md:grid-cols-2 gap-16 items-start">
        <MotionDiv
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="your.email@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Tell me about your project..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </Form>
        </MotionDiv>
        <MotionDiv
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="space-y-6"
        >
            <div>
                <h3 className="font-headline text-xl font-semibold">Contact Information</h3>
                <p className="text-muted-foreground">Find me on these platforms</p>
            </div>
            <div className="space-y-4">
                <div className="flex items-center gap-4">
                    <Mail className="h-6 w-6 text-primary" />
                    <a href={`mailto:${aboutData.socials.email}`} className="hover:underline">{aboutData.socials.email}</a>
                </div>
                <div className="flex items-center gap-4">
                    <Github className="h-6 w-6 text-primary" />
                    <a href={aboutData.socials.github} target="_blank" rel="noreferrer" className="hover:underline">GitHub Profile</a>
                </div>
                <div className="flex items-center gap-4">
                    <Linkedin className="h-6 w-6 text-primary" />
                    <a href={aboutData.socials.linkedin} target="_blank" rel="noreferrer" className="hover:underline">LinkedIn Profile</a>
                </div>
                <div className="flex items-center gap-4">
                    <DiscordIcon className="h-6 w-6 text-primary" />
                    <a href={aboutData.socials.discord} target="_blank" rel="noreferrer" className="hover:underline">Discord Server</a>
                </div>
            </div>
        </MotionDiv>
      </div>
    </div>
  );
}
