import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  Pressable,
  StyleSheet,
  StatusBar,
} from "react-native";

const QUOTES = [
  { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "Well begun is half done.", author: "Aristotle" },
  { text: "Your time is limited, don’t waste it living someone else’s life.", author: "Steve Jobs" },
  { text: "Whether you think you can or you think you can’t, you’re right.", author: "Henry Ford" },
  { text: "If you’re going through hell, keep going.", author: "Winston Churchill" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
  { text: "Action is the foundational key to all success.", author: "Pablo Picasso" },
  { text: "Do one thing every day that scares you.", author: "Eleanor Roosevelt" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "What we think, we become.", author: "Buddha" },
  { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
  { text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein" },
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { text: "If opportunity doesn’t knock, build a door.", author: "Milton Berle" },
  { text: "Make each day your masterpiece.", author: "John Wooden" },
  { text: "Quality is not an act, it is a habit.", author: "Aristotle" },
  { text: "If you can dream it, you can do it.", author: "Walt Disney" },
  { text: "Done is better than perfect.", author: "Sheryl Sandberg" },
];

function getRandomIndex(len, exclude = -1) {
  if (len <= 1) return 0;
  let idx = exclude;
  while (idx === exclude) {
    idx = Math.floor(Math.random() * len);
  }
  return idx;
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(getRandomIndex(QUOTES.length));
  }, []);

  const quote = QUOTES[currentIndex];

  const onNewQuote = () => {
    const next = getRandomIndex(QUOTES.length, currentIndex);
    setCurrentIndex(next);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.quote}>"{quote.text}"</Text>
          <Text style={styles.author}>— {quote.author}</Text>

          <Pressable
            onPress={onNewQuote}
            android_ripple={{ color: "#E5E7EB" }}
            style={({ pressed }) => [
              styles.button,
              pressed && { opacity: 0.9 },
            ]}
          >
            <Text style={styles.buttonText}>New Quote</Text>
          </Pressable>
        </View>
        <Text style={styles.footer}>Random Quote • Minimal UI</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F6F7FB",
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    gap: 18,
  },
  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    gap: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  quote: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600",
    color: "#111827",
  },
  author: {
    fontSize: 16,
    color: "#6B7280",
    alignSelf: "flex-end",
    fontStyle: "italic",
  },
  button: {
    marginTop: 4,
    alignSelf: "center",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: "#111827",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  footer: {
    fontSize: 12,
    color: "#9CA3AF",
  },
});
