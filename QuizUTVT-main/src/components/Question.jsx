function Question({ data, onAnswer }) {
  return (
    <div className="question-box">

      <h2>{data.question}</h2>

      <div className="options">
        {data.options.map((opt, index) => (
          <button
            key={index}
            onClick={() => onAnswer(opt)}
            className="option-btn"
          >
            {opt}
          </button>
        ))}
      </div>

    </div>
  );
}

export default Question;