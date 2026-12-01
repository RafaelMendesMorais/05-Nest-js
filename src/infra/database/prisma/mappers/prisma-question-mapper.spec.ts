import { randomUUID } from 'node:crypto'
import { PrismaQuestionMapper } from './prisma-question-mapper'

describe('PrismaQuestionMapper', () => {
  it('keeps the stored question ID when rebuilding the domain entity', () => {
    const storedQuestion = {
      id: randomUUID(),
      title: 'Como funciona o fórum?',
      content: 'Uma pergunta sobre o projeto.',
      slug: 'como-funciona-o-forum',
      authorId: randomUUID(),
      bestAnswerId: null,
      createdAt: new Date(),
      updatedAT: null,
    }

    const question = PrismaQuestionMapper.toDomain(storedQuestion)

    expect(question.id.toString()).toBe(storedQuestion.id)
  })
})
