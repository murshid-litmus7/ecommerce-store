
type Props = {
  question: string;
  answer: string;
};

export default function AnswerBlock({ question, answer }: Props) {
  return (
    <div className="answer-block">
      <h3>{question}</h3>
      <p>{answer}</p>
    </div>
  );
}
