
type FAQ = {
  question: string;
  answer: string;
};

export default function FAQSection({
  title = "Frequently Asked Questions",
  faqs,
}: {
  title?: string;
  faqs: FAQ[];
}) {
  return (
    <section className="faq-section">
      <h2>{title}</h2>

      {faqs.map((faq, index) => (
        <article key={index} className="faq-item">
          <h3>{faq.question}</h3>
          <p>{faq.answer}</p>
        </article>
      ))}
    </section>
  );
}
