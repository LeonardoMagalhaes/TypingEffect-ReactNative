import { useState } from "react"
import { View, TextInput, FlatList, TouchableOpacity } from "react-native"
import { Feather } from "@expo/vector-icons"

import { Message, MessageProps } from "@/components/Message"
import { LoadingMessage } from "@/components/LoadingMessage"
import { autoReply } from "@/utils/autoReplies"
import { typeWriterEffect } from "@/utils/typeWriterEffect"

import { styles } from "./styles"

type Feedback = {
  type: "loading" | "typing"
  text: string
}

export function Home() {
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<MessageProps[]>([
    { id: "1", text: "Oi, tudo bem?", user: "me" },
    { id: "2", text: "Oi, tudo bem?", user: "other" },
  ])
  const [isMyturn, setIsMyTurn] = useState(true)
  const [feedback, setFeedback] = useState<Feedback | null>(null)

  async function sendMessage() {
    if (!input.trim()) {
      return
    }

    setMessages((prevMessages) => [
      ...prevMessages,
      { id: Date.now().toString(), text: input, user: "me" },
    ])

    setInput("")
    setIsMyTurn(false)
    setFeedback({ type: "loading", text: "." })

    const reply = await autoReply()
    setFeedback({ type: "typing", text: "" })

    typeWriterEffect({
      text: reply.text,
      onUpdate: (current) => setFeedback({ type: "typing", text: current }),
      onDone: () => {
        setMessages((prevMessages) => [ ...prevMessages, reply ])
        setFeedback(null)
        setIsMyTurn(true)
      }
    })
  }

  const displayMessages: MessageProps[] = 
    feedback && feedback.type === "typing"
      ? [...messages, { id: Date.now().toString(), text: feedback.text, user: "other" }]
      : messages


  return (
    <View style={styles.container}>
      <FlatList
        data={displayMessages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Message message={item} />}
        style={styles.messages}
        ListFooterComponent={() => 
          feedback?.type === "loading" ? <LoadingMessage /> : null
        }
      />

      <View style={styles.footer}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Digite sua mensagem..."
          placeholderTextColor="#C4C4C4"
        />

        <TouchableOpacity style={styles.button} onPress={sendMessage}>
          <Feather name="send" size={22} color="#FFF" />
        </TouchableOpacity>
      </View>
    </View>
  )
}
