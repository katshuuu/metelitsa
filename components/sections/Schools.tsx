"use client";

import { FormEvent, useState } from "react";
import { contacts, socials } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { LinkArrow } from "@/components/ui/LinkArrow";

export function Schools() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section id="schools" className="scroll-mt-24 bg-mist py-16 text-navy md:py-24">
      <Container className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <h2 className="max-w-[14ch] font-display text-[32px] leading-[1.05] md:text-[46px]">
            Пригласите оркестр на своё мероприятие
          </h2>
          <p className="mt-5 max-w-[36ch] text-[16px] leading-snug text-slate md:text-[18px]">
            Концертные программы, абонементы для школ и корпоративные выступления. Оставьте заявку —
            администрация свяжется с вами.
          </p>
          <div className="mt-6 space-y-1 text-[15px] text-slate">
            <p>
              <a className="underline-offset-4 hover:underline" href={contacts.phoneHref}>
                {contacts.phoneDisplay}
              </a>
            </p>
            <p>
              <a className="underline-offset-4 hover:underline" href={`mailto:${contacts.email}`}>
                {contacts.email}
              </a>
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {socials.slice(0, 3).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="link-arrow inline-flex min-h-11 items-center text-[14px]"
                target="_blank"
                rel="noreferrer"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-6">
            <LinkArrow href="/schools/cooperation">Условия сотрудничества</LinkArrow>
          </div>
        </div>

        <div className="border border-slate/40 bg-white p-5 md:p-7 lg:col-span-7">
          <p className="text-[12px] uppercase tracking-[0.16em] text-slate">Заявка</p>
          {sent ? (
            <div className="mt-6">
              <h3 className="font-display text-[28px] leading-tight">Заявка отправлена</h3>
              <p className="mt-3 text-[15px] text-slate">Администрация свяжется по телефону или e-mail.</p>
              <Button type="button" className="mt-8" onClick={() => setSent(false)}>
                Закрыть
              </Button>
            </div>
          ) : (
            <form className="mt-4 space-y-1" onSubmit={onSubmit}>
              <label className="block">
                <span className="sr-only">Имя</span>
                <input
                  name="name"
                  required
                  placeholder="Имя"
                  className="h-11 w-full border-0 border-b border-slate/45 bg-transparent text-[15px] outline-none placeholder:text-slate/80 focus:border-navy"
                />
              </label>
              <label className="block">
                <span className="sr-only">E-mail или телефон</span>
                <input
                  name="contact"
                  required
                  placeholder="E-mail или телефон"
                  className="h-11 w-full border-0 border-b border-slate/45 bg-transparent text-[15px] outline-none placeholder:text-slate/80 focus:border-navy"
                />
              </label>
              <label className="block">
                <span className="sr-only">Сообщение</span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Сообщение"
                  className="mt-2 w-full resize-y border-0 border-b border-slate/45 bg-transparent py-3 text-[15px] outline-none placeholder:text-slate/80 focus:border-navy"
                />
              </label>
              <Button type="submit" className="mt-6 w-full min-h-12 md:w-auto">
                Отправить заявку
              </Button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
