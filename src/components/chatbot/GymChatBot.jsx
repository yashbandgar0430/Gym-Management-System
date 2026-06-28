import React, { useState } from "react";
import "./GymChatBot.css";

const GymChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      text: "Hello! I am your Gym Assistant. Ask me about workout, diet, BMI, weight gain or weight loss.",
      sender: "bot",
    },
  ]);

  const getBotReply = (userMessage) => {
    const message = userMessage.toLowerCase();

    if (message.includes("weight loss")) {
      return "For weight loss, focus on cardio exercises like walking, jogging, cycling and maintain a calorie deficit diet.";
    }

    if (message.includes("weight gain")) {
      return "For weight gain, eat calorie-rich healthy food like milk, banana, rice, paneer, eggs and do strength training.";
    }

    if (message.includes("diet")) {
      return "A good diet should include protein, complex carbs, healthy fats, fruits, vegetables and enough water.";
    }

    if (message.includes("protein")) {
      return "Good protein sources are eggs, milk, paneer, chicken, fish, dal, soybean and curd.";
    }

    if (message.includes("cardio")) {
      return "Cardio exercises include running, cycling, brisk walking, jumping jacks and skipping. These help improve stamina and burn calories.";
    }

    if (message.includes("bmi")) {
      return "BMI means Body Mass Index. It helps identify whether your weight is underweight, normal or overweight according to your height.";
    }

    if (message.includes("exercise")) {
      return "Regular exercise helps improve strength, stamina, body shape and overall health. Do at least 30 minutes daily.";
    }

    if (message.includes("sleep")) {
      return "You should sleep 7 to 8 hours daily for proper recovery, muscle growth and good health.";
    }

    if (message.includes("water")) {
      return "Drink at least 2 to 3 liters of water daily. Water helps in digestion, energy and body recovery.";
    }

    if (message.includes("trainer")) {
      return "You can visit the Trainer Portal from the dashboard to view trainer-related information.";
    }

    if (message.includes("membership")) {
      return "You can check the Membership page to see gym plans, membership details and registration options.";
    }

    if (message.includes("schedule")) {
      return "You can visit the Schedule page to check your workout timing and planned fitness activities.";
    }

    return "Sorry, I can only answer gym-related questions like diet, workout, BMI, water, sleep, trainer, membership and schedule.";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      text: input,
      sender: "user",
    };

    const botMessage = {
      text: getBotReply(input),
      sender: "bot",
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <>
      <button className="chatbot-toggle-btn" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "✖" : "💬"}
      </button>

      {isOpen && (
        <div className="chatbot-box">
          <div className="chatbot-header">
            <h3>Gym Assistant</h3>
            <p>Your fitness help bot</p>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={
                  msg.sender === "bot"
                    ? "chatbot-message bot-message"
                    : "chatbot-message user-message"
                }
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="chatbot-input-area">
            <input
              type="text"
              placeholder="Ask about gym, diet, BMI..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      )}
    </>
  );
};

export default GymChatBot;