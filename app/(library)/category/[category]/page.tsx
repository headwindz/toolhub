import { redirect } from 'next/navigation'
import { categories } from '@/constants/categories'

export function generateStaticParams() {
  return categories.map(({ id }) => ({ category: id }))
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  if (!categories.some(({ id }) => id === category)) redirect('/')
  return null
}
