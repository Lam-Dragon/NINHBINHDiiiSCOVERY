import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/ninhBinhData';

export function QuizGame() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [answersHistory, setAnswersHistory] = useState<
    { questionId: number; chosen: string; correct: string; isCorrect: boolean }[]
  >([]);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const completedCount = isFinished
    ? QUIZ_QUESTIONS.length
    : currentIndex + (selectedOption ? 1 : 0);
  const progressPercent = (completedCount / QUIZ_QUESTIONS.length) * 100;

  const handleSelectOption = (optionKey: 'A' | 'B' | 'C' | 'D') => {
    if (selectedOption !== null || isFinished) return;

    const isCorrect = optionKey === currentQuestion.correctKey;
    setSelectedOption(optionKey);
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setAnswersHistory((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        chosen: optionKey,
        correct: currentQuestion.correctKey,
        isCorrect
      }
    ]);

    timerRef.current = window.setTimeout(() => {
      if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
        setCurrentIndex((prev) => prev + 1);
        setSelectedOption(null);
      } else {
        setIsFinished(true);
      }
    }, 1500);
  };

  const handleRestart = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
    setAnswersHistory([]);
  };

  const getFeedbackComment = (finalScore: number) => {
    if (finalScore === 5) {
      return 'Xuất sắc! Bạn đích thực là “Thổ địa Ninh Bình” chính hiệu – vừa rành danh thắng, vừa am hiểu lịch sử và ẩm thực Cố đô!';
    }
    if (finalScore >= 3) {
      return 'Tuyệt vời! Bạn đã nắm khá vững các nét đẹp nổi bật của Ninh Bình. Thêm một chuyến đi thực tế nữa là thành chuyên gia ngay!';
    }
    return 'Khởi đầu đáng khích lệ! Hãy dạo lại mục Khám phá địa danh và Ẩm thực phía trên để tích lũy thêm bí kíp rồi thử sức lại nhé!';
  };

  return (
    <section id="tro-choi" className="scroll-mt-16 py-16 sm:py-24 bg-[#123828] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#F1D588] mb-2">
            Mini-Game Tương tác
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white text-balance">
            Thử tài Thổ địa Ninh Bình
          </h2>
          <p className="text-sm sm:text-base text-[#D7E4DC] mt-3 max-w-xl mx-auto">
            Trả lời nhanh 5 câu hỏi trắc nghiệm về danh thắng, lịch sử và đặc sản vùng đất Cố đô.
          </p>
        </div>

        {/* Quiz Card Container */}
        <div className="bg-[#FAF8F2] text-[#1A261E] rounded-2xl border border-[#DFDCD0] p-6 sm:p-9 shadow-xl">
          {/* Progress Header */}
          <div className="mb-7">
            <div className="flex items-center justify-between text-xs font-semibold text-[#475B4F] mb-2.5 tabular-nums">
              <span>
                Tiến trình: {completedCount} / {QUIZ_QUESTIONS.length} câu hỏi
              </span>
              <span>Điểm hiện tại: {score}</span>
            </div>
            <div
              className="w-full h-2.5 bg-[#E6E2D5] rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={completedCount}
              aria-valuemin={0}
              aria-valuemax={QUIZ_QUESTIONS.length}
            >
              <div
                className="h-full bg-[#0D7359] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {!isFinished ? (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0D7359] mb-2 tabular-nums">
                Câu hỏi {currentIndex + 1}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1A261E] leading-snug mb-6">
                {currentQuestion.question}
              </h3>

              {/* 4 Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentQuestion.options.map((opt) => {
                  const isAnswered = selectedOption !== null;
                  const isChosen = selectedOption === opt.key;
                  const isRightAnswer = opt.key === currentQuestion.correctKey;

                  let buttonStyle =
                    'bg-white border-[#D9D4C5] text-[#1A261E] hover:border-[#0D7359] hover:bg-[#F2F7F4]';

                  if (isAnswered) {
                    if (isRightAnswer) {
                      buttonStyle = 'bg-[#E3F5EC] border-[#0D7359] text-[#0B4F3D]';
                    } else if (isChosen && !isRightAnswer) {
                      buttonStyle = 'bg-[#FCEAEA] border-[#B9382C] text-[#7D1E16]';
                    } else {
                      buttonStyle = 'bg-[#F4F2EA] border-[#E4E0D4] text-[#78877E] opacity-75';
                    }
                  }

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(opt.key)}
                      className={`flex items-center justify-between gap-3 text-left px-4 py-4 rounded-xl border-2 transition-colors duration-150 ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${buttonStyle}`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-bold text-sm shrink-0 w-6 h-6 rounded-md bg-[#EFECE1] text-[#1A261E] flex items-center justify-center">
                          {opt.key}
                        </span>
                        <span className="text-sm sm:text-base font-medium leading-snug">
                          {opt.text}
                        </span>
                      </div>

                      {isAnswered && isRightAnswer && (
                        <CheckCircle2 className="w-5 h-5 text-[#0D7359] shrink-0" aria-hidden="true" />
                      )}
                      {isAnswered && isChosen && !isRightAnswer && (
                        <XCircle className="w-5 h-5 text-[#B9382C] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Immediate Feedback Banner */}
              {selectedOption !== null && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-6 rounded-xl p-4 border ${
                    selectedOption === currentQuestion.correctKey
                      ? 'bg-[#E6F6EE] border-[#88C9AA] text-[#0E513F]'
                      : 'bg-[#FDECEC] border-[#E0A19A] text-[#7A2019]'
                  }`}
                >
                  <p className="text-sm font-bold flex items-center gap-2">
                    {selectedOption === currentQuestion.correctKey ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        Chính xác! Đang chuyển sang câu tiếp theo...
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 shrink-0" />
                        Chưa chính xác! Đáp án đúng là {currentQuestion.correctKey}.
                      </>
                    )}
                  </p>
                  <p className="text-xs sm:text-sm mt-1.5 leading-relaxed opacity-90">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}
            </div>
          ) : (
            /* Final Result Screen */
            <div className="text-center py-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#F5E9C6] text-[#9A6B19] flex items-center justify-center mb-4">
                <Trophy className="w-7 h-7" aria-hidden="true" />
              </div>

              <p className="text-xs font-semibold uppercase tracking-widest text-[#0D7359]">
                Hoàn thành thử thách
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#1A261E] mt-2 tabular-nums">
                Tổng điểm: {score} / {QUIZ_QUESTIONS.length}
              </h3>

              <p className="text-sm sm:text-base text-[#3D5044] max-w-xl mx-auto mt-3 leading-relaxed">
                {getFeedbackComment(score)}
              </p>

              {/* Answer Recap */}
              <div className="mt-7 grid grid-cols-5 gap-2 max-w-md mx-auto">
                {answersHistory.map((item, idx) => (
                  <div
                    key={item.questionId}
                    className={`rounded-lg py-2 px-1 border text-xs font-semibold tabular-nums ${
                      item.isCorrect
                        ? 'bg-[#E6F6EE] border-[#88C9AA] text-[#0D7359]'
                        : 'bg-[#FDECEC] border-[#E0A19A] text-[#B9382C]'
                    }`}
                  >
                    Câu {idx + 1}: {item.isCorrect ? 'Đúng' : 'Sai'}
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleRestart}
                className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#0D7359] text-white hover:bg-[#095945] rounded-md transition-colors cursor-pointer shadow-xs"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                CHƠI LẠI
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
