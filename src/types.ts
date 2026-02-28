export interface Task {
  id: string
  user: string
  title: string
  description: string
  isCompleted: boolean
  creationDate: string
  completionDate: string | null
}