"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function ContactForm({ email, jp }) {
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const replyEmail = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !replyEmail || !subject || !message) {
      setStatus(jp ? "すべての項目を入力してください。" : "Please complete all fields before opening your email draft.");
      return;
    }

    const body = `${message}\n\nName: ${name}\nEmail: ${replyEmail}`;
    const params = new URLSearchParams({ subject, body });
    setStatus(jp ? "メールアプリで下書きを確認し、送信してください。開かない場合は表示されたメールアドレスへ直接ご連絡ください。" : "Your email app has been requested. Please review and send the draft there. If it did not open, email the address shown here directly.");
    window.location.href = `mailto:${email}?${params.toString().replace(/\+/g, "%20")}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-labelledby="contact-form-title">
      <div className="contact-form-heading"><div><span>{jp ? "メッセージ / 01" : "MESSAGE / 01"}</span><h3 id="contact-form-title">{jp ? "お問い合わせ" : "Start a conversation."}</h3></div><MailMark /></div>
      <div className="contact-form-row">
        <label htmlFor="contact-name">{jp ? "お名前" : "Name"} <span aria-hidden="true">*</span><input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} required /></label>
        <label htmlFor="contact-email">{jp ? "メールアドレス" : "Email"} <span aria-hidden="true">*</span><input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      </div>
      <label htmlFor="contact-subject">{jp ? "件名" : "Subject"} <span aria-hidden="true">*</span><input id="contact-subject" name="subject" type="text" maxLength={120} required /></label>
      <label htmlFor="contact-message">{jp ? "メッセージ" : "Message"} <span aria-hidden="true">*</span><textarea id="contact-message" name="message" rows={5} maxLength={1500} required /></label>
      <button className="button button--orange contact-form-submit" type="submit">{jp ? "メールの下書きを開く" : "Open email draft"} <ArrowUpRight size={17} aria-hidden="true" /></button>
      <p className="contact-form-note">{jp ? "メールアプリで下書きを開きます。内容を確認して送信してください。" : "Opens your email app with a draft for you to review and send."}</p>
      {status && <p className="contact-form-status" role="status">{status}</p>}
    </form>
  );
}

function MailMark() {
  return <span className="contact-form-mark" aria-hidden="true">↗</span>;
}
