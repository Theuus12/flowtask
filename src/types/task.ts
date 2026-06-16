export interface Task {
  id: number
  title: string
  description: string
  priority: "Alta" | "Média" | "Baixa"
  status: "Pendente" | "Em andamento" | "Concluído"
}