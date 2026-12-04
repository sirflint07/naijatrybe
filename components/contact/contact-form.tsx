'use client';

import { useState } from 'react';
import { Check, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const subjects = [
  'General enquiry',
  'Music submission',
  'Movie submission',
  'Advertising & partnerships',
  'Report a copyright issue',
  'Technical support',
];

export function ContactForm() {
  const [subject, setSubject] = useState(subjects[0]);
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border bg-card p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
          <Check className="h-7 w-7 text-primary" />
        </span>
        <h2 className="text-xl font-bold">Message sent!</h2>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          Thanks for reaching out. Our team reads every message and typically responds within two business days.
        </p>
        <Button variant="outline" onClick={() => setSent(false)} className="mt-2">
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      className="space-y-4 rounded-xl border bg-card p-6 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-sm font-medium">Your name</label>
          <Input id="name" required placeholder="Ada Obi" />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-sm font-medium">Email address</label>
          <Input id="email" type="email" required placeholder="ada@example.com" />
        </div>
      </div>
      <div className="space-y-1.5">
        <label className="text-sm font-medium">What is this about?</label>
        <Select value={subject} onValueChange={setSubject}>
          <SelectTrigger aria-label="Subject">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {subjects.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-1.5">
        <label htmlFor="message" className="text-sm font-medium">Your message</label>
        <Textarea id="message" required rows={6} placeholder="Tell us everything..." className="resize-none" />
      </div>
      <Button type="submit" size="lg" className="w-full gap-2 sm:w-auto">
        <Send className="h-4 w-4" /> Send Message
      </Button>
    </form>
  );
}
