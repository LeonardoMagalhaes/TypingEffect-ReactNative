type Reply = {
  id: string
  text: string
  user: "me" | "other"
}

const autoReplies: Reply[] = [
  { id: "1", text: "Olá! Como posso ajudar?", user: "other" },
  { id: "2", text: "Tudo bem, e você?", user: "other" },
  { id: "3", text: "Que legal!", user: "other" },
  { id: "4", text: "Me conte mais sobre isso.", user: "other" },
  { id: "5", text: "Interessante!", user: "other" },
  { id: "6", text: "Pode explicar melhor?", user: "other" },
  { id: "7", text: "Estou aqui para ajudar.", user: "other" },
  { id: "8", text: "Isso faz sentido.", user: "other" },
  { id: "9", text: "Vamos conversar mais sobre isso.", user: "other" },
  { id: "10", text: "Obrigado por compartilhar!", user: "other" },
]

export function autoReply(): Promise<Reply> {
  // Seleciona uma resposta aleatória
  const reply = autoReplies[Math.floor(Math.random() * autoReplies.length)]

  // Simula uma Promise com 1s de delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(reply)
    }, 1000)
  })
}
