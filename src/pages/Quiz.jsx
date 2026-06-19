import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert, Badge } from 'react-bootstrap';

// ===== DỮ LIỆU CÂU HỎI =====
const quizData = [
  {
    id: 1,
    question: 'React là gì?',
    options: [
      'Một ngôn ngữ lập trình',
      'Một thư viện JavaScript để xây dựng giao diện người dùng',
      'Một framework CSS',
      'Một cơ sở dữ liệu',
    ],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: 'Hook nào được dùng để quản lý state trong React?',
    options: [
      'useEffect',
      'useContext',
      'useState',
      'useRef',
    ],
    correctAnswer: 2,
  },
  {
    id: 3,
    question: 'React Router được dùng để làm gì?',
    options: [
      'Quản lý state toàn cục',
      'Gọi API từ server',
      'Điều hướng giữa các trang trong Single Page Application',
      'Tạo animation cho component',
    ],
    correctAnswer: 2,
  },
  {
    id: 4,
    question: 'JSX là viết tắt của gì?',
    options: [
      'JavaScript XML',
      'Java Syntax Extension',
      'JavaScript Extra',
      'JSON XML Syntax',
    ],
    correctAnswer: 0,
  },
];

// ===== COMPONENT CON: Hiển thị từng câu hỏi =====
function Question({ data, selectedAnswer, onSelect, submitted }) {
  return (
    <Card className="mb-4 shadow-sm">
      <Card.Header
        style={{
          backgroundColor: '#f8f9fa',
          fontWeight: '600',
          fontSize: '1rem',
        }}
      >
        <span
          style={{
            color: '#c23546',
            marginRight: '8px',
            fontWeight: '700',
          }}
        >
          Câu {data.id}:
        </span>
        {data.question}
      </Card.Header>

      <Card.Body>
        <Form>
          {data.options.map((option, index) => {
            // Xác định màu sau khi submit
            let optionStyle = {};
            if (submitted) {
              if (index === data.correctAnswer) {
                // Đáp án đúng → xanh lá
                optionStyle = {
                  color: '#198754',
                  fontWeight: '600',
                };
              } else if (index === selectedAnswer && index !== data.correctAnswer) {
                // Đáp án sai user chọn → đỏ
                optionStyle = {
                  color: '#dc3545',
                  fontWeight: '600',
                };
              }
            }

            return (
              <Form.Check
                key={index}
                type="radio"
                id={`q${data.id}-option${index}`}
                name={`question-${data.id}`}
                label={
                  <span style={optionStyle}>
                    {option}
                    {submitted && index === data.correctAnswer && (
                      <Badge bg="success" className="ms-2" style={{ fontSize: '0.7rem' }}>
                        Đúng
                      </Badge>
                    )}
                    {submitted && index === selectedAnswer && index !== data.correctAnswer && (
                      <Badge bg="danger" className="ms-2" style={{ fontSize: '0.7rem' }}>
                        Sai
                      </Badge>
                    )}
                  </span>
                }
                value={index}
                checked={selectedAnswer === index}
                onChange={() => onSelect(data.id, index)}
                disabled={submitted}
                className="mb-2"
              />
            );
          })}
        </Form>
      </Card.Body>
    </Card>
  );
}

// ===== COMPONENT CHÍNH: Trang Quiz =====
function Quiz() {
  const [answers, setAnswers] = useState({});   // { questionId: selectedIndex }
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelect = (questionId, optionIndex) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = () => {
    // Kiểm tra đã trả lời hết chưa
    if (Object.keys(answers).length < quizData.length) {
      alert('Vui lòng trả lời tất cả các câu hỏi trước khi nộp bài!');
      return;
    }

    // Tính điểm
    let correct = 0;
    quizData.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) correct++;
    });

    setScore(correct);
    setSubmitted(true);

    // Cuộn lên đầu để xem kết quả
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  return (
    <Container className="my-4" style={{ maxWidth: '800px' }}>
      {/* TIÊU ĐỀ */}
      <h4
        style={{
          color: '#c23546',
          fontFamily: 'sans-serif',
          fontWeight: '500',
          marginBottom: '8px',
        }}
      >
        Quiz: Kiến thức Web & React
      </h4>
      <p style={{ color: '#888', marginBottom: '24px', fontSize: '0.9rem' }}>
        Trả lời {quizData.length} câu hỏi dưới đây và bấm Submit để xem kết quả.
      </p>

      {/* KẾT QUẢ SAU KHI NỘP */}
      {submitted && (
        <Alert
          variant={score === quizData.length ? 'success' : score >= quizData.length / 2 ? 'warning' : 'danger'}
          className="mb-4"
        >
          <Alert.Heading>
            {score === quizData.length
              ? '🎉 Xuất sắc! Bạn trả lời đúng tất cả!'
              : score >= quizData.length / 2
              ? '👍 Khá tốt! Hãy xem lại các câu sai.'
              : '😢 Cần cố gắng thêm nhé!'}
          </Alert.Heading>
          <p className="mb-0">
            Kết quả:{' '}
            <strong>
              {score} / {quizData.length}
            </strong>{' '}
            câu đúng ({Math.round((score / quizData.length) * 100)}%)
          </p>
        </Alert>
      )}

      {/* DANH SÁCH CÂU HỎI */}
      {quizData.map((q) => (
        <Question
          key={q.id}
          data={q}
          selectedAnswer={answers[q.id] ?? null}
          onSelect={handleSelect}
          submitted={submitted}
        />
      ))}

      {/* NÚT SUBMIT / LÀM LẠI */}
      <div className="d-flex gap-3 mt-2 mb-5">
        {!submitted ? (
          <Button
            variant="danger"
            size="lg"
            onClick={handleSubmit}
            style={{ backgroundColor: '#c23546', borderColor: '#c23546', minWidth: '160px' }}
          >
            Nộp bài
          </Button>
        ) : (
          <Button
            variant="outline-secondary"
            size="lg"
            onClick={handleReset}
            style={{ minWidth: '160px' }}
          >
            Làm lại
          </Button>
        )}
      </div>
    </Container>
  );
}

export default Quiz;