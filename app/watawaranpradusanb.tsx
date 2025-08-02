import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView, Pressable, ScrollView } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { WatawaranpradusanListQuestion } from '../constants/watawaranpradusanb';

const WatawaranPradusanB: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [feedbackVisible, setFeedbackVisible] = useState<boolean>(false);
  const [quizComplete, setQuizComplete] = useState<boolean>(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState(0);

  const totalQuestions = WatawaranpradusanListQuestion.length;
  const currentQuestion = WatawaranpradusanListQuestion[currentIndex];

  const handleOptionSelect = (index: number) => {
    if (feedbackVisible) return;

    setSelectedOption(index);
    setFeedbackVisible(true);

    // Compare the selected option text with the correct answer
    const isCorrect = currentQuestion.options[index] === currentQuestion.answer;

    if (isCorrect) {
      setCorrectAnswers((prevCount) => prevCount + 1); 
    } else {
      setWrongAnswers((prevCount) => prevCount + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prevIndex) => prevIndex + 1);
      setSelectedOption(null);
      setFeedbackVisible(false);
    } else {
      setQuizComplete(true);
    }
  };

  useEffect(() => {
    // You can remove this useEffect if you don't need to log the values to the console
    console.log('Correct Answers:', correctAnswers);
    console.log('Wrong Answers:', wrongAnswers);
  }, [correctAnswers, wrongAnswers]);  

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffff' }}>
      {quizComplete ? (
        <ScrollView className="flex-1 px-5">
          {/* Completion Screen */}
          <View className="justify-center items-center mb-6 mt-10">
            <Text className="text-2xl font-bold mb-2">Total Score !!</Text>
            <Text className="text-4xl font-bold">
              {correctAnswers} / {totalQuestions}
            </Text>
            <View className="flex flex-row justify-between w-full my-8">
              <View className="flex flex-row items-center">
                <FontAwesome name="check-circle" size={24} color="green" />
                <Text className="text-2xl text-green-600 ml-2">
                  Correct: {correctAnswers}
                </Text>
              </View>
              <View className="flex flex-row items-center">
                <FontAwesome name="times-circle" size={24} color="red" />
                <Text className="text-2xl text-red-600 ml-2">
                  Incorrect: {wrongAnswers}
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      ) : (
        <View className="flex-1">
          {/* Question Section */}
          <View>
            <View
              style={{
                height: 140,
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: 16,
                padding: 16,
              }}
            >
              <Text
                style={{
                  fontSize: 24,
                  fontWeight: 'bold',
                  textAlign: 'center',
                  color: '#1f2937',
                }}
              >
                {currentQuestion.questions}
              </Text>
            </View>

            <Text
              style={{
                fontSize: 16,
                fontWeight: '600',
                marginBottom: 8,
                marginHorizontal: 18,
              }}
            >
              Question {currentIndex + 1} / {totalQuestions}
            </Text>
          </View>

          {/* Options Section */}
          <View style={{ flex: 1, backgroundColor: '#e8e6e5' }}>
            <View className="my-10">
              {currentQuestion.options.map((opt, idx) => {
                const isCorrect = opt === currentQuestion.answer;
                const optionColor =
                  selectedOption === idx
                    ? isCorrect
                      ? '#bbf7d0'
                      : '#fecaca'
                    : feedbackVisible && isCorrect
                    ? '#bbf7d0'
                    : '#fff';

                return (
                  <Pressable
                    key={idx}
                    onPress={() =>
                      !feedbackVisible && handleOptionSelect(idx)
                    }
                    style={{
                      backgroundColor: optionColor,
                      paddingVertical: 12,
                      paddingHorizontal: 16,
                      marginBottom: 10,
                      marginHorizontal: 18,
                      borderRadius: 6,
                      borderWidth: 2,
                      borderColor:
                        feedbackVisible && isCorrect
                          ? 'green'
                          : feedbackVisible && selectedOption === idx
                          ? isCorrect
                            ? 'green'
                            : 'red'
                          : '#1d4ed7',
                      opacity:
                        feedbackVisible && selectedOption !== idx ? 0.7 : 1,
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <Text
                      style={{
                        color: '#000',
                        fontSize: 18,
                        fontWeight: '500',
                      }}
                    >
                      {opt}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* Next Button */}
            <View style={{ marginTop: 20, paddingHorizontal: 16 }}>
              <Pressable
                onPress={handleNextQuestion}
                style={{
                  backgroundColor: selectedOption !== null ? '#2563eb' : '#1d4ed7',
                  paddingVertical: 16,
                  borderRadius: 8,
                  width: '100%',
                }}
                disabled={selectedOption === null}
              >
                <Text 
                  style={{
                    color: '#fff',
                    fontSize: 18,
                    fontWeight: 'bold',
                    textAlign: 'center',
                  }}
                >
                  {currentIndex < totalQuestions - 1 ? 'Next' : 'Finish'}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

export default WatawaranPradusanB;
